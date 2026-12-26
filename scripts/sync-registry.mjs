#!/usr/bin/env node
/**
 * sync-registry — build the component sources of @bundu/ui and @bundu/server
 * FROM the Mzizi registry (mzizi-dev/mzizi-registry), the single source of
 * every component in every format.
 *
 * The registry holds each component's `.astro` (beside its `.tsx` and `.rs`),
 * the framework-free `.ts` modules they use, the brand assets they import,
 * the component contracts and the contract runner. This repo ships them in
 * the packages' published layout: `scripts/registry-map.json` names the
 * package file each registry item becomes, and scripts/registry-imports.mjs
 * rewrites the registry's flat imports (`./button.astro`, `./ui-utils`) into
 * that layout (`./Button.astro`, `../lib/utils`). Nothing else changes.
 *
 * The registry commit is pinned in `scripts/registry-ref.json`. Move it in a
 * pull request: the diff is the review.
 *
 *   node scripts/sync-registry.mjs            write every mapped file  (pnpm registry:sync)
 *   node scripts/sync-registry.mjs --check    write nothing; fail on drift (pnpm registry:check)
 *   ... --from <dir>                          read a local registry checkout instead of GitHub
 *                                             (--tokens-from, --identity-from: for those refs only)
 *
 * @bundu/identity is not mapped either: scripts/registry-identity.mjs lists its
 * files, and it has its own commit (`identityRef`), so it can move without a
 * coordinated major of @bundu/ui.
 *
 * `styles/density.css` is not mapped: it is derived from the registry's
 * n1-tokens/mzizi-tokens-globals.css by scripts/registry-density.mjs.
 *
 * --check also fails if a package holds a component source that is not in
 * the map: a hand-authored `.astro` here is a fork of the registry.
 *
 * Never edit a mapped file in this repo. Change the registry, bump the pin,
 * run this.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { safeRef } from "./contract-paths.mjs";
import { densityCss } from "./registry-density.mjs";
import {
  IDENTITY_SOURCES,
  IDENTITY_STYLES,
  toIdentity,
  withBunduUi,
} from "./registry-identity.mjs";
import { toPackage } from "./registry-imports.mjs";
import { fetchRetry } from "./fetch-retry.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PACKAGES = {
  "bundu-ui": join(ROOT, "packages/bundu-ui"),
  "bundu-server": join(ROOT, "packages/bundu-server"),
  "bundu-identity": join(ROOT, "packages/bundu-identity"),
};
/** Registry files that are not components but ship with @bundu/ui. */
const EXTRA = [
  {
    registry: "contracts/runner.ts",
    package: "bundu-ui",
    path: "test/contract-runner.ts",
  },
  // The button's look and floor. Since mzizi-registry#708 Button.astro sets
  // no class: these two stylesheets draw it from its data attributes.
  // styles/globals.css imports them into the components layer.
  {
    registry: "styles/pattern/floor.css",
    package: "bundu-ui",
    path: "styles/pattern/floor.css",
  },
  {
    registry: "styles/pattern/mzizi-theme.css",
    package: "bundu-ui",
    path: "styles/pattern/mzizi-theme.css",
  },
  // The look of app/Header.astro, app/BottomNav.astro and AppShell's sidebar beside them.
  // styles/globals.css imports it outside the layers: it wins over AppShell's utilities.
  {
    registry: "styles/pattern/mzizi-shell.css",
    package: "bundu-ui",
    path: "styles/pattern/mzizi-shell.css",
  },
  // The look of app/ProfilePage.astro and its parts. Only a site's Profile and Settings
  // pages need it, so a site imports it there: globals.css does not.
  {
    registry: "styles/pattern/mzizi-profile.css",
    package: "bundu-ui",
    path: "styles/pattern/mzizi-profile.css",
  },
];

const args = process.argv.slice(2);
const check = args.includes("--check");
const fromIdx = args.indexOf("--from");
const from = fromIdx === -1 ? null : resolve(args[fromIdx + 1] ?? "");
const tokensFromIdx = args.indexOf("--tokens-from");
const tokensFrom =
  tokensFromIdx === -1 ? null : resolve(args[tokensFromIdx + 1] ?? "");
const identityFromIdx = args.indexOf("--identity-from");
const identityFrom =
  identityFromIdx === -1 ? null : resolve(args[identityFromIdx + 1] ?? "");
const map = JSON.parse(
  readFileSync(join(ROOT, "scripts/registry-map.json"), "utf8"),
);
const pin = JSON.parse(
  readFileSync(join(ROOT, "scripts/registry-ref.json"), "utf8"),
);
const ref = safeRef(pin.ref);
/**
 * The commit the density and the Bundu floor tokens (styles/density.css) come from. It is
 * separate from `ref` so the floor can move ahead of the components (a coordinated major moves the
 * components). Defaults to `ref`.
 */
const tokensRef = safeRef(pin.tokensRef ?? pin.ref);

/** The commit @bundu/identity comes from, apart from `ref` for the same reason. */
const identityRef = safeRef(pin.identityRef ?? pin.ref);

