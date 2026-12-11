/**
 * Canonical domains and the ecosystem roster for the Bundu family of sites
 * (bundu.org, nyuchi.com, mukoko.com). Moved upstream from the marketing
 * monorepo package @bundu-labs/domains; framework-free, no imports.
 */

export const DOMAINS = {
  // === The three main public sites ===
  // www. canonical for all three sites — Google was hitting the
  // apex hosts as a separate property and splitting indexing signal.
  // nyuchi.com redirects apex → www at the Vercel edge (see
  // apps/nyuchi/vercel.json redirects block). bundu.org is the exception:
  // its apex is reserved for a separate app and is NOT attached to, or
  // redirected by, its marketing Vercel project — only www.bundu.org is.
  bundu: "https://www.bundu.org",
  nyuchi: "https://www.nyuchi.com",
  // All three sites serve www (owner decision, 2026-11-14, superseding the
  // 2026-10-04 apex choice): mukoko.com 308s to www.mukoko.com at the edge,
  // so canonicals, sitemaps and links point at www. The web super app is a
  // separate app at app.mukoko.com (mukoko-dev/super-app-web), and
  // mukoko.com/open/* plus the two app-link files under /.well-known/ are
  // served by the "Open in Mukoko" Worker, not by this site.
  mukoko: "https://www.mukoko.com",
  // The Mukoko web super app: where "Open Mukoko" and "Sign in" go.
  mukokoApp: "https://app.mukoko.com",

  // === Sub-brands and sister surfaces ===
  // Bundu Education sits at bundu.org/education (a path, not a subdomain).
  // Nyuchi Learning sits at nyuchi.com/learning. Use `url("bundu",
  // "/education")` or `url("nyuchi", "/learning")` for cross-app links.
  shamwariAi: "https://shamwari.ai",
  barstool: "https://kweli.mukoko.com",
  // Mukoko Weather: the consumer face of the Bundu Weather Commons.
  mukokoWeather: "https://weather.mukoko.com",
  zip: "https://travel-info.co.zw",

  // === Partners outside the ecosystem ===
  // Travel partner of ZIP (travel-info.co.zw); its site is built with Mzizi.
  iconicExpeditions: "https://iconic-expeditions.com",

  // === Nyuchi-operated service URLs ===
  platform: "https://platform.nyuchi.com",
  // Workspace Tools — signatures, the Studio and the MCP server (the site
  // rebuilt 2026-11-14 on this repo's pattern — nyuchi/workspace-tools
  // issue 142).
  tools: "https://tools.nyuchi.com",
  docs: "https://docs.nyuchi.com",
  // Customer support (Intercom help centre and messenger).
  support: "https://support.nyuchi.com",
  // The Nyuchi API. bundu.org reads the AI Guardrail Standard from it at
  // build time (apps/bundu/src/lib/ai-guardrails.ts).
  nyuchiApi: "https://api.nyuchi.com",
  // The standards register: every standard the Bundu ecosystem adopts
  // or proposes (bundu-labs/bundu-standards). bundu.org reads it at
  // build time (apps/bundu/src/lib/standards.ts).
  standards: "https://standards.bundu.org",
  // The Living Laboratory: reproducible experiments, results published whatever they show.
  lab: "https://lab.bundu.org",
  // Term URIs for every Bundu standard (bundu-labs/bundu-standards).
  vocab: "https://vocab.bundu.org",
  // Status page is not yet live — when it ships, add `status:
  // "https://status.nyuchi.com"` here and re-export STATUS_URL from
  // apps/nyuchi/src/data/ecosystem.ts.

  // === Self-hosted Sanity studios (one Vercel project each, served
  // as a static build of the matching studio-*/ workspace). Editors
  // log in via Sanity's own auth flow against the project's CORS
  // allowlist — see docs/studio-self-hosting.md for setup. ===
  studioNyuchi: "https://studio.nyuchi.com",
  studioBundu: "https://studio.bundu.org",
  studioMukoko: "https://studio.mukoko.com",

  // === GitHub orgs ===
  githubBundu: "https://github.com/bundu-labs",
  githubNyuchi: "https://github.com/nyuchi",
  githubNyuchiGov: "https://github.com/nyuchiGOV",
  githubOpenNTL: "https://github.com/openNTL",
  githubSiafuDB: "https://github.com/siafuDB",
  githubShamwari: "https://github.com/shamwari-ai",

  // === Mzizi design system / MCP (legacy design portal retired → 308 → mzizi.dev) ===
  designMcp: "https://mzizi.dev/mcp",

  // === Mzizi surfaces (the design system, registry API, MCP and docs) ===
  // `mzizi` replaced `designPortal`: the Nyuchi Design System no longer
  // exists and its portal is mzizi.dev (owner, 2026-11-12).
  // mzizi.dev/mcp is a 308 to mcp.mzizi.dev/mcp; new links name the
  // endpoint itself. Mzizi is a Bundu Foundation project, built by Nyuchi;
  // the console at app.mzizi.dev is operated by Nyuchi.
  mzizi: "https://mzizi.dev",
  mziziDocs: "https://docs.mzizi.dev",
  mziziApi: "https://api.mzizi.dev",
  mziziMcp: "https://mcp.mzizi.dev/mcp",
  githubMzizi: "https://github.com/mzizi-dev",
} as const;

