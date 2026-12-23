import { contentFor } from "@/content/dictionaries";
import { defaultLocale, hasLocale, type Locale } from "@/lib/i18n";
import { OgTimes, ogContentType, ogSize, renderOgImage } from "@/lib/og-image";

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
  const { home, pulsoCase } = contentFor(await localeOf(params));
  const { before, after } = home.pulso;
  return renderOgImage({
    title: pulsoCase.title,
    subtitle: pulsoCase.subtitle,
    children: <OgTimes before={before.value} after={after.value} />,
  });
}
