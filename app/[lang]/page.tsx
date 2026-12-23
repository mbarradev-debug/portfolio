import type { Metadata } from "next";
import { Closing } from "@/components/home/closing";
import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { Extension } from "@/components/home/extension";
import { Hero } from "@/components/home/hero";
import { Pulso } from "@/components/home/pulso";
import { Skill } from "@/components/home/skill";
import { Tasklane } from "@/components/home/tasklane";
import { Tools } from "@/components/home/tools";
import { JsonLd } from "@/components/seo/json-ld";
import { contentFor } from "@/content";
import { hasLocale, route } from "@/lib/i18n";
import { baseOpenGraph, languageAlternates } from "@/lib/metadata";
import { personJsonLd } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const content = contentFor(lang);
  const alternates = languageAlternates(lang, "/");
  // A page's openGraph replaces the layout's, so it carries every field.
  return {
    alternates,
    openGraph: {
      ...baseOpenGraph(content),
      type: "website",
      title: content.site.title,
      description: content.site.description,
      url: route(lang, "/"),
    },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return null;
  return (
    <>
      <JsonLd data={personJsonLd(contentFor(lang), lang)} />
      <Hero />
      <Pulso />
      <Extension />
      <Tasklane />
      <Skill />
      <Experience />
      <Education />
      <Tools />
      <Closing />
    </>
  );
}