export type DomainKey = keyof typeof DOMAINS;

/** Build a path on one of the canonical domains. */
export function url(domain: DomainKey, path = ""): string {
  const base = DOMAINS[domain];
  if (!path) return base;
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}

export const MZIZI_PLUGIN_INSTALL = {
  marketplace: "/plugin marketplace add mzizi-dev/mzizi-registry",
  install: "/plugin install mzizi@mzizi",
} as const;

/**
 * Canonical Bundu Ecosystem taxonomy.
 *
 * Single source of truth for "who lives where in the ecosystem".
 * Every site that lists ecosystem members (pillars, initiatives,
 * sub-brands) imports from here. If the structure changes — a new
 * pillar, a renamed sub-brand, a moved initiative — it changes here
 * and every site picks it up.
 *
 * Taxonomy:
 *
 *   - foundation: the umbrella (Bundu Foundation).
 *   - pillar:     a top-level brand the Foundation governs. Currently
 *                 Bundu Labs (research), Mukoko (consumer),
 *                 Nyuchi (commercial), Shamwari AI (community).
 *   - initiative: a Foundation-governed effort that is not a pillar
 *                 (ZIP, Bundu Education, Nyuchi Gov Tech).
 *   - sub-brand:  a branded surface that lives under a pillar and has
 *                 its own external domain (Mukoko Kweli under Mukoko).
 *                 Mukoko mini-apps that do not have their own external
 *                 domain (e.g. Campfire) are surfaces, not ECOSYSTEM rows —
 *                 they live in @bundu-labs/mukoko-surfaces.
 */

export type Mineral =
  | "cobalt"
  | "tanzanite"
  | "malachite"
  | "gold"
  | "terracotta"
  | "sodalite"
  | "copper";

export type EcosystemKind =
  | "foundation"
  | "pillar"
  | "initiative"
  | "sub-brand";

export interface EcosystemMember {
  slug: string;
  name: string;
  kind: EcosystemKind;
  /** Slug of the parent; undefined only for the foundation row. */
  parent?: string;
  /** One-sentence positioning used on roster pages and cards. */
  tagline: string;
  url: string;
  mineral: Mineral;
}

