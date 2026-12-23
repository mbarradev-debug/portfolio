import { contentFor } from "@/content/dictionaries";
import { defaultLocale, hasLocale, type Locale } from "@/lib/i18n";
import { ogColors, ogContentType, ogSize, renderOgImage } from "@/lib/og-image";

type Params = { lang: string };
const localeOf = async (params: Params | Promise<Params>): Promise<Locale> => {
  const { lang } = await params;
  return hasLocale(lang) ? lang : defaultLocale;
};

/** Alt text depends on the language, so it's generated per route instead of exported as a constant. */
export async function generateImageMetadata({ params }: { params: Params | Promise<Params> }) {
  const { pulsoCase } = contentFor(await localeOf(params));
  return [
    { id: "card", alt: `${pulsoCase.title} · ${pulsoCase.subtitle}`, size: ogSize, contentType: ogContentType },
  ];
}

export default async function Image({ params }: { params: Params | Promise<Params> }) {
  const { site, home, pulsoCase } = contentFor(await localeOf(params));
  return renderOgImage({
    kicker: `${site.name} · ${pulsoCase.title}`,
    title: pulsoCase.subtitle,
    highlight: (
      <div style={{ display: "flex", alignItems: "baseline", gap: 24, fontWeight: 800 }}>
        <span style={{ fontSize: 44, color: ogColors.muted, textDecoration: "line-through" }}>{home.pulso.before.value}</span>
        <span style={{ fontSize: 72, color: ogColors.accent }}>{home.pulso.after.value}</span>
      </div>
    ),
  });
}
