import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { toIdentity, withBunduUi } from "./registry-identity.mjs";

const path = "n13-identity/mzizi-profile-parts.tsx";

describe("toIdentity", () => {
  it("turns an install path into the file beside it", () => {
    expect(
      toIdentity(
        'import { Button } from "@/components/ui/button"\nimport { cn } from "@/lib/utils"',
        path,
      ),
    ).toBe(
      'import { Button } from "./button.js"\nimport { cn } from "./utils.js"',
    );
  });

  it("knows the icons install under another name", () => {
    expect(toIdentity('import { Check } from "@/lib/icons"', path)).toBe(
      'import { Check } from "./mzizi-icons.js"',
    );
  });

  it("leaves npm packages alone", () => {
    const source = 'import * as React from "react"';
    expect(toIdentity(source, path)).toBe(source);
  });

  it("stops at a component the package does not hold", () => {
    expect(() =>
      toIdentity('import { Tabs } from "@/components/ui/tabs"', path),
    ).toThrow(/no file for @\/components\/ui\/tabs/);
  });
});

describe("withBunduUi", () => {
  const tokens = readFileSync(
    new URL("../packages/bundu-identity/styles/tokens.css", import.meta.url),
    "utf8",
  );

  it("carries the registry's own value for each token", () => {
    expect(withBunduUi(tokens)).toContain(
      "--mineral-tanzanite-light: #4b0082;",
    );
  });

  it("stops when a token differs between the themes, or is gone", () => {
    expect(() =>
      withBunduUi(`${tokens}.dark{--mineral-gold-light: #ffd740;}`),
    ).toThrow(/2 values for --mineral-gold-light/);
    expect(() => withBunduUi("")).toThrow(/0 values/);
  });
});
