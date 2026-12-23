import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { ErrorCopyProvider } from "@/components/layout/error-copy";
import { Header } from "@/components/layout/header";
import { MAIN_ID } from "@/components/layout/main-id";
import { contentFor } from "@/content";
import { hasLocale, locales } from "@/lib/i18n";
import { baseOpenGraph, twitterCard } from "@/lib/metadata";
import { siteUrl } from "@/lib/site-url";
import { themeScript } from "@/lib/theme-script";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/header.css";
import "@/styles/hero.css";
import "@/styles/projects.css";
import "@/styles/experience.css";
import "@/styles/case.css";
import "@/styles/closing.css";

/** Zen Kaku Gothic New, self-hosted as its Latin subset (license in app/fonts/). */
const kaku = localFont({
  src: [
    { path: "../fonts/zen-kaku-gothic-new-400-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/zen-kaku-gothic-new-500-latin.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-kaku",
  // Metric-matched Arial fallback, so swapping in the web font causes no layout shift.
  adjustFontFallback: "Arial",
});

/** One static version of every page per language; any other prefix is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const content = contentFor(lang);
  const { site } = content;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: site.title, template: `%s · ${site.name}` },
    description: site.description,
    authors: [{ name: site.name }],
    openGraph: {
      ...baseOpenGraph(content),
      type: "website",
      title: site.title,
      description: site.description,
    },
    twitter: { card: twitterCard, title: site.title, description: site.description },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3e6cf" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { site, error } = contentFor(lang);

  return (
    // The script below may set data-theme before React hydrates.
    <html lang={lang} className={kaku.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href={`#${MAIN_ID}`}>
          {site.skipToContent}
        </a>
        <Header />
        <main id={MAIN_ID} tabIndex={-1}>
          <ErrorCopyProvider value={error}>{children}</ErrorCopyProvider>
        </main>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
