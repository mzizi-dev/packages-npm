# Changelog

All notable changes to the packages in this repository are recorded here:
[`@bundu/ui`](https://www.npmjs.com/package/@bundu/ui) (`packages/bundu-ui`) and
[`@bundu/server`](https://www.npmjs.com/package/@bundu/server) (`packages/bundu-server`) and
[`@bundu/identity`](https://www.npmjs.com/package/@bundu/identity) (`packages/bundu-identity`).
Each entry names the package it applies to. Older entries also name `@nyuchi/ui`, retired on 2026-10-24.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and all
follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). While a package
is below 1.0.0, a minor release may carry breaking changes; each one is marked
**Breaking** below.

Entries before 0.2.0 were backfilled on 2026-09-30 from the git history, the tags and
the npm registry.

From 2026-10-04 each package follows the org versioning policy
([nyuchi/.github#80](https://github.com/nyuchi/.github/issues/80)): a release is the next
minor above that package's highest version on npm, and a major is only released by hand.
Versions published before then are not renumbered.

## [Unreleased]

### Fixed — `@bundu/identity` keeps the spacing floor before its first release (2026-12-26, mzizi-registry#896)

- (@bundu/identity) `identityRef` moves to `2e7ba20` (4.68.0): the profile sheet has the same extra room as `@bundu/ui` 1.5.0.
  The version stays 0.1.0, which has not been on npm.

### Changed — `@bundu/identity` follows registry 4.65.0 before its first release (2026-12-25, mzizi-registry#866)

- (@bundu/identity) `identityRef` moves from `4b1a25d` (4.61.0) to `a4cc8f8` (4.65.0). The open tab, the "saved" line and
  the way back are at least 4.5:1 in every brand, and the sheet draws the settings groups and rows. `MINERAL_HEXAGONS`,
  the shape of the profile's band, is one of the rules now. The version stays 0.1.0, which has not been on npm.
- (repository) `tokensRef` moves to the same commit. No value in `styles/density.css` changes, so `@bundu/ui` keeps its
  version.

### Fixed (repository): the scripts that read the registry try again on a 5xx

- `fetch-canon`, `fetch-contracts` and `sync-registry` failed at once when GitHub answered 503, which turned a check
  red twice in a day. They now keep trying for a minute. A 404 or any other answer still fails at once.

## [@bundu/ui 1.7.0] - 2026-12-26

Built from mzizi-registry@05249f9 (4.70.0). No import changes.

### Changed — the phone menu holds five places evenly, and the header follows Bundu Family's (@bundu/ui, 2026-12-26, mzizi-registry#901)

- `app/BottomNav.astro`: up to five places share the pill equally, however many there are. Each is one button, 56px tall,
  that holds its icon and its name with room round both. A long name takes a little from the others.
- **A fifth place now stands in the pill.** A site that wants it outside, as the round button, sets `aside: true` on it.
- With larger text the other places show only their icon, evenly spread, and the current one keeps its name.
- `app/Header.astro`: plain icons on one capsule, with no circle behind each. The mark is 33px, and the name is 17px on a
  phone and 20px from 420px, on two lines before it is cut.
- `app/Header.astro` has a `logo` slot, for a site with a mark of its own. `icons.search`, `icons.action` and
  `icons.profile` can each be left out, so a site with no sign-in has no profile there.
- `AppShell` leaves 6.5625rem plus the safe area clear under a page, and `UpdatePrompt` stands 6.125rem up.
- Contracts `app/bottom-nav` 1.3.0 and `app/header` 1.1.0.
- (repository) `scripts/registry-ref.json` moves from `0b83772` to `05249f9`.

## [@bundu/ui 1.6.0] - 2026-12-26

Built from mzizi-registry@0b83772 (4.69.0). No import changes. A site that draws Markdown now sees `~~strikethrough~~` and bare `http://` / `https://` addresses as marks and links. A docs site on `@bundu/ui/starlight` has one strip of the seven minerals down the left edge of the page, in place of the two across its sidebar and footer.

### Added — strikethrough and bare autolinks in `@bundu/ui/markdown-parse` (@bundu/ui, 2026-12-26, mzizi-registry#898)

- (`@bundu/ui`) `markdown-parse` reads `~~strikethrough~~` as a typed `del` inline, and a bare `https://` or `http://` address as a link. Trailing sentence punctuation stays outside the address, a `)` stays when the URL itself holds a matching `(`, and every autolink still passes `safeLink` (scheme allow-list, host, no credentials). Code spans and fenced code keep the marks as text. `MarkdownRenderer` draws strikethrough as `<del>`. Rich text maps `<del>`, `<s>` and `<strike>` onto the same node.
- (repository) `scripts/registry-ref.json` moves from `2e7ba20` to `0b83772`. `pnpm registry:sync` wrote `src/markdown-parse.ts` from the registry; `MarkdownRenderer.astro` already matched. Contract `ui/markdown-renderer` is 1.3.0.

### Added — the Discover card can be a city's or a place's card (@bundu/ui, 2026-12-26, mzizi-registry#894)

- `DiscoverCard` takes `mediaPosition` (a photo across the top, or a small square on the right), a `credit` slot for who
  took the photo, a `facts` slot for facts with an icon, one to a line, and `as="div"` for a card that isn't in a list.
  A card that uses none of them draws as before. Contract `discover/discover-card` is 1.1.0.

### Fixed — an address that ends in a long run of brackets doesn't slow the parser (@bundu/ui, 2026-12-26, mzizi-registry#899)

- `markdown-parse` counts the brackets once, so 40,000 of them take milliseconds, not over a second. Found before this
  version was published.

### Changed — the docs shell draws one vertical mineral strip (@bundu/ui, 2026-12-26, #170)

`@bundu/ui/starlight` now mounts the registry's `MineralStrip` once, in `PageFrame`: a 6px vertical bar of the seven minerals fixed to the left edge of the page, as on bundu.org and every other Bundu site. The horizontal strips across the top of the sidebar and the top of the footer are gone, with the `.mzizi-strip` and `.mzizi-strip--footer` classes and the `--mzizi-strip` custom property. A site that styled those names itself has nothing to style now. Starlight docs sites (docs.bundu.org, docs.nyuchi.com) change look on their next `@bundu/ui` update; nothing else changes.

## [@bundu/ui 1.5.0] - 2026-12-26

Built from mzizi-registry@2e7ba20 (4.68.0). Nothing is removed and no import changes. A site that uses `ProfilePage` or
`UpdatePrompt` sees a little more room in them.

### Fixed — Profile, Settings and the update prompt keep the spacing floor (@bundu/ui, 2026-12-26, mzizi-registry#896)

- `styles/pattern/mzizi-profile.css`: the titles and descriptions of a group or an open section start 14px in, in line
  with the words in the cards under them. A row's label and its description are 7px apart, and so are the lines on the
  profile card. The theme choice has 14px round it.
- `styles/pattern/mzizi-shell.css`: the update prompt's buttons have at least 14px beside their words.
- Both sheets pass `mz floor`. A line that is under the floor on purpose, such as a photo over its band, says why.

## [@bundu/ui 1.4.0] - 2026-12-26

Built from mzizi-registry@aa92f08 (4.66.0). Nothing is removed, no import changes, and a site that passes no `current` on an item sees no difference.

### Added — the phone menu takes each item's own current (@bundu/ui, 2026-12-26, mzizi-registry#889)

- `app/BottomNav.astro`: an item may carry `current`, as `DiscoverShell`'s links do. True or `"page"` marks it as the
  current page, false leaves it unmarked, and any other string is written as it is. A page built once as a shell, whose
  server fills in the current place, can now use the menu itself. The type is `BottomNavItem`.

## [@bundu/ui 1.3.0] - 2026-12-25

Built from mzizi-registry@a4cc8f8 (4.65.0). Nothing is removed and no import changes. A site that uses `BottomNav` sees its phone
menu drawn anew.

### Changed — the phone menu holds four places, and a fifth stands beside it (@bundu/ui, 2026-12-25, mzizi-registry#866)

- `app/BottomNav.astro`: up to four places in the pill, and a fifth as its own round button to the pill's right, with
  its icon only and its name kept for a screen reader. The first four items are the pill's, so put the one that can
  stand alone last.
- The current place fills its slot, icons are 24px and names 12px.
- The menu stands on a solid strip in the page's own colour. No page text shows behind it, beside it or between its parts.
- `AppShell` leaves 6rem plus the safe area clear under a page.

### Added — the update prompt for Astro (@bundu/ui, 2026-12-25, mzizi-registry#859)

- `app/UpdatePrompt.astro` tells people that a new version is ready, as a card or as a one-row badge
  (`size="compact"`), with the same words and look as the React build. The page opens it with an `update-prompt:show`
  event, and hears `update-prompt:update` or `update-prompt:dismiss`.
- It stands above `BottomNav` where the menu is shown.
- Contract `app/update-prompt` 1.0.0.

## [@bundu/ui 1.2.0] - 2026-12-25

Built from mzizi-registry@05b2af2. Nothing is removed and no import changes. A site that updates and does not use the new pages sees one small thing:
the open tab's words in `TabNav` are slightly darker in light mode, and lighter in dark mode.

### Added — the Profile and Settings pages (@bundu/ui, 2026-12-25, mzizi-registry#866)

- `app/ProfilePage.astro`, `app/ProfileCard.astro` and `app/ProfileTabs.astro`: the same two pages as in the Mukoko
  apps. Tabs are links with their own address, and the camera and the pencil lead to a form, so no script is needed.
- `app/SettingsGroup.astro` and `app/SettingsRow.astro`: a titled group, and one setting with its value, its control or
  a page of its own. A row's `note` says in words why a setting cannot be changed.
- `styles/pattern/mzizi-profile.css` is their look. A site imports it on those pages; `globals.css` does not carry it.
- `tokens.css` has `--font-family-serif` and seven `--mineral-<name>-light`, which that file reads.

### Fixed — the open tab in Bundu's copper (@bundu/ui, 2026-12-25, mzizi-registry#866)

- `TabNav`: with `brand-bundu.css` the open tab's words were 3.99:1 on the page. They are at least 4.5:1 in every brand.

## [@bundu/ui 1.1.0] - 2026-12-25

Built from mzizi-registry@fac727b. No import changes and none is removed. What a site sees when it updates: buttons, form
fields and the quick search are pills, where some had 7px corners.

### Added — an account panel and tabs that are links (@bundu/ui, 2026-12-25, mzizi-registry#866)

- `app/AccountPanel.astro`: who is signed in, the site's own actions and sign-out, in a panel that the `Header`'s
  profile icon opens. `AccountMenu` draws its own button, so it could not.
- `app/TabNav.astro`: the views of one page as links, with the look of the Profile and Settings tabs. It finds the view
  shown from the page's address; `currentView` is that rule as a function.
- A nav item can be `exact`, for a home such as `/dashboard` that every other address starts with.

### Changed — buttons, `FilterBar` fields and `QuickSearch` are pills (@bundu/ui, 2026-12-25, mzizi-registry#866)

- They now match `Input` and `Select`, which 1.0.0 made round. Heights and touch targets are the same; a button has a
  little more room beside its words.

### Fixed — what the Nyuchi Console found in 1.0.0 (@bundu/ui, 2026-12-25, mzizi-registry#866)

- `BottomNav`: five longer names, such as "Developer" and "Licences", were cut short at 320px.
- `SideNav`, `Header` and `BottomNav`: a link to a part of a page, such as `/#who`, was marked as the current page.
- `QuickSearch` is named by the words it shows, and keeps that name in the collapsed sidebar.

### Changed (docs): `@bundu/ui` is described as what it is now

- (@bundu/ui) The npm description, README and BUILDING.md no longer call the package "the marketing UI kit": it serves
  the ecosystem's websites, consoles and apps. BUILDING.md also says that the components are synced from the Mzizi
  registry; it used to say the package never ships them. npm shows the new text from this version.
- (repository) The private workspace is named `@bundu/packages` (it was `@nyuchi/packages-ui`), and the README and this
  file's introduction no longer name the `@nyuchi` packages as current. Nothing imports the workspace name.

## [@bundu/ui 1.0.0] - 2026-12-25

The first major version, approved by the owner on 2026-12-25. Built from mzizi-registry@983c73f. A site stays as it is
until it moves its `@bundu/ui` range to `^1.0.0`. What it then sees: darker grey text, rounder form fields, and gold
where a page draws `--brand-accent` without setting its own. `@bundu/server` is unchanged.

### Added — the header, sidebar look and phone menu for Astro (@bundu/ui, 2026-12-25, mzizi-registry#866)

- `app/Header.astro` and `app/BottomNav.astro`, and a `header` slot on `AppShell` that takes the header in place of the
  top bar. An `AppShell` with no `header` looks as it did.
- `BrandMark` draws the Bundu Foundation and Bundu Family marks, and `Icon` has the icons added since 0.23.0.

### Changed — darker grey text (**Breaking**, @bundu/ui, 2026-12-25, mzizi-registry#866)

- `--muted-foreground` is the registry's secondary text colour: `#504f4e` (was `#5d5c57`), and `#ccccca` in dark (was
  `#a8a6a0`). It now clears 7:1 on the page, card and dark muted surfaces. Every site changes a little when it updates.
- Text fields and selects are fully rounded and a textarea has 17px corners, as in the registry. They had 14px
  corners. `ref` moves to the registry commit that holds the header, and this came with it.

### Fixed — the README says an app must load the fonts itself (@bundu/ui, 2026-12-24, mzizi-registry#866)

- `@bundu/ui` names Noto Sans, Noto Serif and JetBrains Mono and ships no font files, which the README did not say. It
  now does, with the link to add. No code changed.

### Changed — the brand snapshot follows brand v4.2.0 (@bundu/ui, 2026-12-24, mzizi-registry#866)

- Bundu Family joins the ecosystem list. `--brand-accent` is gold (`#7a5c00`, `#ffd740` in dark) where a product sets no
  accent of its own; it was tanzanite. A page inside a brand circle (`brand-circles.css`) keeps its own. No version of
  `@bundu/ui` is released by this: whoever releases the next one checks the products that do not set `--brand-accent`.

## [@bundu/identity 0.1.0] - 2026-12-24

Built from mzizi-registry@a4cc8f8 (4.65.0). `@bundu/ui` and `@bundu/server` are unchanged.

### Added — a person's own Profile and Settings pages as one package (@bundu/identity, 2026-12-24, mzizi-registry#866)

- The profile card (with its signed-out state), the tabs, and the parts inside them: interests, activities, appearance,
  devices, organizations, addresses, the list of apps and the welcome step. An app that takes them gets the same pages
  as every other Bundu app, and changes only its colour, its mark and its own tab.
- `@bundu/identity/rules` holds the rules with no React, so a server gives the same answer as the screens: the one name
  every app shows, who can see a profile (a child's is never public), and which activities to offer.
- It holds no sign-in and stores nothing. The app passes a person's details in and is told what they changed.
- The files come from the registry at a commit of their own, `identityRef` in `scripts/registry-ref.json`.

## [@bundu/ui 0.23.0] - 2026-12-23

### Added — bigger website headings behind `data-mzizi-headings="site"` (@bundu/ui, 2026-12-23, mzizi-registry#838)

- The owner (2026-12-22): "Headings need to be a bit bigger outdoor readable", and on 2026-12-23: "Sites only". A page
  with `data-mzizi-headings="site"` on `<html>` (or any element) takes the registry's website headings: on a phone
  display 39, display-sm 35, h1 35, h2 30, h3 27, h4 24, h5 21, h6 17px; from a tablet up display 57, display-sm 48,
  h1 48, h2 36, h3 30, h4 24, h5 21px. All on the Bundu Order, and none smaller than 0.22.0 drew, so a wordmark set
  in h4 or h5 keeps its size.
- `styles/density.css` carries the scope as `--fs-site-*`, and `styles/theme.css` and `tailwind-preset.mjs` read
  `var(--fs-site-*, …)` before today's sizes. An app without the attribute draws exactly what 0.22.0 drew.
- Also from the registry: the icon in a button is 17px, and the semantic icon set gains new names.
- Also from the registry: brand names in the `brand-mark`, `workspace-switcher` and `discover-shell` contract examples
  take a capital (`Mukoko Circles`, `Nyuchi console`), as does the `DiscoverShell` doc comment.

### Fixed

- **`@bundu/ui`:** the README's Discover example names the brand `Mukoko Circles` (was `mukoko circles`) in its brand slot and home label, as every brand wordmark takes an initial capital (owner, 2026-11-23; mzizi-dev/mzizi-registry#862). The package itself is unchanged.

## [@bundu/ui 0.22.0] - 2026-12-22

The fix was cut as 0.21.1, which the org's versioning policy does not allow on `main` (a release there is the next
minor), so it ships as 0.22.0. 0.21.1 was never published.

### Fixed — `max-w-xl`, `max-w-2xl` and the other container widths are wide again (@bundu/ui, 2026-12-22, mzizi-registry#838)

- 0.21.0 registered the ladder rungs `xs`, `sm`, `md`, `lg`, `xl` and `2xl` to `6xl` as `--spacing-*`. Tailwind v4 reads
  `max-w-xl`, `w-md` and the like from `--spacing-*` before `--container-*`, so a `max-w-xl` box drew at 35px and text
  ran one word to a line. Those rungs stay `--space-*` values and are no longer registered as utilities; `xxs`,
  `xs-plus`, `sm-plus`, `base`, `base-plus`, `xl-plus`, `2xl-plus`, the page margins and the numeric steps still are.
  A test keeps `--spacing-xl` out.

## [@bundu/ui 0.21.0] - 2026-12-22

Built from mzizi-registry@9d4d0ae (Bundu Order stages two and three, and the switch fix).

### Changed — the whole spacing ladder and Tailwind's spacing steps on the Bundu Order (@bundu/ui, 2026-12-22, mzizi-registry#838)

- `styles/density.css` now carries the registry's 17-rung ladder, `--space-xxs` to `--space-6xl` (2 to 133px), as
  `--spacing-*` utilities (`p-base`, `gap-xl-plus`, ...), so a site can read them instead of deriving them. Do not use
  0.21.0: see 0.22.0.
- It also carries the registry's named Tailwind steps, so `p-4` is 17px, `p-2` 9px, `p-8` 33px and so on, each on the
  Order, and `--spacing-control-xl`.
- The preset's `sm-plus`, `base-plus` and `xl-plus` move from 10, 20 and 40px to the registry's 11, 21 and 42px.
- Synced components pick up the registry's stage three sizes and the default Switch's 19px track.
- The canon snapshot and `tokens.json` follow the live canon's smallest radius, 4 to 5px (stage one of the Order).

## [@bundu/ui 0.20.0] - 2026-12-22

Releases `@bundu/ui` 0.20.0, the next minor above 0.19.0, and moves the registry pin (`ref` and `tokensRef`) from `425ae39` to `8b86b52` (mzizi-registry `main`, 22 Dec, with mzizi-registry#837, #840, #842, #845 and #846). It brings the Bundu Order to the control sizes and page margins (mzizi-registry#838).

### Changed — touch controls 42px, fields 45px, large 49px, extra large 56px (@bundu/ui, 2026-12-22, mzizi-registry#842, #845, #846)

The owner (2026-12-22): "49 is lowered to 42 49 is only for hero buttons or CTA" and "42, 45, 49 and 56 these are the variables". On touch `h-control`, `h-control-sm` and `size-control-icon` draw at 42px (were 49), `h-field` at 45px (was 49), `h-control-lg` at 49px (was 56), and the new `h-control-xl` at 56px, which no component uses by default. On a desktop the sizes are 28 / 33 / 36 / 42 / 49 (large was 41). The hit region stays 45px on touch: `styles/density.css`'s hit-area rule now also covers `[data-slot="button"]`, the button variants carry `hit-area`, and `styles/globals.css` gives `.btn-primary`, `.btn-secondary`, `.btn-outline` and `.btn-ghost` the same pseudo-element. `Hero.astro` and `discover/OpenInApp.astro` keep their calls to action at 49px on touch. **Visible:** buttons, inputs and selects on phones are 4 to 7px shorter.

### Added — page-margin tokens 35px and 42px (@bundu/ui, 2026-12-22, mzizi-registry#837)

`styles/density.css` carries `--space-page-x-lg` (35px) and `--space-page-x-xl` (42px) beside `--space-page-x` (17px) and `--space-page-x-wide` (28px), with `px-page-x-lg` and `px-page-x-xl` utilities: the page-margin scale 17 / 28 / 35 / 42 (owner: "Use from 17-42 all option are variables"). `scripts/registry-density.mjs` keeps the two new layers.

### Changed — canon snapshot: Nyuchi's ecosystem link on the www host (@bundu/ui, 2026-12-22)

`snapshot matches live canon` failed because `/v1/brand` now gives `https://www.nyuchi.com` for the Nyuchi pillar. `tokens/canon.snapshot.json` carries that value; no token value changes. Edited to match the parity check's reported value because `api.mzizi.dev` was not reachable from the session that made this release; the next `pnpm canon:fetch` writes the same thing.

### Changed — Mzizi's own icons (@bundu/ui, 2026-12-22, mzizi-registry#840)

`src/icons.ts` follows the registry's icon set: Mzizi's own soft, rounded drawings, with the glyphs that were missing added. `vite.config.ts` leaves the synced file unformatted, like the other registry copies, until the registry wraps one long path line.

## [@bundu/ui 0.19.0] - 2026-12-22

Releases `@bundu/ui` 0.19.0, the next minor above 0.18.0, and moves the registry pin for the components, contracts and the Bundu floor (`ref` and `tokensRef`) from `962b2b1` and `4b488a2` (registry v4.45.0, 19 Nov) to `425ae39` (registry `main`, 22 Dec, with mzizi-registry#830). It fixes desktop layouts that the hit-region token broke (mzizi-registry#829).

### Fixed — button padding and the discover shell's keyboard keys on the layer tokens (@bundu/ui, 2026-12-22, mzizi-registry#830)

`styles/pattern/mzizi-theme.css` (the `Button.astro` look) pads and gaps the button with `--space-control-x`, `--space-control-gap` and their dense steps instead of raw rem (default 17px, sm 12px, lg 17px). `DiscoverShell.astro`'s keyboard-help keys inset with `px-pill-x` (9px) instead of the 17px page edge, which left wide gaps in the footer sentence on verify.mukoko.com. `icons.ts` picks up the soft, rounded box glyphs (mzizi-registry#795).

### Fixed — `.btn-*` pills drawn at the control height on a desktop (@bundu/ui, 2026-12-22, mzizi-registry#829)

`.btn-primary`, `.btn-secondary`, `.btn-outline` and `.btn-ghost` were `h-touch-min`, the hit-region floor, which the desktop density block lowers to 24px. On a desktop they drew about 20 to 24px tall (nyuchi.com's Get started, bundu.org's Subscribe). They are now `h-control` (49px on touch, 36px on a desktop, never under 28px) with the control layer's inset and icon gap (`px-control-x`, `gap-control-gap`), the same as `Button.astro`. A test holds them to 28px or more at the desktop layer.

### Changed — canon snapshot refreshed to brand v4.0.31 (@bundu/ui, 2026-11-28)

`tokens/canon.snapshot.json` follows the live canon again, so `snapshot matches live canon` passes. The ecosystem copy now writes Mukoko, Nyuchi and Shamwari with a capital and calls Shamwari open-weight AI. The generated `brand-shamwari.css` header comment follows. No token value changes.

## [@bundu/ui 0.18.0] - 2026-12-12

Releases `@bundu/ui` 0.18.0, the next minor above 0.17.0, and moves the registry pin for the components and contracts from `a64e57f` (registry v4.29.0, 11 Nov) to `962b2b1` (registry `main`, 13 Dec, with mzizi-registry#789 and the wordmark fix in mzizi-registry#793). This is the coordinated pin move that 0.16.0 deferred. It ships the page helpers the Bundu marketing sites need to leave their workspace packages (bundu-labs/marketing#322).

### Added

- `@bundu/ui` `HeadMeta.astro` (contract `site/head-meta`): the canonical link, feed links, title, description, robots, Open Graph, Twitter and article tags, and Organization, WebSite and per-page JSON-LD, with site-wide values in a `brand` prop.
- `@bundu/ui` `@bundu/ui/seo`: `breadcrumb`, `faqPage` and `articleLd` JSON-LD builders (registry `site-seo`).
- `@bundu/ui` `@bundu/ui/reading-time`: `countWords` and `readingTimeMinutes` (registry `reading-time`).
- `@bundu/ui` `DeviceCode.astro`, with `@bundu/ui/device-code-format` and `@bundu/ui/qr-code`. The registry's `ui/device-code` contract already named it as a `@bundu/ui` export, and `contracts:check` brings that contract in at this pin.
- `@bundu/ui` `styles/pattern/floor.css` and `styles/pattern/mzizi-theme.css`, synced from the registry and imported by `styles/globals.css` into the components layer, plus `--r-full` (9999px), which the button theme reads.

### Fixed

- `@bundu/ui` Wordmarks take an initial capital, following the owner's ruling of 2026-11-23 (mzizi-registry#752). `BrandMark` writes Nyuchi, Mukoko and Kweli and no longer adds a `lowercase` class (synced from mzizi-registry#793, issue mzizi-registry#792), and the Starlight theme shows a site title as the site writes it, so "Nyuchi Events" no longer shows as "nyuchi events" (#168). `BUILDING.md` says the same.

### Changed

- **Breaking** `@bundu/ui` `Button.astro` is now unstyled upstream (mzizi-registry#708): it emits `data-slot`, `data-variant`, `data-size` and `data-state`, and sets no class of its own. The two pattern stylesheets draw the same pill, variants and heights, so a site that imports `styles/globals.css` sees no change; a site that loads only `tokens.css` must also import the pattern stylesheets. `class` is now passed through as-is, not merged with `cn()`.
- `@bundu/ui` The registry's floor fixes arrive in the components: the literal `pointer-coarse:h-11` and `min-h-11` heights that 0.16.0 listed are replaced by the size roles (`h-control-sm`, `h-control-lg`), and the other synced components and the contract runner follow the registry.
- (repository) `scripts/sync-registry.mjs` syncs the two pattern stylesheets. `vite.config.ts` leaves them and `device-code-format.ts` and `qr-code.ts` unformatted, because they are held byte for byte.

## [@bundu/server 0.2.0] - 2026-12-14

Releases `@bundu/server` 0.2.0, the next minor above 0.1.0 on npm. It adds the
shared code the bundu.org, nyuchi.com and mukoko.com sites kept as workspace
packages in bundu-labs/marketing, so each site can move to its own repo
(bundu-labs/marketing#322). These modules carry brand data, so they live in
this package and are not synced from mzizi-registry, whose components stay
brand-free. Nothing existing changes. The release first prepared as 0.2.0 on
8 Dec never reached npm, so its `problem` and `m2m` helpers ship here too
(below). This was briefly numbered 0.3.0, which the versioning policy refused
because npm's highest version is 0.1.0.

### Added

- `@bundu/server/domains`: the canonical origins (`DOMAINS`, `url()`) and
  the ecosystem roster (`ECOSYSTEM`, `PILLARS`, `INITIATIVES`,
  `FOUNDATION_PROJECTS`, `ecosystemMember`, `isExternalFrom`). Moved from
  `@bundu-labs/domains`.
- `@bundu/server/csp`: `CSP_HEADER_VALUE`, the marketing sites'
  Content-Security-Policy, for each site's `sync-csp` script to write into
  `vercel.json`. Moved from `@bundu-labs/csp`.
- `@bundu/server/sentry`: `makeClientConfig` and `makeServerConfig`, Sentry
  options with 10% tracing, no Session Replay and no default PII, plus the
  shared `SENTRY_DSN`. Imports no SDK. Moved from `@bundu-labs/sentry-config`.
- `@bundu/server/sanity-blog`: GROQ queries and types for the shared Sanity
  blog schema. The queries take any client with a `fetch` method
  (`SanityFetchClient`), so the package still imports nothing from Sanity.
  Moved from `@bundu-labs/sanity-blog`.

### First prepared on 2026-12-08

Releases `@bundu/server` 0.2.0, the next minor above 0.1.0. It adds the two
helpers every Nyuchi and Mukoko server was copying by hand: problem
responses and WorkOS machine-token checks. Nothing existing changes.

#### Added

- `@bundu/server/problem`: `problem(status, title, detail, options)`
  returns an RFC 9457 `application/problem+json` response, and
  `problemBody` returns the JSON alone. Extension members and extra
  headers (`Retry-After`, `WWW-Authenticate`) are options. A status outside
  400-599 throws.
- `@bundu/server/m2m`: `createM2MVerifier()` verifies a WorkOS M2M
  (client_credentials) bearer token with Web Crypto alone, with no `jose`
  dependency. It accepts RS256 only and checks the issuer exactly, the
  audience against the configured client ids, `exp` and `nbf` with leeway,
  and the optional `org_id` allowlist. The signing keys are cached; an
  unknown key id triggers one rate-limited refetch, and an unreachable JWKS
  refuses rather than accepts. Cached keys keep working through a failed
  refresh for up to 24 hours, and a failed fetch is not retried for 30
  seconds, so an outage is neither turned into an auth outage nor amplified
  by traffic. A key or configuration failure is a 503, not a 401. Tokens
  with a `crit` header are refused. `m2mConfig(env)` reads
  `WORKOS_AUTHKIT_DOMAIN`, `WORKOS_M2M_CLIENT_ID` and
  `WORKOS_ALLOWED_ORG_IDS`, returning null when unusable so the server
  answers 503. `m2mDenied(result)` is the matching problem response: 401
  or 403 with a bearer challenge, 503 with `Retry-After`. `authkitOrigin` parses the domain setting.

#### Tests

- `src/m2m.test.ts` signs real RS256 tokens with generated keys against a
  stubbed JWKS. It covers a good token and the cache, aud arrays, leeway,
  each refusal (forged signature, wrong issuer or audience, expired, not
  yet valid, no expiry, `alg: none`, HS256, unknown kid, malformed), the
  org allowlist, key rotation with the refetch cooldown, an unreachable
  JWKS, and the bearer header. It also covers `problem` and `m2mDenied`.

## [@bundu/ui 0.17.0] - 2026-11-20

No issue: owner ruling 2026-11-20 (the Bundu floor is the rule; minors only).

### Fixed

- `@bundu/ui` The Starlight shell (`@bundu/ui/starlight/shell.css`, used by docs.nyuchi.com and docs.bundu.org) meets the Bundu floor: header icon buttons and the search field are 45px (`--mzizi-target`, was 44px), sidebar items and footer links are 49px (`--mzizi-target-lg`, was 48px), the gap between controls is 9px (`--mzizi-gap`, was 7px), and the page edge is 21px (`--mzizi-pad-x`, was 20px). The shell draws these on every pointer, so a control is never drawn under 28px on a desktop.
- `@bundu/ui` DiscoverBreadcrumb's links and current-page item draw at least 45px on touch and 28px on a desktop (were 44px and 24px), through a local rule in `styles/globals.css`, until the registry's breadcrumb meets the floor.

## [@bundu/ui 0.16.0] - 2026-11-20

Releases `@bundu/ui` 0.16.0, the next minor above 0.15.0. The Bundu floor and the spacing layers now come from mzizi-registry 4.45.0 (owner rulings 2026-11-19): the floor tokens move, the components do not. The components, contracts and exports stay at registry 4.29.0 until the coordinated major, so a consumer's buttons and inputs look the same. Nothing is removed.

### Changed

- `@bundu/ui` The hit region is 45px on touch and 24px on a desktop (fine pointer with hover, 64rem and up), with a desktop drawn minimum of 28px (was 49px and 28px). `--target-floor`, `--touch-target-lg` and the size roles follow in `styles/density.css`. `--touch-target` is 45px and `--touch-target-sm` is 41px in `styles/tokens.css` and `tokens.json` (was 49px and 40px).
- `@bundu/ui` Control heights on a desktop are 33px for `sm`, dense and field-sm, and 41px for `lg` and `touch-target-sm` (was 32px and 40px). Touch heights (49px default and field, 56px `lg`) are unchanged: they are component heights, not the floor.
- `@bundu/ui` The spacing layers from registry 4.45.0 are in `styles/density.css` as `--spacing-*` and `--space-*` tokens, each with its dense step (page edge 17, container 28/21, card 21/14, card gap 14/7, control inset 17/12, control gap 9/7, between controls 9/9, chip 12/9, pill 9/5, pill gap 5/3, label gap 7/5, section 49/28). The base-layer floors apply the dense step of each layer. The fallback floors for a component with no known layer stay 14px inset and 7px gap, never weaker.
- (repository) `scripts/registry-ref.json` gains `tokensRef` (mzizi-registry v4.45.0, `4b488a2`). `ref` (the components and contracts, `a64e57f`) is unchanged. `scripts/sync-registry.mjs` derives `styles/density.css` from `tokensRef` (default `ref`), with a `--tokens-from` option for a local checkout. `scripts/registry-density.mjs` reads the v4.45.0 layout, including the spacing layers and the 45px and 24px hit region.
- (repository) `scripts/generate-tokens.mjs` sets the touch values to 45px and 41px.

### Tests

- (`@bundu/ui`, test) `src/styles.test.ts` asserts the 45px touch and 24px desktop hit region, the 45px floor for `btn-*` and `min-h-touch-min`, and the base-layer rules by their layer's dense floor. A new block pins the dense steps and the 33px and 41px heights. Assertions are moved to the floor values only; none is loosened or skipped.

### Known, left for the coordinated major

- The components still set some literal heights that sit under the new floor, because they are built from registry 4.29.0: `pointer-coarse:h-11` and `min-h-11` (44px on touch) in `src/ui/variants.ts` and `src/AddressSelector.astro`. They are fixed upstream in mzizi-registry and arrive with the components' pin move. Until then they keep the 44px touch height.

## [@bundu/ui 0.15.0] - 2026-11-17

Releases `@bundu/ui` 0.15.0, the next minor above 0.14.0. It adds `@bundu/ui/starlight`, the one Mzizi shell and theme for the Starlight docs sites, so docs.nyuchi.com and docs.bundu.org can share a header, sidebar, footer and theme. Nothing existing changes.

### Added

- `@bundu/ui` New subpath `@bundu/ui/starlight`: the standard Mzizi shell and theme for Astro Starlight docs sites, so `docs.nyuchi.com` and `docs.bundu.org` share one header, sidebar, footer and theme (owner, 2026-11-17: "It all should be bundled into the Bundu/ui package"). `starlightMziziShell({ navLinks, footerColumns, tagline, legal, accent, theme })` registers `Header`, `Sidebar`, `PageFrame` (Starlight's frame plus a full-width footer) and a blank `MobileMenuToggle`, and adds `styles/tokens.css`, `starlight/theme.css` and `starlight/shell.css` before the site's own CSS. `accent` names a mineral (`cobalt` to `copper`) and points the accent at that mineral's `--color-*` tokens; without it the accent follows `--primary`, so a `brand-*.css` overlay works too. The theme maps Starlight's accent, neutrals, fonts and radii onto the tokens with no literal colour; accent text measured 7:1 or more in both themes (copper: links 8.32 light, 14.19 dark; active sidebar item 8.15 light, 7.15 dark). The header styles both Starlight's Pagefind button and the `nyuchi-docs-search` trigger. Moved from nyuchi-docs' private `@nyuchi/nyuchi-docs-shell` (nyuchi/nyuchi-docs#137, #133); changes from it: the `accent` option takes a mineral name instead of a `var(--…)` reference, a `theme` option and stylesheet are new, and the header's active-link test is `isCurrentHref` from `@bundu/ui/app/nav`. Needs `@astrojs/starlight` 0.42 in the site; it is not declared as a peer, so the lockfile and other consumers are unchanged. Tests: `src/starlight/starlight.test.ts` (28).
- (repository) `scripts/sync-registry.mjs` exempts `packages/bundu-ui/src/starlight/` from the "unmapped `.astro`" check, by name and with the reason: the Starlight shell composes Starlight's virtual modules and the registry has no Starlight target to build it from.

### Changed

- (repository) `AGENTS.md` state the owner's release rule: the owner approves major releases only; minor and patch releases (the `staging` → `main` release PR, its tag and the sync-back into `staging`) and merges of green PRs that have passed review are done by agents following the repo's playbook, without asking the owner (owner, 2026-11-02). The "Releases" bullet and the progress-report line (report ticks never publish, release, merge or deploy without the owner's approval) now state it. Merge method, the merge gate, auto-merge and the changelog rules are unchanged. Nothing served or published changes. Refs [mzizi-dev/mzizi-registry#661](https://github.com/mzizi-dev/mzizi-registry/issues/661).
- (repository) `scripts/registry-ref.json` moves from `f673a91` (registry v4.28.0) to `a64e57f` (registry v4.29.0, the commit `api.mzizi.dev` is pinned to). The synced sources and contracts are unchanged (`registry:check` and `contracts:check` pass); only the commit recorded in `packages/bundu-ui/styles/density.css` moves. No package version change, so nothing is published for it.

### Fixed

- (@bundu/ui, test) The starlight colour test strips comments until none are left, so a removal cannot reveal a new match; CodeQL flagged the single pass as incomplete multi-character sanitization (#143). Test only.
- (repository) The release job waits about five minutes for npm to list a version before it gives up on the tag step, up from about fifty seconds (14 tries, the sleep growing from 5s to a 30s cap). After `@bundu/ui` 0.14.0 the GitHub release step ran before npm listed the version and was skipped; a rerun fixed it. `release-publish.mjs` still checks once and is unchanged.

### Security

- (@bundu/ui, dev) The `astro` devDependency floor moves from `>=7.4.5` to `>=7.4.12` (locked 7.4.5 to 7.4.12), clearing a moderate advisory: the `@astrojs/node` image endpoint could read files from a case-variant sibling of the output directory on case-sensitive filesystems (GHSA-r3h5-4585-7x3w, affects 5.14.3 to 7.4.6). astro is used only to build and test the `.astro` components; it is not a runtime dependency of the published package, so no version is bumped and nothing is published for it. `pnpm audit --audit-level=moderate` reports no known vulnerabilities.

## [@bundu/ui 0.14.0] - 2026-11-11

Releases `@bundu/ui` 0.14.0, the next minor above 0.13.0. The package's exports are unchanged. Its fifteen React primitives (`@bundu/ui/ui/*`) are now built from the registry rather than written by hand, so a change to one is made upstream and synced; three of them pick up the registry's spacing-floor fixes (`TabsList` gap 8px, `Select` height `h-field`, a floor-exception comment on `Switch`).

### Changed

- `@bundu/ui` The fifteen React primitives (`src/ui/`: alert, avatar, badge, button, card, checkbox, input, label, select, separator, skeleton, switch, tabs, textarea, tooltip) are now built from the registry's `react-*` items (mzizi-dev/mzizi-registry#640) by `pnpm registry:sync`, no longer hand-written. Exports, `package.json` `exports` and `index.ts` are unchanged. Three rendering differences come with the registry's spacing-floor fixes: `TabsList` gap 4px to 8px, `Select` height 48px to 49px (`h-field`), and `Switch` carries a floor-exception comment (no visual change). The registry pin moves from `a55fbdb446df` to `f673a91ff03d` (registry `main`, v4.28.0, where mzizi-registry#644 released the `react-*` items), so `styles/density.css` records the new commit; no other synced file changes. Not released: no version bump.
- (repository) `scripts/registry-imports.mjs` maps a registry `.tsx`'s `@/lib/<module>` imports to the package layout (and back), with a test; `scripts/registry-map.json` gains the fifteen `react-*` entries; `src/ui/inset-floor.test.ts` no longer calls the primitives hand-written.
- (repository) Every package release carries notes built from `CHANGELOG.md` (mzizi-dev/mzizi-registry#619): the version's section, the package name and version, the npm link and a "Full changelog" compare link. A version with no `## [<name> <version>]` section now fails: `scripts/release-publish.mjs` refuses it before `npm publish` (it was published, and released with the generic line "No CHANGELOG.md section names ..."), and `scripts/release-tags.mjs` throws instead of writing that line. Releases are created as drafts by `.github/scripts/publish-release.sh` and published once; a tag left by a run that died before its release now still gets the release. The new `release notes` workflow checks a `release/` PR's bumped versions have a section and prints the notes. `AGENTS.md` gains "Release notes (hard rule)". No package or published output changes.
- (repository) `scripts/release-tags.mjs` creates each GitHub release as a draft with its changelog-built notes and publishes it once (through `.github/scripts/publish-release.sh`), so it is safe with GitHub's immutable releases (a published release's tag and assets are locked). It pushes the tag before the release and never edits or moves a tag or a published release afterwards.
- (repository) `AGENTS.md` gains a "Merge convention" section: squash through the merge queue, the `staging` queue's target config (`SQUASH`, no 5-minute wait) and what to do until the owner applies it (keep branches linear), enqueue as soon as the gate is met, the issue line every PR body needs, forward-porting `main`-only commits before a release, and that only a major needs the owner's go-ahead. No package or published output changes.
- (repository) CI: bump `pnpm/action-setup` from 6.0.10 to 6.1.0 in the release and tokens workflows (Dependabot #95). No package or published output changes.
- (repository) Dev tooling: bump `vite-plus` to 1.4.0, `astro` to 7.4.2 and `tailwindcss` to 4.3.3 (Dependabot #101, the minor-and-patch group). `pnpm test`, `pnpm check` and `pnpm build` pass on the bumped tree. The published `@bundu/ui` and `@bundu/server` output is unchanged.
- (`@bundu/ui`) Dev dependency: bump `domhandler` from 5.0.3 to 6.0.1 (Dependabot #87). It is used only by the contract test runner (`test/contract-runner.ts`), which already imports `isTag` from `domhandler`; `pnpm test`, `pnpm check` and `pnpm build` pass. Nothing published changes.
- (`@bundu/ui`) Dev dependency: bump `htmlparser2` from 10.1.0 to 12.0.0 (Dependabot #84). It is used only by the contract test runner (`test/contract-runner.ts`); `pnpm test`, `pnpm check` and `pnpm build` pass. Nothing published changes.
- (`@bundu/ui`) Dev dependency: bump `domutils` from 3.2.2 to 4.0.2 (Dependabot #85). It is used only by the contract test runner (`test/contract-runner.ts`), which imports `isTag` from `domhandler` as domutils 4 requires (mzizi-registry#494); `pnpm test`, `pnpm check` and `pnpm build` pass. Nothing published changes.
- (`@bundu/ui`, `@bundu/server`) Dev dependency: bump `typescript` from 5.9.3 to 7.0.2 (Dependabot #97). TypeScript 7 no longer exports `typescript/bin/tsc`, which broke `@bundu/ui`'s `scripts/build-js.mjs` (the `dist/` build of the plain `.ts` exports); the script now locates `tsc` through `typescript/package.json`. Both builds pass on 7.0.2, and the emitted `dist/` matches the 5.9.3 build except for the order of string-literal union members in one `.d.ts` (`ui/variants.d.ts`), which is the same type. Nothing else published changes.
- (repository) `scripts/registry-ref.json` points at registry `main` (`f673a91ff03d`, v4.28.0) instead of a registry staging commit that `main` no longer contains; the synced sources and contracts are unchanged, and only the density stylesheet's recorded commit moves.
- (repository) `tokens/canon.snapshot.json` is refreshed from `api.mzizi.dev/v1/brand` after the API's registry pin moved to v4.28.0 (the `bundu` ecosystem description now names four pillars governed by the Bundu Foundation, mzizi-registry#632). Only that description changes; the generated token files are identical.

## [@bundu/ui 0.13.0] - 2026-11-05

Releases `@bundu/ui` 0.13.0, the next minor above 0.12.0. It takes the upstream fix for the controls that 0.11.0 and 0.12.0 listed as still under the floor: the registry moved to v4.27.0 (mzizi-registry#631, #634), and `pnpm registry:sync` rebuilt the components from it.

### Fixed

- (`@bundu/ui`) **Six synced controls take 14px of side padding.** The Bundu floor holds a one-line label chip or pill to a 14px inline inset (mzizi-registry#625, #627). These had 8px or 10px, and now have 14px (`px-3.5`): the `ToolbarMenu` summary and the `DataTable` row-action summary (were 10px), `QuickSearch` (was 10px), the `SideNav` group label (was 10px), `TopBarAction` and the `CommandPalette` items and group heading (were 8px). Heights are unchanged, so every control keeps its hit region.

### Changed

- (`@bundu/ui`) The synced sources, the density stylesheet and the contract runner say "Rust" where they said "Dioxus" in comments and one schema description (mzizi-registry#636). No behaviour changes.
- (repository) `scripts/registry-ref.json` moves from `c3e6e87` (registry v4.25.0) to `a55fbdb` (registry v4.27.0).

### Still under the floor

Three places keep their padding on purpose, as the registry states: the `AppShell` sidebar-search wrapper (`px-2`, a shared gutter; the search control itself is `QuickSearch`, which is fixed), the `SideNav` navigation rows (`px-2.5`) and the top bar (`px-2`). The group labels now sit 4px inward of the rows.

## [@bundu/ui 0.12.0] - 2026-11-04

Releases `@bundu/ui` 0.12.0, the next minor above 0.11.0. It finishes the part of the spacing floor that 0.11.0 missed on the two components mzizi-site renders from React: the hand-written `Badge` and `Tooltip` in `src/ui`, which the registry sync never touches. The registry pin is unchanged (4.25.0, `c3e6e87`) and `@bundu/server` is unchanged.

### Fixed

- (`@bundu/ui`) **The React `Badge` and `Tooltip` take 14px of side padding.** The 0.11.0 notes said `Badge` went from 8px to 14px. That was true of the Astro badge and the `badgeBase` string in `ui/variants`, which are synced from the registry, but not of the React `Badge` in `@bundu/ui/ui/badge`, which is hand-written here and stayed at `px-2` (8px, size `sm`) and `px-3` (12px, size `md`); mzizi-site renders that one. Both sizes now use `px-3.5` (14px), as does the `Tooltip` (was `px-2.5`, 10px). `src/ui/inset-floor.test.ts` scans every hand-written `src/ui/*.tsx` for side padding under 14px, so a new primitive cannot go under the floor unnoticed. Refs mzizi-dev/mzizi-registry#625.

### Still under the floor

The ten text-bearing controls listed under 0.11.0 are still under 14px of inline padding. They are synced from the registry, so the fix is upstream and arrives with a later pin.

## [@bundu/ui 0.11.0] - 2026-11-04

Releases `@bundu/ui` 0.11.0, the next minor above 0.10.0. It moves the mzizi-registry pin from 4.24.0 (`1ac4f81`) to 4.25.0 (`c3e6e87`), which brings the components toward the spacing floor (mzizi-registry#622, owner ruling 2026-11-04, mzizi-registry#617): at least 14px of inline inset, gaps of at least 7px, and 1.5 line height for body text. 0.10.0 carried the floor in the tokens; 0.11.0 carries it into the components. It is not complete: see "Still under the floor" below.

### Changed

- (`@bundu/ui`) **Label chips and pills are inset 14px on the inline axis.** `Badge` went from 8px (`px-2`) to 14px (`px-3.5`) of side padding and from a 4px to an 8px icon-to-label gap; the hero status pill went from 12px to 14px. The verified and source badges, inputs and the small button take the same 14px. A one-line chip or pill is held by its inline inset only; its height is its line height or fixed height (mzizi-registry#625 and #627).
- (`@bundu/ui`) **Gaps are wider.** About 55 class lists moved from `gap-0.5` (2px) or `gap-1` (4px) to `gap-2` (8px), which clears the 7px floor: rows in the side nav, command palette, menus and the tier ladder are roomier, and a long list is taller. Markdown table cells went from 8px to 14px of vertical padding and from 12px to 14px of side padding, so tables are taller.
- (`@bundu/ui`) 37 Astro components, `src/ui/variants.ts`, `styles/density.css`, `src/markdown-parse.ts` and the contract test runner were regenerated from the registry at the new pin. Nothing was edited by hand: `pnpm registry:sync` wrote them. Contracts still match the registry (77) and `tokens:check` is clean.
- (`@bundu/ui`) **Breaking** for consumers that relied on it: a bare `role="alert"` or `role="status"` (inline error and live-region text) no longer receives the 14px surface padding, and the `size-*` exemption now matches a whole class, so `resize-none` no longer exempts a textarea (mzizi-registry 4.25.0, "Base layer corrected"). A `data-slot="alert"` or `role="alertdialog"` box still gets it. Add padding on the element if you want it.
- (`@bundu/ui`) A site that overrides these classes locally will see its override and the new default disagree; remove the override rather than add another.
- (`@bundu/ui`) Refreshed `tokens/canon.snapshot.json` from `api.mzizi.dev/v1/brand` (brand v4.0.31), which moved to the registry 4.23.0 canon: 15 `textLight` values changed slightly (for example `heritage.5` `#4A616B` to `#3E515A`). `pnpm tokens:build` regenerates no files from it, so no shipped token or CSS value changes; `canon:parity` is green again.

### Still under the floor

Some text-bearing controls are still under 14px of inline padding after this sync: the `ToolbarMenu` and `DataTable` row-action summaries and the `QuickSearch` button (`px-2.5`), and `TopBarAction`, `CommandPalette` items, the `AppShell` search and `SideNav` group labels (`px-2`). The registry's contract runner does not see text inside a child span, so it does not flag them. This is an upstream gap, not a choice made here; it needs a fix in the registry and arrives with a later pin. `evaluateSpacing` in the synced contract runner has no caller in this package, so nothing here fails when a component drops under the floor.

## [@bundu/ui 0.10.0] - 2026-11-04

Releases `@bundu/ui` 0.10.0, the next minor above 0.9.0. It takes the spacing floor from mzizi-registry 4.24.0 (owner ruling 2026-11-04, mzizi-registry#617): the least padding, gap and line height that nothing can go under, on the 7px unit. `@bundu/server` is unchanged (0.1.0 on npm).

### Added — the spacing floor ships (mzizi-registry 4.24.0)

- (`@bundu/ui`) **`styles/density.css`** (generated) now carries the spacing floor: `--inset-floor` 14px (the least padding between text and the edge of its container), `--gap-floor` 7px (the least gap between adjacent controls, a label and its field, and sibling items) and `--leading-floor` 1.5 (body line height, WCAG 1.4.12), the `p-inset-floor`, `px-inset-floor` and `gap-gap-floor` utilities, and the registry's base-layer rules that enforce them: body `line-height` of at least `--leading-floor`, `padding-inline` of at least `--inset-floor` on buttons, tabs, menu items, options, selects, textareas and text inputs, `padding` of at least `--inset-floor` on dialogs, popovers, alerts, tooltips and bare cards, and `gap` of at least `--gap-floor` on toolbars, tab lists, radio groups, groups, menus, listboxes and lists. The rules are defaults: they step aside for icon-only and fixed-square controls, calendar days, native checkbox, radio, range, colour and file inputs, and surfaces whose padding lives on their header, content and footer slots. No brand pack and no density layer lowers a floor.
- (`@bundu/ui`) `:root[data-mzizi-sizes="legacy"]` also opts out of the spacing floor (`--inset-floor: 0px`, `--gap-floor: 0px`, `--leading-floor: 1`), as it does for the size floor, until an app has migrated.
- (`@bundu/ui`) `src/styles.test.ts` compiles the package stylesheet and fails if a floor is missing or lowered: 14px, 7px and 1.5 at the root; the three utilities resolve to them; the four base-layer rules (body leading, control inset, surface inset, group gap) are present, matched by their selectors; the legacy opt-out exists and zeroes them; no brand pack, `tokens.css`, `theme.css` or density media layer redefines a floor; and the hand-written `globals.css` classes (badges, buttons, `.input`) sit at or above them. `scripts/registry-density.test.mjs` pins the extraction of the new rule and variables, and `scripts/registry-density.mjs` now throws if the registry drops the spacing floor.

### Changed

- (`@bundu/ui`) `styles/globals.css` (hand-written): `.badge` and the `.badge-*` variants had 12px side padding; they use `px-inset-floor` (14px).
- (repository) `scripts/registry-ref.json` moves from `efb5f3a` (4.23.0) to mzizi-registry `1ac4f81` (main, the 4.24.0 release); `pnpm registry:sync`, `pnpm contracts:fetch` and `pnpm tokens:check` are clean (the synced components and contracts already met the floor, so only `density.css` changes). Refs mzizi-dev/mzizi-registry#617.

## [@bundu/ui 0.9.0] - 2026-11-03

Releases `@bundu/ui` 0.9.0, the next minor above 0.8.0: the `text-base` fix below, so the 17px floor holds for the standard class names. `@bundu/server` is unchanged.

### Fixed

- (`@bundu/ui`) **`text-base` is the 17px body size.** `theme.css` registers `--color-base` (the page-background surface), and Tailwind v4 resolved `text-base` to that colour instead of the registry's 17px size role, so `text-base` gave no size and painted text in the background colour (the `Input` and the markdown `h5` use it). `styles/globals.css` now declares `text-base` as a static utility (`font-size: var(--fs-body)`, `line-height: var(--lh-body)`) and resets its colour to `inherit` with a doubled-class selector. `bg-base`, `border-base` and the other `base` colour utilities are unchanged; a colour class written beside `text-base` needs more specificity to win. Test in `src/styles.test.ts`.

## [@bundu/ui 0.8.0] - 2026-11-03

Releases `@bundu/ui` 0.8.0, the next minor above 0.7.0. It takes the Bundu floor from mzizi-registry 4.23.0 (mzizi-registry#615, owner rulings 2026-11-01 and 2026-11-02): body text 17px, captions 14px, a 49px hit region on every control, contrast floors of 7, 4.5 and 3. `@bundu/server` is unchanged (0.1.0 on npm). It also carries the Apple-aligned sizes of 4.21.0 and the compiled `.ts` exports, both merged to `staging` after 0.7.0.

### Added — the floor and density layer ships (mzizi-registry 4.23.0)

- (`@bundu/ui`) **`styles/density.css`**, new and generated: `pnpm registry:sync` derives it from mzizi-registry's `components/registry/n1-tokens/mzizi-tokens-globals.css` with `scripts/registry-density.mjs`, and `registry:check` holds it to the pin. It carries the size roles the components already used as utilities (`h-control`, `h-control-sm`, `h-control-lg`, `size-control-icon`, `h-field`, `min-h-touch-min`, with the `--size-*`, `--control-floor` and `--target-floor` values behind them), the type floor (`--fs-*`, `--lh-*`, and `text-xs`, `text-sm`, `text-body`, `text-caption` and friends on the 14 and 17px floor), the `hit-area` rule, the tablet and desktop density layers and `:root[data-mzizi-sizes="legacy"]`. Before this release those utilities and layers were not in the package at all, so the synced components' size classes resolved to nothing unless the app loaded the registry's own stylesheet. `styles/globals.css` imports it, so an app that already imports `globals.css` gets it. An app that imports `theme.css` and `tokens.css` separately adds `@import "@bundu/ui/styles/density.css"` after them (README). It is exported as `@bundu/ui/styles/density.css`.
- (`@bundu/ui`) `src/styles.test.ts` compiles `theme.css` and `globals.css` with Tailwind v4 and asserts the utilities above resolve at the 49px floor, body 17px, captions 14px, `--target-floor` 49px, the `hit-area` rule, the tablet and desktop layers and the legacy alias, and that the `globals.css` classes are not under the floor. `tailwindcss` becomes a dev dependency. `scripts/registry-density.test.mjs` pins the extraction.

### Changed — **Breaking:** sizes follow the Bundu floor

- (`@bundu/ui`) **Breaking (sizes):** body text is 17px (was 16px) and captions 14px (were 12px; badges were 10 to 11px), in the `text-body`, `text-caption` and `text-body-sm` utilities, the v3 preset and `theme.css`, and in `text-xs`, `text-sm` (14px) from `density.css`. Controls have a 49px hit region on every device, desktop included (was 44px touch, 24px fine pointer in 4.21.0, 48 and 56px before). A control may be drawn 28 to 40px on a desktop pointer (`min-width: 64rem`, fine pointer, hover) with a transparent `::after` keeping the 49px hit region; fields stay 49px drawn. Where an app draws its own `after:` pseudo-element, clips overflow, or uses a link, the rule steps aside: draw it at 49px or add `hit-area` (mzizi-registry `docs/sizes-and-density.md`). Badge, status badge, trust meter and verified badge text moved up with the floor (`h-6`, `text-sm`). `--touch-target` is 49px and `--touch-target-sm` 40px in `tokens.css` and `tokens.json` (were 56 and 48).
- (`@bundu/ui`) **Breaking (contrast):** the contract floors are 7:1 for body text, 4.5:1 for other text and 3:1 for UI parts, and five text roles moved to 4.5:1: `--text-secondary`, `--assurance-none-text`, `--attestation-community-text`, `--attestation-domain-text` and `--destructive-text` (and `--status-danger-text`, `--status-deprecated-text`, `--status-neutral-text`, `--tier-community-text`, `--tier-unverified-text`, which follow them), a shade darker. Canon brand 4.0.31; `radii.xs` (4px) is in the snapshot.
- (`@bundu/ui`) `styles/globals.css` (hand-written): `.btn-primary`, `.btn-secondary`, `.btn-outline` and `.btn-ghost` were 48px (`.btn-ghost` 40px) and `.input` 48px; they are `h-touch-min` (49px on every device, as they are used on links, which the `hit-area` overlay does not cover) and `h-field`.
- (`@bundu/ui`) The contract runner (`test/contract-runner.ts`) counts a control's hit region as 49px where the `hit-area` rule applies and checks the 7, 4.5 and 3 contrast floors; synced contracts and components follow registry 4.23.0 (112 files, 77 contracts).

- (repository) `scripts/registry-ref.json` moves from `780457a` (4.17.0) through 4.21.0 to mzizi-registry `efb5f3a`, the 4.23.0 release (`pnpm registry:sync`, `pnpm contracts:fetch`), with `scripts/registry-density.mjs` added to the sync.

### Migration

- Do nothing to take the floor. Apps that import `globals.css` get `density.css` with it; apps that import `theme.css` and `tokens.css` separately add `@import "@bundu/ui/styles/density.css"` after them.
- To stay on the previous sizes until you have migrated, set `data-mzizi-sizes="legacy"` on the root element (`<html>`): 16px body, 12px captions, 48/56px controls, 48px hit region. It steps out of the floor; remove it to take the floor.
- Known gap: `text-base` is the 17px body role in `density.css`, but `theme.css` also has a `base` surface colour (`--color-base`), and Tailwind gives `text-base` to the colour. Use `text-body` for the 17px size. Fixing the name collision is upstream (mzizi-registry).

### Carried in from `staging` since 0.7.0

### Fixed — plain Node can import the `.ts` exports (2026-11-02)

- (`@bundu/ui`) The plain-TypeScript exports (`.`, `./app/nav`, `./discover/open`, `./lib/table`, `./lib/utils`, `./ui/variants`, `./money`, `./qr-matrix`, `./safe-area`, `./markdown-parse`, `./mzizi-trust-tier-data`) now ship as compiled ES modules plus `.d.ts` in `dist/`, with `exports` conditions `types` and `import` pointing there, and `main` and `types` too. They were `.ts` source, which plain Node refuses to load from `node_modules` (`ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING`). `dist/` is built from the synced `src/` by `packages/bundu-ui/scripts/build-js.mjs` (`tsc`, then `.js` appended to relative specifiers), on `pnpm build` and on `prepack`; the synced sources are unchanged. The `.astro` and `.tsx` exports stay source. `src/node-exports.test.ts` imports every `.ts` export with plain `node` from a scratch `node_modules`. `pnpm build` now also builds `@bundu/ui`'s `dist/`, and the `@bundu/ui` `test` script builds first, because `dist/` backs the plain-Node export tests. `typescript` becomes a dev dependency. Fixes [#45](https://github.com/mzizi-dev/packages-npm/issues/45).

### Changed — Apple-aligned sizes and desktop density (mzizi-registry 4.21.0, 2026-11-02)

- **(@bundu/ui)** **Breaking (sizes):** moved the registry pin to the 4.21.0 release and ran `pnpm registry:sync` and `pnpm contracts:fetch`. Controls follow Apple HIG on touch (44pt targets) and step down on a desktop pointer; Button, Input, DiscoverSearch, TierStatus, MziziVerifiedBadge and `ui/variants` change size accordingly. The old 48/56 sizes return with `data-mzizi-sizes="legacy"` on the root element until an app has migrated (migration table: mzizi-registry `docs/sizes-and-density.md`). Radii are unchanged (4, 7, 12, 14, 17, pill).
- **(@bundu/ui)** The contract runner judges `min_height` on a coarse pointer, so the hand-written touch-floor test now uses 48 as the failing value.

- **(@bundu/ui)** Refreshed the canon snapshot (`pnpm canon:fetch && pnpm tokens:build`): the live canon gained `radii.xs` (4px, mzizi-registry#544), so `tokens/canon.snapshot.json` and `packages/bundu-ui/tokens.json` now carry it. The `snapshot matches live canon` check had been red on `staging` since 2026-11-02.

- **(@bundu/ui)** Refreshed the canon snapshot again (brand 4.0.31, 2026-11-03): the text roles that sit on the 4.5:1 floor are a shade darker (`--text-secondary`, `--assurance-none-text`, `--attestation-community-text`, `--attestation-domain-text`, `--destructive-text`, `--status-*-text`, `--tier-*-text`); `styles/tokens.css` and `tokens.json` regenerated.

## [@bundu/ui 0.7.0] - 2026-10-25

Releases `@bundu/ui` 0.7.0, the next minor above 0.6.0 (owner approval, 2026-10-25). It carries everything below since 0.6.0: the assurance-level and attestation colour roles and the trust components on the new model, synced from mzizi-registry 4.17.0. `@bundu/server` stays at 0.1.0 (unchanged on npm).

### Added — assurance levels and attestations, synced from mzizi-registry 4.17.0 (2026-10-25)

- (`@bundu/ui`) `scripts/registry-ref.json` moves from `c68d3c3` (4.16.0) to mzizi-registry's 4.17.0 release on `main` (`780457a`, mzizi-registry#580, tracked in mzizi-registry#577), and `pnpm registry:sync` and `pnpm contracts:fetch 780457a` run at that commit (112 files, 77 contracts; 3 contracts updated). No new registry files need mapping.
- (`@bundu/ui`) **New colour roles.** `pnpm canon:fetch` and `pnpm tokens:build` bring the registry's new N1 roles (mzizi-registry#578) into `styles/tokens.css`, `theme.css`, `color-scheme.css` and `tokens.json`, each with `-container`, `-on-container` and `-text` and a Tailwind `--color-*` registration: `--assurance-none`, `--assurance-otp` (cobalt), `--assurance-documented` (sodalite), `--assurance-government` (gold), `--assurance-licensed` (tanzanite), `--attestation-community` (terracotta), `--attestation-business` (malachite) and `--attestation-domain` (copper). Every `--tier-*` value is unchanged.
- (`@bundu/ui`) The trust components on the new model (mzizi-registry#579): `mzizi-trust-tier-data` gains `ASSURANCE_DATA`, `ATTESTATION_DATA`, `legacyTierToAssurance` and `legacyTier`; `app/TierStatus.astro` (`app/tier-status` 1.1.0) takes `assurance` and `attestationTypes`; `MziziVerifiedBadge.astro` (`ui/mzizi-verified-badge` 1.1.0) takes `assurance` and `attestations`; `MziziTrustMeter.astro` (`ui/mzizi-trust-meter` 2.2.0) takes `assurance`. **Breaking (defaults change):** `TierStatus` with `tier="community"` now renders level Unverified plus a "Community Vouched" chip instead of a Community rung, and its ladder classes move from `--tier-*` to `--assurance-*`.
- (repository) `scripts/generate-tokens.mjs` wraps a `theme.css` role registration that runs past the 80-column print width the way `vp fmt` does (the new `--color-assurance-*-on-container` and `--color-attestation-*-on-container` lines), so the generated file passes both `vp check` and `tokens:check`.

## [@bundu/ui 0.6.0] - 2026-10-24

Releases `@bundu/ui` 0.6.0, the next minor above 0.5.0 (owner approval, 2026-10-24). It carries everything below since 0.5.0: the registry colour roles and `--tier-*` verification tiers, the trust meter's `tier` prop, the Kweli business-dashboard components and the provider-neutral `money` lib (synced from mzizi-registry 4.16.0), and the retirement of `@nyuchi/ui` from this workspace. `@bundu/server` stays at 0.1.0 (unchanged on npm).

### Added — the Kweli business-dashboard components and the `money` lib, synced from mzizi-registry 4.16.0 (2026-10-24)

- (`@bundu/ui`) `scripts/registry-ref.json` moves from `e336a5f` (4.15.0) to mzizi-registry's 4.16.0 release on `main` (`c68d3c3`, mzizi-registry#575, the gaps tracked in #79 and mzizi-registry#569), and `pnpm registry:sync` and `pnpm contracts:fetch c68d3c3` run at that commit (112 files, 77 contracts).
- (`@bundu/ui`) New in `scripts/registry-map.json` and exported, each built from the registry's Astro build (now the default) and held to its contract:
  - `@bundu/ui/MziziVerifiedBadge.astro` (`ui/mzizi-verified-badge` 1.0.0): the verification tier glyph with its status overlay, in words as well as colour;
  - `@bundu/ui/mzizi-trust-tier-data` (lib `mzizi-trust-tier-data`): the five-rung ladder (`TIER_DATA`, `TIER_ORDER`, `nextTier`, `STATUS_OVERLAY`), framework-free;
  - `@bundu/ui/money` (lib `money`): `Money`, `isCurrencyCode`, `currencyDigits`, `moneyValue` and `formatMoney`, with no default currency or locale;
  - `@bundu/ui/app/ConfirmAction.astro` (`app/confirm-action` 1.0.0): a destructive action behind a popover form with a required confirm step, no script;
  - `@bundu/ui/app/TierStatus.astro` (`app/tier-status` 1.0.0): the ladder, what is held and what the next rung needs;
  - `@bundu/ui/app/Money.astro` (`app/money` 1.0.0): an amount as `<data value>` formatted for a locale;
  - `@bundu/ui/app/PlanSummary.astro` (`app/plan-summary` 1.0.0): a provider-neutral plan, price, status and renewal summary.
- (`@bundu/ui`) Regenerated: `app/FormField.astro` (`app/form-field` 1.2.0: checkbox, switch and choice rows), `app/DataTable.astro` (`app/data-table` 1.2.0), `lib/utils.ts` (`exactPattern`, `initialsOf`), `ui/variants.ts` (the choice-control classes) and `icons.ts` (`more`, `warning`, `phone`, `award`, `ban`, `flower`).
- (repository) `vite.config.ts` leaves `src/money.ts`, `src/mzizi-trust-tier-data.ts` and `src/lib/utils.ts` out of `vp fmt`, as it does `markdown-parse.ts` and `qr-matrix.ts`: the registry ships them without semicolons, so they are formatted at the source or not at all. `vp lint` reports one warning in the synced `money.ts` (`restrict-template-expressions`, line 45); it is also a registry fix.
- No tokens change: 4.16.0 adds no colour role or palette value, and `tokens:check` passes on the existing snapshot.
- No version bump: releasing `@bundu/ui` (the contracts say "since 0.6.0") is a separate call.

### Changed — the verification tier roles and the trust meter's `tier` prop, synced from mzizi-registry 4.15.0 (2026-10-24)

- (`@bundu/ui`) `scripts/registry-ref.json` moves from `674c94d` (4.14.0) to mzizi-registry's 4.15.0 release on `main` (`e336a5f`, mzizi-registry#565, tracking mzizi-registry#543), and `pnpm registry:sync` and `pnpm contracts:fetch e336a5f` run at that commit (105 files, 72 contracts).
- (`@bundu/ui`) `MziziTrustMeter.astro` takes an optional `tier` (`"unverified" | "community" | "otp" | "government" | "licensed"`): the Verification signal is drawn in that tier's `--tier-*` role (`fill-tier-<id>`, `text-tier-<id>-text`), and without it stays `--status-warning`, as before (contract `ui/mzizi-trust-meter` 2.1.0, mzizi-registry#563).
- (`@bundu/ui`) `pnpm canon:fetch && pnpm tokens:build` bring in the registry's new `--tier-*` roles (the role list in the snapshot goes from 115 to 135): `--tier-<id>`, `--tier-<id>-container`, `--tier-<id>-on-container` and `--tier-<id>-text` for each of the five tiers, light and dark, in `styles/tokens.css`, `styles/color-scheme.css` and `tokens.json`, registered as Tailwind colours in `styles/theme.css`. They are new in `@bundu/ui`, so nothing here changes value; they carry the registry's Breaking colour decision: community is terracotta (no longer malachite) and unverified is `--status-neutral` (no longer `#6B7280`). Existing variables keep their values. This closes the "Next" note in the colour-roles entry below.
- (`@bundu/ui`) Not synced: the registry's `--color-<mineral>-light` tokens (mzizi-registry#563) are palette variables in its globals CSS, not colour roles, so `canon:fetch` does not read them; no `@bundu/ui` component uses them. The other 4.15.0 changes (`/v1/brand`'s pillar text, the `#D4A574` fallbacks, the tier components in React, the new Rust crates) touch nothing mapped here.
- No version bump: releasing `@bundu/ui` is a separate call.

### Added — the registry's colour roles reach `@bundu/ui` tokens (2026-10-24)

Closes the known gap recorded under the 4.14.0 sync below: `canon:fetch` read `/v1/brand` and `palette.source.ts` but not the registry's role manifest, so `--status-error`, `--surface-qr` and `--on-surface-qr` (and any later role) never reached `@bundu/ui`, and `tokens:check` still passed. `/v1/brand` does not expose roles.

- **Changed (repository):** `scripts/fetch-canon.mjs` reads a third canon source, the generated `ts-roles` region of mzizi-registry's `components/registry/n1-tokens/mzizi-tokens-typescript.ts` on `main` (emitted by the registry's `tokens:sync` from `lib/tokens/roles.source.ts`, resolved to the Mzizi pack in both themes). It parses the region entry by entry, never evaluates it, keeps only colour roles (text, fill, ui, surface) and fails on a colour role it cannot read. The snapshot gains `roles` (115 today) and `_meta.rolesSource`; `canon:parity` covers them. New `scripts/canon-roles.test.mjs`.
- **Added (@bundu/ui):** `styles/tokens.css`, `styles/color-scheme.css` and `tokens.json` declare every registry colour role the existing sections did not (`--status-error`, `--surface-qr`, `--on-surface-qr`, the `--status-*` tones and lifecycle stages, `--chart-*`, `--category-*`, `--text-primary/secondary/tertiary`, `--border-control`, `--destructive-text`, `--overlay-foreground`, `--hero-text`), light and dark; `styles/theme.css` registers each as a Tailwind colour (`text-status-error`, `bg-surface-qr`, …). Existing variables keep their values. Roles that follow the brand (`app-accent*`, `sidebar*`) are not emitted, since a literal would pin them to Mzizi hematite under every `brand-*.css` overlay.
- **Next:** the `--tier-*` verification-tier roles (mzizi-registry#563) are on registry `staging`; they arrive with the next registry release to `main` and a `pnpm canon:fetch && pnpm tokens:build`.

### Removed — `@nyuchi/ui` retired (2026-10-24)

Owner decision, 2026-10-24: retire `@nyuchi/ui`, the Svelte package (following the 2026-10-20 decision that Svelte is out of the Mzizi ecosystem). This supersedes the 2026-10-20 README note further down that kept it as "Svelte 5 today".

- **Removed:** `packages/ui`, `@nyuchi/ui` 0.4.0, a Svelte 5 / SvelteKit component library. It is no longer in the pnpm workspace, so no release publishes it again. The 0.4.0 already on npm is not unpublished or deprecated by this change: deprecating it needs an owner with the npm credentials.
- **Changed (repository):** `scripts/generate-tokens.mjs` generates the token files for `@bundu/ui` only. The generated files in `packages/bundu-ui` are unchanged (`pnpm tokens:check` passes).
- **Changed (@bundu/ui):** the README, BUILDING.md and Tailwind preset no longer list `.svelte` in the content globs, and the guard test in `src/app/app.test.ts` still refuses Svelte imports (and React, Preact, Vue and Solid imports, and `.svelte`/`.vue`/`.tsx`/`.jsx` import paths), as it did before. Nothing in `@bundu/ui` imported `@nyuchi/ui`.

### Changed — the Kweli phase-2 fixes, synced from mzizi-registry 4.14.0 (2026-10-24)

- (`@bundu/ui`) `scripts/registry-ref.json` moves from `b29b1f8` (4.13.0) to mzizi-registry's 4.14.0 release on `main` (`674c94d`, mzizi-registry#561, tracking mzizi-registry#543), and `pnpm registry:sync` and `pnpm contracts:fetch 674c94d` run at that commit (105 files, 72 contracts).
- (`@bundu/ui`) **Breaking (a default changes):** `MziziTrustMeter.astro` writes no raw score unless `showScore` is set; the header names the level and the root carries `aria-valuetext` (mzizi-registry#555). Its contract `ui/mzizi-trust-meter` is now 2.0.0, with the Astro build's `since` corrected to `0.6.0`, which closes the mismatch recorded in the 4.13.0 sync.
- (`@bundu/ui`) **Breaking (a default changes):** `app/BrandMark.astro` loads both images with `loading="lazy"`; the new `loading` prop takes `"eager"` for a mark that is the page's LCP image (contract `app/brand-mark` 1.3.0, mzizi-registry#558).
- (`@bundu/ui`) `AddressShareCard.astro` takes `codeLabel` (passed to the address code chip) and draws its QR on a `surface-qr` plate in `on-surface-qr` ink (contract `ui/address-share-card` 1.1.0, mzizi-registry#558).
- (`@bundu/ui`) `contracts/discover/category-chip.contract.json` 1.0.1 records the React-only `linkComponent` prop in `gaps`; `discover/CategoryChip.astro` itself is unchanged (mzizi-registry#556).
- (`@bundu/ui`) Four new brand assets, mapped in `scripts/registry-map.json` and exported from `package.json`: `assets/brand/kweli-icon-192.png`, `kweli-icon-512.png`, `kweli-icon-maskable-512.png` and `kweli-apple-touch-icon.png` (mzizi-registry#560).
- (`@bundu/ui`) Not synced, because the registry has no Astro build of them: `mzizi-event-card`, `mzizi-review-card`, `rating`, `filter-bar`, `mzizi-cover-header`, `mzizi-place-card` and `discover-category-chip`'s `linkComponent`. `mzizi-trust-tiers` is not mapped either: it is a `registry:lib` that imports Lucide React icons from `@/lib/icons`, which `@bundu/ui` does not ship, and no Astro build imports it.
- (`@bundu/ui`) Known gap, to fix in the token pipeline: the new canonical roles `--status-error`, `--surface-qr` and `--on-surface-qr` live in the registry's `lib/tokens/roles.source.ts`, which `canon:fetch` does not read (a refresh changes nothing), so `@bundu/ui`'s generated tokens do not define them. Until they do, `AddressShareCard`'s `bg-surface-qr` / `text-on-surface-qr` plate and the trust meter's `text-status-*` classes need the consuming app to define those colours.
- No version bump: releasing `@bundu/ui` is a separate call.

### Added — `MziziTrustMeter.astro`, synced from mzizi-registry 4.13.0 (2026-10-24)

- (`@bundu/ui`) `scripts/registry-ref.json` moves from `6bfa9a4` (4.12.0) to mzizi-registry's 4.13.0 release on `main` (`b29b1f8`, mzizi-registry#553, tracking mzizi-registry#543), and `pnpm registry:sync` and `pnpm contracts:fetch` run at that commit.
- (`@bundu/ui`) New `@bundu/ui/MziziTrustMeter.astro`, the registry's new Astro build of `mzizi-trust-meter` (mzizi-registry#552), mapped in `scripts/registry-map.json` and exported from `package.json`. It is server-rendered with no script: a `role="meter"` root named by `title`, the Verification / Status / Ubuntu breakdown, or one 44px row per item of `signals` (`{ label, count, detail? }[]`). Its contract, `contracts/ui/mzizi-trust-meter.contract.json` (1.0.0), is synced with it, so the contract suite runs it. This closes the "Not synced" note in the 4.12.0 entry below.
- (`@bundu/ui`) `icons.ts` (the registry's `site-icons`) gains the `star` and `trending-up` glyphs the meter uses.
- (`@bundu/ui`) The registry's other 4.13.0 fixes (`mzizi-place-card` `linkComponent`, `mzizi-verified-badge` `label` / `ariaLabel` / `showScore`, the `mzizi-permission-gate` contrast fix, `lib/icons` without `"use client"`) are React-only in the registry and not mapped here, so nothing else changes.
- (`@bundu/ui`) Known mismatch, to fix upstream: the synced contract says `implementations.astro.since: "0.7.0"`, but the next `@bundu/ui` release, the one that will ship this component, is 0.6.0 (`package.json` is 0.5.0). The contract is not hand-edited here; the fix belongs in mzizi-registry.
- No version bump: releasing `@bundu/ui` is a separate call.

### Added — the Kweli Address components, the `qr-matrix` module and the kweli marks, synced from mzizi-registry 4.12.0 (2026-10-24)

- (`@bundu/ui`) `scripts/registry-ref.json` moves from `f70703d` to mzizi-registry's 4.12.0 release on `main` (`6bfa9a4`, mzizi-registry#547, tracking mzizi-registry#543), and `pnpm registry:sync` rebuilds every mapped file from it.
- (`@bundu/ui`) Four new Astro components, each under its registry contract in `contracts/ui/`: `@bundu/ui/AddressCode.astro`, `@bundu/ui/AddressShareCard.astro` (a QR code drawn server-side as one SVG path), `@bundu/ui/AddressSelector.astro` ("Deliver to" radios in a `<fieldset>`) and `@bundu/ui/AddressPrivateRow.astro`.
- (`@bundu/ui`) New `@bundu/ui/qr-matrix` (`qrMatrix(text, ecc?)`), which `AddressShareCard` uses. It adds the dependency `uqr` (`>=0.1.3`, MIT, no dependencies). Like `markdown-parse.ts`, it is synced byte for byte and unformatted at the source, so `vite.config.ts` leaves it out of `vp fmt`.
- (`@bundu/ui`) `app/BrandMark.astro` follows the registry's `app-brand-mark` 1.2.0: `brand="kweli"` shows the kweli mark, and a new `tagline` prop sets a muted line under the wordmark. The kweli marks and favicon ship as `@bundu/ui/assets/brand/kweli-mark-{light,dark}.{png,svg}` and `@bundu/ui/assets/brand/kweli-favicon.svg`.
- (`@bundu/ui`) The pin move also brings the registry's changes since `f70703d` to `MarkdownRenderer.astro` / `markdown-parse.ts` (markdown-renderer 1.2.x), `lib/utils.ts` (comment wording) and `test/contract-runner.ts`, and `contracts/` is re-fetched at the same commit (71 contracts; `brand-mark`, `status-badge` and `markdown-renderer` move to their registry versions).
- (`@bundu/ui`) Not synced: `mzizi-trust-meter`'s counted signals. The registry has only a React build of it (`n3-brand/mzizi-trust-meter.tsx`, importing `@/lib/harness` and `@/lib/icons`), with no `.astro` build to map, so `@bundu/ui` does not carry it yet.
- No version bump: releasing `@bundu/ui` is a separate call.

### Security — `zod` and `undici` raised to fixed versions (2026-10-24)

- (repository) pnpm overrides in `package.json`, each a floor with no upper bound: `zod@<4.6.6` → `>=4.6.6` (GHSA-mrhx-c7xc-m3w5, high; the lockfile had 4.6.5, now 4.6.7) and `undici@>=8.0.0 <8.12.2` → `>=8.12.2` (GHSA-xjj6-f33q-929c high, GHSA-4qv8-2p9j-2685 and GHSA-f72v-6w45-q472 moderate; 8.11.2 → 8.12.3, through `@bundu/ui` > `astro` > `unifont`). Dev and build tooling only: no published package's own dependencies change. `pnpm audit` reports no known vulnerabilities.

### Changed — upper bounds on `@bundu/ui`'s runtime dependencies and major-scoped overrides (caps B) (2026-10-24)

- (`@bundu/ui`) Owner decision, 2026-10-24 ("caps B"): the published runtime dependencies now carry an upper bound at the next breaking version, `>=current <nextMajor`: `class-variance-authority` `>=0.7.1 <0.8.0`, `clsx` `>=2.1.1 <3`, `tailwind-merge` `>=3.6.0 <4` and `uqr` `>=0.1.3 <0.2.0` (for a 0.x package the next minor is the breaking one, as in npm's caret). A consumer's install can no longer pull a major `@bundu/ui` has not been built against. `@bundu/server` stays `workspace:^`.
- (repository) The same decision caps the third-party override selectors that are scoped to one major: `nanoid@<3.3.18` `>=3.3.19 <4` (keeps the CommonJS 3.x line), `astro>vite` `>=8.3.3 <9`, `undici@>=8.0.0 <8.12.2` `>=8.12.2 <9` and `zod@<4.6.6` `>=4.6.6 <5`. Every other range stays a floor with no upper bound. The lockfile resolves inside every range; nothing moved.

### Changed — package dependencies are minimum versions (2026-10-21)

- (`@bundu/ui`, `@bundu/server`) Every `dependencies` and `devDependencies` entry in `packages/*/package.json` is now `>=x.y.z` with no maximum (owner, 2026-10-21: "mark packages with minimum acceptable, latest shouldn't be a blocker on too old of a version"). Each floor is the version `pnpm-lock.yaml` already resolved, so nothing in the lockfile moves. `workspace:` ranges are unchanged. No package version changes, so nothing is published.
- (`@bundu/ui`) Consumers now need `tailwind-merge` 3.6.0 or later (was `^3.0.2`), the version this repository builds and tests against (capped below 4 by the caps B entry above).
- (repository) The `vite@>=8.0.0 <8.3.3` → `>=8.3.3` override is now `astro>vite` → `>=8.3.3` (capped `<9` by the caps B entry above). It was written while `@nyuchi/ui` was still in the workspace (it is retired above): pnpm applies a version-keyed override to any dependency spec whose range intersects the key, so once `@nyuchi/ui`'s `vite` became the open-ended `>=6.4.3`, the old key rewrote it to `>=8.3.3` and moved `@nyuchi/ui` onto vite 8. `astro` is the only package that resolves vite 8 here, so scoping the floor to it keeps the same fix (`astro`'s vite stays 8.3.5) and leaves `@nyuchi/ui` on vite 6.4.5. `pnpm audit` still reports nothing at high or above.

### Security — `http-cache-semantics`, `source-map-js`, `vite` and `vite-plus` raised to fixed versions (2026-10-21)

- (repository) pnpm overrides in `package.json`, each a floor with no upper bound: `http-cache-semantics@<4.3.0` → `>=4.3.0` (GHSA-ch52-4w7c-c8xp, high, through `@bundu/ui` > `astro`) and `source-map-js@<1.2.2` → `>=1.2.2` (GHSA-68fv-2mgg-jv7q, high). GitHub's advisory page listed no patched version for the first; npm's `latest` 4.3.0 is outside the vulnerable range (`<=4.2.0`). Dev and build tooling only: no published package's own dependencies change. The root `package.json` now states every version as a minimum with no maximum (owner direction, 2026-10-21: "mark packages with minimum acceptable"): `vite-plus` `>=1.3.0`, and the older overrides `devalue`, `nanoid` and `postcss` move from `^x` to `>=x`. `vite-plus` moves from 1.0.0 to 1.3.0 (GHSA-587h-7wmj-h5pm, GHSA-698v-4r3x-3vcv and GHSA-r825-w8mm-5pxw cover `vite-plus <=1.0.0`; this repo was already on 1.x, so no `vp migrate` is involved), and a third override, `vite@>=8.0.0 <8.3.3` → `>=8.3.3`, lifts the bundled `vite` 8 to 8.3.5; `vite` 6 (`@nyuchi/ui`) resolves to 6.4.5. `pnpm audit` reports no known vulnerabilities. vite-plus 1.3.0's formatter re-flowed one README bullet, rewritten so prettier and oxfmt agree.

### Changed — canon snapshot refreshed to brand v4.0.31 (2026-10-21)

- (repository) `tokens/canon.snapshot.json` is re-fetched from `api.mzizi.dev/v1/brand` (brand v4.0.31, 21 families) after the API's registry pin moved (mzizi-api#83). Live canon adds `textDark` / `textLight` to all 21 colour families, `sortOrder`, `family` and `role` fields to seven entries, and new usage text for the border token (a decorative hairline; control edges become the `border-control` role once components adopt it). `pnpm tokens:build` produces no change: the generator does not read any of the new fields yet, so no generated token file, published CSS or package version changes. This turns the `snapshot matches live canon` check green again.

### Added — Dependabot version updates target `staging` (2026-10-21)

- (repository) `.github/dependabot.yml` is new: weekly version updates for GitHub Actions and this repository's package manifests, every entry with `target-branch: staging` (owner rule, 2026-10-21: "all dependabot should target staging not main.") and a seven-day cooldown before a new release is proposed.

### Changed (docs): the README records the Svelte decision for `@nyuchi/ui`

Owner decision, 2026-10-20: Svelte is out of new work across the Mzizi ecosystem. The README's
package table now says `@nyuchi/ui` is Svelte 5 / SvelteKit today, and that the decision is
direction, not a change to this package. No package code, version or published artifact changes.

### Added (repository): `AGENTS.md` points to `CLAUDE.md` and carries the org's agent rules

`CLAUDE.md` (#57) is the repository's one agent guide. The new `AGENTS.md` sends every other agent there and adds only "Dev skills, progress reports and the merge gate", the org rule block from nyuchi/.github#87, as in the other Mzizi repositories' `AGENTS.md`:

- load the Mzizi dev skills (`digital-hygiene` and `progress-report`);
- clone only into a directory unique to you under `${TMPDIR:-/tmp}`, or the session's worktree root in a cloud session;
- run dev work on a 10-minute progress-report loop whose ticks never publish, release, merge or deploy without the owner's approval;
- merge only through the merge gate.

`CLAUDE.md` now names `AGENTS.md` for those rules, and says a changelog entry that changes no package is scoped `(repository)`.

Docs only: no package changes.

### Changed (@bundu/ui): registry pin v4.8.0 on `main`, and `MarkdownRenderer.astro`

`scripts/registry-ref.json` moves from `877ea97` (the #459 merge on registry `staging`) to `f70703d`, the v4.8.0 release on registry `main` (mzizi-dev/mzizi-registry#469). That release carries #459, so the pin is now on `main` and the next `@bundu/ui` release can ship `brand="mukoko"` (#53). `BrandMark.astro`, its contract and the Mukoko assets are byte-identical at both commits.

- **Added: `@bundu/ui/MarkdownRenderer.astro`** (contract `ui/markdown-renderer` 1.1.0, mzizi-registry#462 and #465). Its contract names `@bundu/ui` as the Astro build "since 0.6.0", so the contract tests need it in the package. It renders Markdown safely by construction: the source is parsed into a typed tree and drawn as elements, raw HTML shows as text, and links pass a scheme allow-list. Its parser ships as `@bundu/ui/markdown-parse`. `scripts/registry-map.json` maps both, `pnpm registry:sync` writes them, and the package README documents both exports with an example.
- The contract copies move to the pin: `contracts/index.json` and `ui/markdown-renderer.contract.json` (67 contracts).
- `vite.config.ts` leaves `src/markdown-parse.ts` out of `vp fmt` as a stopgap. The registry doesn't format that file, and `registry:check` holds it byte for byte. The fix is a registry change that formats the file at its source; once a pin carries it, the entry goes.
- `tokens/canon.snapshot.json` follows live canon: api.mzizi.dev now serves `circles`' `accent: "terracotta"` (mzizi-dev/mzizi-api-gateway#62). Every generated file is unchanged.

### Added (@bundu/ui): `BrandMark` takes `brand="mukoko"` (registry pin 877ea97 on staging)

`scripts/registry-ref.json` moves from `9f3631c` (registry v4.5.0) to `877ea97`, the merge of mzizi-dev/mzizi-registry#459 on registry `staging`. `pnpm registry:sync` rebuilds one component and adds two assets:

- `app/BrandMark.astro` (contract `app/brand-mark` 1.1.0): `brand` is `"nyuchi" | "mukoko"`. `brand="mukoko"` shows the Mukoko honeycomb (the bundu-ecosystem-icons pair, scaled to 128px, never redrawn), with alt text `mukoko` and the `mukoko` wordmark.
- `assets/brand/mukoko-icon-{light,dark}.png` ship in the package and are exported as `@bundu/ui/assets/brand/mukoko-icon-{light,dark}.png`.
- The contract copies move to the pin: `app/brand-mark` 1.1.0, and the `site/container`, `site/hero` and `site/section` 1.0.1 text from mzizi-dev/mzizi-registry#455. Only the docs change; no component changes.

Before this ships in a release, move the pin to the registry release on `main` that carries #459.

## [@bundu/ui 0.5.0, @nyuchi/ui 0.4.0] - 2026-10-06

The release of `staging` to `main` after `@bundu/ui` 0.4.0 and `@nyuchi/ui` 0.3.0. Under the org versioning policy each package with changes takes the next minor: `@bundu/ui` 0.5.0 carries MetaList 1.1.0 and ResultGrid 1.1.0 from the registry v4.5.0 pin and `brand-circles.css`; `@nyuchi/ui` 0.4.0 carries `brand-circles.css` (both from the entries below). `@bundu/server` (0.1.0) has no package changes and is not republished.

### Changed (@bundu/ui): registry pin v4.5.0 — MetaList 1.1.0 and ResultGrid 1.1.0

`scripts/registry-ref.json` moves from `5067b5e` (registry v4.4.0) to `9f3631c`, the v4.5.0 release on registry `main` (mzizi-dev/mzizi-registry#454), and `pnpm registry:sync` rebuilds the two components it changes:

- **`discover/MetaList`** 1.1.0 is a valid description list: each row is `<div><dt><dd></div>` with the icon inside the `<dt>`, and a row whose value is empty hides itself (mzizi-registry#450).
- **`discover/ResultGrid`** 1.1.0 has an error state (`state="error"` and an `error` slot) beside `ok` and `empty` (mzizi-registry#451).
- Their contracts move with them (`contracts/discover/{meta-list,result-grid}.contract.json`, `contracts/index.json`).

`tokens/canon.snapshot.json` follows live canon: `circles` is tanzanite, "Mukoko Circles". api.mzizi.dev does not serve the row's `accent` yet (mzizi-dev/mzizi-api-gateway#62, on its `staging`), so the `LOCAL_BRAND_MINERALS` bridge now keeps supplying the terracotta `--brand-accent` while canon's mineral matches and canon has no accent; `brand-circles.css` is unchanged apart from its header comment.

### Added (@bundu/ui, @nyuchi/ui): `brand-circles.css`, tanzanite with a terracotta `--brand-accent`

Mukoko Circles (circles.mukoko.com) is tanzanite primary + terracotta accent (owner decision, 2026-10-06). The canon row is corrected in mzizi-dev/mzizi-registry#449. The overlay sets `--primary` and `--ring` to tanzanite and `--brand-accent` to terracotta, light and dark, and both packages export it. The generator learns an optional accent family per brand. A `LOCAL_BRAND_MINERALS` bridge entry can now `supersede` a snapshot row that canon is correcting; once the snapshot catches up, canon wins.

## [@bundu/ui 0.4.0] - 2026-10-06

The release of `staging` to `main` after `@bundu/ui` 0.3.0, which npm has had since
2026-10-05 (published from `main` at `4ce82a7`). Under the org versioning policy this
release is the next minor, so `@bundu/ui` is 0.4.0: it carries every `@bundu/ui` entry
below, down to the 0.3.0 heading, which were merged into `staging` after 0.3.0 left
`main`. `@nyuchi/ui` (0.3.0) and `@bundu/server` (0.1.0) have no package changes and
are not republished. Three repository entries below (the README's design-system link,
the versioning policy and the last "Changed (repository)" list) were already on `main`
when 0.3.0 was published.

### Changed (repository): the registry pin follows the v4.4.0 release on registry `main`

`scripts/registry-ref.json` moves from `95318a9` on registry `staging` to `5067b5e`, mzizi-dev/mzizi-registry#447. That is the v4.4.0 release of `staging` to `main`, and its tree is the same as `95318a9` plus the version bump (mzizi-dev/mzizi-registry#446). No package file changes: `pnpm registry:check` reports all 86 files identical, and `contracts/` match at the new pin (66 contracts). The packages are now built from a released registry commit rather than a `staging` one.

### Added (@bundu/ui): the Nyuchi console's form, chart and table deltas, and the registry primitives

The registry pin moves to mzizi-dev/mzizi-registry#443 (`95318a9` on registry `staging`). That PR takes four deltas from the Nyuchi console (`nyuchi/nyuchi-platform` `console/web`) into the Dashboard Standard contracts.

- **`app/FormField.astro`** (contract `app/form-field` 1.1.0):
  - `as: "textarea"` with `rows` (default 5), or `as: "select"` with `options` (`{ value, label }[]`) and `emptyOption`. Both have the same wiring and app density as the input; a read-only select is disabled.
  - `type` adds `number`, `date` and `file`. `accept` and `multiple` apply to a file input, which never carries a value; `min`, `max` and `step` to number and date inputs.
  - `inputmode` adds `numeric` and `decimal`.
  - `wide` spans both FormLayout columns.
- **`app/FormLayout.astro`** (1.1.0): `enctype: "multipart/form-data"` for a form with a file field.
- **`app/BarChart.astro`** (1.1.0): column-layout axis labels never crowd. At most 6 show from `sm` up; below `sm`, only the first, the middle (from 5 points) and the last.
- **`app/DataTable.astro`** (1.1.0): a cell's `tone` (`neutral`, `success`, `warning`, `info`, `accent` or `premium`) is a status pill, `data-slot="status"` in the mineral status colours. `badge` keeps the registry badge variants.
- **`ui/variants`:** `appTextareaClasses`, `appFileInputClasses`, `STATUS_TONES` / `StatusTone` and `statusToneClasses`.
- **The registry primitives** with `ui/` contracts are now shipped as `@bundu/ui/{Alert,Button,Card,Input,Label,Skeleton,StatusBadge}.astro`. The `app/` builds of Alert, Button, Card, Input, Label and Skeleton now come from the registry's `app-*` files (mzizi-dev/mzizi-registry#428). `NativeSelect`, `SegmentedControl` and `Toaster` follow mzizi-dev/mzizi-registry#441 and #442.

### Changed (repository): trusted publishing only, and a never-published package fails clearly

Owner decision, 2026-10-05: npm publishing is trusted publishing (OIDC) only, with no
npm token ever; the `NPM_TOKEN` org secret is deleted. The short-lived token fallback for
first publishes is gone from the Release workflow and `scripts/release-publish.mjs`.
npm attaches a trusted publisher only to an existing package, so the script now checks
each unpublished package first: when npm answers `E404` for its name, it is reported as
"failed" with the manual first-publish steps (`npm login --auth-type=web`, `pnpm pack`,
`npm publish <tgz> --access public`, then add its trusted publisher and re-run), and its
dependants stay blocked. Every child process runs with `NODE_AUTH_TOKEN`, `NPM_TOKEN`
and `npm_config_*_authToken` variables stripped. `setup-node` no longer gets a
`registry-url`, so no `.npmrc` placeholder token can mask a failed OIDC exchange. The
README's "Publishing" section has the owner steps. No package changes.

### Changed (repository): `@bundu/ui` and `@bundu/server` are built from the Mzizi registry

Owner decision, 2026-10-04: `mzizi-dev/mzizi-registry` is the single source of every component in every format. The 54 Astro components and their modules moved there (mzizi-dev/mzizi-registry#430), beside each component's `.tsx` and `.rs`, and this repo now builds them from it.

- **`pnpm registry:sync`** (`scripts/sync-registry.mjs`) writes, from the registry at the commit pinned in `scripts/registry-ref.json`:
  - every `@bundu/ui` `.astro` component and the modules they use (`lib/utils`, `ui/variants`, `app/nav`, `icons`, `breadcrumbs`, `safe-area`, `discover/open`);
  - every `@bundu/server` helper (the registry's `n4-safety/server-*.ts`, the TypeScript mirror of `mzizi-roots-server`);
  - the brand-mark PNGs;
  - the contract runner.

  `scripts/registry-map.json` names the package file each registry item becomes. `scripts/registry-imports.mjs` rewrites the registry's flat imports into the published layout, and its test checks every mapped file survives the round trip.

- **`pnpm registry:check`**, run by the new `Registry` workflow on every PR and push, fails if any of those files differs from the registry, or if a package holds an `.astro` that the registry does not. The same workflow checks `contracts/` at the same pin. Never edit these files here: fix the registry, then bump the pin.
- **Package APIs are unchanged.** Every export keeps its path and its props.
- **`@nyuchi/ui` is not built from the registry.** It is Svelte, and the registry has no Svelte format.

### Added

- **`@bundu/ui`: the Discover detail pattern** (mzizi-dev/mzizi-registry#429): `@bundu/ui/discover/DetailHero.astro`, `DiscoverBreadcrumb.astro`, `MetaList.astro`, `DetailActions.astro` and `RelatedRail.astro`, each with its registry contract.
- **`@bundu/ui/discover/open`** (`openInMukokoUrl`) builds the canonical Open in Mukoko link, `https://mukoko.com/open/<service>/<id>`. `OpenInApp` (contract 1.1.0) gains `service` and `id`, and `href` stays as an override.
- **`@bundu/ui`: contracts for every component.** The `site/` family covers Hero, Section, SectionHeader, Container, Breadcrumb, Icon, SocialIcon and MineralStrip. The `ui/` family covers NativeSelect, SegmentedControl, Toaster and SafeAreaFrame. `src/app/contracts.test.ts` runs all 59.
- **`@bundu/ui`: `Hero` no longer renders `@bundu/ui/ui/button` (React) under Astro.** It uses an internal pure-Astro `CtaButton` that renders the same markup from the same `buttonVariants`.
- **`SafeAreaFrame` draws SVG geometry** instead of inline `style` attributes, so pages can keep `style-src 'self'`.
- **`Breadcrumb` and `SocialIcon` gain a root `data-slot`.**

- **`@bundu/ui`: `SegmentedControl`, `NativeSelect`, `Toaster` and
  `SafeAreaFrame`** (`@bundu/ui/<Name>.astro`), first used by nyuchi-tools
  (`nyuchi/workspace-tools`). `SegmentedControl` is native radios, so it needs
  no script; `NativeSelect` is a real `<select>` in the pill input style;
  `Toaster` is `window.toast(message, kind?)` in a polite live region, for
  client-side feedback (server-rendered flash messages stay with
  `@bundu/ui/app/Toast.astro`); `SafeAreaFrame` draws a canvas shape with its
  platform-covered bands, and its geometry, `safeAreaBands`, is exported from the
  root and `@bundu/ui/safe-area` with the same numbers as the registry's
  `safe-area-frame` in React and Rust (mzizi-dev/mzizi-registry#398). `Icon`
  gains `image`, `layers`, `mail`, `grid`, `download`, `upload`, `copy`, `sun`,
  `moon`, `sparkle`, `shield` and `history`. `src/components.test.ts` renders
  each through Astro's container API. None of the four has a registry contract
  yet, so they are not under `@bundu/ui/app/*`.

### Added (repository): the README links the published Mzizi design system

The README links the Design System artifact
(<https://claude.ai/artifact/G8CCtAbZ8w717uQ3R5itCc>), the Mzizi design system published on
claude.ai, and names its source of truth: the `design-system/` folder in
`mzizi-dev/mzizi-registry`, arriving with mzizi-registry#418. No package changes.

### Changed (repository): releases publish with npm trusted publishing (OIDC), not `NPM_TOKEN`

npm refused the `NPM_TOKEN` secret (401), so nothing published. The Release workflow
now publishes by [npm trusted publishing](https://docs.npmjs.com/trusted-publishers):
the job's GitHub OIDC token (`id-token: write`) is exchanged for a short-lived token for
each package, and no npm token is read. The workflow installs npm 11.21.0 (pinned;
trusted publishing needs npm >= 11.5.1) and prints `npm --version`;
`scripts/release-publish.mjs` packs each package with `pnpm pack` (which still rewrites
`workspace:` ranges and runs `prepack`) and publishes the tarball with
`npm publish <tarball> --access public`, with provenance. The already-published skip,
the versioning policy check, the tags and releases (`RELEASE_BUMP_TOKEN`) and the
"Not published" failure are unchanged. Each package needs a one-time trusted publisher
setup on npmjs.com before it can publish this way; the README's "Publishing" section has
the steps. No package changes.

### Changed (repository): releases follow the org versioning policy

The Release workflow checks each unpublished version against the org's shared calculator
(nyuchi/.github `next-version.mjs`, at a pinned commit) before publishing it. A version
that is not the next minor above that package's highest version on npm is refused, with the
version it should be, and the other packages still publish. A major needs a manual run with
`bump: major`.

### Changed (repository)

- **`pnpm contracts:fetch` reads every contract family** (`FAMILIES` in
  `scripts/contract-paths.mjs`: `app`, `discover`), and the path guard accepts
  only those directories.
- **The canon snapshot carries `events` (Mukoko Events).** `api.mzizi.dev` now
  serves canon's `events` row (mzizi-dev/mzizi-registry#411, through
  mzizi-dev/mzizi-api-gateway#39), so the `LOCAL_BRAND_MINERALS` bridge for it is
  gone. `brand-events.css` names its canon row, and the `--brand-accent` usage
  note in `tokens.css` and `color-scheme.css` says "Mukoko Events" where it said
  "nhimbe". No value changes.
- **The canon parity gates compare values, not text.** `pnpm canon:parity` and
  `canon:fetch --check` parse both snapshots before comparing. The org
  formatter puts a short array such as `"aliases": ["nhimbe"]` on one line,
  which changed the text but not the value, and the text comparison failed on
  that whitespace.
- **The release workflow pins every action to a commit SHA** (the version in a
  trailing comment), keeps no credential in the checkout, and gives
  `NPM_TOKEN` and `RELEASE_BUMP_TOKEN` only to the step that uses each one.
- **The release workflow publishes each package on its own.** One package npm
  refuses no longer stops the others: the rest publish, get tagged and released,
  and the job fails at the end naming what did not publish. A package whose
  workspace dependency is not on npm is held back, not published uninstallable.

## [@bundu/ui 0.3.0, @nyuchi/ui 0.3.0, @bundu/server 0.1.0] - 2026-10-04

The first release from the release workflow, which publishes and tags on merge to
`main` with no hand-pushed tag (mzizi-dev/packages-npm#25). Owner decision, 2026-10-04:
versions that were bumped here but never published are reset to the org versioning
policy, so each package's next release is one minor above what npm has. npm has
`@bundu/ui` 0.2.0 and `@nyuchi/ui` 0.2.0, so both are 0.3.0; `@bundu/server` is new,
at 0.1.0.

**This one entry carries all of the unreleased entries before it.** The changes this
file recorded under `@bundu/ui` 0.3.0, 0.4.0, 0.4.1 and 0.5.0, `@nyuchi/ui` 0.3.0 and
0.4.0, and the Discover Standard (Unreleased) are all here. None of those versions
reached npm, and 0.4.0, 0.4.1 and 0.5.0 are not used. Breaking changes are marked
**Breaking**.

### Added

- **`@bundu/server` 0.1.0 — a new package: server-side helpers**, the companion to
  `@bundu/ui` as `mzizi-roots-server` is to `mzizi-roots`. Dependency-free on Web APIs,
  so it runs in Astro server routes, Node 20+ and Cloudflare Workers alike:
  `createSealer` (AES-256-GCM values bound to a purpose, wire-compatible with the Rust
  sealer in the Nyuchi console backend, checked both ways), `randomToken`,
  `pkceChallenge`, cookie helpers with safe defaults, `createFlash` (one-shot messages
  carried as a key, never text), the theme preference, `safeBack` (same-origin return
  paths, refusing `//`, `\` and control characters), `parseOrigin` (bare `https`
  origins), `withSecurityHeaders`, and the table query and paging core. Built from
  TypeScript to `dist/` with declarations on `prepack`. 36 unit tests. Tracking:
  mzizi-dev/packages-npm#19.
- **`@bundu/ui` — `@bundu/ui/lib/table` now re-exports `@bundu/server/table`**, which
  holds the code, and `@bundu/ui` depends on `@bundu/server`. The same API.
- **`@bundu/ui` — app patterns for signed-in apps and consoles** (`@bundu/ui/app/*`).
  `AppShell`, `SideNav`, `AccountMenu`, `PageHeader`, `DataTable` (one card per row on
  phones), `FilterBar`, `Pagination`, `DetailPanel`, `FormLayout`, `FormField`,
  `StateMessage`, `Toast`, `StatTile` and `BarChart`, and the primitives under them
  (`Button`, `Badge`, `Card`, `Alert`, `Input`, `Label`, `Skeleton`). All are **pure
  Astro**: no React or other framework under them and no client JavaScript. `Badge`
  follows the Mzizi registry's `badge` contract (`default`, `secondary`, `destructive`,
  `outline`, `ghost`, `link`). Plus `@bundu/ui/lib/table` (`parseTableQuery`,
  `filterRows`, `paginate`, `withParams`). Built for the Nyuchi console's move to Astro
  and Rust (nyuchi/nyuchi-platform#330), which keeps local copies until this release
  is published.
- **`@bundu/ui` — `@bundu/ui/ui/variants`.** The class recipes (`buttonVariants`,
  `cardVariants`, `alertVariants`, `inputClasses`, `labelClasses`, `skeletonClasses`,
  `badgeClasses`) with no React in them, shared by the React primitives and the Astro
  components. Each `.tsx` still exports its own recipe, so existing imports keep
  working.
- **`@bundu/ui` — rendering tests for the app patterns.** `src/app/app.test.ts` renders
  every component through Astro's container API with **no framework renderer
  registered**, and checks the semantics each one promises (landmarks, labels, `aria-*`
  wiring, escaped cell text, no `<script>` and no island), plus a source check that no
  app component imports a framework. `@bundu/ui` gains a `test` script, a
  `vitest.config.ts` (Astro's `getViteConfig`) and an `astro` dev dependency; the root
  `pnpm test` runs each package's tests. Not in the tarball.

- **`brand-kweli.css` (malachite) and `brand-learning.css` (gold), in both
  packages**, so Kweli and Nyuchi Learning dashboards can adopt the Mzizi
  Dashboard Standard (mzizi-dev/mzizi-registry#404). Owner decisions,
  2026-10-04: Kweli is malachite (it used to borrow Mukoko's tanzanite), and
  Nyuchi Learning / education is gold, because every Nyuchi brand is gold.
  Canon's ecosystem table now carries `kweli`, `learning`, `news` and
  `weather` rows (mzizi-dev/mzizi-registry#409); until the snapshot picks them
  up through `/v1/brand`, `LOCAL_BRAND_MINERALS` gives the same answers, and
  the news and weather overlays now cite canon instead of the mini-app accent
  table. A canon row that disagrees still fails the generator. New
  `scripts/brand-overlays.test.mjs` checks, in both packages, that every
  decided brand ships on its decided family, that every overlay repoints
  `--primary` and `--ring` only, and that every overlay is exported.
- **Brand overlays for six sub-apps, in both packages:** `brand-nhimbe.css`
  (malachite), `brand-lingo.css` (cobalt), `brand-bushtrade.css` (gold),
  `brand-campfire.css` (malachite), `brand-news.css` (cobalt) and
  `brand-weather.css` (cobalt), so their dashboards can adopt the Mzizi
  Dashboard Standard (mzizi-dev/mzizi-registry#404). Generated like the others:
  the first four from canon's ecosystem table; news and weather have no canon
  row yet, so their mineral comes from the registry's own mini-app accent table
  (`lib/tokens/index.ts` `brandOverrides`) until canon carries one, and a canon
  row that disagrees fails the generator. Each repoints `--primary` and
  `--ring` only.
- **`@bundu/ui` — a contract for every app component.** The 31 components under
  `@bundu/ui/app/*` each have a Mzizi component contract, authored in
  mzizi-dev/mzizi-registry (`contracts/`, mzizi-dev/mzizi-registry#404) and
  shipped in `contracts/` (exports `@bundu/ui/contracts/index.json`,
  `…/contracts/app/*` and the schema). New `src/app/contracts.test.ts` renders
  every component in every named state and evaluates its clauses, selector
  checks, fine and coarse pointer heights, the brand-overlay rule (no colour
  values; minerals only as declared status colours), the no-JS rule, and that
  its props and slots are the contract's. An unevaluable clause fails.
  `pnpm contracts:fetch` / `contracts:check` sync the copy from the registry.
  Together the contracts are the Mzizi Dashboard Standard.

- **`@bundu/ui` — Button `destructive` and `destructive-outline` variants**
  in both `buttonVariants` (`ui/button`) and `appButtonVariants`
  (`app/Button.astro`). They use only the `destructive` /
  `destructive-foreground` tokens, so brand overlays never change them. Use
  `destructive` for the one irreversible action on a page and
  `destructive-outline` for secondary ones (revoke, remove). The Button
  contract delta is on mzizi-dev/mzizi-registry#404. This replaces the
  console's local `TODO(mzizi)` destructive buttons
  (nyuchi/nyuchi-platform#330).
- **`@bundu/ui` — the app patterns become a full-width product dashboard.**
  New under `@bundu/ui/app/*`: `WorkspaceSwitcher`,
  `QuickSearch` and `CommandPalette` (⌘K), `TopBarAction`, `Toolbar` and
  `ToolbarMenu`, `StatTiles`, `InfoTip`, `EmptyState`, and `BrandMark` with the
  official Nyuchi mark (the Mzizi registry's bee icon pair, scaled to 128px, in
  `assets/brand/`). `@bundu/ui/app/nav` (and the root) gains `groupNav`,
  `currentHref`, `flattenNav`, `searchNav` and `matchesQuery`. `Icon` gains 36
  app glyphs. `ui/variants` gains `appButtonVariants` and `appInputClasses`.
  Built for the Nyuchi console (nyuchi/nyuchi-platform#330).

- **`styles/brand-events.css`** (Mukoko Events; owner decisions, 2026-10-04,
  [mukoko-dev/nhimbe#155](https://github.com/mukoko-dev/nhimbe/issues/155): the nhimbe
  brand is retired, the events platform is Mukoko Events at events.mukoko.com, and its
  mineral stays malachite): the Mukoko Events overlay (malachite), exported
  in both packages. Canon's row is `events` (mzizi-dev/mzizi-registry#411). Until
  the snapshot carries it, the mineral is bridged in `LOCAL_BRAND_MINERALS`.

#### The Mzizi Discover Standard (`@bundu/ui`)

Owner decision, 2026-10-04: the discover pages of news, events, circles and
weather must be identical, so they move into the Mukoko super-app on the web
unchanged (mzizi-dev/mzizi-registry#413).

- **Eleven pure Astro components, `@bundu/ui/discover/*`**: `DiscoverShell`,
  `DiscoverMeta`, `DiscoverHero`, `DiscoverSearch`, `CategoryChips`,
  `CategoryChip`, `DiscoverSection`, `ResultGrid`, `DiscoverCard` (variants
  `article`, `event`, `circle`, `place`), `LoadMore` and `OpenInApp`. No client
  JavaScript, no inline styles, and each works in a server-filled shell
  (`{{placeholders}}`).
- **Contracts**: `contracts/discover/` (11), fetched from the registry, rendered
  in every state by `src/app/contracts.test.ts`; `src/discover/discover.test.ts`
  renders a whole Discover page and the server-filled mode.

### Changed

- **Repository tooling: Vite+ 1.0.** `vite-plus` joins the root dev dependencies
  (`prettier` stays, for the token generator only), and `vp check` (format plus
  type-aware lint) is the repo's check. Source files in both packages were re-wrapped
  by the formatter, and `@nyuchi/ui`'s `Breadcrumb` writes its JSON-LD closing tag as
  `<\/script>` (the same string at runtime) so the linter can parse the component.
  No API change.
- **Removed `.github/workflows/lint.yml`.** The `mzizi-dev` org ruleset now runs the shared lint on every pull request through `mzizi-dev/.github`'s `org-lint.yml`, publishing the same five `lint / …` checks, so the repo's own caller only ran lint a second time.

- **Breaking — `AppShell` is full width.** A fixed sidebar (16.25rem) and a main
  column filling the rest, with no `max-w-[96rem]` centred container; the nav
  is rendered once (the sidebar is a popover drawer below 64rem) instead of
  twice; new slots `workspace`, `search`, `actions`, `overlay`; new props
  `collapsed`, `persist`, `footerLinks`, `sidebarLabel`, `id`. The sidebar
  collapses to an icon rail.
- **Breaking — `SideNav` shows the label only.** An item's `description` (or
  the earlier `summary`) is a tooltip and the link's `aria-describedby`, no longer
  printed under the label. Takes `groups` with icons, badges and nested items;
  flat `items` still work.
- **App density.** `Button` (36px; 48px on touch), `Input`, `FilterBar`,
  `DataTable` (~40px rows, 14px text), `Pagination`, `DetailPanel`,
  `FormLayout`, `PageHeader` (a 20px title and a `docsHref` pill, no rule),
  `StatTile` (`info` tooltip) and `AccountMenu` are compact with a fine pointer
  and keep 44–48px targets on touch. `StateMessage kind="empty"` is an
  `EmptyState` card. Headings inside `AppShell` use the body sans.
- `AppShell` and `CommandPalette` each carry one small enhancement script (the
  collapse cookie and Escape for tooltips; the ⌘K shortcut and live filtering);
  everything works without them. The app components stay framework-free.

- **Brand fills from canon.** The generator now emits `--color-<mineral>-brand`
  (the mineral's brand `hex` from canon, the same in both themes) and
  `--color-<mineral>-on-brand` (whichever of the mineral's own container pair
  has the higher WCAG contrast on it) in `tokens.css`, `theme.css`,
  `color-scheme.css` and `tokens.json`, for both packages. Light-mode
  `--color-gold` stays the deep `lightHex` for text on light surfaces.
- **`AppShell` `accent`.** A mineral whose brand fill colours primary actions
  and the current item's indicator inside the shell (`"gold"` for Nyuchi:
  #FFD740 with #3E2723 text, about 11:1). Text links and the focus ring keep
  the contrast-safe primary and ring.
- **`StatTile` trend.** The badge is short and never wraps ("+12.5%",
  "−3 pts", "No change"), with "vs …" after it as quiet text; screen readers
  still hear the full sentence once.
- **`BrandMark`.** 28px by default, and the official mark in its deeper,
  higher-contrast colourway with a tighter frame (the bundu-ecosystem-icons
  pair), still scaled to 128px and never redrawn.

- **`@nyuchi/ui` is 0.3.0.** 0.2.0 is on npm, so the eight
  brand overlays added since (`brand-nhimbe`, `brand-lingo`, `brand-bushtrade`,
  `brand-campfire`, `brand-news`, `brand-weather`, `brand-kweli`,
  `brand-learning`) need a new version to ship. Additive only: new exports.

- **No inline `style` attributes anywhere**, so a page's CSP needs no
  `style-src-attr 'unsafe-inline'`. `MineralStrip` colours its segments from
  its stylesheet (`data-mineral`); `AppShell accent` is `data-accent` plus the
  shell's stylesheet; `BarChart` draws bars as SVG geometry. The contract
  runner now fails any rendered `style` attribute.
- **`app/FilterBar`**: `search={false}` leaves the search field out (selects
  only); `searchLabel` and `q` are optional; a select whose value is `""` is no
  longer an active filter, so it no longer shows "Clear".
- **Contracts**: `app/filter-bar` 1.1.0, `app/app-shell` 1.1.0, `app/bar-chart`
  1.0.1.
- **`.link` in `globals.css`**: inline text links, underlined at rest (WCAG
  1.4.1). Upstreamed from circles.mukoko.com, which defined it locally.

### Changed (repository)

- **Releases are automatic.** `.github/workflows/release.yml` replaces `publish.yml`.
  On every push to `main` it runs the token check and the tests, publishes each
  package whose `package.json` version is not on npm yet (with npm provenance), then
  tags it `<name>@<version>` (for example `@bundu/ui@0.3.0`) and creates a GitHub
  release from that version's section here, using `RELEASE_BUMP_TOKEN`. Bumping a
  package's version in a PR is the release; a merge that bumps nothing publishes
  nothing. The old `v*` tags stay as history; new tags are per package.

### Changed (canon snapshot)

- **The canon snapshot carries `kweli`, `learning`, `news` and `weather`.**
  `pnpm canon:fetch` after api.mzizi.dev's registry pin moved to
  mzizi-registry `50fc537` (mzizi-dev/mzizi-registry#409; mzizi-api-gateway#38):
  `tokens/canon.snapshot.json` gains the four `ecosystem` rows. The generator's
  `LOCAL_BRAND_MINERALS` bridge entries for them, and the stale `mzizi` one
  (canon has carried that row since the hematite decision), are removed, so
  every overlay's mineral now comes from canon. The four overlays, in both
  packages, are unchanged apart from their header comment, which now cites
  canon. No colour changes.

### Deprecated

- **`styles/brand-nhimbe.css`** is now a generated re-export of `brand-events.css`
  (`@import "./brand-events.css";`), so existing imports keep working. Import
  `brand-events.css` in new code. `DEPRECATED_OVERLAY_ALIASES` in
  `scripts/generate-tokens.mjs` generates it, and a test keeps it a pure
  re-export.

## [@bundu/ui 0.2.0, @nyuchi/ui 0.2.0] - 2026-09-30

Published to npm from the `v0.2.0` tag. `@nyuchi/ui` 0.2.0 is **Breaking**: the Svelte 5
library replaces the Astro components published as 0.1.2.

### Added

- **`@bundu/ui` — `Hero` media slot and split layout.** All of these are optional, and
  with none of them `Hero` renders byte-identical markup to 0.1.1.
  - A named `media` slot renders a demo, screenshot or live widget. It sits beside the
    text column under `layout="split"`, or below it under the default `layout="stack"`.
  - `layout="split"` puts text and media side by side from the `lg` breakpoint and
    stacks them, text first, below it.
  - `badge` renders a short status pill above the headline.
  - `variant="showcase"` gives a richer, token-only background.
  - `mediaLabel` gives the media region an accessible name.
- **Both — `styles/color-scheme.css`, an opt-in file that follows the OS colour
  scheme.** It repeats `tokens.css`'s dark block under
  `@media (prefers-color-scheme: dark)` for sites with no theme script, and an explicit
  `data-theme="light"` or `.light` still wins. Its selector is `:root:where(…)`, so a
  brand overlay imported after it keeps its `--primary`. It is generated like every
  other token file, bringing the count to 20, and exported as
  `./styles/color-scheme.css`.
- **`@bundu/ui` — `Icon` glyphs `search`, `code` and `terminal`.**
- **`@bundu/ui` — `TabsContent` `forceMount`.** It renders an inactive panel's content
  (still `hidden`), so a statically rendered tab set, with no hydration, carries every
  panel in its HTML. The default is unchanged.
- **`@bundu/ui` — `.gradient-showcase` utility** in `styles/globals.css`. It lays soft
  washes of the brand `--primary` and cobalt over `--background`, with no hex and no
  image.
- **Both — the type scale, reading widths and named spacing in `styles/theme.css`.**
  This adds `--text-display` … `--text-caption` with their line-height, tracking and
  weight, `--container-narrow` / `--container-prose`, and `--spacing-xxs` …
  `--spacing-2xl-plus`. These values are read from each package's `tailwind-preset.mjs`,
  so the Tailwind v4 path and the v3 preset share one definition. Without them, the
  Astro components' `text-display`, `text-body-lg` and `eyebrow` classes had no value
  under the v4-only setup the README recommends.
- **Both — all 21 Mzizi colour families** in `styles/tokens.css`, under one `--color-*`
  namespace: 7 minerals, 7 heritage tones and 7 experimental tones. It also carries the
  nine-step surface ladder (`--pitch` … `--wash`, plus `--surface-muted`) and the
  connectivity status trio (`--syncing`, `--offline`, `--neutral`). That is 113 custom
  properties, up from 62. (#9)
- **Both — `styles/theme.css`**, a native Tailwind v4 `@theme` entrypoint, so no
  `tailwind.config.mjs` is needed. (#9)
- **Both — `tokens.json`.** It holds the same values in machine-readable form, including
  every custom property resolved to a literal hex per mode, for Expo and Satori. (#9)
- **Both — `brand-shamwari.css` (sodalite) and `brand-mzizi.css` (hematite).** Mzizi's
  brand mineral is hematite by owner decision (2026-09-30), recorded in canon as
  mzizi-dev/mzizi-registry#378. (#9)
- **Both — `tailwind-palette.mjs`**, the generated colour map shared by the v3 preset
  and `theme.css`. (#9)
- **`@bundu/ui` — package exports** for `./styles/theme.css`,
  `./styles/brand-shamwari.css`, `./styles/brand-mzizi.css`, `./tokens.json` and
  `./tailwind-palette`. (#9)
- **`@nyuchi/ui` — a Svelte 5 / SvelteKit component library on the same tokens.** It
  covers Alert, Avatar, Badge, Breadcrumb, Button, Card, Checkbox, Container, Input,
  Label, Select, Separator, Skeleton, SocialIcon, Switch, Tabs, Textarea and Tooltip, with
  `brand-*.css` overlays and a Tailwind preset. (#6)
- **Repository — token gates.** These scripts, and a `Tokens` workflow that runs them,
  are new (#9):
  - `pnpm tokens:check` is offline and runs in every CI job and in `prepack`.
  - `pnpm canon:parity` reaches the network, runs in CI only, and refuses to run outside
    CI.
  - `pnpm canon:fetch` regenerates the snapshot. Every token file is generated from
    `tokens/canon.snapshot.json`, which is cross-checked against `api.mzizi.dev/v1/brand`
    and mzizi-registry's `palette.source.ts`.
- **Repository — this changelog.**

### Changed

- **Both — Breaking (visual): six token values move to canon.** Apps that load a brand
  overlay keep their brand primary, and apps that set these tokens themselves are
  unaffected. (#9)

  | Token                           | Before    | After     |
  | ------------------------------- | --------- | --------- |
  | `--background` (light)          | `#faf9f4` | `#f3f3f1` |
  | `--background` (dark)           | `#100f0e` | `#0e0d0c` |
  | `--card` (dark)                 | `#1a1917` | `#131211` |
  | `--muted` (light)               | `#f4f2ec` | `#e5e4e1` |
  | `--secondary` (light)           | `#f4f2ec` | `#e5e4e1` |
  | `--primary` (unbranded default) | cobalt    | tanzanite |

  The `--primary` change follows canon's doctrine, which reserves cobalt for links and
  info. `--ring` stays cobalt. `--canvas` and `--popover` follow `--background` and
  `--card` as before.

- **Both — heritage tones move to `--color-<name>`** (for example `--color-savanna`). The
  old `--heritage-<name>` names are still declared as aliases and resolve to the same
  values. (#9)
- **`@nyuchi/ui` — `brand-bundu.css` is now copper, not terracotta**, matching canon and
  `@bundu/ui`. (#9)
- **`@nyuchi/ui` — `styles/globals.css` no longer carries its own copy of the palette.**
  It `@import`s the generated `tokens.css` and keeps only its `@layer` component and
  utility rules. (#9)
- **Both — the Tailwind preset's colour map is generated**, and the `@nyuchi/ui` safelist
  is built from the full family list. (#9)
- **Both — `repository`, `homepage` and `bugs`** point at `mukoko-dev/packages-ui`, and
  the README links are absolute so they resolve inside the npm tarball.

### Deprecated

- **Both — `--heritage-<name>` custom properties.** Use `--color-<name>`. The aliases
  still resolve and will be removed in a later minor release, with its own entry here.

### Removed

- **`@nyuchi/ui` — Breaking: the Astro components.** 0.1.2 on npm shipped
  `Breadcrumb.astro`, `SocialIcon.astro` and the `src/index.ts` breadcrumb helpers.
  0.2.0 is the Svelte library, with `Breadcrumb.svelte` and `SocialIcon.svelte` in their
  place. Astro sites should use `@bundu/ui`, which carries the Astro components. (#6)

### Fixed

- **Both — the `tokens.css` header** no longer claims the hex values are "the DB's source
  of truth". No Mzizi token data lives in a database. (#9)

## [@bundu/ui 0.1.1] - 2026-07-03

### Added

- `styles/tokens.css`, a Tailwind-free token file that `globals.css` now `@import`s, so
  plain-CSS sites can use the palette. It is exported as `./styles/tokens.css`.
- The seven heritage tones, as `--heritage-*`.
- `[data-theme="dark"]` support beside `.dark` in the tokens and brand overlays.

### Changed

- `brand-bundu.css` uses copper for `--primary` and `--ring`, not terracotta.

## [@bundu/ui 0.1.0] - 2026-07-03

### Added

- **First release of the marketing UI kit.**
  - Astro components: `Hero`, `Section`, `SectionHeader`, `Container`, `MineralStrip`,
    `Icon`, `SocialIcon` and `Breadcrumb` (with valid `BreadcrumbList` JSON-LD), plus
    `deriveBreadcrumbs`.
  - shadcn-style CVA + `cn()` React primitives.
  - A `globals.css` on the seven mineral tokens, the `brand-bundu`, `brand-nyuchi` and
    `brand-mukoko` overlays, and a Tailwind preset. (#5)

## [@nyuchi/ui 0.1.2] - 2026-05-22

### Changed

- Publish workflow only: a `workflow_dispatch` trigger. No package content changed. This
  is the only 0.1.x version on npm.

## [@nyuchi/ui 0.1.1] - 2026-05-22

### Changed

- Publish workflow only: Node is pinned. No package content changed. Tagged, not
  published to npm.

## [@nyuchi/ui 0.1.0] - 2026-05-22

### Added

- **First version**, extracted from `bundu-labs/marketing` `packages/ui` and renamed from
  `@bundu-labs/ui`. It carries the Astro `Breadcrumb` and `SocialIcon` components and the
  breadcrumb helpers. Tagged, not published to npm. (#1)

[Unreleased]: https://github.com/mukoko-dev/packages-ui/compare/v0.1.2...HEAD
[@bundu/ui 0.1.1]: https://github.com/mukoko-dev/packages-ui/commit/b76dc6f
[@bundu/ui 0.1.0]: https://github.com/mukoko-dev/packages-ui/pull/5
[@nyuchi/ui 0.1.2]: https://github.com/mukoko-dev/packages-ui/releases/tag/v0.1.2
[@nyuchi/ui 0.1.1]: https://github.com/mukoko-dev/packages-ui/releases/tag/v0.1.1
[@nyuchi/ui 0.1.0]: https://github.com/mukoko-dev/packages-ui/releases/tag/v0.1.0