/** A file from the registry, at a pinned ref (or the local checkout). */
async function read(path, binary = false, at = ref, localDir = from) {
  if (localDir) {
    const buf = readFileSync(join(localDir, path));
    return binary ? buf : buf.toString("utf8");
  }
  const url = `https://raw.githubusercontent.com/mzizi-dev/mzizi-registry/${at}/${path}`;
  const res = await fetchRetry(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return binary ? Buffer.from(await res.arrayBuffer()) : res.text();
}

const SAFE =
  /^(?:n\d+-[a-z]+(?:-[a-z]+)*\/[A-Za-z0-9._-]+|assets\/[A-Za-z0-9._-]+|contracts\/[a-z.-]+)$/;
const OUT = /^(?:src|test|assets|styles)\/[A-Za-z0-9/._-]+$/;
function dest(pkg, path) {
  if (!PACKAGES[pkg] || !OUT.test(path) || path.split("/").includes("..")) {
    throw new Error(`refusing destination ${pkg}:${path}`);
  }
  return join(PACKAGES[pkg], path);
}

const outputs = [];
for (const [name, e] of Object.entries(map.components)) {
  if (!SAFE.test(e.registry))
    throw new Error(`${name}: refusing registry path ${e.registry}`);
  const source = await read(`components/registry/${e.registry}`);
  outputs.push({
    file: dest(e.package, e.path),
    body: toPackage(source, e.registry, e.package, e.path, map),
  });
}
for (const [key, a] of Object.entries(map.assets)) {
  if (!SAFE.test(key)) throw new Error(`refusing asset path ${key}`);
  outputs.push({
    file: dest(a.package, a.path),
    body: await read(`components/registry/${key}`, true),
  });
}
for (const x of EXTRA) {
  outputs.push({ file: dest(x.package, x.path), body: await read(x.registry) });
}

// The Bundu floor and density layers, derived from the registry's whole
// globals.css at tokensRef (scripts/registry-density.mjs): styles/density.css.
outputs.push({
  file: dest("bundu-ui", "styles/density.css"),
  body: densityCss(
    await read(
      "components/registry/n1-tokens/mzizi-tokens-globals.css",
      false,
      tokensRef,
      tokensFrom ?? from,
    ),
    tokensRef,
  ),
});

for (const path of IDENTITY_SOURCES) {
  const source = await read(
    `components/registry/${path}`,
    false,
    identityRef,
    identityFrom ?? from,
  );
  outputs.push({
    file: dest("bundu-identity", `src/registry/${basename(path)}`),
    body: toIdentity(source, path),
    at: identityRef,
  });
}
for (const name of IDENTITY_STYLES) {
  const body = await read(
    `styles/pattern/${name}`,
    false,
    identityRef,
    identityFrom ?? from,
  );
  outputs.push({
    file: dest("bundu-identity", `styles/${name}`),
    body,
    at: identityRef,
  });
  if (name === "tokens.css") {
    outputs.push({
      file: dest("bundu-identity", "styles/with-bundu-ui.css"),
      body: withBunduUi(body),
      at: identityRef,
    });
  }
}

let drift = 0;
for (const { file, body, at = ref } of outputs) {
  const current = existsSync(file) ? readFileSync(file) : null;
  const want = Buffer.isBuffer(body) ? body : Buffer.from(body, "utf8");
  if (current && current.equals(want)) continue;
  const rel = relative(ROOT, file);
  if (check) {
    console.error(
      `drift: ${rel} differs from mzizi-registry at ${at.slice(0, 12)}`,
    );
    drift += 1;
  } else {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, want);
    console.log(`wrote ${rel}`);
  }
}

// No hand-authored component source: every .astro in a package is mapped.
//
// One exception, by owner decision (2026-11-17, "It all should be bundled
// into the Bundu/ui package"): `src/starlight/` is the Starlight docs shell
// (@bundu/ui/starlight). It is not a registry component: it composes
// Starlight's own components through Starlight's virtual modules, and the
// registry has no Starlight target to build it from. It is authored here.
const NOT_FROM_REGISTRY = [join("packages", "bundu-ui", "src", "starlight")];
const mapped = new Set(outputs.map((o) => o.file));
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)],
  );
}
for (const pkg of Object.values(PACKAGES)) {
  const src = join(pkg, "src");
  if (!existsSync(src)) continue;
  for (const file of walk(src)) {
    const exempt = NOT_FROM_REGISTRY.some((dir) =>
      relative(ROOT, file).startsWith(`${dir}/`),
    );
    if (file.endsWith(".astro") && !mapped.has(file) && !exempt) {
      console.error(
        `unmapped: ${relative(ROOT, file)} is not built from the registry. Move it to mzizi-registry and add it to scripts/registry-map.json.`,
      );
      drift += 1;
    }
  }
}

if (drift > 0) {
  console.error(
    `\n${drift} file(s) out of step with mzizi-registry@${ref.slice(0, 12)}. ` +
      "Run `pnpm registry:sync` (never edit these files here: change the registry and bump scripts/registry-ref.json).",
  );
  process.exit(1);
}
console.log(
  check
    ? `ok: ${outputs.length} files match mzizi-registry@${ref.slice(0, 12)}`
    : `synced ${outputs.length} files from mzizi-registry@${ref.slice(0, 12)}`,
);
