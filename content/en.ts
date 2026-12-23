import { route } from "@/lib/i18n";
import {
  CHROME_STORE_URL,
  CV_FILES,
  EMAIL,
  FIREFOX_ADDON_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  PUBLIC_REPOS,
  PULSO_PATH,
  PULSO_SCREENSHOTS,
  PULSO_SITE_URL,
  STACK_ALSO,
  STACK_CURRENT,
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
      dollar: "US dollar in pesos",
      uf: "UF",
      ufOn: "UF, {date}",
      note: [
        "The ridge is the dollar rate in {year}, with data from ",
        { text: "the Pulso API", href: PULSO_SITE_URL },
        ", which I built. Slide along it.",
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
        on: "You can sign in, see and create tasks, and assign them by email.",
        off: "If you're already signed in, you can still see and create tasks. Assigning one by email returns 503 within 3 s, and nobody can sign in.",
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
      "Full stack developer in Santiago, Chile, with 4 years building production web applications with React, Next.js, TypeScript and Node.js.",
    footer: "© {year} Miguel Barra. All rights reserved.",
    themeToggleLabel: "Toggle theme",
    menuLabel: "Open menu",
    mainNavLabel: "Main navigation",
    skipToContent: "Skip to content",
    // Each option is named in its own language (the link carries lang="…").
    languageSwitcher: { label: "Language", es: "Español", en: "English" },
  },

  navItems: [
    { label: "Projects", href: r("/#projects"), activeOn: "/projects" },
    { label: "Experience", href: r("/#experience") },
    { label: "Stack", href: r("/#stack") },
    { label: "GitHub", href: GITHUB_URL, icon: "github", external: true },
  ],

  cvNavItem: { label: "CV", href: CV_FILES.en, icon: "download" },

  hero: {
    sceneAlt:
      "Voxel cat typing in front of a retro monitor with a smiley face on its screen; a 3D scene you can rotate",
    sceneLoading: "Loading 3D scene",
    greeting: "Hi, I'm a full stack developer building web applications from Santiago, Chile.",
    name: "Miguel Barra",
    role: "Computer Science and Informatics Engineer",
    tagline: "Full stack developer · React · Next.js · TypeScript",
    jobTitle: "Full stack developer",
    availability: "Open to new opportunities",
    avatarAlt: "Portrait of Miguel Barra",
  },

  intro: {
    heading: "What I do",
    body: [
      "I build production web applications end to end: from the data model and the API to the interface. I've spent 4 years working for the public, healthcare and e-mobility sectors with React, Next.js, TypeScript and Node.js. Today I build microservices with NestJS and Docker, relying on AI-assisted development every day. My project in production is ",
      { text: "Pulso", href: r(PULSO_PATH) },
      ", a dashboard of Chilean economic indicators with its own API on top of the Central Bank's.",
    ],
    stats: [
      { value: "4 years", label: "building production web applications" },
      { value: "~19 s → ~0.23 s", label: "load time in Pulso after parallelizing the Central Bank calls" },
      { value: "Public sector", label: "healthcare and e-mobility" },
    ],
    cta: { label: "See projects", href: "#projects" },
  },

  projects: {
    id: "projects",
    heading: "Featured projects",
    items: [
      {
        slug: "tasklane",
        title: "Tasklane",
        status: "Personal project",
        description:
          "Task manager split into two NestJS microservices, each with its own PostgreSQL database, plus Next.js as a BFF; the backend starts with Docker Compose.",
      },
      {
        slug: "pulso",
        title: "Pulso",
        status: "In production",
        description: "Dashboard of Chilean economic indicators with its own API on top of the Central Bank's.",
        href: r(PULSO_PATH),
      },
      {
        slug: "pulso-extension",
        title: "Pulso UF y Dólar",
        status: "Published",
        description: "Pulso's browser extension (WXT), published on the Chrome Web Store and Firefox Add-ons.",
      },
      {
        slug: "linear-issue-to-pr",
        title: "linear-issue-to-pr",
        status: "Published",
        description:
          "Open source skill for AI agents that takes a Linear issue all the way to a pull request; works with Claude Code, Cursor and Codex.",
      },
    ],
  },

  clientCases: {
    heading: "Problems I've solved",
    subheading: "Client work, told through the problem rather than the job title.",
    tagsLabel: "Technologies",
    items: [
      {
        period: "2024 – 2026",
        client: "DOM Digital · ITS Solutions, via Forcast",
        title: "Municipal public works planning: from Microsoft Project to an in-house web platform",
        description:
          "I led the migration: defined the architecture (Next.js, PostgreSQL, Azure), designed the data model and built the entire backend (REST endpoints, security and Firebase authentication), coordinating an intern.",
        tags: ["Next.js", "PostgreSQL", "Azure", "Firebase Auth"],
      },
      {
        period: "2024 – 2026",
        client: "E-Hive, via Forcast",
        title: "Charging an electric car by scanning a QR code, now from the web too",
        description:
          "I brought QR code scanning, previously mobile-only, to the Angular web platform and added REST endpoints to the Flask microservice that verifies the license plate before enabling charging.",
        tags: ["Angular", "Flask", "REST APIs"],
      },
      {
        period: "2021 – 2023",
        client: "iSalud · Codelco's health insurer, via Valuesite",
        title: "Modernizing a health insurer's member portal",
        description:
          "I modernized the online portal where members manage claims, reimbursements and certificates: fixed broken JavaScript, upgraded Bootstrap and added doctor search (by RUT or medical specialty) and document generation, with Oracle PL/SQL stored procedures and methods in existing ASP.NET MVC microservices.",
        tags: ["ASP.NET MVC", "Oracle PL/SQL", "Bootstrap"],
      },
    ],
  },

  timeline: {
    id: "experience",
    heading: "Experience",
    items: [
      {
        year: "2021",
        text: ["Joins Valuesite as a full stack developer, building healthcare software solutions."],
      },
      {
        year: "2023",
        text: [
          "Professional internship at Ewreka: builds the shopping cart module of its corporate gifts app in Flutter and designs its database with the team.",
        ],
      },
      {
        year: "2024",
        text: ["Joins Forcast, a software development consultancy, as a full stack developer."],
      },
      {
        year: "2025",
        text: ["Graduates with a B.Eng. in Computer Science and Informatics from Universidad Andrés Bello."],
      },
      {
        year: "Today",
        text: [
          "Builds personal projects such as ",
          { text: "Pulso", href: r(PULSO_PATH) },
          " and Tasklane while looking for a new team.",
        ],
      },
    ],
  },

  stack: {
    id: "stack",
    heading: "Stack",
    groups: [
      { label: "What I build with today", variant: "primary", items: STACK_CURRENT },
      { label: "Also shipped to production", variant: "secondary", items: STACK_ALSO },
    ],
  },

  hobbies: {
    heading: "Outside of code",
    body: "Guitar, hiking the hills around Santiago, and 2000s Japanese horror films: the more found footage, the better.",
  },

  contact: {
    id: "contact",
    heading: "Find me online",
    links: [
      { label: "@mbarradev-debug", href: GITHUB_URL, icon: "github" },
      { label: "in/miguelbarrarios", href: LINKEDIN_URL, icon: "linkedin" },
      { label: EMAIL, href: `mailto:${EMAIL}`, icon: "mail" },
    ],
    cta: {
      heading: "Want to talk?",
      body: "If you're looking for a full stack developer who takes web applications to production, get in touch.",
      primary: { label: "Download CV (PDF)", href: CV_FILES.en },
      secondary: { label: "Email me", href: `mailto:${EMAIL}` },
    },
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
    metaTitle: "Pulso",
    metaDescription:
      "Case study of Pulso, a dashboard of Chilean economic indicators with its own API on top of the Central Bank's: load time dropped from ~19 s to ~0.23 s by parallelizing its 10 calls.",
    breadcrumb: {
      label: "Breadcrumb",
      parent: "Projects",
      parentHref: r("/#projects"),
      current: "Pulso",
    },
    status: "In production",
    title: "Chilean economic indicators dashboard",
    summary:
      "Pulso is a dashboard of Chilean economic indicators that runs on its own API, built on top of the Central Bank of Chile's.",
    meta: [
      { label: "Site", value: "pulso-cyan-zeta.vercel.app ↗", href: PULSO_SITE_URL },
      { label: "Stack", value: "Next.js 16, React 19, TypeScript, SWR, Chart.js" },
      { label: "Quality", value: "Vitest, Playwright (E2E), CI on GitHub Actions, deployed on Vercel" },
    ],
    screenshots: {
      main: {
        ...PULSO_SCREENSHOTS.main,
        alt: "Pulso dashboard (interface in Spanish): chart of the observed dollar rate over the last month and a grid with Chile's economic indicators.",
      },
      chart: {
        ...PULSO_SCREENSHOTS.chart,
        alt: "Pulso historical chart showing the observed dollar rate over the last month, with 1-month, 1-year and 2-year filters.",
      },
      converter: {
        ...PULSO_SCREENSHOTS.converter,
        alt: "Pulso converter: 100,000 Chilean pesos equal 2.4381 UF.",
      },
    },
    problem: {
      heading: "The problem",
      body: "The first version relied on mindicador.cl, which proved unreliable in production.",
    },
    decision: {
      heading: "The decision",
      body: "I replaced mindicador.cl with my own API on top of the Central Bank of Chile's, with caching and a per-indicator fallback. Along the way I handled two quirks of that API:",
      findings: [
        { title: "ISO-8859-1", description: "Its responses come in this encoding, which had to be handled." },
        { title: "Body-only errors", description: "Errors are reported in the response body." },
      ],
    },
    result: {
      heading: "The result",
      before: "~19 s",
      after: "~0.23 s",
      body: "Parallelizing its 10 calls to the Central Bank API cut load time from ~19 s to ~0.23 s.",
    },
    back: { label: "‹ Back to home", href: r("/") },
    /** The extension has no case page yet, so "next" points to the projects list. */
    next: { label: "Next: Pulso UF y Dólar", href: r("/#projects") },
  },
} satisfies Content;
