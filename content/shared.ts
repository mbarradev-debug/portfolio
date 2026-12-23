import type { Tool } from "./types";

/** Data that is the same in every language: contact handles, URLs, files. */

export const EMAIL = "mbarrarios.8080@gmail.com";
export const GITHUB_URL = "https://github.com/mbarradev-debug";
export const LINKEDIN_URL = "https://linkedin.com/in/miguelbarrarios";
export const PULSO_SITE_URL = "https://pulso-cyan-zeta.vercel.app";
export const PULSO_PATH = "/projects/pulso";
export const CHROME_STORE_URL = "https://chromewebstore.google.com/detail/opakpmmcepebnccjjkhkgioopeadgihp";
export const FIREFOX_ADDON_URL = "https://addons.mozilla.org/firefox/addon/pulso-uf-y-d%C3%B3lar/";

/** The only repositories the site may link to: they are public. */
export const PUBLIC_REPOS = {
  pulso: `${GITHUB_URL}/pulso`,
  tasklane: `${GITHUB_URL}/tasklane`,
  skill: `${GITHUB_URL}/linear-issue-to-pr`,
} as const;

/** Proper name, never translated. Used in structured data (alumniOf). */
export const UNIVERSITY = "Universidad Andrés Bello";

/** CV per language, served from public/. The PDFs are the source of truth for the profile copy. */
export const CV_FILES = {
  es: "/miguel-barra-cv-es.pdf",
  en: "/miguel-barra-cv-en.pdf",
} as const;

/** Former CV URL, already shared; next.config.ts redirects it permanently to the Spanish CV. */
export const LEGACY_CV_PATH = "/cv-miguel-barra-es.pdf";

/** Profile photo in public/ (square). */
export const AVATAR = { src: "/avatar.png" } as const;

/** Screenshot files and sizes; only the alt text is translated. */
export const PULSO_SCREENSHOTS = {
  main: { src: "/pulso-dashboard.png", width: 2208, height: 1200 },
  chart: { src: "/pulso-historical-chart.png", width: 1080, height: 736 },
  converter: { src: "/pulso-converter.png", width: 1080, height: 736 },
} as const;

/** Popup of the browser extension. */
export const EXTENSION_SCREENSHOT = { src: "/pulso-extension.png", width: 336, height: 700 } as const;

/** Technologies are proper names: identical in both languages. */
export const STACK_CURRENT = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Docker",
  "Tailwind CSS",
  "shadcn/ui",
  "Supabase",
  "Prisma",
  "Vercel",
  "GitHub Actions",
] as const;

export const STACK_ALSO = [
  "Angular",
  "Python",
  "Flask",
  "ASP.NET MVC",
  "Oracle PL/SQL",
  "Firebase Auth",
  "Azure",
  "GCP",
  "Flutter",
  "Ionic",
] as const;

/** Tools whose name is the same in both languages, in the order of the approved design. */
export const TOOLS_BASE: readonly Tool[] = [
  { icon: "typescript", label: "TypeScript" },
  { icon: "react", label: "React" },
  { icon: "nextjs", label: "Next.js" },
  { icon: "nodejs", label: "Node.js" },
  { icon: "nestjs", label: "NestJS" },
  { icon: "postgresql", label: "PostgreSQL" },
  { icon: "docker", label: "Docker" },
];

export const TOOLS_ALSO: readonly Tool[] = [
  { icon: "angular", label: "Angular" },
  { icon: "python", label: "Python" },
  { icon: "flask", label: "Flask" },
  { icon: "flutter", label: "Flutter" },
  { icon: "jquery", label: "jQuery" },
  { icon: "oracle", label: "Oracle PL/SQL" },
  { icon: "supabase", label: "Supabase" },
  { icon: "firebase", label: "Firebase" },
  { icon: "azure", label: "Azure" },
];

export const TOOLS_DELIVERY: readonly Tool[] = [
  { icon: "vitest", label: "Vitest" },
  { icon: "playwright", label: "Playwright" },
  { icon: "githubActions", label: "GitHub Actions" },
  { icon: "vercel", label: "Vercel" },
];
