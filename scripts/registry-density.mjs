/**
 * Derive @bundu/ui's `styles/density.css` from the Mzizi registry's
 * `components/registry/n1-tokens/mzizi-tokens-globals.css`. Pure function, no
 * I/O; scripts/sync-registry.mjs reads and writes, registry-density.test.mjs
 * pins the rules.
 *
 * The registry's stylesheet is a whole, self-contained globals.css (it imports
 * Tailwind and re-declares the palette), made to be COPIED into an app. Here
 * the palette already comes from `tokens.css` / `theme.css`, generated from
 * canon, so importing the file whole would declare every colour twice. What
 * the components need from it, and what `tokens.css` does not carry, is the
 * Bundu floor and the density layers:
 *
 *   - the size roles the components use as utilities (`h-control`,
 *     `h-control-sm`, `h-control-lg`, `size-control-icon`, `h-field`,
 *     `min-h-touch-min`): their `--spacing-*` registrations and the
 *     `--size-*`, `--control-floor` and `--target-floor` values behind them;
 *   - the body and caption floor (`--fs-*`, `--lh-*` and the `--text-*`
 *     registrations, with Tailwind's `text-xs`, `text-sm` and `text-base`
 *     remapped to 14, 14 and 17px);
 *   - the `hit-area` rule that grows every control to a 45px hit region on touch (24px on a desktop), the
 *     tablet and desktop density layers, and the
 *     `:root[data-mzizi-sizes="legacy"]` opt-out.
 *
 * Declarations are filtered by name; the rules and media blocks are copied
 * verbatim. If the registry renames or drops what a filter expects, this
 * throws rather than writing a file with a layer missing.
 */

/** Skip a comment or string starting at `i`; return the index after it, or `i` if none. */
function skipOpaque(css, i) {
  const c = css[i];
  if (c === "/" && css[i + 1] === "*") {
    const end = css.indexOf("*/", i + 2);
    if (end === -1) throw new Error("unterminated comment");
    return end + 2;
  }
  if (c === '"' || c === "'") {
    let j = i + 1;
    while (j < css.length && css[j] !== c) j += css[j] === "\\" ? 2 : 1;
    return j + 1;
  }
  return i;
}

