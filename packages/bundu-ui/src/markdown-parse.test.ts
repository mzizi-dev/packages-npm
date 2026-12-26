// Unit tests for ~~strikethrough~~ and bare http(s) autolinks in the
// zero-DOM markdown parser. The tree is data: no HTML strings.
import { describe, expect, it } from "vite-plus/test";

import {
  markdownBlocks,
  parseInlines,
  parseMarkdown,
  richTextBlocks,
  type MarkdownInline,
} from "./markdown-parse";

const text = (v: string): MarkdownInline => ({ t: "text", v });
const del = (c: MarkdownInline[]): MarkdownInline => ({ t: "del", c });
const strong = (c: MarkdownInline[]): MarkdownInline => ({ t: "strong", c });
const em = (c: MarkdownInline[]): MarkdownInline => ({ t: "em", c });
const code = (v: string): MarkdownInline => ({ t: "code", v });
const link = (
  href: string,
  c: MarkdownInline[],
  title = href,
): MarkdownInline => ({ t: "link", href, title, c });

describe("strikethrough", () => {
  it("reads ~~text~~ as a del node", () => {
    expect(parseInlines("~~old~~")).toEqual([del([text("old")])]);
  });

  it("keeps nested bold and italic inside strikethrough", () => {
    expect(parseInlines("~~**bold** and *it*~~")).toEqual([
      del([strong([text("bold")]), text(" and "), em([text("it")])]),
    ]);
  });

  it("keeps strikethrough inside bold", () => {
    expect(parseInlines("**~~old~~**")).toEqual([strong([del([text("old")])])]);
  });

  it("leaves a marker with no partner as text", () => {
    expect(parseInlines("~~unclosed")).toEqual([text("~~unclosed")]);
    expect(parseInlines("~~")).toEqual([text("~~")]);
  });

  it("does not open or close across whitespace", () => {
    expect(parseInlines("~~ old~~")).toEqual([text("~~ old~~")]);
    expect(parseInlines("~~old ~~")).toEqual([text("~~old ~~")]);
  });

  it("leaves a single tilde and a run of three as text", () => {
    expect(parseInlines("~old~")).toEqual([text("~old~")]);
    expect(parseInlines("~~~old~~~")).toEqual([text("~~~old~~~")]);
  });

  it("does not treat strikethrough inside a code span", () => {
    expect(parseInlines("`~~old~~`")).toEqual([code("~~old~~")]);
  });

  it("does not treat strikethrough inside a fenced code block", () => {
    expect(parseMarkdown("```\n~~old~~\n```")).toEqual([
      { kind: "code", lang: "", v: "~~old~~" },
    ]);
  });

  it("reads strikethrough in a heading, a list item and a table cell", () => {
    expect(parseMarkdown("# ~~gone~~")).toEqual([
      { kind: "h", level: 1, c: [del([text("gone")])] },
    ]);
    const list = parseMarkdown("- ~~gone~~");
    expect(list[0]?.kind).toBe("ul");
    if (list[0]?.kind === "ul")
      expect(list[0].items[0]?.lines[0]).toEqual([del([text("gone")])]);
    const table = parseMarkdown("| a |\n| - |\n| ~~x~~ |");
    expect(table[0]?.kind).toBe("table");
    if (table[0]?.kind === "table")
      expect(table[0].rows[0]?.[0]).toEqual([del([text("x")])]);
  });

  it("keeps an escaped tilde pair as text", () => {
    expect(parseInlines("\\~~old\\~~")).toEqual([text("~~old~~")]);
  });
});

