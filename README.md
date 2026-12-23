# Miguel Barra — Portfolio

Personal portfolio of Miguel Barra, full stack developer in Santiago de Chile. The site is in Spanish (primary) and English.
The design is `references/v1/index.html`: a self-contained page to open in a browser.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** (strict)
- **Plain CSS** in `styles/`, one file per area. Colors are `light-dark()` variables in `styles/tokens.css`: the theme follows the system unless the visitor picks one
- **next/font/local**: Zen Kaku Gothic New, self-hosted Latin subset (`app/fonts/`, SIL OFL 1.1)
- **Vercel Analytics + Speed Insights**
- **Vitest**: unit tests (`*.test.ts`, next to the code they cover)

## The ridge

The ridge in the hero is the year's dollar rate, from the public API of [Pulso](https://github.com/mbarradev-debug/pulso).

- `lib/pulso-api.ts` reads it on the server and refreshes it every hour. If the API fails, answers something unexpected or takes more than 5 s, the page shows `lib/pulso-saved.json` with its date.
- In early January, while the new year has fewer than 20 days of data, the previous year stays.
- `lib/ridge.ts` turns the series into a curve, and `components/home/dollar-ridge.tsx` is the control (mouse, touch and keyboard).
- The ridges behind it and the ones in the closing section are fixed drawings.

## Content source of truth: the CV

The CV PDFs in `public/` are the only source of truth for the profile:

- `public/miguel-barra-cv-es.pdf` (Spanish, primary) and `public/miguel-barra-cv-en.pdf` (English). Paths in `CV_FILES`, `content/shared.ts`. Each language's site downloads its own CV.
- `/cv-miguel-barra-es.pdf` is the former URL; `next.config.ts` redirects it (308) to the Spanish CV. Don't put a file back at that path.
- Every claim on the site (experience, dates, technologies, figures, projects, metadata, JSON-LD) must appear in the CV. Don't add or embellish anything that isn't there; ask the owner instead.

Where the profile lives:

| Section | Where |
|---|---|
| Title, description, degree (metadata, OG, JSON-LD) | `site`; JSON-LD in `lib/structured-data.ts` |
| Hero | `home.hero`, `home.ridge` |
| Pulso and its extension | `home.pulso`, `home.extension` |
| Tasklane, linear-issue-to-pr | `home.tasklane`, `home.skill` |
| Experience, education | `home.experience`, `home.education` |
| What I work with | `TOOLS_*` in `content/shared.ts` + `home.tools` |
| Contact | `home.closing`; email and profiles in `content/shared.ts` |
| Pulso case page | `pulsoCase` |

Keys are in `content/es.ts` and `content/en.ts`. A test compares the Spanish home page with the approved design word for word, so an intended change of copy also needs that test updated.

### Updating the CV

1. Replace the PDFs in `public/` keeping the same file names (or update `CV_FILES` and the tests if the names change).
2. Read both PDFs and compare them with the sections above, in both dictionaries.
3. Run the checks below.

## Project structure

```
proxy.ts             redirects unprefixed URLs to /es or /en (cookie > Accept-Language > Spanish)
app/
  [lang]/            routes per language: /es, /en, /{lang}/projects/pulso, OG images, 404, error.tsx
  global-error.tsx   bilingual fallback when the root layout fails (inline styles, no dictionaries)
  sitemap.ts, robots.ts, icon.svg, fonts/
content/
  types.ts           Content type every language must satisfy
  es.ts, en.ts       ALL site copy per language, UI strings included: edit text here
  shared.ts          data that isn't translated (URLs, email, tool names, files)
components/
  layout/            header, language switcher, theme toggle, footer, error copy context
  home/              one component per section of the home page
  *.tsx              pieces shared by several sections
lib/
  i18n.ts            locales, default locale, cookie name, path and Accept-Language helpers
  pulso-api.ts       dollar rate and UF, with the saved fallback (pulso-saved.json)
  ridge.ts           shape of the ridge
  theme-script.ts    applies a saved theme before the first paint
  metadata.ts        shared Open Graph fields and hreflang alternates
  structured-data.ts JSON-LD (Person, Pulso case page)
  og-image.tsx       1200×630 share images
styles/              tokens, base and one file per area
public/              CVs and screenshots
references/v1/       approved design (reference only; excluded from build, TS and ESLint)
next.config.ts       security headers (CSP) and the old CV URL redirect
```

## Development

Node 24 (`.nvmrc`).

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run typecheck   # next typegen + tsc, no build needed
npm test            # Vitest (npm run test:watch while developing)
npm run build
```

Run lint, typecheck, test and build before every commit. Never silence a check to make it pass (no disabled lint rules, `any`, `@ts-ignore`, or deleted tests).

## Images

Pulso screenshots: `public/pulso-*.png` (sizes in `content/shared.ts`, alt text per language in the dictionaries). When you replace one, check that its alt text still matches: the converter's quotes the result on screen.

## Languages

- Routes are prefixed: `/es/...` and `/en/...`. `proxy.ts` redirects any unprefixed URL (307) using the `NEXT_LOCALE` cookie first, then `Accept-Language` (English when it's the highest-weighted supported language), otherwise Spanish.
- The ES | EN switcher keeps the current page and stores `NEXT_LOCALE` for a year.
- Each page has hreflang alternates (es, en, x-default → es); `sitemap.xml` lists both versions of every route.
- Every new string goes into **both** `content/es.ts` and `content/en.ts`; the `Content` type makes the build fail if one is missing.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New… → Project** and import the repository. The framework preset (Next.js), build command (`npm run build`) and output are detected automatically.
3. Optional: in **Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to the canonical domain (`https://www.miguelbarra.cl`; the apex `miguelbarra.cl` redirects to it). If it is not set, metadata, the sitemap and robots use Vercel's production URL (`VERCEL_PROJECT_PRODUCTION_URL`).
4. Deploy. Every push to `main` then deploys to production, and every other branch gets a preview URL.
5. If you add a custom domain later, add it under **Settings → Domains** and update `NEXT_PUBLIC_SITE_URL`.
