import { describe, expect, it } from "vite-plus/test";
import {
  DOMAINS,
  url,
  ECOSYSTEM,
  PILLARS,
  ecosystemMember,
  FOUNDATION_PROJECTS,
  type DomainKey,
} from "./domains.js";

describe("DOMAINS", () => {
  it("every value is a fully-qualified https origin with no trailing slash", () => {
    for (const [key, value] of Object.entries(DOMAINS)) {
      expect(value, `${key} starts with https://`).toMatch(/^https:\/\//);
      expect(value, `${key} no trailing slash`).not.toMatch(/\/$/);
      expect(value, `${key} no whitespace`).toBe(value.trim());
    }
  });

  it("every value is a unique origin", () => {
    const values = Object.values(DOMAINS);
    expect(new Set(values).size).toBe(values.length);
  });

  it("Bundu Education and Nyuchi Learning live at paths, not subdomains", () => {
    // Guardrail from AGENTS.md: there is no `bunduEducation` constant.
    expect((DOMAINS as Record<string, unknown>).bunduEducation).toBeUndefined();
    expect((DOMAINS as Record<string, unknown>).nyuchiLearning).toBeUndefined();
  });

  it("the three primary brand origins are present and canonical", () => {
    expect(DOMAINS.bundu).toBe("https://www.bundu.org");
    expect(DOMAINS.nyuchi).toBe("https://www.nyuchi.com");
    expect(DOMAINS.mukoko).toBe("https://www.mukoko.com");
  });

  it("the Mukoko web super app has its own origin, apart from marketing", () => {
    expect(DOMAINS.mukokoApp).toBe("https://app.mukoko.com");
    expect(DOMAINS.mukokoApp).not.toBe(DOMAINS.mukoko);
  });
});

describe("url()", () => {
  it("returns the bare origin when no path is given", () => {
    expect(url("nyuchi")).toBe("https://www.nyuchi.com");
    expect(url("nyuchi", "")).toBe("https://www.nyuchi.com");
  });

  it("joins a leading-slash path without doubling the slash", () => {
    expect(url("nyuchi", "/learning")).toBe("https://www.nyuchi.com/learning");
  });

  it("inserts a slash when the path is missing one", () => {
    expect(url("bundu", "education")).toBe("https://www.bundu.org/education");
  });

  it("handles deep paths and query strings unchanged", () => {
    expect(url("nyuchi", "/products/api-platform?ref=footer")).toBe(
      "https://www.nyuchi.com/products/api-platform?ref=footer",
    );
    expect(url("platform", "/sign-up")).toBe(
      "https://platform.nyuchi.com/sign-up",
    );
  });

  it("rejects unknown domain keys at the type level", () => {
    // @ts-expect-error — "instagram" is not a DomainKey
    url("instagram", "/foo");
    // sanity: known keys typecheck cleanly
    const k: DomainKey = "nyuchi";
    expect(url(k)).toBe(DOMAINS.nyuchi);
  });
});

describe("ECOSYSTEM", () => {
  it("has exactly one foundation row, and it is Bundu", () => {
    const foundations = ECOSYSTEM.filter((m) => m.kind === "foundation");
    expect(foundations).toHaveLength(1);
    expect(foundations[0].slug).toBe("bundu");
  });

  it("has four pillars: Bundu Labs, Mukoko, Nyuchi, Shamwari (research, consumer, commercial, community)", () => {
    expect(PILLARS.map((p) => p.slug)).toEqual([
      "bundu-labs",
      "mukoko",
      "nyuchi",
      "shamwari",
    ]);
  });

  it("every non-foundation member declares a parent", () => {
    for (const m of ECOSYSTEM) {
      if (m.kind === "foundation") continue;
      expect(m.parent, `${m.slug} declares a parent`).toBeDefined();
    }
  });

  it("every declared parent resolves to a real family member", () => {
    for (const m of ECOSYSTEM) {
      if (!m.parent) continue;
      expect(
        ecosystemMember(m.parent),
        `${m.slug} parent=${m.parent} resolves`,
      ).toBeDefined();
    }
  });

  it("pillars and initiatives are parented to the foundation", () => {
    for (const m of ECOSYSTEM) {
      if (m.kind === "pillar" || m.kind === "initiative") {
        expect(m.parent).toBe("bundu");
      }
    }
  });

  it("ZIP is an initiative, not a project", () => {
    expect(ecosystemMember("zip")?.kind).toBe("initiative");
    expect(FOUNDATION_PROJECTS.find((p) => p.slug === "zip")).toBeUndefined();
  });

  it("Shamwari resolves to shamwari.ai", () => {
    expect(ecosystemMember("shamwari")?.url).toBe("https://shamwari.ai");
    expect(DOMAINS.shamwariAi).toBe("https://shamwari.ai");
  });
});

describe("FOUNDATION_PROJECTS", () => {
  it("includes the canonical open-source technical projects", () => {
    expect(FOUNDATION_PROJECTS.map((p) => p.slug).sort()).toEqual([
      "cell",
      "harare-metro",
      "honeycomb",
      "mzizi",
      "ntl",
      "siafudb",
      "weather-commons",
    ]);
  });

  it("every project has a repo URL on a known GitHub org", () => {
    for (const p of FOUNDATION_PROJECTS) {
      expect(p.repo, `${p.slug} has https repo`).toMatch(
        /^https:\/\/github\.com\//,
      );
    }
  });
});
