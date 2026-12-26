// What npm ships: the built files, reached through the package's own exports.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { act, createElement as h } from "react";
import { createRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import * as identity from "@bundu/identity";
import * as rules from "@bundu/identity/rules";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
const DIST = join(import.meta.dirname, "../dist");
afterEach(() => document.body.replaceChildren());

async function draw(element: ReturnType<typeof h>) {
  const box = document.body.appendChild(document.createElement("div"));
  await act(async () => createRoot(box).render(element));
  return box;
}

describe("@bundu/identity", () => {
  it("exports the card, the tabs, the parts and the rules", () => {
    for (const name of [
      "MziziProfileCard",
      "MziziProfileTabs",
      "InterestPicker",
      "ActivityPicker",
      "ThemeChoice",
      "DeviceList",
      "OrganizationList",
      "AddressForm",
      "AppList",
      "WelcomeStep",
      "profileInitials",
    ])
      expect(identity, name).toHaveProperty(name, expect.any(Function));
    // A rule is a function or, like the profile band's shape, a value. Both
    // entries give the same one.
    expect(Object.keys(rules).length).toBeGreaterThan(0);
    for (const [name, rule] of Object.entries(rules))
      expect(identity, name).toHaveProperty(name, rule);
    expect(rules.MINERAL_HEXAGONS).toHaveLength(22 * 4);
  });

  it("draws on a server, signed in and signed out", () => {
    const card = identity.MziziProfileCard;
    expect(renderToString(h(card, { name: "Tariro Moyo" }))).toContain(
      "Tariro Moyo",
    );
    const guest = renderToString(h(card, { signIn: { href: "/sign-in" } }));
    expect(guest).toContain('href="/sign-in"');
  });

  it("tells the app which interest changed, and says it was saved", async () => {
    const onToggle = vi.fn(async () => {});
    const box = await draw(
      h(identity.InterestPicker, {
        interests: [{ id: "farming", label: "Farming" }],
        onToggle,
      }),
    );
    await act(async () => box.querySelector("button")!.click());
    expect(onToggle).toHaveBeenCalledWith("farming", true);
    expect(box.textContent).toContain("Saved");
  });

  it("keeps the rules free of React", () => {
    const read = (file: string) => readFileSync(join(DIST, file), "utf8");
    expect(read("rules.js")).toContain("./registry/mzizi-identity.js");
    expect(read("registry/mzizi-identity.js")).not.toMatch(/\bimport\b/);
  });

  it("never lets a child's profile be public", () => {
    expect(
      rules.profileVisibility("public", { child: true, whenUnset: "public" }),
    ).toBe("connections");
  });

  it("marks each interactive file for the client, as Next.js needs", () => {
    const folder = join(DIST, "registry");
    const screens = readdirSync(folder).filter((file) =>
      /^mzizi-profile-.*\.js$/.test(file),
    );
    expect(screens).toHaveLength(3);
    for (const file of screens)
      expect(readFileSync(join(folder, file), "utf8")).toMatch(
        /^"use client";/,
      );
  });

  it("finds every token it reads, in an app that uses @bundu/ui", () => {
    const read = (path: string) =>
      readFileSync(join(import.meta.dirname, "..", path), "utf8");
    const defined = [
      "../bundu-ui/styles/tokens.css",
      "../bundu-ui/styles/theme.css",
      "../bundu-ui/styles/density.css",
      "../bundu-ui/styles/globals.css",
      "styles/with-bundu-ui.css",
    ]
      .map(read)
      .join("\n");
    const own = ["mzizi-profile", "mzizi-theme", "floor"].map((name) =>
      read(`styles/${name}.css`),
    );
    const names = (css: string, pattern: RegExp) =>
      new Set([...css.matchAll(pattern)].map((match) => match[1]));
    const has = names(`${defined}\n${own.join("\n")}`, /(--[a-z0-9-]+)\s*:/g);
    const reads = names(
      `${own.join("\n")}\n${read("styles/with-bundu-ui.css")}`,
      /var\((--[a-z0-9-]+)\s*\)/g,
    );
    expect([...reads].filter((name) => !has.has(name))).toEqual([]);
  });
});
