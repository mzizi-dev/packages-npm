import { describe, expect, test } from "vite-plus/test";

import { makeClientConfig, makeServerConfig, SENTRY_DSN } from "./sentry.js";

describe("sentry options", () => {
  test("client options carry the shared policy and the app tag", () => {
    const marker = { name: "x" };
    const opts = makeClientConfig("mukoko", [marker]);
    expect(opts.dsn).toBe(SENTRY_DSN);
    expect(opts.sendDefaultPii).toBe(false);
    expect(opts.tracesSampleRate).toBe(0.1);
    expect(opts.integrations).toEqual([marker]);
    expect(opts.initialScope.tags.app).toBe("mukoko");
  });

  test("server options never send PII and carry no integrations", () => {
    const opts = makeServerConfig("bundu");
    expect(opts.sendDefaultPii).toBe(false);
    expect("integrations" in opts).toBe(false);
    expect(opts.initialScope.tags.app).toBe("bundu");
  });
});
