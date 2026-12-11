/**
 * Read queries and types for the shared Sanity blog schema, moved upstream
 * from @bundu-labs/sanity-blog. Each query takes a client with a `fetch`
 * method, so this file imports nothing from Sanity and each site keeps its
 * own project, dataset and credentials.
 */

/** The one method these queries need from a Sanity client. */
export interface SanityFetchClient {
  fetch<R = unknown>(
    query: string,
    params?: Record<string, unknown>,
  ): Promise<R>;
}

/**
 * Shared blog content types across nyuchi, bundu (newsroom + research),
 * and mukoko. The shapes are intentionally a superset of what any one
 * app uses — fields that are required in one app and optional in
 * another are marked optional here so the same projection can serve
 * every caller. Bundu, for example, has posts authored before the
 * taxonomy migration that have no category at all; nyuchi and mukoko
 * never ship category-less posts but tolerate the optionality.
 */

export type Mineral =
  | "cobalt"
  | "tanzanite"
  | "malachite"
  | "gold"
  | "terracotta";

export type ArticleType = "Article" | "NewsArticle" | "BlogPosting";

export interface BlogAuthor {
  name: string;
  slug?: string;
  role?: string;
  bio?: string;
  image?: string;
  /** Alt text set on the author headshot in the studio. */
  imageAlt?: string;
  /** Author social profile URLs from the author doc, fed into
   * JSON-LD Person.sameAs for Google knowledge-graph disambiguation. */
  sameAs?: string[];
  /** Team-page fields. Present only when the editor has flagged the
   * author as `teamMember` in the studio. `getTeamMembers()` filters
   * by `teamMember == true`. Post bylines and author pages also pull
   * teamTitle, tagline, location and website. */
  teamMember?: boolean;
  /** Optional /team-page title override (e.g. "Founding Trustee ·
   * Technology & Innovation"). Falls back to `role` when blank. */
  teamTitle?: string;
  /** Optional short italic line rendered under the name on /team. */
  tagline?: string;
  /** City rendered next to the role on /team (e.g. "Harare"). */
  location?: string;
  /** Optional personal website link, separate from social profiles. */
  website?: string;
  /** Sort order on /team. Lower numbers first; absent values sort to
   * the end alphabetically. */
  teamOrder?: number;
}

export interface BlogSeo {
  /** Overrides <title> + og:title; emitted verbatim by the layout
   * without any app-specific affix. */
  metaTitle?: string;
  /** Overrides <meta name="description"> + og:description. */
  metaDescription?: string;
  /** Resolved URL of the per-post social card image. Overrides the
   * hero image for OG / Twitter cards. */
  ogImage?: string;
  /** Alt text for the social card image. */
  ogImageAlt?: string;
  /** Per-post override for the Article JSON-LD @type. NewsArticle
   * makes the post eligible for Google News Top Stories. */
  articleType?: ArticleType;
  /** Robots noindex,nofollow for review/preview posts that need a
   * public URL but should not be indexed. */
  noindex?: boolean;
}

export interface BlogCategory {
  title: string;
  slug: string;
  mineral: Mineral;
  description?: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  description: string;
  author: BlogAuthor;
  pubDate: string;
  updatedDate?: string;
  /** Optional to accommodate bundu's pre-taxonomy posts. Apps that
   * always ship a category (nyuchi, mukoko) can narrow this at the
   * call site. */
  category?: BlogCategory;
  tags: string[];
  featured: boolean;
  heroImage?: string;
  /** Alt text set on the hero image in the studio. */
  heroImageAlt?: string;
  body: string;
  seo?: BlogSeo;
  /** Initiative this post belongs to. Bundu uses it to silo
   * /education/newsroom (audience = "education") from future Gov
   * Tech / Foundation-wide surfaces. Nyuchi and Mukoko don't set
   * this — it's optional package-side so they're unaffected. */
  audience?: string;
}

/**
 * Lighter shape returned by listing queries (index, tag, author,
 * category landing pages). Drops `body` (the full markdown source —
 * typically 2-10 KB per post and never rendered on a listing) and
 * `seo` (the per-post override block — only consumed by the detail
 * route). For a 20-post blog this saves ~40-200 KB per SSR render.
 *
 * Feeds (RSS, JSON) still need `body` to render full-text articles;
 * those routes call `getAllPostsForFeed()` which returns full
 * `BlogPost`s.
 */
