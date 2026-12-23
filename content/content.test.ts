import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n";
import { en } from "./en";
import { es } from "./es";
import { CV_FILES, EXTENSION_SCREENSHOT, GITHUB_URL, PUBLIC_REPOS, PULSO_SCREENSHOTS } from "./shared";

const publicFile = (path: string) => join(process.cwd(), "public", path);

/** Paths of every leaf, with array items by index, so both languages can be compared. */
function shape(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) return value.flatMap((item, i) => shape(item, `${prefix}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => shape(item, prefix ? `${prefix}.${key}` : key));
  }
  return [prefix];
}

/** Every string in a dictionary that looks like an href. */
function hrefs(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(hrefs);
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) =>
      (key === "href" || key.endsWith("Href")) && typeof item === "string" ? [item] : hrefs(item),
    );
  }
  return [];
}

/** Every visible string, with the pieces of a rich text joined as they are read. */
function texts(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) {
    const rich = value.some((item) => item && typeof item === "object" && "text" in item);
    if (rich) return [value.map((item) => (typeof item === "string" ? item : item.text)).join("")];
    return value.flatMap(texts);
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => (["href", "icon", "id"].includes(key) ? [] : texts(item)));
  }
  return [];
}

describe("approved copy", () => {
  // Tags become nothing (inline) or a space (<br>), so the text reads as in the browser.
  const reference = readFileSync(join(process.cwd(), "references/v1/index.html"), "utf8")
    .replace(/data:[^"')]+/g, "")
    .replace(/<br>/g, "\n")
    .replace(/<\/?(a|b|i|span)\b[^>]*>/g, "");

  /**
   * Only in the site: the date of stored data when the API fails, and what Tasklane does
   * on the web and through the API, corrected after the design was approved.
   */
  const onlyInSite = [es.home.ridge.ufOn, es.home.tasklane.result.on, es.home.tasklane.result.off];

  it("in Spanish matches the approved design word for word", () => {
    const missing = texts(es.home)
      .filter((text) => !onlyInSite.includes(text))
      .map((text) => text.replace("{year}", "2026"))
      .filter((text) => !reference.includes(text));
    expect(missing).toEqual([]);
  });

  it.each([
    ["es", es, /748 instalaciones en Chrome del 11\/11 al 9\/12 de 2026/],
    ["en", en, /748 installs on Chrome from Nov 11 to Dec 9, 2026/],
  ] as const)("in %s gives the installs figure with its period", (_locale, content, figure) => {
    expect(content.home.hero.lead).toMatch(figure);
    expect(content.home.extension.installs.label).toMatch(/Chrome.*2026/);
  });

  it.each([
    ["es", es],
    ["en", en],
  ] as const)("in %s has no phone number", (_locale, content) => {
    expect(hrefs(content).filter((href) => /^(tel|sms|https:\/\/wa\.me)/.test(href))).toEqual([]);
    expect(texts(content).filter((text) => /(\+?56[\s-]?)?9[\s-]?\d{4}[\s-]?\d{4}/.test(text))).toEqual([]);
  });
});

describe("dictionaries", () => {
  it("have the same structure in Spanish and English", () => {
    expect(shape(en)).toEqual(shape(es));
  });

  it.each([
    ["es", es],
    ["en", en],
  ] as const)("link only to public repositories in %s", (_locale, content) => {
    const repoLinks = hrefs(content).filter((href) => href.startsWith(`${GITHUB_URL}/`));
    const allowed: string[] = Object.values(PUBLIC_REPOS);
    expect(repoLinks.filter((href) => !allowed.includes(href))).toEqual([]);
  });

  it.each([
    ["es", es],
    ["en", en],
  ] as const)("internal links in %s carry their locale prefix", (locale, content) => {
    const internal = hrefs(content).filter((href) => href.startsWith("/") && !href.endsWith(".pdf"));
    expect(internal.length).toBeGreaterThan(0);
    for (const href of internal) expect(href === `/${locale}` || href.startsWith(`/${locale}/`) || href.startsWith(`/${locale}#`)).toBe(true);
  });

  it.each([
    ["es", es],
    ["en", en],
  ] as const)("footer in %s has a {year} placeholder instead of a fixed year", (_locale, content) => {
    expect(content.home.closing.copyright).toContain("{year}");
  });

  it.each([
    ["es", es],
    ["en", en],
  ] as const)("every # link in %s has its section", (locale, content) => {
    const { projects, experience, tools, closing } = content.home;
    const ids = [projects.id, experience.id, tools.id, closing.id];
    const anchors = hrefs(content).filter((href) => href.includes("#"));
    expect(anchors.length).toBeGreaterThan(0);
    for (const href of anchors) {
      const [path, id] = href.split("#");
      expect(["", `/${locale}`], href).toContain(path);
      expect(ids, href).toContain(id);
    }
  });

  it("every page linked from the site exists", () => {
    const pages = [...hrefs(es), ...hrefs(en)]
      .filter((href) => href.startsWith("/") && !href.endsWith(".pdf"))
      .map((href) => href.split("#")[0].replace(/^\/(es|en)/, ""));
    for (const page of new Set(pages)) {
      expect(existsSync(join(process.cwd(), "app/[lang]", page, "page.tsx")), page).toBe(true);
    }
  });

  it("download each language's own CV", () => {
    for (const [locale, content] of [["es", es], ["en", en]] as const) {
      const pdfs = hrefs(content).filter((href) => href.endsWith(".pdf"));
      expect(pdfs.length).toBeGreaterThan(0);
      expect(new Set(pdfs)).toEqual(new Set([CV_FILES[locale]]));
    }
  });
});

describe("files in public/", () => {
  it("has a CV for every locale", () => {
    for (const locale of locales) expect(existsSync(publicFile(CV_FILES[locale])), CV_FILES[locale]).toBe(true);
  });

  it("has the Pulso screenshots", () => {
    const files = [EXTENSION_SCREENSHOT, ...Object.values(PULSO_SCREENSHOTS)].map((s) => s.src);
    for (const file of files) expect(existsSync(publicFile(file)), file).toBe(true);
  });
});
