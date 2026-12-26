# @bundu/ui

> The shared UI components of the Bundu ecosystem, for its websites, consoles and apps: Astro page parts, an app shell with a header and menus, and React primitives, on the Mzizi tokens (all 21 colour families).

[![npm](https://img.shields.io/npm/v/%40bundu%2Fui?style=flat-square&logo=npm)](https://www.npmjs.com/package/@bundu/ui)
[![Lint](https://img.shields.io/github/actions/workflow/status/mzizi-dev/packages-npm/lint.yml?branch=main&label=lint&style=flat-square)](https://github.com/mzizi-dev/packages-npm/actions/workflows/lint.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

**Repo:** [mzizi-dev/packages-npm](https://github.com/mzizi-dev/packages-npm) | **Architecture:** [mzizi.dev](https://mzizi.dev)

---

## What it is

The shared component layer for the Bundu ecosystem's websites (bundu, nyuchi, mukoko),
and for its consoles and apps.
It is Nyuchi's implementation of the [Mzizi](https://mzizi.dev) design
system — an open-architecture project of the Bundu Foundation, operated and
developed by Nyuchi. This package is not Mzizi itself.

- **Astro website components** — `Hero`, `Section`, `SectionHeader`, `Container`,
  `MineralStrip`, `Icon`, `SocialIcon`, and `Breadcrumb` (emits valid schema.org
  `BreadcrumbList` JSON-LD for Google rich results).
- **Astro form and media components** — `SegmentedControl` (native radios),
  `NativeSelect`, `Toaster` (`window.toast()` in a polite live region) and
  `SafeAreaFrame` (geometry: `safeAreaBands` from the package root), imported as
  `@bundu/ui/<Name>.astro`, beside the registry primitives `Alert`, `Button`,
  `Card`, `Input`, `Label`, `Skeleton` and `StatusBadge`. Each keeps its registry
  contract (`contracts/ui/`); the app patterns are under `@bundu/ui/app/*` (below).
- **Markdown, safe by construction** — `MarkdownRenderer` (`@bundu/ui/MarkdownRenderer.astro`,
  contract `ui/markdown-renderer`). It parses `content` into a typed tree and draws it as
  elements, never through an HTML string. Raw HTML in the source shows as text, and links pass
  a scheme allow-list (`links="safe"`, the default, keeps http, https, mailto, tel and relative
  addresses; `links="https"` keeps https only); a refused link keeps its words. `from="html"`
  or `"auto"` reads an editor's rich text, and `headingBase` sets the level a `#` heading
  renders at. Inline marks include `~~strikethrough~~`, and a bare `https://` or `http://`
  address becomes a link under the same allow-list. The parser it draws from is
  `@bundu/ui/markdown-parse`: `markdownBlocks()`, `safeHref()` and the block and inline types,
  for code that needs the tree, not the markup.

  ```astro
  ---
  import MarkdownRenderer from "@bundu/ui/MarkdownRenderer.astro";
  ---
  <MarkdownRenderer content={post.body} headingBase={2} />
  ```

- **shadcn CVA + `cn()` React primitives** — `Button`, `Card`, `Badge`, `Input`,
  `Textarea`, `Select`, `Label`, `Alert`, `Avatar`, `Separator`, `Skeleton`, `Switch`,
  `Checkbox`, `Tabs`, `Tooltip`.
- **The whole Mzizi palette** — `styles/tokens.css` carries all **21 colour families**
  under one `--color-*` namespace: 7 minerals, 7 heritage tones, 7 experimental tones.
  Plus the nine-step surface ladder (`--pitch`, `--void`, `--base`, `--surface`,
  `--container`, `--overlay`, `--raised`, `--scrim`, `--wash`) and the connectivity
  status trio (`--syncing`, `--offline`, `--neutral`).
- **Tailwind v3 and v4** — `styles/theme.css` is a native v4 `@theme` entrypoint;
  `tailwind-preset.mjs` is the v3-shape preset, still shipped and still working (v4 loads
  it through `@config`).
- **Brand overlays** — `brand-bundu`, `brand-nyuchi`, `brand-mukoko`, `brand-shamwari`,
  `brand-mzizi`, and the sub-apps `brand-events` (Mukoko Events), `brand-lingo`,
  `brand-bushtrade`, `brand-campfire`, `brand-news`, `brand-weather`, `brand-kweli`,
  `brand-learning` and `brand-circles` (Mukoko Circles). `brand-nhimbe` is a deprecated alias that re-exports `brand-events`
  (the nhimbe brand is retired; the events platform is Mukoko Events).
  Each repoints `--primary` and `--ring` and nothing else; the mineral comes from
  canon's ecosystem table. `brand-circles` also sets `--brand-accent` (terracotta),
  the one brand whose canon row names an accent.
- **`tokens.json`** — the same values machine-readable, including every custom property
  resolved to a literal hex per mode, for the surfaces that cannot consume CSS at all:
  Expo (`mukoko-weather-mobile`) and Satori-based OG-image / email / PDF generators.

## Generated, not transcribed

`styles/tokens.css`, `styles/theme.css`, `tokens.json`, `tailwind-palette.mjs` and every
`styles/brand-*.css` are **generated** by `scripts/generate-tokens.mjs` from
`tokens/canon.snapshot.json`, which is itself machine-written by `scripts/fetch-canon.mjs`
from canon:

| Source                                                      | Supplies                                                                                |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `https://api.mzizi.dev/api/v1/brand`                        | the 21 families, semantic tokens, the background ladder, radii, the brand→mineral table |
| `mzizi-dev/mzizi-registry` → `lib/tokens/palette.source.ts` | the minerals' `onContainer` pairs, which `/v1/brand` does not project                   |

The two are cross-checked against each other on every fetch: if they disagree about a hex,
the fetch fails rather than silently preferring one. That disagreement is how an estate
ends up with four different terracottas.

The hex values do **not** live in a database. Mzizi holds no brand or primitive token data
in Supabase or anywhere else — 0.1.1's `tokens.css` header said otherwise and was wrong.

Three gates, none of which can pass vacuously:

| Command             | Network | Runs                    | Fails when                                         |
| ------------------- | ------- | ----------------------- | -------------------------------------------------- |
| `pnpm tokens:check` | no      | every CI job, `prepack` | a generated file disagrees with the generator      |
| `pnpm canon:parity` | yes     | **CI only**             | the committed snapshot has drifted from live canon |
| `pnpm canon:fetch`  | yes     | on demand               | the API and `palette.source.ts` disagree           |

`canon:parity` refuses to run outside CI without `--force`, so it cannot creep into a build
or a runtime path. A token package that phones home to render a page is a page that goes
blank the afternoon the API is unwell.

Every value flows through CSS custom properties / Tailwind tokens — **never a raw hex in
source**.

## Install

```sh
pnpm add @bundu/ui
# peer deps (for the React primitives)
pnpm add react react-dom
```

## Quick usage

**1a. Tailwind v4 (recommended)** — one stylesheet, no `tailwind.config.mjs` at all:

```css
@import "tailwindcss";
@import "@bundu/ui/styles/theme.css"; /* @imports tokens.css, adds @theme */
@import "@bundu/ui/styles/globals.css"; /* the @layer rules the Astro components use, and density.css */
@import "@bundu/ui/styles/color-scheme.css"; /* optional: follow the OS dark setting */
@import "@bundu/ui/styles/brand-nyuchi.css";
@source "../../node_modules/@bundu/ui/src"; /* v4 does not scan node_modules itself */
```

`color-scheme.css` is opt-in. `tokens.css` only turns dark under `.dark` or
`[data-theme="dark"]`, and this file adds the same dark values under
`prefers-color-scheme: dark`, for sites with no theme script. An explicit
`data-theme="light"` still wins. Import it before the brand overlay.

`theme.css` carries the palette, the type scale (`text-display` … `text-caption`), the
reading widths (`max-w-narrow`) and the named spacing, so `globals.css`'s `@apply` rules
and the components' classes resolve with no preset. Tailwind imports `tokens.css` once
even though both files reference it. The Astro components render the React primitives
(for example `Hero`'s buttons), so an Astro site also needs `@astrojs/react`. With no
`client:*` directive they render to static HTML and ship no JavaScript.

**Fonts.** The styles name Noto Sans (text), Noto Serif (headings) and JetBrains Mono (code),
but the package ships no font files. An app that loads none shows the device's own fonts.
Load them once in the page's `<head>`, from Google Fonts or from your own server:

```html
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Serif:wght@400;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
/>
```

The Starlight theme (`@bundu/ui/starlight`) already loads them.

**The Bundu floor and density.** `globals.css` imports `styles/density.css`, generated from
the registry: body text 17px, captions 14px, a 49px hit region on every control (a control may
be drawn 28 to 40px at desktop density, and a `hit-area` overlay keeps the 49px hit region),
and the size roles the components use as utilities (`h-control`, `h-control-sm`,
`h-control-lg`, `size-control-icon`, `h-field`, `min-h-touch-min`). Those utilities resolve
to nothing without it. An app that imports the pieces separately (`theme.css` and
`tokens.css`, no `globals.css`) must add it after them:

```css
@import "@bundu/ui/styles/theme.css";
@import "@bundu/ui/styles/density.css";
```

`<html data-mzizi-sizes="legacy">` restores the sizes before the floor (16px body, 12px
captions, 48/56px controls) until an app has migrated. Migration table: mzizi-registry
`docs/sizes-and-density.md`.

**1b. Tailwind v3, or v4 via `@config`** — unchanged from 0.1.x, still supported:

```css
@import "tailwindcss";
@import "@bundu/ui/styles/tokens.css"; /* or globals.css for the @layer rules */
@import "@bundu/ui/styles/brand-nyuchi.css";
@config "../../tailwind.config.mjs";
```

```js
// tailwind.config.mjs
import preset from "@bundu/ui/tailwind-preset";

export default {
  presets: [preset],
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx,vue}"],
};
```

**2. Outside the browser** — Expo, Satori, PDF:

```js
import tokens from "@bundu/ui/tokens.json" with { type: "json" };

tokens.resolved.dark["--color-sodalite"]; // "#3d5afe"
tokens.color.heritage.savanna.dark; // "#e5c158"
tokens.surface.base.light; // "#f3f3f1"
```

**3. Components:**

```astro
---
import Hero from "@bundu/ui/Hero.astro";
import Container from "@bundu/ui/Container.astro";
import MineralStrip from "@bundu/ui/MineralStrip.astro";
import Breadcrumb from "@bundu/ui/Breadcrumb.astro";
import { deriveBreadcrumbs } from "@bundu/ui";

const crumbs = deriveBreadcrumbs(Astro.url.pathname, { about: "About" }, "Nyuchi");
---

<MineralStrip />
<Hero title="Build in the open" subtitle="Bundu Ecosystem" />
<Container>
  <Breadcrumb items={crumbs} origin={Astro.site?.toString()} />
</Container>
```

```tsx
import { Button } from "@bundu/ui/ui/button";
import { Alert, AlertTitle } from "@bundu/ui/ui/alert";

export function CTA() {
  return (
    <>
      <Alert variant="success">
        <AlertTitle>Saved</AlertTitle>
      </Alert>
      <Button variant="primary" href="/start" arrow>
        Get started
      </Button>
    </>
  );
}
```

## Hero

```astro
---
import Hero from "@bundu/ui/Hero.astro";
---

<!-- 0.1.x usage, unchanged: a single text column -->
<Hero
  title="Build in the open"
  subtitle="Bundu Ecosystem"
  description="One line that says what this is."
  primaryCTA={{ text: "Get started", href: "/start" }}
  secondaryCTA={{ text: "Read the docs", href: "https://docs.example.org", external: true }}
/>

<!-- Split: text beside a live demo at lg, stacked (text first) below it -->
<Hero
  layout="split"
  variant="showcase"
  badge="Beta"
  title="A short, bold headline"
  description="One line of subtext."
  primaryCTA={{ text: "Try it", href: "#demo" }}
  mediaLabel="Live demo"
>
  <div slot="media"><!-- your demo, screenshot or widget --></div>
</Hero>
```

| Prop           | Type                                               | Default     | Notes                                                                                |
| -------------- | -------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------ |
| `title`        | `string`                                           | —           | The `h1`.                                                                            |
| `subtitle`     | `string`                                           | —           | Eyebrow above the headline.                                                          |
| `description`  | `string`                                           | —           | One paragraph of subtext.                                                            |
| `primaryCTA`   | `{ text, href, external? }`                        | —           | Pill button.                                                                         |
| `secondaryCTA` | `{ text, href, external? }`                        | —           | Ghost button with an arrow.                                                          |
| `variant`      | `"default" \| "gradient" \| "light" \| "showcase"` | `"default"` | `showcase` washes the brand `--primary` and cobalt over `--background`; tokens only. |
| `align`        | `"start" \| "center"`                              | `"start"`   |                                                                                      |
| `layout`       | `"stack" \| "split"`                               | `"stack"`   | `split` sets text and the `media` slot side by side from `lg`.                       |
| `badge`        | `string`                                           | —           | Status pill above the headline. It is read as a claim, so keep it accurate.          |
| `mediaLabel`   | `string`                                           | —           | Accessible name for the media region (`role="group"`).                               |
| `media` (slot) | markup                                             | —           | Rendered beside (split) or below (stack) the text column.                            |

With no `media` slot, no `badge`, `layout` left at `stack` and a 0.1.x `variant`, `Hero`
renders **byte-identical** markup to 0.1.1. That was checked by building every
combination of the 0.1.x props against the published 0.1.1 tarball.

See [BUILDING.md](https://github.com/mzizi-dev/packages-npm/blob/main/packages/bundu-ui/BUILDING.md) for the full toolchain — the mzizi MCP, the shadcn CLI, the
21 colour families, and the no-raw-hex rule.

## App patterns (0.3.0)

Server-rendered building blocks for signed-in apps and consoles, under
`@bundu/ui/app/*`. They are **pure Astro**: no React (or any framework) under
them and no client JavaScript, as the Mzizi doctrine has it for Astro
(`UpdatePrompt` is an exception). Filters
are GET forms, paging is links, menus are `<details>`, and a toast is dismissed
with a label for a hidden checkbox. Every colour is a token, so light and dark
follow `tokens.css` / `color-scheme.css`. The class recipes are shared with the
React primitives through `@bundu/ui/ui/variants`, so both builds look the same.

| Component                                                                   | What it does                                                                                                                                                                |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AppShell.astro`                                                            | Sticky top bar (`brand`, `account` slots), sidebar navigation from `lg` and a disclosure below, `main#main`                                                                 |
| `SideNav.astro`                                                             | Section list with label and summary; `aria-current="page"` on the current item; 48px targets                                                                                |
| `AccountMenu.astro`                                                         | Who is signed in, a slot for account actions (an appearance form, links), and a sign-out POST form                                                                          |
| `PageHeader.astro`                                                          | The page's one `<h1>`, description, breadcrumbs, `actions` slot                                                                                                             |
| `DataTable.astro`                                                           | A real `<table>` with caption and scoped headers; one card per row on narrow screens; cells are data, not markup                                                            |
| `FilterBar.astro`                                                           | Search and select filters as a `role="search"` GET form; "Clear" when anything is set                                                                                       |
| `Pagination.astro`                                                          | "Showing 26–50 of 112" and previous, numbered and next links; hidden when one page is enough                                                                                |
| `DetailPanel.astro`                                                         | One record as a description list, an optional "Full record" JSON disclosure, an `actions` slot                                                                              |
| `FormLayout.astro`                                                          | A titled form card; fields in two columns when the card is wide (container query); form-level alert; `enctype` for files                                                    |
| `FormField.astro`                                                           | Visible label and an input (text, number, date, file…), textarea or select, with hint and error wired with `aria-describedby` and `aria-invalid`; `wide` spans both columns |
| `StateMessage.astro`                                                        | Empty, error, not-configured, unavailable and loading (skeleton) states with fixed wording                                                                                  |
| `Toast.astro`                                                               | The last action's result in a polite live region; stays until dismissed (WCAG 2.2.3)                                                                                        |
| `StatTile.astro`                                                            | One headline figure in a `<dl>`: label, value ("Not available", never 0), the trend written in words                                                                        |
| `BarChart.astro`                                                            | Columns or rows of bars as SVG, a captioned `<figure>`, axis labels that never crowd, and the exact figures in a real table under a disclosure                              |
| `Button.astro`                                                              | `<a>` with `href`, else `<button>`; `appButtonVariants`, incl. `destructive` and `destructive-outline`                                                                      |
| `Badge.astro`                                                               | The Mzizi registry `badge` contract: `default`, `secondary`, `destructive`, `outline`, `ghost`, `link`                                                                      |
| `Card.astro`, `Alert.astro`, `Input.astro`, `Label.astro`, `Skeleton.astro` | The primitives the patterns are built from, pure Astro                                                                                                                      |

`@bundu/ui/lib/table` holds the pure helpers behind `DataTable`, `FilterBar` and
`Pagination`: `parseTableQuery` (URL → query, clamped), `filterRows` (every word,
case- and accent-insensitive, plus exact-match filters), `paginate` and `withParams`.

```astro
---
import AppShell from "@bundu/ui/app/AppShell.astro";
import SideNav from "@bundu/ui/app/SideNav.astro";
import AccountMenu from "@bundu/ui/app/AccountMenu.astro";
import PageHeader from "@bundu/ui/app/PageHeader.astro";
import FilterBar from "@bundu/ui/app/FilterBar.astro";
import DataTable from "@bundu/ui/app/DataTable.astro";
import Pagination from "@bundu/ui/app/Pagination.astro";
import { filterRows, paginate, parseTableQuery, withParams } from "@bundu/ui/lib/table";

const query = parseTableQuery(Astro.url.searchParams, ["role"]);
const rows = filterRows(people, query, (p) => [p.name], (p, f) => (f === "role" ? p.role : null));
const page = paginate(rows, query.page, query.perPage);
---

<AppShell>
  <a slot="brand" href="/">Your app</a>
  <AccountMenu slot="account" name="Tendai Moyo" email="tendai@example.com" signOutAction="/auth/logout" />
  <SideNav slot="nav" items={[{ href: "/people", label: "People", summary: "Everyone in your family" }]} />

  <PageHeader title="People" description="Everyone in your family." />
  <FilterBar searchLabel="Search people" q={query.q} values={query.filters} clearHref={withParams(Astro.url, { q: null, role: null, page: null })} />
  <DataTable
    caption={`People, ${page.total} in all`}
    columns={[{ key: "name", label: "Name" }, { key: "role", label: "Role" }]}
    rows={page.rows.map((p) => ({ name: { text: p.name, href: `/people/${p.id}` }, role: { text: p.role, badge: "outline" } }))}
  />
  <Pagination url={Astro.url} {...page} noun="people" />
</AppShell>
```

They need only Astro and the Tailwind v4 setup above, including the `@source`
line so the classes inside the package are generated. `BarChart` sizes its bars
as SVG geometry, never inline `style`, so a Content-Security-Policy needs no
`style-src-attr 'unsafe-inline'`.

`DataTable` badges (`{ text, badge }`) take the registry badge variants. Before
0.3.0 the console's copy used the mineral variants of the React `Badge`;
`primary` there is `default` here. For a record's state, a cell's `tone`
(`{ text, tone }`: `neutral`, `success`, `warning`, `info`, `accent`, `premium`)
is a status pill in a fixed status colour (`statusToneClasses` in
`@bundu/ui/ui/variants`); `tone` wins over `badge`.

### The product-dashboard shell

The app patterns make a full-width product dashboard, dense like a
console rather than roomy like a marketing page.

| Component                                    | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `AppShell.astro`                             | The whole viewport: a fixed 16.25rem sidebar (`workspace`, `search`, `nav` slots, a collapse toggle at the bottom) and a main column filling the rest (a thin top bar with `brand`, `actions`, `account`; the page; `footerLinks` / `footer`). No centred page container. Collapses to a 3.5rem icon rail (a real checkbox; `collapsed` and `persist` keep it across pages). Below 64rem the sidebar is an off-canvas drawer: the same element as a Popover API popover, so Escape and a click outside close it. `overlay` slot for a `CommandPalette` |
| `Header.astro`                               | The header every product opens with: the strip, the button that opens or collapses the sidebar, the mark and name, the product's sections, and one capsule of icons: search, the product's own action and profile (with its unread mark), in that order. Leave out the ones the site does not have. A site with a mark of its own puts it in the `logo` slot. Goes in `AppShell`'s `header` slot, in place of the top bar                                                                                                                              |
| `BottomNav.astro`                            | The floating menu at the foot of a phone or tablet page: up to five places in a pill, evenly shared, each with its icon and its name. A place with `aside: true` stands to the right as its own round button. Goes in `AppShell`'s `overlay` slot; hidden from `lg` unless `hideFrom` says otherwise. An item's own `current` marks it, for a page whose server fills that in                                                                                                                                                                          |
| `UpdatePrompt.astro`                         | Says that a new version is ready, with Update and Later. `size="compact"` is a one-row badge just above the phone menu. The page decides when: it sends `update-prompt:show` and hears `update-prompt:update` or `update-prompt:dismiss`                                                                                                                                                                                                                                                                                                               |
| `AccountPanel.astro`                         | Who is signed in, a slot for account actions, and a sign-out POST form, in a panel that the `Header`'s profile icon opens (`icons.profile.popovertarget`). Goes in `AppShell`'s `overlay` slot. `AccountMenu` is the same with a button of its own, for a page with no `Header`                                                                                                                                                                                                                                                                        |
| `TabNav.astro`                               | The views of one page as links, with a count where it helps. It finds the view shown from the page's address, query included; `current` overrides it                                                                                                                                                                                                                                                                                                                                                                                                   |
| `ProfilePage.astro`                          | A person's own Profile or Settings page inside `AppShell`: the `card` slot, the tab bar as links, then what the open tab holds. `section` shows one opened row in its place, with a way back                                                                                                                                                                                                                                                                                                                                                           |
| `ProfileCard.astro`                          | The top of that page: hexagons or the person's cover, photo or initials, name, one line and email. `view="settings"` is the shorter one. `photoHref` and `nameHref` draw the camera and the pencil; `signIn` and `failed` say so in words                                                                                                                                                                                                                                                                                                              |
| `ProfileTabs.astro`                          | The tab bar and page of `ProfilePage` on their own                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `SettingsGroup.astro`                        | A small title, a line about it, and a card for `SettingsRow` parts (`rows`) or a form                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `SettingsRow.astro`                          | One setting: label, what it is set to, and a `note` that says why it cannot be changed; `href` makes the whole row a link, otherwise the slot holds its control                                                                                                                                                                                                                                                                                                                                                                                        |
| `SideNav.astro`                              | `groups` under quiet labels (or 0.3's flat `items`), an icon per item, `badge` ("New"), nested items under a chevron disclosure (open when a child is current), the current item filled with a gold indicator. **Label only**: an item's `description` is a tooltip on hover and keyboard focus and its `aria-describedby`; in the collapsed rail the tooltip shows the label too                                                                                                                                                                      |
| `WorkspaceSwitcher.astro`                    | The product mark (`mark` slot) over the current workspace; a `<details>` list of workspaces and links, or a plain link home when there is nothing to switch to                                                                                                                                                                                                                                                                                                                                                                                         |
| `QuickSearch.astro` + `CommandPalette.astro` | The sidebar's search button with its ⌘K hint opens the palette (`popovertarget`): every nav item, grouped, as links, and with `action` a GET search form for the server                                                                                                                                                                                                                                                                                                                                                                                |
| `TopBarAction.astro`                         | An icon-and-label link or button for the top bar ("Ask AI", "Support"); icon only below `sm` with the label as its name                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `Toolbar.astro` + `ToolbarMenu.astro`        | A full-width GET search box joined to a button group; `ToolbarMenu` is a `<details>` list of links (a date range)                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `StatTiles.astro`                            | One bordered row of equal `StatTile`s with hairline dividers; `StatTile` gains `info`                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `InfoTip.astro`                              | A focusable info icon whose tooltip is its accessible description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `EmptyState.astro`                           | A bordered card: a heading, help text and actions; `StateMessage kind="empty"` uses it                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `BrandMark.astro`                            | The official Nyuchi mark (the bee) or Mukoko mark (`brand="mukoko"`, the honeycomb): the Mzizi registry's light/dark icon pair, scaled, never redrawn, with the lowercase serif wordmark and a muted suffix when asked; the right variant per theme by CSS                                                                                                                                                                                                                                                                                             |

`@bundu/ui/app/nav` (also from the root) holds the pure helpers: `groupNav` turns
flat one-line registrations (`group`, `parent`) into ordered, nested groups;
`currentHref` picks the longest matching href; `searchNav` / `matchesQuery`
match every word, case- and accent-insensitively.

**Density.** `Button`, `Input`, `FilterBar`, `DataTable`, `Pagination`,
`DetailPanel`, `FormLayout`, `PageHeader` and `StatTile` take the app density
(`appButtonVariants`, `appInputClasses` in `@bundu/ui/ui/variants`): 36px
controls, 14px text and ~40px table rows with a fine pointer; 44–48px targets
and 16px inputs on touch (`pointer-coarse:`). Headings inside `AppShell` use the
body sans. The marketing primitives are unchanged.

**Script.** Two components carry one small module each, and both work without
it: `AppShell` (it writes the collapse choice to the `persist` cookie and lets
Escape hide a tooltip) and `CommandPalette` (the ⌘K / Ctrl+K shortcut, live
filtering with the count announced, Enter and the arrow keys). A keyboard
shortcut and live filtering cannot be done in CSS. Astro bundles them as files,
so a `script-src 'self'` CSP works if the app does not inline small scripts
(set `vite.build.assetsInlineLimit: 0`).

```astro
---
import AppShell from "@bundu/ui/app/AppShell.astro";
import BrandMark from "@bundu/ui/app/BrandMark.astro";
import CommandPalette from "@bundu/ui/app/CommandPalette.astro";
import QuickSearch from "@bundu/ui/app/QuickSearch.astro";
import SideNav from "@bundu/ui/app/SideNav.astro";
import TopBarAction from "@bundu/ui/app/TopBarAction.astro";
import WorkspaceSwitcher from "@bundu/ui/app/WorkspaceSwitcher.astro";
import { groupNav } from "@bundu/ui/app/nav";

const groups = groupNav(
  [
    { href: "/", label: "Home", icon: "home" },
    { href: "/people", label: "People", icon: "users", group: "Identity & people", description: "Everyone in your organisation" },
    { href: "/keys", label: "API keys", group: "Developer", parent: "/dev" },
    { href: "/dev", label: "Developer", icon: "terminal", group: "Developer" },
  ],
  ["Identity & people", "Developer"],
);
---

<AppShell collapsed={Astro.cookies.get("sidebar")?.value === "collapsed"} persist="sidebar" footerLinks={[{ label: "Status", href: "https://status.example" }]}>
  <WorkspaceSwitcher slot="workspace" name="Nyuchi Africa" href="/"><BrandMark slot="mark" wordmark suffix="console" /></WorkspaceSwitcher>
  <QuickSearch slot="search" target="palette" />
  <SideNav slot="nav" groups={groups} />
  <TopBarAction slot="actions" label="Support" icon="help" href="/support" />
  <slot />
  <CommandPalette slot="overlay" id="palette" groups={groups} action="/search" />
</AppShell>
```

With the header and phone menu the other products have:

```astro
---
import AccountPanel from "@bundu/ui/app/AccountPanel.astro";
import AppShell from "@bundu/ui/app/AppShell.astro";
import BottomNav from "@bundu/ui/app/BottomNav.astro";
import Header from "@bundu/ui/app/Header.astro";
import SideNav from "@bundu/ui/app/SideNav.astro";
import TabNav from "@bundu/ui/app/TabNav.astro";

const items = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/people", label: "People", icon: "users" },
];
const icons = {
  search: { href: "/search" },
  action: { icon: "plus", label: "New project", href: "/new" },
  profile: { popovertarget: "account-panel", unread: 3 },
};
const collapsed = Astro.cookies.get("sidebar")?.value === "collapsed";
---

<AppShell persist="sidebar">
  <Header slot="header" brand="nyuchi" appName="Nyuchi Console" icons={icons} collapsed={collapsed} />
  <SideNav slot="nav" items={items} />
  <h1>People</h1>
  <TabNav
    label="People"
    tabs={[
      { label: "Everyone", href: "/people" },
      { label: "Invited", href: "/people?view=invited", count: 3 },
    ]}
  />
  <Fragment slot="overlay">
    <BottomNav items={items} />
    <AccountPanel name="Tendai Moyo" email="tendai@example.com" signOutAction="/auth/logout">
      <a href="/settings">Settings</a>
    </AccountPanel>
  </Fragment>
</AppShell>
```

`globals.css` carries their look (`styles/pattern/mzizi-shell.css`). A site that does not load
`globals.css` imports that file itself, outside any cascade layer. With a `Header`, `collapsed`
goes to the header, which draws the toggle.

`BottomNav` shares its pill evenly between the places it is given, so four or five need nothing but the list: use four, or
five when each is a main part of the site. A place that is not like the others, such as search or create, can stand
beside the pill instead:

```astro
<BottomNav items={[...items, { href: "/search", label: "Search", icon: "search", aside: true }]} />
```

A nav item with `exact: true` is the current one on its own page only: give it to a home such as
`/dashboard` that every other address starts with.

### A new version is ready

`UpdatePrompt` has a script of its own. It draws the prompt and says which
button was pressed. When to look for a new version, and what "Update" does, are the site's.

```astro
---
import UpdatePrompt from "@bundu/ui/app/UpdatePrompt.astro";
---

<UpdatePrompt id="site-update" size="compact" />
<script>
  const prompt = document.getElementById("site-update");
  // When the site finds a newer version:
  prompt?.dispatchEvent(new CustomEvent("update-prompt:show", { detail: { version: "2.4.0" } }));
  prompt?.addEventListener("update-prompt:update", () => location.reload());
</script>
```

Its script is a file of its own only when Vite does not inline it. A site whose
Content-Security-Policy allows no inline script sets `vite.build.assetsInlineLimit` to `0`.

### Profile and Settings pages

The same two pages as in the Mukoko apps, with no script. Their look is a file of its own, so
only these pages load it. Import it after `globals.css`.

```astro
---
import "@bundu/ui/styles/pattern/mzizi-profile.css";
import ProfileCard from "@bundu/ui/app/ProfileCard.astro";
import ProfilePage from "@bundu/ui/app/ProfilePage.astro";
import SettingsGroup from "@bundu/ui/app/SettingsGroup.astro";
import SettingsRow from "@bundu/ui/app/SettingsRow.astro";
---

<ProfilePage
  label="Settings"
  tabs={[
    { label: "General", href: "/settings" },
    { label: "Privacy", href: "/settings?tab=privacy" },
  ]}
>
  <ProfileCard slot="card" view="settings" name="Tendai Moyo" switchHref="/profile" />
  <SettingsGroup title="Email" rows>
    <SettingsRow label="Address" description="tendai@example.com" note="Set by your team" />
    <SettingsRow label="Delete your account" href="/settings/delete" tone="danger" />
  </SettingsGroup>
</ProfilePage>
```

The site draws only the open tab's groups: read the tab from the address.

## Discover patterns (the Mzizi Discover Standard)

One design for every public discover and browse page in the Mukoko family:
circles, news, events, weather, and the super-app on the web. Pure Astro, no
client JavaScript, no inline styles. Eleven components under
`@bundu/ui/discover/*`:

| Component         | What it is                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------ |
| `DiscoverShell`   | Skip link, mineral strip, header (brand, main nav, one action), `<main id="main">`, footer |
| `DiscoverMeta`    | `<head>` tags: title, robots, canonical, Open Graph, X card, JSON-LD                       |
| `DiscoverHero`    | Breadcrumbs, eyebrow, the one `<h1>`, lead, then the `search` and `actions` slots          |
| `DiscoverSearch`  | A GET search form, 48px on every pointer                                                   |
| `CategoryChips`   | A named nav of `CategoryChip` links that wraps                                             |
| `CategoryChip`    | One category link with a count; `current` marks it                                         |
| `DiscoverSection` | A named band: eyebrow, heading, description, "See all", content                            |
| `ResultGrid`      | Status line, cards, empty state and "load more"; layouts `grid`, `list`, `rail`            |
| `DiscoverCard`    | One card, variants `article`, `event`, `circle`, `place`, sharing one anatomy              |
| `LoadMore`        | Cursor pagination: one `rel="next"` link to `?cursor=…`                                    |
| `OpenInApp`       | The "Open in Mukoko" action: an https link and one line saying what happens                |

```astro
---
import DiscoverShell from "@bundu/ui/discover/DiscoverShell.astro";
import DiscoverHero from "@bundu/ui/discover/DiscoverHero.astro";
import DiscoverSearch from "@bundu/ui/discover/DiscoverSearch.astro";
import DiscoverSection from "@bundu/ui/discover/DiscoverSection.astro";
import ResultGrid from "@bundu/ui/discover/ResultGrid.astro";
import DiscoverCard from "@bundu/ui/discover/DiscoverCard.astro";
import LoadMore from "@bundu/ui/discover/LoadMore.astro";
---
<DiscoverShell homeLabel="Mukoko Circles, home" nav={[{ label: "All circles", href: "/circles" }]}>
  <span slot="brand">Mukoko Circles</span>
  <DiscoverHero size="home" eyebrow="Mukoko Circles" title="Find your people.">
    <DiscoverSearch slot="search" label="Search circles" />
  </DiscoverHero>
  <DiscoverSection id="featured" title="Circles worth joining" seeAllHref="/circles">
    <ResultGrid label="Featured circles" summary={`${circles.length} circles`}>
      {circles.map((c) => <DiscoverCard variant="circle" href={c.href} title={c.name} initial={c.name[0]} meta={[c.members]} />)}
      <LoadMore slot="more" href={next} label="More circles" />
    </ResultGrid>
  </DiscoverSection>
</DiscoverShell>
```

Tailwind must see the components' classes: add
`@source "../../node_modules/@bundu/ui/src";` (the path from your CSS file)
after the `@bundu/ui` imports.

**Server-filled shells.** Every Discover component also works when the page is
built once with `{{placeholders}}` and a server fills it (as circles.mukoko.com's
Rust Worker does): text props are plain strings, empty text hides itself, and
state switches (`ResultGrid state`, `LoadMore state`, `DiscoverCard badgeTone`,
`CategoryChip current`) are attributes styled by classes, so the template needs
no logic.

## Starlight docs shell (`@bundu/ui/starlight`)

The standard Mzizi shell and theme for [Astro Starlight](https://starlight.astro.build)
docs sites, so `docs.nyuchi.com` and `docs.bundu.org` share one header, sidebar, footer,
mobile menu and theme and differ only in their links and their mineral. A Starlight
plugin, five Astro components and two stylesheets; no UI framework and no runtime
dependency. It needs `@astrojs/starlight` 0.42 in the site.

```js
// astro.config.mjs
import starlight from "@astrojs/starlight";
import { starlightMziziShell } from "@bundu/ui/starlight";

starlight({
  title: "Bundu Docs",
  plugins: [
    starlightMziziShell({
      navLinks: [{ label: "Foundations", href: "/mzizi/foundations/" }],
      footerColumns: [
        {
          title: "Ecosystem",
          links: [{ label: "Website", href: "https://bundu.org", external: true }],
        },
      ],
      tagline: "I am because we are.",
      legal: "© 2026 Bundu Foundation",
      accent: "copper",
    }),
  ],
});
```

| Option          | Default                | Notes                                                                                                        |
| --------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| `navLinks`      | none                   | At most 6 `{ label, href, external? }`, shown in the header from 72rem.                                      |
| `footerColumns` | none                   | At most 4 `{ title, links[] }`, at most 8 links each.                                                        |
| `tagline`       | `I am because we are.` | Under the footer logo.                                                                                       |
| `legal`         | none                   | The legal line.                                                                                              |
| `accent`        | `--primary`            | A mineral: `cobalt`, `tanzanite`, `malachite`, `gold`, `terracotta`, `sodalite` or `copper`. Never a colour. |
| `theme`         | `true`                 | Map Starlight onto the tokens (`styles/tokens.css` + `starlight/theme.css`). `false` keeps the site's own.   |

What it registers: `Header` (sticky, 56px; the accent pill of round 44px buttons below
50rem; the search field, GitHub icon and theme select from 50rem), `Sidebar` (48px
items, a tinted accent active item), `PageFrame` (Starlight's frame, the vertical
seven-mineral strip down the left edge of the page (`MineralStrip`, as on every Bundu site)
and the full-width footer, a real `contentinfo` landmark) and a blank
`MobileMenuToggle` (the header carries the menu button, first in the tab order). The
header's search slot is whatever search the site uses: Starlight's Pagefind button or the
`nyuchi-docs-search` modal are styled the same. A site that overrides `PageFrame` keeps
its own and composes `@bundu/ui/starlight/PageFrame.astro` inside it.

Options are validated when the config loads: an unknown option, an unsafe `href`, a
duplicate, a size limit or an accent that is not a mineral fails the build naming it.
The theme mixes the accent mineral half and half with the foreground for text, which
measured 7:1 or more for links and the active sidebar item in both themes.

`src/starlight/` is authored in this package, not synced from the registry: it composes
Starlight's own components through Starlight's virtual modules, and the registry has no
Starlight target. `pnpm registry:check` exempts that directory by name.

## Component contracts

Every app and Discover component carries a contract, as everything built in Mzizi does. The
contracts are authored in the Mzizi registry
([`mzizi-dev/mzizi-registry`, `contracts/`](https://github.com/mzizi-dev/mzizi-registry/tree/main/contracts))
and shipped here, one JSON file per component:

```js
import contract from "@bundu/ui/contracts/app/side-nav.contract.json" with { type: "json" };
```

Each states the component's props and slots with types, its behaviour and named
states, accessibility (roles, keyboard, focus, ARIA), density for a fine and a
coarse pointer, theming (brand overlay tokens only; layout never varies by
brand), the no-JavaScript fallback and the responsive rules, plus a
`contract … end` block in the Mzizi language's clause grammar. The schema is
`@bundu/ui/contracts/schema/component-contract.schema.json`.

`src/app/contracts.test.ts` renders every component in every named state and
evaluates its contract: the clauses, the selector checks, the density table and
the brand-overlay rule. A clause the runner cannot evaluate fails, and so does
any inline `style` attribute (a page's CSP never needs
`style-src-attr 'unsafe-inline'`). `contracts/app/` is the **Mzizi Dashboard
Standard** and `contracts/discover/` the **Mzizi Discover Standard**
(docs.mzizi.dev).

**Upstream first.** A component an app needs that is not here, or a change to
one that is, comes here (and its contract to the registry) straight away. An
app keeps a local copy only while that PR is open, marked
`TODO(mzizi): <PR URL>`.

Do not edit `contracts/` here. Change the registry, then
`pnpm contracts:fetch` (or `pnpm contracts:check [ref]` to compare).

## Licence

[MIT](https://github.com/mzizi-dev/packages-npm/blob/main/LICENSE) © Nyuchi Africa (Pvt) Ltd.
