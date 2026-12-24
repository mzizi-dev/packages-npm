import { describe, expect, it } from "vite-plus/test";
import { toIdentity } from "./registry-identity.mjs";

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