export type BlogPostCard = Omit<BlogPost, "body" | "seo">;

/**
 * Slugify a tag string for use in URLs. Lowercases, replaces any
 * run of non-[a-z0-9] with a single dash, trims leading/trailing
 * dashes. Mirrors studio AutoSlugInput rules so a Sanity slug field
 * and a URL slug agree.
 *
 * The leading/trailing dash trim uses a manual scan rather than
 * regex so CodeQL's polynomial-regex checker doesn't flag the
 * unbounded `-+` quantifier on user-supplied input.
 */
export function tagSlug(tag: string): string {
  const collapsed = tag.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  let start = 0;
  let end = collapsed.length;
  while (start < end && collapsed[start] === "-") start++;
  while (end > start && collapsed[end - 1] === "-") end--;
  return collapsed.slice(start, end);
}

/**
 * Canonical GROQ projection for a blog post. Kept identical across
 * every consumer so the BlogPost type returned to app code has the
 * same shape regardless of which dataset / project it came from.
 *
 * The category and author both use `coalesce(field->{...}, fallback)`
 * so reads stay resilient through the taxonomy migrations
 * (scripts/migrate-{nyuchi,bundu}-taxonomy.mjs): pre-migration posts
 * still carry string values, post-migration posts carry references,
 * and both shapes render correctly.
 *
 * Mineral defaults to `cobalt` so a category doc that hasn't picked
 * a mineral yet still renders with a valid token.
 */
/**
 * Card projection — everything a listing page needs to render a
 * post tile. Identical to `POST_PROJECTION` minus `body` (the full
 * markdown source) and `seo` (per-post detail-page overrides). Used
 * by index / tag / author / category landing queries to keep the
 * SSR payload small.
 */
/** Author fields pulled onto every post byline. */
const AUTHOR_FIELDS = `
  name,
  "slug": slug.current,
  role,
  bio,
  "image": image.asset->url,
  "imageAlt": image.alt,
  sameAs,
  teamTitle,
  tagline,
  location,
  website
`;

/**
 * Publish date with a fallback to the document's creation time, so a
 * post saved without `pubDate` renders a real date instead of
 * `new Date(null)` → 1 January 1970. Listing queries order by the
 * same expression so the fallback date also sorts correctly.
 */
export const POST_DATE = `coalesce(pubDate, _createdAt)`;

/**
 * Filter shared by every post-listing query: a post needs a slug to
 * have a URL, and editors can hide a published post with the
 * `draft` toggle. `!= true` keeps posts that never set the field.
 */
export const LISTABLE_POST_FILTER = `_type == "post" && defined(slug.current) && draft != true`;

/*
 * Author resolution, in order:
 *   1. `author` is a reference → the author doc.
 *   2. `author` is a legacy plain string ("Bryan Fawcett" or "Bryan
 *      Fawcett — The Bundu Foundation") → the author doc whose name
 *      the string starts with, so those posts get the same author
 *      link, headshot, role and Person JSON-LD as referenced posts.
 *   3. No author doc matches ("Framework Team") → the plain name.
 */
export const POST_CARD_PROJECTION = `
  _id,
  title,
  "slug": slug.current,
  description,
  "author": coalesce(
    author->{ ${AUTHOR_FIELDS} },
    *[_type == "author" && defined(name) && string::startsWith(^.author, name)][0]{ ${AUTHOR_FIELDS} },
    { "name": author }
  ),
  "pubDate": ${POST_DATE},
  updatedDate,
  "category": coalesce(
    category->{
      title,
      "slug": slug.current,
      "mineral": coalesce(mineral, "cobalt"),
      description
    },
    select(defined(category) => { "title": category, "slug": category, "mineral": "cobalt" })
  ),
  "tags": coalesce(tags, []),
  featured,
  audience,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt
`;

/**
 * Full projection — card fields plus `body` and `seo`. Used by
 * `getPostBySlug()` (the detail route needs both) and by
 * `getAllPostsForFeed()` (RSS / JSON feeds render full-text body).
 */