/** The top-level blocks of `css`, each with the last comment before it. */
export function topLevelBlocks(css) {
  const blocks = [];
  let i = 0;
  let start = 0;
  while (i < css.length) {
    const next = skipOpaque(css, i);
    if (next !== i) {
      i = next;
    } else if (css[i] === ";") {
      i += 1;
      start = i; // a statement (`@import ...;`), not a block
    } else if (css[i] === "{") {
      const open = i;
      let depth = 1;
      i += 1;
      while (i < css.length && depth > 0) {
        const skipped = skipOpaque(css, i);
        if (skipped !== i) {
          i = skipped;
          continue;
        }
        if (css[i] === "{") depth += 1;
        else if (css[i] === "}") depth -= 1;
        i += 1;
      }
      if (depth !== 0) throw new Error("unbalanced braces");
      const head = css.slice(start, open);
      const comments = head.match(/\/\*[\s\S]*?\*\//g) ?? [];
      blocks.push({
        prelude: head.replace(/\/\*[\s\S]*?\*\//g, "").trim(),
        comment: comments.at(-1) ?? "",
        body: css.slice(open + 1, i - 1),
        text: css.slice(open, i),
      });
      start = i;
    } else {
      i += 1;
    }
  }
  return blocks;
}

/** The `--name: value` declarations of a block body: comments dropped, values collapsed. */
export function declarations(body) {
  const clean = body.replace(/\/\*[\s\S]*?\*\//g, "");
  const out = [];
  const re = /(--[A-Za-z0-9_-]+)\s*:/g;
  let m;
  while ((m = re.exec(clean))) {
    let j = re.lastIndex;
    let depth = 0;
    while (j < clean.length && !(clean[j] === ";" && depth === 0)) {
      if (clean[j] === "(") depth += 1;
      if (clean[j] === ")") depth -= 1;
      j += 1;
    }
    out.push({
      name: m[1],
      value: clean.slice(re.lastIndex, j).replace(/\s+/g, " ").trim(),
    });
    re.lastIndex = j + 1;
  }
  return out;
}

/**
 * The spacing layers (owner rulings 2026-11-19): each is a default and a `-dense` step, declared in the registry's
 * `@theme inline` as `--spacing-<layer>` and in `:root` as `--space-<layer>` (the value the base-layer floors read).
 */
const LAYER =
  "(?:page-x|page-x-wide|page-x-lg|page-x-xl|section|container|container-gap|card|card-gap|card-stack|control-x|field-x|control-gap|control-between|chip-x|pill-x|pill-gap|label-gap)";
/** The 17-rung spacing ladder (`--space-*` in `:root`, `--spacing-*` in `@theme inline`), all on the Bundu Order. */
const LADDER =
  "(?:xxs|xs|xs-plus|sm|sm-plus|md|base|base-plus|lg|xl|xl-plus|2xl|2xl-plus|3xl|4xl|5xl|6xl)";
/**
 * The rungs registered as `--spacing-*` utilities: only names Tailwind's container scale does not use. Tailwind v4
 * resolves `max-w-xl`, `w-md`, `max-w-2xl` ... from `--spacing-*` BEFORE `--container-*`, so a `--spacing-xl` (35px)
 * collapses every `max-w-xl` box to 35px (@bundu/ui 0.21.0). `xs`, `sm`, `md`, `lg`, `xl` and `2xl` to `6xl` stay
 * `--space-*` values (`p-[var(--space-xl)]`) and are never registered.
 */
const LADDER_UTILITY =
  "(?:xxs|xs-plus|sm-plus|base|base-plus|xl-plus|2xl-plus)";
/** Tailwind's numeric steps that the registry names to land on the Order (`--spacing-4` 17px, `--spacing-2_5` 11px). */
const TAILWIND_STEP = "\\d+(?:_5)?";
const SIZE_ROLE = new RegExp(
  `^--spacing-(?:touch|touch-min|inset-floor|gap-floor|control|control-sm|control-lg|control-xl|control-icon|control-dense|field|field-sm|${LAYER}(?:-dense)?|${LADDER_UTILITY}|${TAILWIND_STEP})$`,
);
/** The registry's opt-in scope for website headings. */
const SITE_SCOPE = '[data-mzizi-headings="site"]';
const TEXT_ROLE =
  /^--text-(?:body-lg|body|body-sm|small|caption|code|xs|sm|base)(?:--line-height)?$/;
const ROOT_VAR = new RegExp(
  `^--(?:size-[a-z-]+|space-${LAYER}(?:-dense)?|space-${LADDER}|control-floor|target-floor|inset-floor|gap-floor|leading-floor|touch-target(?:-lg|-sm)?|h-button-default|h-button-sm|h-input|fs-[a-z0-9-]+|lh-[a-z0-9-]+)$`,
);

/** Names the derived file must define, or the registry has moved under it. */
const REQUIRED = [
  "--spacing-4",
  "--spacing-base",
  "--space-base",
  "--spacing-control",
  "--spacing-control-sm",
  "--spacing-control-lg",
  "--spacing-control-icon",
  "--spacing-field",
  "--spacing-touch-min",
  "--text-base",
  "--text-xs",
  "--size-control",
  "--target-floor",
  "--control-floor",
  "--spacing-inset-floor",
  "--spacing-gap-floor",
  "--inset-floor",
  "--gap-floor",
  "--leading-floor",
  "--fs-body",
  "--fs-caption",
];

function rule(decls) {
  return decls.map((d) => `  ${d.name}: ${d.value};`).join("\n");
}

/** A block as the registry wrote it, with its comment. */
function verbatim(b) {
  return `${b.comment ? `${b.comment}\n` : ""}${b.prelude} ${b.text}`;
}

export function densityCss(source, ref) {
  const blocks = topLevelBlocks(source);
  const theme = blocks
    .filter((b) => b.prelude === "@theme inline")
    .flatMap((b) => declarations(b.body))
    .filter((d) => SIZE_ROLE.test(d.name) || TEXT_ROLE.test(d.name));
  const root = blocks
    .filter((b) => b.prelude === ":root")
    .flatMap((b) => declarations(b.body))
    .filter((d) => ROOT_VAR.test(d.name));
  const hit = blocks.filter(
    (b) => b.prelude === "@layer base" && b.body.includes("hit-area"),
  );
  const spacing = blocks.filter(
    (b) =>
      b.prelude === "@layer base" &&
      (b.body.includes("--gap-floor") || b.body.includes("--inset-floor")),
  );
  const isSite = (b) => b.body.includes(SITE_SCOPE) || b.prelude === SITE_SCOPE;
  const media = blocks.filter(
    (b) =>
      b.prelude.startsWith("@media") &&
      !isSite(b) &&
      /--control-floor|--fs-display|--size-/.test(b.body),
  );
  // Website headings (registry SITE_HEADINGS, owner 2026-12-23 "Sites only"): renamed to --fs-site-*, so an app
  // without the attribute keeps the heading sizes it has today and only a page that opts in moves.
  const site = blocks.filter(isSite);
  const legacy = blocks.filter(
    (b) => b.prelude === ':root[data-mzizi-sizes="legacy"]',
  );

  const have = new Set([...theme, ...root].map((d) => d.name));
  const missing = REQUIRED.filter((n) => !have.has(n));
  if (missing.length) {
    throw new Error(
      `registry stylesheet no longer defines ${missing.join(", ")}`,
    );
  }
  if (hit.length !== 1) throw new Error("expected one hit-area rule");
  if (spacing.length !== 1) throw new Error("expected one spacing-floor rule");
  if (media.length < 2) {
    throw new Error("expected the tablet and desktop density layers");
  }
  if (site.length !== 2) {
    throw new Error(`expected the ${SITE_SCOPE} block and its tablet step`);
  }
  if (legacy.length !== 1) {
    throw new Error('expected one data-mzizi-sizes="legacy" block');
  }

  return `/* ════════════════════════════════════════════════════════════════════════════
 * THE BUNDU FLOOR AND DENSITY — GENERATED. Do not edit.
 *
 * Derived by \`pnpm registry:sync\` (scripts/registry-density.mjs) from
 * mzizi-registry's components/registry/n1-tokens/mzizi-tokens-globals.css at
 * ${ref.slice(0, 12)}; \`pnpm registry:check\` holds it to that. Change the registry,
 * bump scripts/registry-ref.json, sync.
 *
 * What it is: body text 17px (15px at desktop density), captions 14px, a 45px
 * hit region on touch and 24px on a desktop for every control (a control may
 * be DRAWN 28 to 41px at desktop density), the size roles the components use
 * (h-control, h-control-sm, h-control-lg, size-control-icon, h-field,
 * min-h-touch-min), and the spacing layers (p-control-x, gap-card-gap, ...).
 * Without it those utilities resolve to nothing. \`styles/globals.css\` imports it. An app that imports the
 * pieces separately adds it AFTER theme.css and tokens.css:
 *
 *   @import "@bundu/ui/styles/theme.css";
 *   @import "@bundu/ui/styles/density.css";
 *
 * The spacing floor (#617) rides with it: \`--inset-floor\` 14px (text inset),
 * \`--gap-floor\` 7px (control, label and item gaps), \`--leading-floor\` 1.5
 * (body line height), and the base-layer rules that apply the per-layer floors.
 * Nothing may lower them.
 *
 * \`:root[data-mzizi-sizes="legacy"]\` restores the pre-floor sizes (16px body,
 * 12px captions, 48/56px controls, no spacing floor) until an app has migrated.
 * ════════════════════════════════════════════════════════════════════════════ */

@theme inline {
${rule(theme)}
}

:root {
${rule(root)}
}

${hit.map(verbatim).join("\n\n")}

${spacing.map(verbatim).join("\n\n")}

${media.map(verbatim).join("\n\n")}

/* Website headings: put data-mzizi-headings="site" on <html> (or any element) and its headings take the sizes the
   registry gives websites; theme.css and the Tailwind preset read --fs-site-* first and fall back to today's sizes. */
${site.map((b) => `${b.prelude} ${b.text}`.replace(/--fs-(?!site-)/g, "--fs-site-")).join("\n\n")}

${legacy.map(verbatim).join("\n\n")}
`;
}
