/**
 * Shape of every language's content. `es.ts` and `en.ts` must both satisfy it,
 * so a string missing in one language fails the type check.
 */

/** Paragraph made of plain strings and inline links. */
export type RichText = ReadonlyArray<string | { text: string; href: string }>;

export type IconName = "github" | "linkedin" | "mail" | "download";

export type ProjectSlug = "pulso" | "pulso-extension" | "tasklane" | "linear-issue-to-pr";

export interface NavItem {
  label: string;
  href: string;
  icon?: IconName;
  external?: boolean;
  /** Path prefix (without locale) that marks this item as the current section. */
  activeOn?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProjectCard {
  slug: ProjectSlug;
  title: string;
  status: string;
  description: string;
  /**
   * Only projects with a case study page have an href. Never link to GitHub
   * repositories: they are private.
   */
  href?: string;
}

export interface ClientCase {
  period: string;
  client: string;
  title: string;
  description: string;
  tags: readonly string[];
}

export interface TimelineEntry {
  year: string;
  text: RichText;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
}

export interface CaseMeta {
  label: string;
  value: string;
  href?: string;
}

/** Image in public/ with its intrinsic size, so next/image reserves the space (no CLS). */
export interface Screenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Finding {
  title: string;
  description: string;
}

export interface LinkText {
  label: string;
  href: string;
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

export interface Job {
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
    /** "{year}" is replaced with the current year at build time. */
    footer: string;
    themeToggleLabel: string;
    menuLabel: string;
    mainNavLabel: string;
    skipToContent: string;
    /** Accessible name of the ES | EN switcher and each option's full language name. */
    languageSwitcher: { label: string; es: string; en: string };
  };
  navItems: readonly NavItem[];
  cvNavItem: NavItem;
  hero: {
    sceneAlt: string;
    sceneLoading: string;
    greeting: string;
    name: string;
    role: string;
    tagline: string;
    /** Job title used in structured data. */
    jobTitle: string;
    availability: string;
    avatarAlt: string;
  };
  intro: {
    heading: string;
    body: RichText;
    stats: readonly Stat[];
    cta: LinkText;
  };
  projects: {
    id: string;
    heading: string;
    items: readonly ProjectCard[];
  };
  clientCases: {
    heading: string;
    subheading: string;
    tagsLabel: string;
    items: readonly ClientCase[];
  };
  timeline: {
    id: string;
    heading: string;
    items: readonly TimelineEntry[];
  };
  stack: {
    id: string;
    heading: string;
    groups: readonly { label: string; variant: "primary" | "secondary"; items: readonly string[] }[];
  };
  hobbies: { heading: string; body: string };
  contact: {
    id: string;
    heading: string;
    links: readonly SocialLink[];
    cta: { heading: string; body: string; primary: LinkText; secondary: LinkText };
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
