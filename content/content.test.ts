import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n";
import { en } from "./en";
import { es } from "./es";
import { AVATAR, CV_FILES, GITHUB_URL, PUBLIC_REPOS, PULSO_SCREENSHOTS } from "./shared";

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

  /** Only in the site: the date of stored data when the API fails. */
  const onlyInSite = [es.home.ridge.ufOn];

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

  it("list the projects in the CV order", () => {
    const order = ["tasklane", "pulso", "pulso-extension", "linear-issue-to-pr"];
    expect(es.projects.items.map((p) => p.slug)).toEqual(order);
    expect(en.projects.items.map((p) => p.slug)).toEqual(order);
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
    expect(content.site.footer).toContain("{year}");
  });

  it("download each language's own CV", () => {
    expect(es.cvNavItem.href).toBe(CV_FILES.es);
    expect(es.contact.cta.primary.href).toBe(CV_FILES.es);
    expect(en.cvNavItem.href).toBe(CV_FILES.en);
    expect(en.contact.cta.primary.href).toBe(CV_FILES.en);
  });
});

describe("files in public/", () => {
  it("has a CV for every locale", () => {
    for (const locale of locales) expect(existsSync(publicFile(CV_FILES[locale])), CV_FILES[locale]).toBe(true);
  });

  it("has the profile photo and the Pulso screenshots", () => {
    const files = [AVATAR.src, ...Object.values(PULSO_SCREENSHOTS).map((s) => s.src)];
    for (const file of files) expect(existsSync(publicFile(file)), file).toBe(true);
  });
});