describe("bare autolinks", () => {
  it("links a bare https address", () => {
    expect(parseInlines("see https://example.org/x")).toEqual([
      text("see "),
      link("https://example.org/x", [text("https://example.org/x")]),
    ]);
  });

  it("links a bare http address under the safe policy", () => {
    expect(parseInlines("see http://example.org/x")).toEqual([
      text("see "),
      link("http://example.org/x", [text("http://example.org/x")]),
    ]);
  });

  it("does not keep a bare http address under the https policy", () => {
    expect(parseInlines("see http://example.org/x", "https")).toEqual([
      text("see http://example.org/x"),
    ]);
  });

  it("trims trailing sentence punctuation", () => {
    expect(parseInlines("see https://example.org/x?y=1, and more.")).toEqual([
      text("see "),
      link("https://example.org/x?y=1", [text("https://example.org/x?y=1")]),
      text(", and more."),
    ]);
    expect(parseInlines("end https://example.org/x.")).toEqual([
      text("end "),
      link("https://example.org/x", [text("https://example.org/x")]),
      text("."),
    ]);
    expect(parseInlines("end https://example.org/x;")).toEqual([
      text("end "),
      link("https://example.org/x", [text("https://example.org/x")]),
      text(";"),
    ]);
  });

  it("trims a wrapping parenthesis and keeps a balanced one in the path", () => {
    expect(parseInlines("(see https://example.org)")).toEqual([
      text("(see "),
      link("https://example.org", [text("https://example.org")]),
      text(")"),
    ]);
    expect(parseInlines("https://en.wikipedia.org/wiki/Foo_(bar)")).toEqual([
      link("https://en.wikipedia.org/wiki/Foo_(bar)", [
        text("https://en.wikipedia.org/wiki/Foo_(bar)"),
      ]),
    ]);
  });

  it("does not autolink inside a word", () => {
    expect(parseInlines("xhttps://example.org")).toEqual([
      text("xhttps://example.org"),
    ]);
  });

  it("does not autolink inside a code span or a fenced block", () => {
    expect(parseInlines("`https://example.org`")).toEqual([
      code("https://example.org"),
    ]);
    expect(parseMarkdown("```\nhttps://example.org\n```")).toEqual([
      { kind: "code", lang: "", v: "https://example.org" },
    ]);
  });

  it("does not autolink a second time inside a markdown link's words", () => {
    expect(parseInlines("[see https://a.org](https://b.org)")).toEqual([
      link("https://b.org", [text("see https://a.org")]),
    ]);
  });

  it("refuses credentials, a missing host, and leaves an unsafe scheme as text", () => {
    expect(parseInlines("https://bank.example@evil.example/x")).toEqual([
      text("https://bank.example@evil.example/x"),
    ]);
    expect(parseInlines("https://")).toEqual([text("https://")]);
    expect(parseInlines("javascript:alert(1)")).toEqual([
      text("javascript:alert(1)"),
    ]);
    expect(parseInlines("[x](javascript:alert(1))")).toEqual([text("x")]);
  });

  it("normalises the title of a kept autolink", () => {
    expect(parseInlines("HTTPS://Example.ORG")).toEqual([
      text("HTTPS://Example.ORG"),
    ]);
    expect(parseInlines("https://Example.ORG/Docs")).toEqual([
      link(
        "https://Example.ORG/Docs",
        [text("https://Example.ORG/Docs")],
        "https://example.org/Docs",
      ),
    ]);
  });

  it("still reads a markdown link whose destination is https", () => {
    expect(parseInlines("[docs](https://mzizi.dev/docs)")).toEqual([
      link("https://mzizi.dev/docs", [text("docs")]),
    ]);
  });
});

describe("strikethrough with autolinks", () => {
  it("links a bare address inside strikethrough", () => {
    expect(parseInlines("~~see https://example.org~~")).toEqual([
      del([
        text("see "),
        link("https://example.org", [text("https://example.org")]),
      ]),
    ]);
  });
});

describe("rich text strikethrough", () => {
  it("maps del, s and strike onto a del node", () => {
    expect(richTextBlocks("<p><del>old</del> <s>gone</s></p>")).toEqual([
      {
        kind: "p",
        lines: [[del([text("old")]), text(" "), del([text("gone")])]],
      },
    ]);
  });
});

describe("markdownBlocks", () => {
  it("uses the markdown parser by default", () => {
    expect(markdownBlocks("~~old~~ https://example.org")).toEqual([
      {
        kind: "p",
        lines: [
          [
            del([text("old")]),
            text(" "),
            link("https://example.org", [text("https://example.org")]),
          ],
        ],
      },
    ]);
  });
});

describe("hostile marks stay linear", () => {
  it("finishes unmatched strikethrough and failed bare addresses quickly", () => {
    const strike = "~~a ".repeat(8_000);
    const bad = "https://[".repeat(4_000);
    const t0 = performance.now();
    expect(parseInlines(strike).every((n) => n.t === "text")).toBe(true);
    expect(parseInlines(bad).every((n) => n.t === "text")).toBe(true);
    expect(performance.now() - t0).toBeLessThan(1500);
  });
});
