import { route } from "@/lib/i18n";
import {
  CHROME_STORE_URL,
  CV_FILES,
  FIREFOX_ADDON_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  PUBLIC_REPOS,
  PULSO_PATH,
  PULSO_SCREENSHOTS,
  PULSO_SITE_URL,
  TOOLS_ALSO,
  TOOLS_BASE,
  TOOLS_DELIVERY,
  UNIVERSITY,
} from "./shared";
import type { Content } from "./types";

/**
 * English. Mirrors es.ts section by section and follows the English CV
 * (public/miguel-barra-cv-en.pdf); proper and product names stay untranslated
 * (see AGENTS.md).
 */
const r = (path: string) => route("en", path);

export const en = {
  home: {
    header: {
      nav: [
        { label: "Projects", href: r("/#projects") },
        { label: "Experience", href: r("/#experience") },
        { label: "Contact", href: r("/#contact") },
        { label: "CV", href: CV_FILES.en },
      ],
      themeToLight: "Light theme",
      themeToDark: "Dark theme",
    },
    hero: {
      role: "Full stack developer",
      lead: "Computer and Informatics Engineer from Santiago, Chile. I work with Next.js, NestJS and PostgreSQL. I built Pulso, which shows Chile's economic indicators and is in production. Its extension got 748 installs on Chrome from Nov 11 to Dec 9, 2026.",
      projects: { label: "See projects", href: "#projects" },
      cv: { label: "Download CV", href: CV_FILES.en },
    },
    ridge: {
      sliderLabel: "Chile's observed dollar rate in {year}, day by day",
      dollar: "US dollar",
      uf: "UF",
      ufOn: "UF, {date}",
      note: [
        "The ridge is the {year} dollar rate, from ",
        { text: "the Pulso API", href: PULSO_SITE_URL },
        ", which I built. Slide it.",
      ],
    },
    projects: { id: "projects", heading: "Projects" },
    pulso: {
      title: "Pulso",
      status: "In production",
      body: "It shows the UF, the dollar and eight other Chilean indicators. At first it used mindicador.cl, which was unreliable, so I built my own API on top of the Central Bank's, with caching and a fallback for each indicator.",
      tech: "Next.js, React, TypeScript, SWR and Chart.js. Tested with Vitest and Playwright, CI with GitHub Actions.",
      links: [
        { label: "Open Pulso", href: PULSO_SITE_URL },
        { label: "Read the case", href: r(PULSO_PATH) },
        { label: "See the code", href: PUBLIC_REPOS.pulso },
      ],
      timesLabel: "Load time, to scale",
      before: { value: "~19 s", label: "How long it took to load." },
      after: {
        value: "~0.23 s",
        label: "How long it takes now that I make the 10 API calls in parallel. Both lines are to scale.",
      },
      screenshotAlt:
        "Pulso, in Spanish: chart of the observed dollar rate over the last month and Chile's economic indicators.",
    },
    extension: {
      label: "Pulso extension",
      title: "Pulso UF y Dólar",
      installs: { value: "748", label: "installs on Chrome, from November 11 to December 9, 2026." },
      body: "It's the Pulso extension for the browser. I published it on Chrome and Firefox.",
      tech: "WXT, Manifest V3, React and TypeScript.",
      links: [
        { label: "Chrome Web Store", href: CHROME_STORE_URL },
        { label: "Firefox Add-ons", href: FIREFOX_ADDON_URL },
      ],
      screenshotAlt:
        "The extension open, in Spanish: today's dollar and euro, and a converter showing 250 dollars in Chilean pesos.",
    },
    tasklane: {
      title: "Tasklane",
      status: "Personal project",
      body: [
        "A task manager I built with two microservices: one for accounts and one for tasks, each with its own database. The browser only talks to Next.js.",
        "If authentication goes down, the rest keeps working. Turn it off and see.",
      ],
      tech: "NestJS, Next.js, TypeScript, PostgreSQL, TypeORM, Docker Compose and JWT in httpOnly cookies.",
      links: [{ label: "See the code", href: PUBLIC_REPOS.tasklane }],
      diagram: {
        label: "Next.js connects to Authentication and Tasks. Each service has its own PostgreSQL database.",
        ui: "Interface",
        auth: "Authentication",
        authTech: { on: "NestJS", off: "No signal" },
        tasks: "Tasks",
        usersDb: "Users database",
        tasksDb: "Tasks database",
      },
      toggle: { on: "Turn off authentication", off: "Turn on authentication" },
      result: {
        on: "On the web, you can sign in, see your tasks and create new ones. Assigning them by email is done through the API.",
        off: "On the web, if you're already signed in, you can still see and create tasks, but nobody can sign in. In the API, assigning one by email returns 503 within 3 s.",
      },
    },
    skill: {
      title: "linear-issue-to-pr",
      status: "Open source skill",
      body: "A skill for AI agents: it takes a Linear issue all the way to a GitHub pull request.",
      steps: ["Issue", "Branch", "Changes", "Checks", "Pull request"],
      links: [{ label: "See the code", href: PUBLIC_REPOS.skill }],
    },
    experience: {
      id: "experience",
      heading: "Experience",
      jobs: [
        {
          period: ["March 2024 to", "February 2026"],
          company: "Forcast",
          role: "Full stack developer",
          work: [
            {
              title: "DOM Digital, by ITS Solutions",
              body: "It's a platform for planning construction work in the Municipal Works Departments of several municipalities. The system was built in Microsoft Project. I proposed and designed its migration to the web with Next.js and PostgreSQL, designed the database schema and chose Azure for the documents. I also built the entire backend, with a REST API and Firebase authentication. I started on my own, and later an intern joined on the frontend.",
            },
            {
              title: "E-Hive, electric vehicle charging",
              body: "I built the QR code scanning that starts a charge in the Angular web app, just like in the mobile app. I also added endpoints to a Flask microservice to check whether a license plate is authorized.",
            },
          ],
        },
        {
          period: ["September 2023 to", "February 2024"],
          company: "Ewreka",
          role: "Internship",
          work: [
            {
              title: null,
              body: "I gathered the requirements with the founder and built the product cart in Flutter, from the components to a prototype. We designed the PostgreSQL database as a team.",
            },
          ],
        },
        {
          period: ["September 2021 to", "August 2023"],
          company: "Valuesite",
          role: "Full stack developer",
          work: [
            {
              title: "Virtual Branch of iSalud, Codelco's health insurer",
              body: "I modernized the site where members see their vouchers, reimbursements and certificates. I fixed JavaScript errors and moved Bootstrap from version 2 to 3, under senior supervision. With jQuery I built the doctor search and the document generation, both connected to Oracle PL/SQL.",
            },
          ],
        },
      ],
    },
    education: {
      heading: "Education",
      date: "July 2025",
      school: UNIVERSITY,
      body: "Computer and Informatics Engineering degree. I gained much of my experience while completing it.",
    },
    tools: {
      id: "tools",
      heading: "What I work with",
      base: { label: "My core", items: TOOLS_BASE },
      groups: [
        { label: "I've also used", items: TOOLS_ALSO },
        { label: "Testing and deployment", items: TOOLS_DELIVERY },
        {
          label: "AI, day to day",
          items: [
            { icon: "claudeCode", label: "Claude Code" },
            { icon: "agents", label: "AI agents" },
            { icon: "agentSkills", label: "Agent Skills" },
            { icon: "mcp", label: "MCP" },
          ],
        },
      ],
    },
    closing: {
      id: "contact",
      heading: "Let's talk",
      lead: "If you have a project or a role where I can contribute, write to me.",
      links: [
        { label: "Download CV", href: CV_FILES.en },
        { label: "LinkedIn", href: LINKEDIN_URL },
        { label: "GitHub", href: GITHUB_URL },
      ],
      hobbies: "When I'm not coding, I play guitar, hike the hills around Santiago and watch 2000s Japanese horror films.",
      copyright: "© {year} Miguel Barra",
      backToTop: "Back to top",
    },
  },

  site: {
    name: "Miguel Barra",
    locale: "en_US",
    lang: "en",
    title: "Miguel Barra · Full stack developer",
    description:
      "I'm a full stack developer in Santiago, Chile. I work with Next.js, NestJS and PostgreSQL. Here are my projects, my experience and my CV.",
    degree: "Computer and Informatics Engineer",
    mainNavLabel: "Main navigation",
    skipToContent: "Skip to content",
    languageLabel: "Language",
  },

  notFound: {
    metaTitle: "Page not found",
    heading: "Not found",
    body: "The page you're looking for doesn't exist.",
    back: { label: "Back to home", href: r("/") },
  },

  error: {
    heading: "Something went wrong",
    body: "We couldn't show this page. Try again or go back to the home page.",
    retry: "Try again",
    back: { label: "Back to home", href: r("/") },
  },

  pulsoCase: {
    title: "Pulso",
    subtitle: "Chile's economic indicators",
    summary: "Pulso shows the UF, the dollar and eight other Chilean indicators. It runs on an API I built on top of the Central Bank's.",
    metaDescription:
      "How I built Pulso, a site that shows the UF, the dollar and eight other Chilean indicators, and cut its load time from ~19 s to ~0.23 s.",
    links: [
      { label: "Open Pulso", href: PULSO_SITE_URL },
      { label: "See the code", href: PUBLIC_REPOS.pulso },
    ],
    screenshots: {
      main: {
        ...PULSO_SCREENSHOTS.main,
        alt: "Pulso, in Spanish: chart of the observed dollar rate over the last month and Chile's economic indicators.",
      },
      chart: {
        ...PULSO_SCREENSHOTS.chart,
        alt: "Pulso chart with the observed dollar rate over the last month and buttons for 1 month, 1 year or 2 years.",
      },
      converter: {
        ...PULSO_SCREENSHOTS.converter,
        alt: "Pulso converter, in Spanish: 100,000 Chilean pesos equal 2.403 UF.",
      },
    },
    problem: {
      heading: "The problem",
      body: ["The first version relied on mindicador.cl, which proved unreliable in production."],
    },
    decision: {
      heading: "The decision",
      body: [
        "I replaced mindicador.cl with my own API on top of the Central Bank's, with caching and a fallback for each indicator.",
        "That API had two quirks I had to handle: it answers in ISO-8859-1 and reports errors in the response body.",
      ],
    },
    result: {
      heading: "The result",
      body: ["Now I make the 10 calls to the Central Bank API in parallel."],
    },
    back: { label: "Back to projects", href: r("/#projects") },
  },
} satisfies Content;
