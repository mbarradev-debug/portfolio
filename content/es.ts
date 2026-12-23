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
 * Spanish (primary language). Every claim about the profile must come from the
 * CV (public/miguel-barra-cv-es.pdf); the layout comes from references/.
 */
const r = (path: string) => route("es", path);

export const es = {
  home: {
    header: {
      nav: [
        { label: "Proyectos", href: r("/#proyectos") },
        { label: "Experiencia", href: r("/#experiencia") },
        { label: "Contacto", href: r("/#contacto") },
        { label: "CV", href: CV_FILES.es },
      ],
      themeToLight: "Tema claro",
      themeToDark: "Tema oscuro",
    },
    hero: {
      role: "Desarrollador full stack",
      lead: "Ingeniero en Computación e Informática, de Santiago. Trabajo con Next.js, NestJS y PostgreSQL. Hice Pulso, que muestra los indicadores económicos de Chile y está en producción. Su extensión sumó 748 instalaciones en Chrome del 11/11 al 9/12 de 2026.",
      projects: { label: "Ver proyectos", href: "#proyectos" },
      cv: { label: "Descargar CV", href: CV_FILES.es },
    },
    ridge: {
      sliderLabel: "Dólar observado en {year}, día por día",
      dollar: "Dólar",
      uf: "UF",
      ufOn: "UF, {date}",
      note: [
        "El cerro es el dólar de {year}, con datos de ",
        { text: "la API de Pulso", href: PULSO_SITE_URL },
        ", que programé yo. Deslízalo.",
      ],
    },
    projects: { id: "proyectos", heading: "Proyectos" },
    pulso: {
      title: "Pulso",
      status: "En producción",
      body: "Muestra la UF, el dólar y otros ocho indicadores de Chile. Al principio usaba mindicador.cl, que era inestable, así que hice una API propia sobre la del Banco Central, con caché y un respaldo por indicador.",
      tech: "Next.js, React, TypeScript, SWR y Chart.js. Pruebas con Vitest y Playwright, CI con GitHub Actions.",
      links: [
        { label: "Abrir Pulso", href: PULSO_SITE_URL },
        { label: "Leer el caso", href: r(PULSO_PATH) },
        { label: "Ver el código", href: PUBLIC_REPOS.pulso },
      ],
      timesLabel: "Tiempo de carga, a escala",
      before: { value: "~19 s", label: "Lo que tardaba en cargar." },
      after: {
        value: "~0,23 s",
        label: "Lo que tarda ahora que hago las 10 llamadas a la API en paralelo. Las dos líneas están a escala.",
      },
      screenshotAlt: "Pulso: gráfico del dólar observado en el último mes y los indicadores económicos de Chile.",
    },
    extension: {
      label: "Extensión de Pulso",
      title: "Pulso UF y Dólar",
      installs: { value: "748", label: "instalaciones en Chrome, del 11 de noviembre al 9 de diciembre de 2026." },
      body: "Es la extensión de Pulso para el navegador. La publiqué en Chrome y Firefox.",
      tech: "WXT, Manifest V3, React y TypeScript.",
      links: [
        { label: "Chrome Web Store", href: CHROME_STORE_URL },
        { label: "Firefox Add-ons", href: FIREFOX_ADDON_URL },
      ],
      screenshotAlt:
        "Extensión abierta: dólar y euro del día, y un conversor que muestra 250 dólares en pesos chilenos.",
    },
    tasklane: {
      title: "Tasklane",
      status: "Proyecto propio",
      body: [
        "Un gestor de tareas que hice con dos microservicios: uno para las cuentas y otro para las tareas, cada uno con su propia base de datos. El navegador solo habla con Next.js.",
        "Si la autenticación se cae, el resto sigue. Apágala y mira.",
      ],
      tech: "NestJS, Next.js, TypeScript, PostgreSQL, TypeORM, Docker Compose y JWT en cookies httpOnly.",
      links: [{ label: "Ver el código", href: PUBLIC_REPOS.tasklane }],
      diagram: {
        label:
          "Next.js se conecta con Autenticación y con Tareas. Cada servicio tiene su propia base PostgreSQL.",
        ui: "Interfaz",
        auth: "Autenticación",
        authTech: { on: "NestJS", off: "Sin señal" },
        tasks: "Tareas",
        usersDb: "Base de usuarios",
        tasksDb: "Base de tareas",
      },
      toggle: { on: "Apagar autenticación", off: "Encender autenticación" },
      result: {
        on: "Puedes iniciar sesión, ver y crear tareas, y asignarlas por correo.",
        off: "Con la sesión abierta sigues viendo y creando tareas. Asignar una por correo responde 503 en 3 s, y nadie puede iniciar sesión.",
      },
    },
    skill: {
      title: "linear-issue-to-pr",
      status: "Skill open source",
      body: "Una skill para agentes de IA: toma una issue de Linear y la lleva hasta un pull request de GitHub.",
      steps: ["Issue", "Rama", "Cambios", "Checks", "Pull request"],
      links: [{ label: "Ver el código", href: PUBLIC_REPOS.skill }],
    },
    experience: {
      id: "experiencia",
      heading: "Experiencia",
      jobs: [
        {
          period: ["Marzo 2024 a", "febrero 2026"],
          company: "Forcast",
          role: "Desarrollador full stack",
          work: [
            {
              title: "DOM Digital, de ITS Solutions",
              body: "Es una plataforma para planificar obras en Direcciones de Obras Municipales de varias comunas. El sistema estaba hecho en Microsoft Project. Propuse y diseñé su migración a la web con Next.js y PostgreSQL, hice el esquema de la base de datos y definí Azure para los documentos. También desarrollé el backend completo, con API REST y autenticación con Firebase. Partí solo y después se sumó un practicante en el frontend.",
            },
            {
              title: "E-Hive, carga de vehículos eléctricos",
              body: "Hice en la web, con Angular, el escaneo del código QR que inicia la carga, igual que en la app móvil. También agregué a un microservicio Flask los endpoints que validan si la patente está autorizada.",
            },
          ],
        },
        {
          period: ["Septiembre 2023 a", "febrero 2024"],
          company: "Ewreka",
          role: "Práctica profesional",
          work: [
            {
              title: null,
              body: "Levanté los requerimientos con la fundadora y desarrollé en Flutter el carrito de productos, desde los componentes hasta un prototipo. La base de datos, en PostgreSQL, la diseñamos en equipo.",
            },
          ],
        },
        {
          period: ["Septiembre 2021 a", "agosto 2023"],
          company: "Valuesite",
          role: "Desarrollador full stack",
          work: [
            {
              title: "Sucursal Virtual de iSalud, Isapre de Codelco",
              body: "Modernicé el sitio donde los afiliados ven bonos, reembolsos y certificados. Corregí errores de JavaScript y pasé Bootstrap de la versión 2 a la 3, con la supervisión de un senior. Con jQuery desarrollé la búsqueda de médicos y la generación de documentos, conectadas a Oracle PL/SQL.",
            },
          ],
        },
      ],
    },
    education: {
      heading: "Formación",
      date: "Julio 2025",
      school: UNIVERSITY,
      body: "Título de Ingeniero en Computación e Informática. Gran parte de mi experiencia la hice en paralelo a la carrera.",
    },
    tools: {
      id: "herramientas",
      heading: "Con qué trabajo",
      base: { label: "Mi base", items: TOOLS_BASE },
      groups: [
        { label: "También he usado", items: TOOLS_ALSO },
        { label: "Pruebas y despliegue", items: TOOLS_DELIVERY },
        {
          label: "IA en el día a día",
          items: [
            { icon: "claudeCode", label: "Claude Code" },
            { icon: "agents", label: "Agentes" },
            { icon: "agentSkills", label: "Agent Skills" },
            { icon: "mcp", label: "MCP" },
          ],
        },
      ],
    },
    closing: {
      id: "contacto",
      heading: "Hablemos",
      lead: "Si tienes un proyecto o un cargo donde pueda aportar, escríbeme.",
      links: [
        { label: "Descargar CV", href: CV_FILES.es },
        { label: "LinkedIn", href: LINKEDIN_URL },
        { label: "GitHub", href: GITHUB_URL },
      ],
      hobbies: "Cuando no programo, toco guitarra, subo cerros en Santiago y veo cine de terror japonés de los 2000.",
      copyright: "© {year} Miguel Barra",
      backToTop: "Volver arriba",
    },
  },

  site: {
    name: "Miguel Barra",
    locale: "es_CL",
    lang: "es",
    title: "Miguel Barra · Desarrollador full stack",
    description:
      "Desarrollador full stack en Santiago de Chile, con 4 años creando aplicaciones web en producción con React, Next.js, TypeScript y Node.js.",
    footer: "© {year} Miguel Barra. Todos los derechos reservados.",
    themeToggleLabel: "Cambiar tema",
    menuLabel: "Abrir menú",
    mainNavLabel: "Navegación principal",
    skipToContent: "Saltar al contenido",
    // Each option is named in its own language (the link carries lang="…").
    languageSwitcher: { label: "Idioma", es: "Español", en: "English" },
  },

  navItems: [
    { label: "Proyectos", href: r("/#proyectos"), activeOn: "/projects" },
    { label: "Trayectoria", href: r("/#trayectoria") },
    { label: "Stack", href: r("/#stack") },
    { label: "GitHub", href: GITHUB_URL, icon: "github", external: true },
  ],

  cvNavItem: { label: "CV", href: CV_FILES.es, icon: "download" },

  hero: {
    sceneAlt:
      "Gato en voxels tecleando frente a un monitor retro con una carita en la pantalla; escena 3D que puedes girar",
    sceneLoading: "Cargando escena 3D",
    greeting:
      "Hola, soy desarrollador full stack y creo aplicaciones web desde Santiago de Chile.",
    name: "Miguel Barra",
    role: "Ingeniero en Computación e Informática",
    tagline: "Desarrollador full stack · React · Next.js · TypeScript",
    jobTitle: "Desarrollador full stack",
    availability: "Disponible para nuevas oportunidades",
    avatarAlt: "Retrato de Miguel Barra",
  },

  intro: {
    heading: "Qué hago",
    body: [
      "Creo aplicaciones web en producción de punta a punta: desde el modelo de datos y la API hasta la interfaz. Llevo 4 años trabajando para los sectores público, salud y electromovilidad con React, Next.js, TypeScript y Node.js. Hoy construyo microservicios con NestJS y Docker, apoyado a diario en desarrollo con IA. Mi proyecto en producción es ",
      { text: "Pulso", href: r(PULSO_PATH) },
      ", un dashboard de indicadores económicos de Chile con API propia sobre la del Banco Central.",
    ],
    stats: [
      { value: "4 años", label: "creando aplicaciones web en producción" },
      { value: "~19 s → ~0,23 s", label: "de carga en Pulso tras paralelizar las llamadas al Banco Central" },
      { value: "Sector público", label: "salud y electromovilidad" },
    ],
    cta: { label: "Ver proyectos", href: "#proyectos" },
  },

  projects: {
    id: "proyectos",
    heading: "Proyectos destacados",
    items: [
      {
        slug: "tasklane",
        title: "Tasklane",
        status: "Proyecto propio",
        description:
          "Gestor de tareas con dos microservicios NestJS, cada uno con su base PostgreSQL, y Next.js como BFF; el backend se levanta con Docker Compose.",
      },
      {
        slug: "pulso",
        title: "Pulso",
        status: "En producción",
        description: "Dashboard de indicadores económicos de Chile con API propia sobre la del Banco Central.",
        href: r(PULSO_PATH),
      },
      {
        slug: "pulso-extension",
        title: "Pulso UF y Dólar",
        status: "Publicada",
        description: "Extensión de navegador de Pulso (WXT), publicada en Chrome Web Store y Firefox Add-ons.",
      },
      {
        slug: "linear-issue-to-pr",
        title: "linear-issue-to-pr",
        status: "Publicada",
        description:
          "Skill open source para agentes de IA que lleva un issue de Linear hasta un pull request; compatible con Claude Code, Cursor y Codex.",
      },
    ],
  },

  clientCases: {
    heading: "Problemas que he resuelto",
    subheading: "Trabajo con clientes, contado por el problema y no por el cargo.",
    tagsLabel: "Tecnologías",
    items: [
      {
        period: "2024 – 2026",
        client: "DOM Digital · ITS Solutions, vía Forcast",
        title: "Planificación de obras municipales: de Microsoft Project a una plataforma web propia",
        description:
          "Lideré la migración: definí la arquitectura (Next.js, PostgreSQL, Azure), diseñé el modelo de datos y desarrollé el backend completo (endpoints REST, seguridad y autenticación Firebase), coordinando a un practicante.",
        tags: ["Next.js", "PostgreSQL", "Azure", "Firebase Auth"],
      },
      {
        period: "2024 – 2026",
        client: "E-Hive, vía Forcast",
        title: "Cargar un auto eléctrico escaneando un QR, ahora también desde la web",
        description:
          "Llevé a la web en Angular el escaneo QR que solo existía en la app móvil y agregué al microservicio Flask los endpoints REST que validan la patente antes de habilitar la carga.",
        tags: ["Angular", "Flask", "APIs REST"],
      },
      {
        period: "2021 – 2023",
        client: "iSalud · Isapre de Codelco, vía Valuesite",
        title: "Modernizar la sucursal virtual de una Isapre",
        description:
          "Modernicé la Sucursal Virtual donde los afiliados gestionan bonos, reembolsos y certificados: reparé el JavaScript que no funcionaba, actualicé Bootstrap y agregué la búsqueda de médicos (por RUT o área médica) y la generación de documentos, con procedimientos almacenados en Oracle PL/SQL y métodos en los microservicios ASP.NET MVC existentes.",
        tags: ["ASP.NET MVC", "Oracle PL/SQL", "Bootstrap"],
      },
    ],
  },

  timeline: {
    id: "trayectoria",
    heading: "Trayectoria",
    items: [
      {
        year: "2021",
        text: ["Se incorpora a Valuesite como desarrollador full stack y crea soluciones para el sector salud."],
      },
      {
        year: "2023",
        text: [
          "Práctica profesional en Ewreka: desarrolla en Flutter el carrito de productos de su app de regalos corporativos y diseña su base de datos junto al equipo.",
        ],
      },
      {
        year: "2024",
        text: ["Se suma a Forcast, consultora de desarrollo de software, como desarrollador full stack."],
      },
      {
        year: "2025",
        text: ["Se titula de Ingeniería en Computación e Informática en la Universidad Andrés Bello."],
      },
      {
        year: "Hoy",
        text: [
          "Construye proyectos propios como ",
          { text: "Pulso", href: r(PULSO_PATH) },
          " y Tasklane, y busca su próximo equipo.",
        ],
      },
    ],
  },

  stack: {
    id: "stack",
    heading: "Stack",
    groups: [
      { label: "Con lo que construyo hoy", variant: "primary", items: STACK_CURRENT },
      { label: "También lo he llevado a producción", variant: "secondary", items: STACK_ALSO },
    ],
  },

  hobbies: {
    heading: "Fuera del código",
    body: "Guitarra, subir cerros en Santiago y el cine de terror japonés de los 2000, mientras más found footage, mejor.",
  },

  contact: {
    id: "contacto",
    heading: "En la web",
    links: [
      { label: "@mbarradev-debug", href: GITHUB_URL, icon: "github" },
      { label: "in/miguelbarrarios", href: LINKEDIN_URL, icon: "linkedin" },
      { label: EMAIL, href: `mailto:${EMAIL}`, icon: "mail" },
    ],
    cta: {
      heading: "¿Conversamos?",
      body: "Si buscas un desarrollador full stack que lleve aplicaciones web a producción, escríbeme.",
      primary: { label: "Descargar CV (PDF)", href: CV_FILES.es },
      secondary: { label: "Escríbeme", href: `mailto:${EMAIL}` },
    },
  },

  notFound: {
    metaTitle: "Página no encontrada",
    heading: "No encontrado",
    body: "La página que buscas no existe.",
    back: { label: "Volver al inicio", href: r("/") },
  },

  error: {
    heading: "Algo salió mal",
    body: "No pudimos mostrar esta página. Inténtalo de nuevo o vuelve al inicio.",
    retry: "Reintentar",
    back: { label: "Volver al inicio", href: r("/") },
  },

  pulsoCase: {
    metaTitle: "Pulso",
    metaDescription:
      "Caso de estudio de Pulso, dashboard de indicadores económicos de Chile con API propia sobre la del Banco Central: la carga bajó de ~19 s a ~0,23 s al paralelizar sus 10 llamadas.",
    breadcrumb: {
      label: "Ruta de navegación",
      parent: "Proyectos",
      parentHref: r("/#proyectos"),
      current: "Pulso",
    },
    status: "En producción",
    title: "Dashboard de indicadores económicos de Chile",
    summary:
      "Pulso es un dashboard de indicadores económicos de Chile que funciona sobre una API propia, construida encima de la del Banco Central de Chile.",
    meta: [
      { label: "Sitio", value: "pulso-cyan-zeta.vercel.app ↗", href: PULSO_SITE_URL },
      { label: "Stack", value: "Next.js 16, React 19, TypeScript, SWR, Chart.js" },
      { label: "Calidad", value: "Vitest, Playwright (E2E), CI en GitHub Actions, despliegue en Vercel" },
    ],
    screenshots: {
      main: {
        ...PULSO_SCREENSHOTS.main,
        alt: "Dashboard de Pulso: gráfico del dólar observado en el último mes y grilla con los indicadores económicos de Chile.",
      },
      chart: {
        ...PULSO_SCREENSHOTS.chart,
        alt: "Gráfico histórico de Pulso con la evolución del dólar observado en el último mes y filtros de 1 mes, 1 año y 2 años.",
      },
      converter: {
        ...PULSO_SCREENSHOTS.converter,
        alt: "Conversor de Pulso: 100.000 pesos chilenos equivalen a 2,4381 UF.",
      },
    },
    problem: {
      heading: "El problema",
      body: "La primera versión dependía de mindicador.cl, que resultó inestable en producción.",
    },
    decision: {
      heading: "La decisión",
      body: "Reemplacé mindicador.cl por una API propia sobre la del Banco Central de Chile, con cache y fallback por indicador. En el camino resolví dos particularidades de esa API:",
      findings: [
        { title: "ISO-8859-1", description: "Sus respuestas vienen en esta codificación y hubo que resolverla." },
        { title: "Errores en el body", description: "Los errores llegan en el cuerpo de la respuesta." },
      ],
    },
    result: {
      heading: "El resultado",
      before: "~19 s",
      after: "~0,23 s",
      body: "Al paralelizar sus 10 llamadas a la API del Banco Central, la carga bajó de ~19 s a ~0,23 s.",
    },
    back: { label: "‹ Volver al inicio", href: r("/") },
    /** The extension has no case page yet, so "next" points to the projects list. */
    next: { label: "Siguiente: Pulso UF y Dólar", href: r("/#proyectos") },
  },
} satisfies Content;
