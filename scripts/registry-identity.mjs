/**
 * What @bundu/identity takes from the Mzizi registry, and how an import in a
 * registry `.tsx` becomes an import in the package. Pure, no I/O:
 * scripts/sync-registry.mjs reads and writes, registry-identity.test.mjs pins
 * the rules.
 *
 * The registry writes the paths a component installs under in an app
 * (`@/components/ui/button`, `@/lib/icons`). The package keeps every synced
 * file in one folder, `src/registry/`, under its registry name, so each path
 * becomes `./<name>.js`: the extension Node needs, and TypeScript resolves to
 * the `.ts` or `.tsx` beside it.
 */
import { posix } from "node:path";

/** Under components/registry/ in the registry. */
export const IDENTITY_SOURCES = [
  "n13-identity/mzizi-identity.ts",
  "n13-identity/mzizi-profile-card.tsx",
  "n13-identity/mzizi-profile-tabs.tsx",
  "n13-identity/mzizi-profile-parts.tsx",
  "n2-primitives/button.tsx",
  "n2-primitives/input.tsx",
  "n2-primitives/ui-variants.ts",
  "n2-primitives/utils.ts",
  "n1-tokens/mzizi-icons.tsx",
];

/** Under styles/pattern/ in the registry. */
export const IDENTITY_STYLES = [
  "tokens.css",
  "floor.css",
  "mzizi-theme.css",
  "mzizi-profile.css",
];

/** Install paths whose last part is not the registry file's name. */
const RENAMED = { "@/lib/icons": "mzizi-icons" };

const SPECIFIER = /(\bfrom\s*|\bimport\s*\(?\s*)(["'])((?:@\/|\.)[^"']+)\2/g;
const names = new Set(
  IDENTITY_SOURCES.map((path) => posix.basename(path).replace(/\.tsx?$/, "")),
);

export function toIdentity(source, registryPath) {
  const missing = [];
  const out = source.replace(SPECIFIER, (whole, lead, q, spec) => {
    const name =
      RENAMED[spec] ?? /^@\/(?:components\/ui|lib)\/(.+)$/.exec(spec)?.[1];
    if (name && names.has(name)) return `${lead}${q}./${name}.js${q}`;
    missing.push(spec);
    return whole;
  });
  if (missing.length) {
    throw new Error(
      `${registryPath}: @bundu/identity has no file for ${missing.join(", ")} (add it to IDENTITY_SOURCES in scripts/registry-identity.mjs)`,
    );
  }
  return out;
}
