import type { Metadata } from "next";
import Image from "next/image";
import { AppLink } from "@/components/app-link";
import { Footer } from "@/components/layout/footer";
import { LinkList } from "@/components/link-list";
import { LoadTimes } from "@/components/load-times";
import { JsonLd } from "@/components/seo/json-ld";
import { contentFor } from "@/content";
import { PULSO_PATH } from "@/content/shared";
import type { CaseSection } from "@/content/types";
import { hasLocale, route } from "@/lib/i18n";
import { baseOpenGraph, languageAlternates, twitterCard } from "@/lib/metadata";
import { pulsoJsonLd } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/pulso">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const content = contentFor(lang);
  const { site, pulsoCase } = content;
  const alternates = languageAlternates(lang, PULSO_PATH);
  const title = `${pulsoCase.title} · ${site.name}`;
  return {
    title: pulsoCase.title,
    description: pulsoCase.metaDescription,
    alternates,
    openGraph: {
      ...baseOpenGraph(content),
      type: "article",
      title,
      description: pulsoCase.metaDescription,
      url: route(lang, PULSO_PATH),
    },
    // Without this the page inherits the home page's X/Twitter title and description.
    twitter: { card: twitterCard, title, description: pulsoCase.metaDescription },
  };
}

export default async function PulsoPage({ params }: PageProps<"/[lang]/projects/pulso">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return null;
  const content = contentFor(lang);
  const { home, pulsoCase } = content;
  const { main, chart, converter } = pulsoCase.screenshots;
  const [open, ...links] = pulsoCase.links;

  return (
    <>
      <JsonLd data={pulsoJsonLd(content, lang)} />
      <article className="wide case">
        <h1>
          <span>
            {pulsoCase.title}
            <span className="visually-hidden">: </span>
          </span>
          <span className="role">{pulsoCase.subtitle}</span>
        </h1>
        <p className="lead">{pulsoCase.summary}</p>
        <div className="actions">
          <AppLink className="button" href={open.href}>
            {open.label}
          </AppLink>
          {links.map((link) => (
            <AppLink key={link.href} href={link.href}>
              {link.label}
            </AppLink>
          ))}
        </div>
        <Image className="screenshot" {...main} alt={main.alt} sizes="(max-width: 820px) max(442px, 100vw), 1040px" preload />
        <Text section={pulsoCase.problem} />
        <Text section={pulsoCase.decision}>
          <p className="tech muted">{home.pulso.tech}</p>
        </Text>
        <Text section={pulsoCase.result} />
        <LoadTimes />
        <div className="gallery">
          {[chart, converter].map((image) => (
            <Image key={image.src} {...image} alt={image.alt} sizes="(max-width: 820px) 100vw, 508px" />
          ))}
        </div>
        <LinkList links={[pulsoCase.back]} />
      </article>
      <Footer />
    </>
  );
}

function Text({ section, children }: { section: CaseSection; children?: React.ReactNode }) {
  return (
    <section className="pair">
      <h2>{section.heading}</h2>
      <div>
        {section.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {children}
      </div>
    </section>
  );
}
