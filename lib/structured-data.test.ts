import { describe, expect, it } from "vitest";
import { contentFor } from "@/content/dictionaries";
import { EMAIL, UNIVERSITY } from "@/content/shared";
import { personJsonLd, pulsoJsonLd } from "./structured-data";

describe.each(["es", "en"] as const)("structured data in %s", (locale) => {
  const content = contentFor(locale);

  it("describes the person", () => {
    const person = personJsonLd(content, locale);
    expect(person.email).toBe(`mailto:${EMAIL}`);
    expect(person.alumniOf).toEqual({ "@type": "CollegeOrUniversity", name: UNIVERSITY });
    expect(person.jobTitle).toBe(content.home.hero.role);
    expect(person.hasCredential.name).toBe(content.site.degree);
    expect(person.knowsAbout).toContain("NestJS");
  });

  it("has no photo and no phone number", () => {
    const json = JSON.stringify([personJsonLd(content, locale), pulsoJsonLd(content, locale)]);
    expect(json).not.toMatch(/avatar|"image"|telephone/);
  });
});
