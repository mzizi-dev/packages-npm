import { describe, expect, test } from "vite-plus/test";

import { CSP_HEADER_VALUE } from "./csp.js";

describe("CSP_HEADER_VALUE", () => {
  test("forbids framing, plugins and foreign base URIs", () => {
    expect(CSP_HEADER_VALUE).toContain("frame-ancestors 'none'");
    expect(CSP_HEADER_VALUE).toContain("object-src 'none'");
    expect(CSP_HEADER_VALUE).toContain("base-uri 'self'");
  });

  test("is one header line", () => {
    expect(CSP_HEADER_VALUE).not.toMatch(/[\r\n]/);
  });
});
