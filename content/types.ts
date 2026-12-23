/**
 * Shape of every language's content. `es.ts` and `en.ts` must both satisfy it,
 * so a string missing in one language fails the type check.
 */

/** Paragraph made of plain strings and inline links. */
export type RichText = ReadonlyArray<string | { text: string; href: string }>;

export interface LinkText {
  label: string;
  href: string;
}

interface Stat {
  value: string;
  label: string;
}

/** Image in public/ with its intrinsic size, so next/image reserves the space (no CLS). */
interface Screenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Technology with its single-color icon (components/icons.tsx). */
export interface Tool {
  icon: ToolIcon;
  label: string;
}

export type ToolIcon =
  | "typescript"
  | "react"
  | "nextjs"
  | "nodejs"
  | "nestjs"
  | "postgresql"
  | "docker"
  | "angular"
  | "python"
  | "flask"
  | "flutter"
  | "jquery"
  | "oracle"
  | "supabase"
  | "firebase"
  | "azure"
  | "vitest"
  | "playwright"
  | "githubActions"
  | "vercel"
  | "claudeCode"
  | "agents"
  | "agentSkills"
  | "mcp";

interface Job {
  /** Two lines: start and end. */
  period: readonly [string, string];
  company: string;
  role: string;
  /** `title` is the client or product; short jobs have none. */
  work: readonly { title: string | null; body: string }[];
}

/** Text of a diagram node that changes when authentication is off. */
export interface OnOff {
  on: string;
  off: string;
}

/** Copy of the home page. The Spanish text is the approved one in references/v1/index.html. */
export interface HomeContent {
  header: { nav: readonly LinkText[]; themeToLight: string; themeToDark: string };
  hero: { role: string; lead: string; projects: LinkText; cv: LinkText };
  ridge: {
    sliderLabel: string;
    dollar: string;
    uf: string;
    /** Shown before the UF only when it comes from the stored data: "{date}" is its date. */
    ufOn: string;
    /** "{year}" is the year of the series. */
    note: RichText;
  };
  projects: { id: string; heading: string };
  pulso: {
    title: string;
    status: string;
    body: string;
    tech: string;
    links: readonly LinkText[];
    timesLabel: string;
    before: Stat;
    after: Stat;
    screenshotAlt: string;
  };
  extension: {
    label: string;
    title: string;
    installs: Stat;
    body: string;
    tech: string;
    links: readonly LinkText[];
    screenshotAlt: string;
  };
  tasklane: {
    title: string;
    status: string;
    body: readonly string[];
    tech: string;
    links: readonly LinkText[];
    diagram: {
      label: string;
      ui: string;
      auth: string;
      authTech: OnOff;
      tasks: string;
      usersDb: string;
      tasksDb: string;
    };
    toggle: OnOff;
    result: OnOff;
  };
  skill: { title: string; status: string; body: string; steps: readonly string[]; links: readonly LinkText[] };
  experience: { id: string; heading: string; jobs: readonly Job[] };
  education: { heading: string; date: string; school: string; body: string };
  tools: {
    id: string;
    heading: string;
    base: { label: string; items: readonly Tool[] };
    groups: readonly { label: string; items: readonly Tool[] }[];
  };
  closing: {
    id: string;
    heading: string;
    lead: string;
    links: readonly LinkText[];
    hobbies: string;
    /** "{year}" is replaced with the current year. */
    copyright: string;
    backToTop: string;
  };
}

export interface Content {
  home: HomeContent;
  site: {
    name: string;
    /** Open Graph locale, e.g. es_CL. */
    locale: string;
    lang: "es" | "en";
    title: string;
    description: string;
    /** University degree, for the structured data. */
    degree: string;
    mainNavLabel: string;
    skipToContent: string;
    /** Accessible name of the ES | EN switcher. */
    languageLabel: string;
  };
  notFound: { metaTitle: string; heading: string; body: string; back: LinkText };
  /** Fallback for unexpected runtime errors (app/[lang]/error.tsx). */
  error: { heading: string; body: string; retry: string; back: LinkText };
  pulsoCase: {
    title: string;
    subtitle: string;
    summary: string;
    metaDescription: string;
    /** The first one is the main button. */
    links: readonly LinkText[];
    screenshots: { main: Screenshot; chart: Screenshot; converter: Screenshot };
    problem: CaseSection;
    decision: CaseSection;
    /** Shown with the load times of the home page. */
    result: CaseSection;
    back: LinkText;
  };
}

export interface CaseSection {
  heading: string;
  /** One string per paragraph. */
  body: readonly string[];
}