export const ECOSYSTEM: EcosystemMember[] = [
  {
    slug: "bundu",
    name: "Bundu Foundation",
    kind: "foundation",
    tagline:
      "The Foundation (Zimbabwe CLG). Its main activity is research into infrastructure gaps in African and emerging markets; everything else — pillars, initiatives and projects — is downstream of that research. It governs the open standards and holds the intellectual property of the pillars. Bundu is Shona for wilderness.",
    url: DOMAINS.bundu,
    mineral: "copper",
  },
  {
    slug: "bundu-labs",
    name: "Bundu Labs",
    kind: "pillar",
    parent: "bundu",
    tagline:
      "The research pillar — the Foundation's development arm. Research into infrastructure gaps in African and emerging markets, published as open standards, benchmarks, and frameworks, then built into products Nyuchi and Mukoko operate. Builds Nyuchi Gov Tech.",
    url: url("bundu", "/research"),
    mineral: "sodalite",
  },
  {
    slug: "mukoko",
    name: "Mukoko",
    kind: "pillar",
    parent: "bundu",
    tagline:
      "The consumer pillar, a product of Nyuchi Africa built and operated by Nyuchi, and the proof that research reaches production. Africa's privacy-first social super-app, running on the Nyuchi API — Mukoko Events, Weather, News, Kweli and more under one Mukoko account.",
    url: DOMAINS.mukoko,
    mineral: "tanzanite",
  },
  {
    slug: "nyuchi",
    name: "Nyuchi Africa",
    kind: "pillar",
    parent: "bundu",
    tagline:
      "The commercial pillar. Frontier infrastructure sold to organisations, consumers, communities, and governments — a growing product portfolio.",
    url: DOMAINS.nyuchi,
    mineral: "gold",
  },
  {
    slug: "shamwari",
    name: "Shamwari AI",
    kind: "pillar",
    parent: "bundu",
    tagline:
      "The community pillar. African AI companion — the Digital Twin's conversational interface. Bundu IP, implemented across Nyuchi and Mukoko surfaces and sold commercially under Nyuchi.",
    url: DOMAINS.shamwariAi,
    mineral: "cobalt",
  },
  {
    slug: "zip",
    name: "Zimbabwe Information Platform",
    kind: "initiative",
    parent: "bundu",
    tagline:
      "A Bundu Foundation initiative. Verification, directories, and travel-and-business information for domestic and international use. Works hand-in-hand with Mukoko Kweli and the wider Nyuchi platform.",
    url: DOMAINS.zip,
    mineral: "gold",
  },
  {
    slug: "bundu-education",
    name: "Bundu Education",
    kind: "initiative",
    parent: "bundu",
    tagline:
      "The Foundation's education initiative. Nyuchi Learning is its commercial product.",
    url: url("bundu", "/education"),
    mineral: "malachite",
  },
  {
    slug: "nyuchi-govtech",
    name: "Nyuchi Gov Tech",
    kind: "initiative",
    parent: "bundu",
    tagline:
      "The Foundation's government services initiative. Digital ecosystems for governments across Africa — identity, records, payments, and service-delivery rails sized for sovereign deployments. Built by Bundu Labs; unlike the other initiatives, the programme and its commercial product share one name. First project: Zimpass Arrival.",
    url: DOMAINS.githubNyuchiGov,
    mineral: "copper",
  },
  {
    slug: "barstool",
    name: "Mukoko Kweli",
    kind: "sub-brand",
    parent: "mukoko",
    tagline:
      "A Mukoko sub-brand. POI discovery and hospitality reviews — a knowledge-graph traversal surface built on Mukoko Places verification data.",
    url: DOMAINS.barstool,
    mineral: "terracotta",
  },
];

/** All four pillars in canonical display order (research, consumer, commercial, community). */
export const PILLARS = ECOSYSTEM.filter((m) => m.kind === "pillar");

/** Foundation initiatives — siblings to pillars under the Foundation. */
export const INITIATIVES = ECOSYSTEM.filter((m) => m.kind === "initiative");

/** Look up a ecosystem member by slug. Returns undefined if no match. */
export function ecosystemMember(slug: string): EcosystemMember | undefined {
  return ECOSYSTEM.find((m) => m.slug === slug);
}

