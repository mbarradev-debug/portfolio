<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project rules

## The CV is the only source of truth

- The profile copy comes from `public/miguel-barra-cv-es.pdf` (primary) and `public/miguel-barra-cv-en.pdf`. Read them before changing anything about experience, dates, roles, technologies, figures, projects or metadata.
- Never invent or embellish experience, responsibilities, figures or achievements. If the site says something the CV doesn't, flag it and ask; don't delete or rewrite it on your own.
- If the Spanish and English CVs disagree, don't pick one silently: report the difference to the owner.
- Never publish a phone number: not on the site, not in the downloadable CVs, not in commits, issues or pull requests.
- README.md ("Content source of truth") maps every profile section to its file.

## Ask before

- Architecture or folder structure changes, visible design changes, removing sections or content, new dependencies, or major dependency updates.
- Any decision about how the professional profile is presented.
- Keep the visual identity (palette, typography, layout, animations); touch styles only to fix a concrete problem and say which.

## Design reference

`references/v1/index.html` is the approved design for version 1.0 and the only visual reference. Open it in a browser and compare at 375, 768, 1440 and 1920 px, in light and dark.

- The ridges appear only twice: in the home hero, where they are the year's dollar rate, and in the closing section, lower and lighter. No waves, silhouettes or curved edges anywhere else.
- The closing section must weigh less than the hero.
- Copy is short, simple and in the first person.
- The 748 figure always goes with its period and as Chrome installs, never as users.
- Don't edit the reference file.

## Commands

Node 24 (`.nvmrc`), the same version Vercel uses:

```bash
npm ci              # install from the lockfile
npm run dev         # http://localhost:3000 (rewrites the Next.js block at the top of this file)
npm run lint        # ESLint (next/core-web-vitals + next/typescript)
npm run typecheck   # next typegen && tsc --noEmit; works without a previous build
npm test            # Vitest, *.test.ts next to the code they cover
npm run build       # production build; fails if a language is missing a string
```

`lint`, `typecheck`, `test` and `build` must pass before every commit. GitHub Actions runs the same four on every pull request (`.github/workflows/ci.yml`). Never disable lint rules, use `any` or `@ts-ignore`, or delete tests to make them pass.

## Workflow

- One issue, one branch, one pull request. Pull requests target `main`.
- Every push to `main` deploys to production, so nothing goes there without the four checks passing.
- Never force-push or rewrite history.

## Conventions

- Content: `content/es.ts`, `content/en.ts` and `content/shared.ts` (untranslated data). Components never hold copy.
- Link only to public GitHub repositories (Pulso, Tasklane, linear-issue-to-pr). If one becomes private, remove its link.
- Errors: `app/global-error.tsx` covers failures of the root layout (inline styles, no dictionaries). `app/[lang]/error.tsx` is a Client Component; its copy comes from the dictionary through `ErrorCopyProvider` (set in `app/[lang]/layout.tsx`).
- Responsive: no horizontal scroll from 320px up (WCAG 1.4.10). The layout has one breakpoint, 820px.
- Motion: every animation respects `prefers-reduced-motion`: CSS ones go inside `@media (prefers-reduced-motion: no-preference)`, and the ridge checks it before moving.
- Styles: plain CSS in `styles/`, one file per area, with the variables of `styles/tokens.css`. No hex colors in components, except the share images and `app/global-error.tsx`, which can't read them. No unused rules.
- Live data: the hero never shows an error or a gap. `lib/pulso-api.ts` falls back to `lib/pulso-saved.json`, with its date.

## Every text exists in both languages

The site is bilingual: Spanish (primary) and English.

- Never write user-facing text directly in a component. That covers visible copy, button labels, `alt`, `aria-label`, `title`, metadata and OG images. The one exception is `app/global-error.tsx` (root layout failures): it can't load the dictionaries, so it holds a short bilingual message, approved by the owner.
- Add every new string to **both** `content/es.ts` and `content/en.ts`, and extend `content/types.ts` when you add a new field. `npm run build` fails if a language is missing a string.
- Translate naturally, not literally, and keep the same narrative and structure in both languages. Proper and product names stay untranslated (Pulso, Pulso UF y Dólar, Tasklane, linear-issue-to-pr, DOM Digital, ITS Solutions, E-Hive, iSalud, Forcast, Valuesite, Ewreka, Universidad Andrés Bello).
- Server Components read text with `await getContent()` from `@/content`. Client Components receive it as props. Route handlers (OG images, sitemap) use `contentFor(locale)` from `@/content/dictionaries`.
- Internal links in the dictionaries include the locale prefix; build them with `route(locale, path)` from `@/lib/i18n`.