export const POST_PROJECTION = `
  ${POST_CARD_PROJECTION},
  body,
  "seo": seo{
    metaTitle,
    metaDescription,
    "ogImage": ogImage.asset->url,
    "ogImageAlt": ogImage.alt,
    articleType,
    noindex
  }
`;

/**
 * Read queries for the shared Sanity blog schema. Each function
 * takes a configured `SanityClient` as its first argument so the
 * package stays project-/dataset-agnostic — apps pass whichever
 * client matches the surface they're rendering. Bundu uses this to
 * point one set of calls at the newsroom dataset and another at
 * the research dataset.
 */

/**
 * Listing query — every published post, lightest projection (no
 * `body`, no `seo`). Powers index, tag, author, and category
 * landing pages.
 */
export async function getAllPosts(
  client: SanityFetchClient,
): Promise<BlogPostCard[]> {
  // Require a slug: a post without one has no canonical URL, so it can't
  // be linked from a listing (and would render a `/blog/undefined` card).
  // Same guard as getAllPostSlugs — keeps slug-less published posts from
  // leaking onto the site until an editor gives them a slug.
  return client.fetch<BlogPostCard[]>(
    `*[${LISTABLE_POST_FILTER}] | order(${POST_DATE} desc) { ${POST_CARD_PROJECTION} }`,
  );
}

/**
 * Feed variant of `getAllPosts` — same set of posts, full projection
 * with `body` so the RSS / JSON feed routes can render full-text
 * articles. Kept separate from `getAllPosts` so listing pages don't
 * pay the body-transfer cost.
 */
export async function getAllPostsForFeed(
  client: SanityFetchClient,
): Promise<BlogPost[]> {
  // Require a slug: feed items need a resolvable `link`/`id`, and a
  // slug-less post would emit `/blog/undefined` into RSS + JSON Feed.
  // Mirrors getAllPosts / getAllPostSlugs so bad data can't reach a feed.
  return client.fetch<BlogPost[]>(
    `*[${LISTABLE_POST_FILTER}] | order(${POST_DATE} desc) { ${POST_PROJECTION} }`,
  );
}

export async function getPostBySlug(
  client: SanityFetchClient,
  slug: string,
): Promise<BlogPost | null> {
  return client.fetch<BlogPost | null>(
    `*[${LISTABLE_POST_FILTER} && slug.current == $slug][0] { ${POST_PROJECTION} }`,
    { slug },
  );
}

export async function getAllPostSlugs(
  client: SanityFetchClient,
): Promise<string[]> {
  // Guard against posts missing a slug: without `defined(slug.current)` the
  // projection yields `null` entries, which Astro's getStaticPaths rejects
  // with GetStaticPathsInvalidRouteParam and fails the whole static build.
  return client.fetch<string[]>(`*[${LISTABLE_POST_FILTER}].slug.current`);
}

/**
 * Posts that carry a given tag. Filters in app code because GROQ's
 * string-manipulation primitives don't cover slug normalisation —
 * the dataset is small enough that this is a non-issue. Returns the
 * canonical tag display form alongside the posts so the landing
 * page can render the editor's chosen casing.
 */
export async function getPostsByTagSlug(
  client: SanityFetchClient,
  slug: string,
): Promise<{ tag: string; posts: BlogPostCard[] }> {
  const all = await getAllPosts(client);
  const matches = all.filter((p) => p.tags.some((t) => tagSlug(t) === slug));
  const canonical =
    matches.flatMap((p) => p.tags).find((t) => tagSlug(t) === slug) ?? slug;
  return { tag: canonical, posts: matches };
}

/**
 * Author landing — the author doc plus every published post by
 * that author within the supplied client's dataset. Returns null
 * when no author doc carries the slug, so the page can 404 honestly
 * instead of rendering an empty card. Posts list may still be empty
 * if the author has not published anything yet.
 */