/**
 * Does `member` live on a different origin than the site identified by
 * `currentSlug`? Used by Footers and ecosystem cards to decide whether
 * to open the link in a new tab.
 */
export function isExternalFrom(
  member: EcosystemMember,
  currentSlug: string,
): boolean {
  return member.slug !== currentSlug;
}

/**
 * Open-source technical projects governed by the Bundu Foundation.
 *
 * Projects are different from ECOSYSTEM rows: they are open-source code
 * artifacts (mostly GitHub repos), not branded marketing entities. ZIP
 * is NOT a project — it is a Foundation initiative (see ECOSYSTEM).
 */
export interface FoundationProject {
  slug: string;
  name: string;
  tagline: string;
  /** Canonical repo URL. */
  repo: string;
  /** Optional public site if the project has one. */
  site?: string;
  mineral: Mineral;
}

export const FOUNDATION_PROJECTS: FoundationProject[] = [
  {
    slug: "ntl",
    name: "OpenNTL (NTL)",
    tagline:
      "The Neural Transfer Layer — signal-based data transfer for decentralised networks. Replaces APIs with neural propagation. One of the Foundation's core technical projects; lives in its own GitHub organisation, separate from bundu-labs.",
    repo: DOMAINS.githubOpenNTL,
    site: "https://openntl.org",
    mineral: "cobalt",
  },
  {
    slug: "honeycomb",
    name: "Nyuchi Honeycomb",
    tagline:
      "Gives people sovereignty and control over their personal data. Data lives on the device and in a decentralised storage network; the cloud becomes only a relay, the transport layer between them. In active development. Operated by Nyuchi; governed by the Foundation.",
    repo: url("githubBundu", "/honeycomb"),
    mineral: "gold",
  },
  {
    slug: "siafudb",
    name: "SiafuDB",
    tagline:
      "The embedded graph database for the device, the edge and the browser: offline-first, with sync between devices built in. Pure Rust, Apache 2.0. Released as v0.4.0; build from source. The data store underneath the Mukoko Twin.",
    repo: url("githubSiafuDB", "/siafudb"),
    site: "https://siafudb.org",
    mineral: "malachite",
  },
  {
    slug: "cell",
    name: ".cell",
    tagline:
      "The data store for one entity: a person, a household or a business. One record that is the same in a file or a database, with its facts and its words kept from drifting apart. Maps directly to SiafuDB and lives beside it in the siafuDB organisation. Proposed, 0.1.0 draft; the reference implementation is moving to Rust.",
    repo: url("githubSiafuDB", "/cell"),
    mineral: "gold",
  },
  {
    slug: "harare-metro",
    name: "Harare Metro",
    tagline:
      "Open-source public-transport routing for Harare. The data backbone behind Mukoko Transport and Nyuchi Logistics — community data flowing into the open commons.",
    repo: url("githubBundu", "/harare-metro"),
    mineral: "terracotta",
  },
  {
    slug: "weather-commons",
    name: "Bundu Weather Commons",
    tagline:
      "Open weather and agricultural data for Africa, held by the Foundation: ground readings from StationKit hosts and national services, blended global forecasts, climate normals and agriculture datasets, every record attributed. Nyuchi runs the pipeline; Mukoko Weather turns it into advice.",
    repo: url("githubNyuchi", "/stationkit"),
    mineral: "malachite",
  },
  {
    slug: "mzizi",
    name: "Mzizi",
    tagline:
      "The open toolkit the whole ecosystem is built with: a design system with a 21-colour-family palette led by the seven African minerals, a component registry (Rust first), a CLI toolchain, skills for web and server architecture, and a free MCP server. It is also a programming language built to make Rust easier to write, still in research (Phase 0). Install the Claude plugin to build with it.",
    repo: url("githubMzizi"),
    site: url("mzizi"),
    mineral: "cobalt",
  },
];
