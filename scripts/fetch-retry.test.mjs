import { afterEach, expect, test, vi } from "vite-plus/test";

import { fetchRetry } from "./fetch-retry.mjs";

const quick = { wait: 0 };
const answers = (...list) => {
  const fake = vi.fn(async () => {
    const next = list.shift();
    if (next instanceof Error) throw next;
    return new Response("body", { status: next });
  });
  vi.stubGlobal("fetch", fake);
  return fake;
};
afterEach(() => vi.unstubAllGlobals());

test("a 503 and a lost connection are tried again", async () => {
  const fake = answers(503, new TypeError("fetch failed"), 200);
  expect((await fetchRetry("https://x.test", undefined, quick)).status).toBe(
    200,
  );
  expect(fake).toHaveBeenCalledTimes(3);
});

test("a 404 is an answer and comes back at once", async () => {
  const fake = answers(404, 200);
  expect((await fetchRetry("https://x.test", undefined, quick)).status).toBe(
    404,
  );
  expect(fake).toHaveBeenCalledTimes(1);
});

test("a server that stays down is reported, not hidden", async () => {
  const few = { ...quick, tries: 4 };
  const fake = answers(503, 503, 503, 503, 200);
  expect((await fetchRetry("https://x.test", undefined, few)).status).toBe(503);
  expect(fake).toHaveBeenCalledTimes(4);
  answers(...Array.from({ length: 4 }, () => new TypeError("down")));
  await expect(fetchRetry("https://x.test", undefined, few)).rejects.toThrow(
    "down",
  );
});
