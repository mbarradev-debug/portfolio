import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "./proxy";

const SITE = "https://example.com";

function visit(path: string, { cookie, language }: { cookie?: string; language?: string } = {}) {
  const headers = new Headers();
  if (cookie) headers.set("cookie", `NEXT_LOCALE=${cookie}`);
  if (language) headers.set("accept-language", language);
  return proxy(new NextRequest(`${SITE}${path}`, { headers }));
}
const target = (response: Response) => response.headers.get("location")?.replace(SITE, "");

describe("proxy", () => {
  it("prefers the saved language over the browser's", () => {
    expect(target(visit("/", { cookie: "es", language: "en-US,en;q=0.9" }))).toBe("/es");
    expect(target(visit("/", { cookie: "en", language: "es-CL" }))).toBe("/en");
  });

  it("uses the browser's language when nothing valid is saved", () => {
    expect(target(visit("/", { language: "en-US,en;q=0.9" }))).toBe("/en");
    expect(target(visit("/", { cookie: "fr", language: "en" }))).toBe("/en");
  });

  it("falls back to Spanish", () => {
    expect(target(visit("/"))).toBe("/es");
    expect(target(visit("/", { language: "fr-FR" }))).toBe("/es");
  });

  it("keeps the path and the query, with a temporary redirect that varies by visitor", () => {
    const response = visit("/projects/pulso?utm_source=cv", { language: "en" });
    expect(response.status).toBe(307);
    expect(target(response)).toBe("/en/projects/pulso?utm_source=cv");
    expect(response.headers.get("vary")).toBe("Accept-Language, Cookie");
  });

  it.each(["/es", "/en/projects/pulso", "/es/unknown"])("leaves %s alone", (path) => {
    expect(target(visit(path, { cookie: "en" }))).toBeUndefined();
  });

  it("doesn't run on files or internal paths", () => {
    const matcher = new RegExp(`^${config.matcher[0]}$`);
    for (const path of ["/robots.txt", "/miguel-barra-cv-es.pdf", "/_next/static/a", "/_vercel/insights/view"]) {
      expect(matcher.test(path), path).toBe(false);
    }
    for (const path of ["/", "/projects/pulso"]) expect(matcher.test(path), path).toBe(true);
  });
});
