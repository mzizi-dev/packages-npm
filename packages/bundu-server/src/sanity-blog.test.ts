import { describe, expect, test } from "vite-plus/test";

import { getAllPosts, tagSlug, type SanityFetchClient } from "./sanity-blog.js";

describe("sanity-blog", () => {
  test("tagSlug makes a URL-safe slug", () => {
    expect(tagSlug("Digital Literacy")).toBe("digital-literacy");
  });

  test("queries go through the client it is given", async () => {
    const seen: string[] = [];
    const client: SanityFetchClient = {
      async fetch<R>(query: string): Promise<R> {
        seen.push(query);
        return [] as R;
      },
    };
    await expect(getAllPosts(client)).resolves.toEqual([]);
    expect(seen).toHaveLength(1);
    expect(seen[0]).toContain('_type == "post"');
  });
});