export async function getAuthorWithPosts(
  client: SanityFetchClient,
  slug: string,
): Promise<{ author: BlogAuthor; posts: BlogPostCard[] } | null> {
  return client.fetch<{ author: BlogAuthor; posts: BlogPostCard[] } | null>(
    `*[_type == "author" && slug.current == $slug][0]{
      "author": {
        name,
        "slug": slug.current,
        role,
        bio,
        "image": image.asset->url,
        "imageAlt": image.alt,
        sameAs,
        teamTitle,
        tagline,
        location,
        website
      },
      // Match referenced posts and legacy string bylines (same
      // name-prefix rule as the post projection).
      "posts": *[${LISTABLE_POST_FILTER} && (author._ref == ^._id || string::startsWith(author, ^.name))]
        | order(${POST_DATE} desc) { ${POST_CARD_PROJECTION} }
    }`,
    { slug },
  );
}

export async function getAllAuthorSlugs(
  client: SanityFetchClient,
): Promise<string[]> {
  return client.fetch<string[]>(
    `*[_type == "author" && defined(slug.current)].slug.current`,
  );
}

/**
 * Team-page roster. Pulls every `author` doc flagged
 * `teamMember == true` and returns it shaped for the /team page —
 * the byline projection deliberately ignores the team fields so a
 * person can be authored once in the studio and serve both
 * surfaces (byline + /team) from one record.
 *
 * Sort: `teamOrder` ascending (absent values pushed to the end via
 * coalesce), then by name to stabilise ties. Editors set
 * `teamOrder` when the visual hierarchy needs to be deliberate
 * (founders first, etc.).
 */
export async function getTeamMembers(
  client: SanityFetchClient,
): Promise<BlogAuthor[]> {
  return client.fetch<BlogAuthor[]>(
    `*[_type == "author" && teamMember == true] | order(coalesce(teamOrder, 999), name) {
      name,
      "slug": slug.current,
      role,
      bio,
      "image": image.asset->url,
      sameAs,
      teamMember,
      teamTitle,
      tagline,
      location,
      website,
      teamOrder
    }`,
  );
}

/** Every unique tag that appears on a published post. Drives the
 * `/blog/tags` index page. */
export async function getAllTags(client: SanityFetchClient): Promise<string[]> {
  const raw = await client.fetch<string[]>(
    `array::unique(*[${LISTABLE_POST_FILTER}].tags[])`,
  );
  return (raw ?? []).filter((t): t is string => typeof t === "string");
}

/**
 * Posts filtered by a category slug. Handles both the post-migration
 * shape (category is a reference) and the pre-migration shape
 * (category is a string) so the query keeps working through the
 * taxonomy migration.
 */
export async function getPostsByCategory(
  client: SanityFetchClient,
  categorySlug: string,
): Promise<BlogPostCard[]> {
  return client.fetch<BlogPostCard[]>(
    `*[${LISTABLE_POST_FILTER} && (category->slug.current == $slug || category == $slug)] | order(${POST_DATE} desc) { ${POST_CARD_PROJECTION} }`,
    { slug: categorySlug },
  );
}

/**
 * Binds every read query to a single client so app code can use the
 * zero-arg shape (`getAllPosts()` rather than `getAllPosts(sanity)`).
 * Returns an object of bound functions — each app's `sanity.ts`
 * spreads it into its public surface.
 *
 * Apps with a single dataset (nyuchi, mukoko) bind once. Bundu's
 * dual-dataset model binds twice — once per dataset — and wraps
 * the newsroom side with the additional audience filter.
 */
export function bindSanityClient(client: SanityFetchClient) {
  return {
    getAllPosts: () => getAllPosts(client),
    getAllPostsForFeed: () => getAllPostsForFeed(client),
    getPostBySlug: (slug: string) => getPostBySlug(client, slug),
    getAllPostSlugs: () => getAllPostSlugs(client),
    getPostsByTagSlug: (slug: string) => getPostsByTagSlug(client, slug),
    getPostsByCategory: (categorySlug: string) =>
      getPostsByCategory(client, categorySlug),
    getAuthorWithPosts: (slug: string) => getAuthorWithPosts(client, slug),
    getAllAuthorSlugs: () => getAllAuthorSlugs(client),
    getAllTags: () => getAllTags(client),
    getTeamMembers: () => getTeamMembers(client),
  };
}
