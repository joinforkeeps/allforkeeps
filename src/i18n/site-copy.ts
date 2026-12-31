import type { SiteLocale } from "./dictionaries";

export interface UiCopy {
  footerDescription: string;
  supportTitle: string;
  supportBody: string;
  supportNotCharity: string;
  supportTeam: string;
  supportLink: string;
  supportOptionsHeading: string;
  supportMoneroHeading: string;
  supportMoneroNote: string;
  copyAddress: string;
  addressCopied: string;
  copyFailed: string;
  socialLinks: string;
  home: string;
  learnIt: string;
  buildIt: string;
  keepIt: string;
  courses: string;
  enterTheDungeon: string;
  assessment: string;
  caseStudies: string;
  about: string;
  pricing: string;
  blog: string;
  changelog: string;
  supportOurWork: string;
  community: string;
  visit: string;
  joinForKeeps: string;
  bookAssessment: string;
  browseCourses: string;
  getUpdates: string;
}

export interface PageCopy {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  bullets: string[];
  ctaLabel: string;
  ctaUrl: string;
  secondaryLabel: string;
  secondaryUrl: string;
}

export interface SiteCopy {
  ui: UiCopy;
  pages: Record<string, PageCopy>;
}

const enUi: UiCopy = {
  footerDescription:
    "Practical technology education for nonprofit teams that want more control over their tools, data, and operating costs.",
  supportTitle: "Support our work",
  supportBody: "We keep the guides free. If they helped, tips keep the lights on.",
  supportNotCharity:
    "Tips and purchases go to All For Keeps LLC, a for-profit company. They are optional, not charitable, and not tax-deductible.",
  supportTeam:
    "We are a small team of nonprofit technology consultants with real experience",
  supportLink: "See support options",
  supportOptionsHeading: "Keep the guides free",
  supportMoneroHeading: "Send a tip with Monero",
  supportMoneroNote:
    "Public receive address only. Never share private keys or seed words with anyone.",
  copyAddress: "Copy address",
  addressCopied: "Address copied.",
  copyFailed: "Select the address above to copy it.",
  socialLinks: "Social links",
  home: "Home",
  learnIt: "Learn it",
  buildIt: "Build it",
  keepIt: "Keep it",
  courses: "Courses",
  enterTheDungeon: "Enter the Dungeon",
  assessment: "Assessment",
  caseStudies: "Case Studies",
  about: "About",
  pricing: "Pricing",
  blog: "Blog",
  changelog: "Changelog",
  supportOurWork: "Support our Work",
  community: "Community",
  visit: "Visit",
  joinForKeeps: "Join For Keeps",
  bookAssessment: "Book an Assessment",
  browseCourses: "Browse courses",
  getUpdates: "Get launch updates",
};

const enPages: Record<string, PageCopy> = {
  "/": {
    title: "For Keeps",
    description:
      "Learn it. Build it. Keep it. Free open source guides and practical nonprofit technology education.",
    eyebrow: "Built for nonprofits. Open to everyone.",
    heading: "Own your tools",
    intro:
      "Before you pay for a donor platform, a CRM, or another subscription, know your options. We help nonprofit teams choose, run, and keep open source software.",
    bullets: [
      "Free public guides and an open introduction course",
      "One-time paid courses with no subscriptions",
      "Scoped assessments when your team needs a plan",
    ],
    ctaLabel: enUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: enUi.bookAssessment,
    secondaryUrl: "/assessment",
  },
  "/about": {
    title: "About For Keeps",
    description: "Meet the small team behind For Keeps and why we build this.",
    eyebrow: "About",
    heading: "We help teams keep what they build",
    intro:
      "We are a small team of nonprofit technology consultants with real experience. We got tired of watching small teams rent the tools they depend on.",
    bullets: [
      "Open source first, privacy first",
      "Plain guidance without corporate fluff",
      "Practical paths from first install to long-term care",
    ],
    ctaLabel: enUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: enUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/assessment": {
    title: "Assessment",
    description: "A scoped assessment that ends with a clear plan your team owns.",
    eyebrow: "Assessment",
    heading: "Find out what you can keep",
    intro:
      "Answer ten short questions so we can see where your tools cost you time or money. Submit a mutual NDA first, then we talk once and hand over a written plan.",
    bullets: [
      "No sign in required to start",
      "Score stays private",
      "One call and a written plan, then you are done",
    ],
    ctaLabel: "Start the questions",
    ctaUrl: "#questions",
    secondaryLabel: enUi.pricing,
    secondaryUrl: "/pricing",
  },
  "/blog": {
    title: "Blog",
    description: "Plain writing on open source, self-hosting, and nonprofit technology.",
    eyebrow: "Blog",
    heading: "Notes from the build",
    intro:
      "Short posts on what open source can replace, what it costs to run, and how small teams keep control.",
    bullets: [
      "How the vendor trap works",
      "What self-hosting actually asks of you",
      "First steps with Docker and open source CRM",
    ],
    ctaLabel: enUi.learnIt,
    ctaUrl: "/learn-it",
    secondaryLabel: enUi.joinForKeeps,
    secondaryUrl: "https://news.allforkeeps.com/subscription/form",
  },
  "/build-it": {
    title: "Build it",
    description: "Try open source with a small, reversible project.",
    eyebrow: "Build it",
    heading: "Start with one small build",
    intro:
      "Pick one tool, run it on hardware you control, and learn what backups and updates really take.",
    bullets: [
      "Starter hardware minimums and checks",
      "Copy and paste Docker steps",
      "One contact in your own CRM",
    ],
    ctaLabel: "Open the intro course",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: enUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/case-studies": {
    title: "Case Studies",
    description:
      "Nonprofit technology paths showing what a practical assessment looks like.",
    eyebrow: "Case Studies",
    heading: "What an assessment path looks like",
    intro:
      "Practical paths for nonprofit teams choosing, building, and keeping their tools.",
    bullets: [
      "Where the money leaks",
      "What open source replaces first",
      "What the team keeps at the end",
    ],
    ctaLabel: enUi.bookAssessment,
    ctaUrl: "/assessment",
    secondaryLabel: enUi.learnIt,
    secondaryUrl: "/learn-it",
  },
  "/changelog": {
    title: "Changelog",
    description: "What changed on the For Keeps site and courses.",
    eyebrow: "Changelog",
    heading: "What we shipped",
    intro: "A plain record of site releases, course updates, and schedule changes.",
    bullets: [
      "Release notes in plain language",
      "Course and guide updates",
      "Schedule and launch milestones",
    ],
    ctaLabel: enUi.blog,
    ctaUrl: "/blog",
    secondaryLabel: enUi.home,
    secondaryUrl: "/",
  },
  "/contact": {
    title: "Contact",
    description: "Get in touch with the For Keeps team.",
    eyebrow: "Contact",
    heading: "Talk with our team",
    intro:
      "Use the assessment page first so we know what your team needs. For everything else, send a short note.",
    bullets: [
      "Start with the assessment",
      "No account needed",
      "We reply by email",
    ],
    ctaLabel: enUi.assessment,
    ctaUrl: "/assessment",
    secondaryLabel: enUi.joinForKeeps,
    secondaryUrl: "https://news.allforkeeps.com/subscription/form",
  },
  "/courses": {
    title: "Courses",
    description: "A free introduction and one-time paid courses with no subscriptions.",
    eyebrow: "Courses",
    heading: "Learn it. Build it. Keep it.",
    intro:
      "Start with the free introduction to open source and self-hosting. Go deeper into Twenty CRM when you are ready.",
    bullets: [
      "Free introduction, no sign in needed to look around",
      "Paid courses are one-time purchases",
      "Copy and paste only, no coding required",
    ],
    ctaLabel: "Open the intro course",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: enUi.pricing,
    secondaryUrl: "/pricing",
  },
  "/enter-the-dungeon": {
    title: "Enter the Dungeon",
    description: "The story entrance for the For Keeps courses.",
    eyebrow: "Enter the Dungeon",
    heading: "Stop renting your tools",
    intro:
      "You wake up on a Mars that rents out the air. A small voice in your head says there is another way. Your first lesson is a working open source tool you own.",
    bullets: [
      "Three short chapters",
      "Copy and paste commands with checks",
      "No sign in needed to read the intro",
    ],
    ctaLabel: "Start the intro course",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: enUi.learnIt,
    secondaryUrl: "/learn-it",
  },
  "/keep-it": {
    title: "Keep it",
    description: "Keep the tools you choose and plan for the long term.",
    eyebrow: "Keep it",
    heading: "Ownership is a practice",
    intro:
      "Keeping a tool means backups, updates, documentation, and an exit plan. We show you how to make that routine, not a crisis.",
    bullets: [
      "Backups and restore checks",
      "Updates without surprises",
      "Optional tips that keep the guides free",
    ],
    ctaLabel: enUi.supportOurWork,
    ctaUrl: "/support",
    secondaryLabel: enUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/learn-it": {
    title: "Learn it",
    description: "Free open source guides and a practical introduction course.",
    eyebrow: "Learn it",
    heading: "Learn what your tools really cost",
    intro:
      "Understand open source, self-hosting, hardware minimums, and the five steps that get Docker running.",
    bullets: [
      "What open source can replace",
      "Hardware and starter pack checks",
      "Docker in five steps",
    ],
    ctaLabel: "Open the intro course",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: enUi.courses,
    secondaryUrl: "/courses",
  },
  "/not-live": {
    title: "Door closed",
    description: "This door is not open yet.",
    eyebrow: "Not live",
    heading: "Take a different door",
    intro:
      "This destination is not open. The free introduction and the assessment are ready now.",
    bullets: [
      "Read the free introduction",
      "Book an assessment",
      "Join the mailing list",
    ],
    ctaLabel: "Open the intro course",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: enUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/pricing": {
    title: "Pricing",
    description: "Free guides, a free introduction, one-time courses, and scoped assessments.",
    eyebrow: "Pricing",
    heading: "No subscriptions",
    intro:
      "Public guides and the introduction are free. Courses are a one-time fee. Assessments are scoped and quoted.",
    bullets: [
      "Free guides and introduction",
      "One-time course fee, no recurring billing",
      "Assessments quoted by scope",
    ],
    ctaLabel: enUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: enUi.bookAssessment,
    secondaryUrl: "/assessment",
  },
  "/support": {
    title: "Support For Keeps",
    description: "Help us keep practical nonprofit technology guides free.",
    eyebrow: "Support",
    heading: "Keep the guides coming",
    intro: enUi.supportBody,
    bullets: [
      "Public guides stay free",
      "Optional tips support the work",
      "Tips go to All For Keeps LLC",
    ],
    ctaLabel: enUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: enUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/start": {
    title: "Enter the Dungeon",
    description: "The story entrance for the For Keeps courses.",
    eyebrow: "Start here",
    heading: "Stop renting your tools",
    intro:
      "You wake up on a Mars that rents out the air. Your first lesson is a working open source tool you own.",
    bullets: ["Three short chapters", "Copy and paste only", "No sign in to look around"],
    ctaLabel: "Open the intro course",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: enUi.learnIt,
    secondaryUrl: "/learn-it",
  },
  "/404": {
    title: "Page not found",
    description: "This page is not here.",
    eyebrow: "Wrong turn",
    heading: "That door is not here",
    intro: "The page moved or never existed. Start from the main path.",
    bullets: ["Go home", "Open the intro course", "Book an assessment"],
    ctaLabel: enUi.home,
    ctaUrl: "/",
    secondaryLabel: "Open the intro course",
    secondaryUrl: "https://learn.allforkeeps.com/lms/courses",
  },
};

const esUi: UiCopy = {
  footerDescription:
    "Educación tecnológica práctica para equipos sin fines de lucro que quieren más control sobre sus herramientas, sus datos y sus costos.",
  supportTitle: "Apoya nuestro trabajo",
  supportBody:
    "Mantenemos las guías gratis. Si te ayudaron, las propinas opcionales mantienen las luces encendidas.",
  supportNotCharity:
    "Las propinas y compras van a All For Keeps LLC, una empresa con fines de lucro. Son opcionales, no caritativas ni deducibles de impuestos.",
  supportTeam:
    "Somos un pequeño equipo de consultores tecnológicos para organizaciones sin fines de lucro con experiencia real",
  supportLink: "Ver opciones de apoyo",
  supportOptionsHeading: "Mantengamos las guías gratis",
  supportMoneroHeading: "Envía una propina con Monero",
  supportMoneroNote:
    "Solo dirección pública de recepción. Nunca compartas claves privadas ni palabras semilla con nadie.",
  copyAddress: "Copiar dirección",
  addressCopied: "Dirección copiada.",
  copyFailed: "Selecciona la dirección de arriba para copiarla.",
  socialLinks: "Redes sociales",
  home: "Inicio",
  learnIt: "Aprender",
  buildIt: "Construir",
  keepIt: "Conservar",
  courses: "Cursos",
  enterTheDungeon: "Entrar al calabozo",
  assessment: "Evaluación",
  caseStudies: "Casos",
  about: "Nosotros",
  pricing: "Precios",
  blog: "Blog",
  changelog: "Novedades",
  supportOurWork: "Apoya nuestro trabajo",
  community: "Comunidad",
  visit: "Visitar",
  joinForKeeps: "Únete a For Keeps",
  bookAssessment: "Reserva una evaluación",
  browseCourses: "Ver cursos",
  getUpdates: "Recibe novedades",
};

const esPages: Record<string, PageCopy> = {
  "/": {
    title: "For Keeps",
    description:
      "Aprender. Construir. Conservar. Guías gratuitas de código abierto y educación tecnológica para organizaciones sin fines de lucro.",
    eyebrow: "Hecho para organizaciones sin fines de lucro. Abierto a todas las personas.",
    heading: "Tus herramientas, tuyas",
    intro:
      "Antes de pagar por una plataforma de donantes, un CRM u otra suscripción, conoce tus opciones. Ayudamos a equipos sin fines de lucro a elegir, operar y conservar software de código abierto.",
    bullets: [
      "Guías públicas gratuitas y un curso introductorio abierto",
      "Cursos de pago único, sin suscripciones",
      "Evaluaciones acotadas cuando tu equipo necesita un plan",
    ],
    ctaLabel: esUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: esUi.bookAssessment,
    secondaryUrl: "/assessment",
  },
  "/about": {
    title: "Sobre For Keeps",
    description: "Conoce al pequeño equipo detrás de For Keeps y por qué construimos esto.",
    eyebrow: "Nosotros",
    heading: "Ayudamos a los equipos a conservar lo que construyen",
    intro:
      "Somos un pequeño equipo de consultores tecnológicos para organizaciones sin fines de lucro con experiencia real. Nos cansamos de ver a equipos pequeños alquilar las herramientas que necesitan.",
    bullets: [
      "Código abierto primero, privacidad primero",
      "Guías claras sin lenguaje corporativo",
      "Rutas prácticas desde la primera instalación hasta el cuidado continuo",
    ],
    ctaLabel: esUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: esUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/assessment": {
    title: "Evaluación",
    description: "Una evaluación acotada que termina con un plan que tu equipo posee.",
    eyebrow: "Evaluación",
    heading: "Descubre qué puedes conservar",
    intro:
      "Responde diez preguntas breves para ver dónde tus herramientas te cuestan tiempo o dinero. Primero envía un acuerdo de confidencialidad mutuo, luego hablamos una vez y entregamos un plan escrito.",
    bullets: [
      "No hace falta iniciar sesión para empezar",
      "La puntuación se mantiene privada",
      "Una llamada y un plan escrito, y listo",
    ],
    ctaLabel: "Responder las preguntas",
    ctaUrl: "#questions",
    secondaryLabel: esUi.pricing,
    secondaryUrl: "/pricing",
  },
  "/blog": {
    title: "Blog",
    description: "Textos claros sobre código abierto, autoalojamiento y tecnología sin fines de lucro.",
    eyebrow: "Blog",
    heading: "Notas desde la construcción",
    intro:
      "Publicaciones breves sobre lo que puede reemplazar el código abierto, lo que cuesta operarlo y cómo los equipos pequeños mantienen el control.",
    bullets: [
      "Cómo funciona la trampa de los proveedores",
      "Lo que el autoalojamiento realmente requiere",
      "Primeros pasos con Docker y un CRM de código abierto",
    ],
    ctaLabel: esUi.learnIt,
    ctaUrl: "/learn-it",
    secondaryLabel: esUi.joinForKeeps,
    secondaryUrl: "https://news.allforkeeps.com/subscription/form",
  },
  "/build-it": {
    title: "Construir",
    description: "Prueba el código abierto con un proyecto pequeño y reversible.",
    eyebrow: "Construir",
    heading: "Empieza con una pequeña construcción",
    intro:
      "Elige una herramienta, ejecútala en tu propio equipo y aprende qué implican realmente las copias de seguridad y las actualizaciones.",
    bullets: [
      "Requisitos mínimos de hardware y comprobaciones",
      "Pasos de Docker para copiar y pegar",
      "Tu primer contacto en tu propio CRM",
    ],
    ctaLabel: "Abrir el curso introductorio",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: esUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/case-studies": {
    title: "Casos",
    description:
      "Rutas tecnológicas para organizaciones sin fines de lucro que muestran una evaluación práctica.",
    eyebrow: "Casos",
    heading: "Cómo se ve una ruta de evaluación",
    intro:
      "Rutas prácticas para equipos sin fines de lucro que eligen, construyen y conservan sus herramientas.",
    bullets: [
      "Dónde se fuga el dinero",
      "Qué reemplaza primero el código abierto",
      "Qué conserva el equipo al final",
    ],
    ctaLabel: esUi.bookAssessment,
    ctaUrl: "/assessment",
    secondaryLabel: esUi.learnIt,
    secondaryUrl: "/learn-it",
  },
  "/changelog": {
    title: "Novedades",
    description: "Qué cambió en el sitio y los cursos de For Keeps.",
    eyebrow: "Novedades",
    heading: "Lo que publicamos",
    intro: "Un registro claro de lanzamientos del sitio, cursos y fechas.",
    bullets: [
      "Notas de lanzamiento en lenguaje claro",
      "Actualizaciones de cursos y guías",
      "Fechas e hitos de lanzamiento",
    ],
    ctaLabel: esUi.blog,
    ctaUrl: "/blog",
    secondaryLabel: esUi.home,
    secondaryUrl: "/",
  },
  "/contact": {
    title: "Contacto",
    description: "Escríbele al equipo de For Keeps.",
    eyebrow: "Contacto",
    heading: "Habla con nuestro equipo",
    intro:
      "Empieza por la página de evaluación para que sepamos qué necesita tu equipo. Para cualquier otra cosa, envía una nota breve.",
    bullets: [
      "Empieza con la evaluación",
      "No hace falta una cuenta",
      "Respondemos por correo",
    ],
    ctaLabel: esUi.assessment,
    ctaUrl: "/assessment",
    secondaryLabel: esUi.joinForKeeps,
    secondaryUrl: "https://news.allforkeeps.com/subscription/form",
  },
  "/courses": {
    title: "Cursos",
    description: "Una introducción gratuita y cursos de pago único sin suscripciones.",
    eyebrow: "Cursos",
    heading: "Aprender. Construir. Conservar.",
    intro:
      "Empieza con la introducción gratuita al código abierto y el autoalojamiento. Avanza a Twenty CRM cuando estés listo.",
    bullets: [
      "Introducción gratuita, no hace falta iniciar sesión para explorar",
      "Los cursos de pago se compran una sola vez",
      "Solo copiar y pegar, sin programar",
    ],
    ctaLabel: "Abrir el curso introductorio",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: esUi.pricing,
    secondaryUrl: "/pricing",
  },
  "/enter-the-dungeon": {
    title: "Entrar al calabozo",
    description: "La entrada narrativa a los cursos de For Keeps.",
    eyebrow: "Entrar al calabozo",
    heading: "Deja de alquilar tus herramientas",
    intro:
      "Despiertas en un Marte que alquila el aire. Una pequeña voz en tu cabeza dice que hay otra forma. Tu primera lección es una herramienta de código abierto que posees.",
    bullets: [
      "Tres capítulos breves",
      "Comandos para copiar y pegar con comprobaciones",
      "No hace falta iniciar sesión para leer la introducción",
    ],
    ctaLabel: "Empezar el curso introductorio",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: esUi.learnIt,
    secondaryUrl: "/learn-it",
  },
  "/keep-it": {
    title: "Conservar",
    description: "Conserva las herramientas que eliges y planea a largo plazo.",
    eyebrow: "Conservar",
    heading: "La propiedad es una práctica",
    intro:
      "Conservar una herramienta significa copias de seguridad, actualizaciones, documentación y un plan de salida. Te mostramos cómo hacerlo rutina, no crisis.",
    bullets: [
      "Copias de seguridad y pruebas de restauración",
      "Actualizaciones sin sorpresas",
      "Propinas opcionales que mantienen las guías gratis",
    ],
    ctaLabel: esUi.supportOurWork,
    ctaUrl: "/support",
    secondaryLabel: esUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/learn-it": {
    title: "Aprender",
    description: "Guías gratuitas de código abierto y un curso introductorio práctico.",
    eyebrow: "Aprender",
    heading: "Aprende cuánto cuestan realmente tus herramientas",
    intro:
      "Comprende el código abierto, el autoalojamiento, los requisitos mínimos de hardware y los cinco pasos para ejecutar Docker.",
    bullets: [
      "Qué puede reemplazar el código abierto",
      "Comprobaciones de hardware y paquete inicial",
      "Docker en cinco pasos",
    ],
    ctaLabel: "Abrir el curso introductorio",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: esUi.courses,
    secondaryUrl: "/courses",
  },
  "/not-live": {
    title: "Puerta cerrada",
    description: "Esta puerta aún no está abierta.",
    eyebrow: "No disponible",
    heading: "Toma otro camino",
    intro:
      "Este destino no está abierto. La introducción gratuita y la evaluación ya están listas.",
    bullets: [
      "Leer la introducción gratuita",
      "Reservar una evaluación",
      "Unirse a la lista de correo",
    ],
    ctaLabel: "Abrir el curso introductorio",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: esUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/pricing": {
    title: "Precios",
    description: "Guías gratuitas, introducción gratuita, cursos de pago único y evaluaciones acotadas.",
    eyebrow: "Precios",
    heading: "Sin suscripciones",
    intro:
      "Las guías públicas y la introducción son gratis. Los cursos se pagan una sola vez. Las evaluaciones se cotizan según su alcance.",
    bullets: [
      "Guías e introducción gratuitas",
      "Pago único por curso, sin cobros recurrentes",
      "Evaluaciones cotizadas por alcance",
    ],
    ctaLabel: esUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: esUi.bookAssessment,
    secondaryUrl: "/assessment",
  },
  "/support": {
    title: "Apoya For Keeps",
    description: "Ayúdanos a mantener gratuitas las guías prácticas de tecnología.",
    eyebrow: "Apoyo",
    heading: "Mantengamos las guías llegando",
    intro: esUi.supportBody,
    bullets: [
      "Las guías públicas siguen gratis",
      "Las propinas opcionales sostienen el trabajo",
      "Las propinas van a All For Keeps LLC",
    ],
    ctaLabel: esUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: esUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/start": {
    title: "Entrar al calabozo",
    description: "La entrada narrativa a los cursos de For Keeps.",
    eyebrow: "Empieza aquí",
    heading: "Deja de alquilar tus herramientas",
    intro:
      "Despiertas en un Marte que alquila el aire. Tu primera lección es una herramienta de código abierto que posees.",
    bullets: ["Tres capítulos breves", "Solo copiar y pegar", "Sin iniciar sesión para explorar"],
    ctaLabel: "Abrir el curso introductorio",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: esUi.learnIt,
    secondaryUrl: "/learn-it",
  },
  "/404": {
    title: "Página no encontrada",
    description: "Esta página no está aquí.",
    eyebrow: "Desvío equivocado",
    heading: "Esa puerta no está aquí",
    intro: "La página se movió o nunca existió. Vuelve al camino principal.",
    bullets: ["Ir al inicio", "Abrir el curso introductorio", "Reservar una evaluación"],
    ctaLabel: esUi.home,
    ctaUrl: "/",
    secondaryLabel: "Abrir el curso introductorio",
    secondaryUrl: "https://learn.allforkeeps.com/lms/courses",
  },
};

const frUi: UiCopy = {
  footerDescription:
    "Formation technologique pratique pour les équipes associatives qui veulent mieux contrôler leurs outils, leurs données et leurs coûts.",
  supportTitle: "Soutenez notre travail",
  supportBody:
    "Nous gardons les guides gratuits. S'ils vous ont aidé, les pourboires facultatifs nous aident à continuer.",
  supportNotCharity:
    "Les pourboires et achats vont à All For Keeps LLC, une entreprise à but lucratif. Ils sont facultatifs, non caritatifs et non déductibles des impôts.",
  supportTeam:
    "Nous sommes une petite équipe de consultants technologiques associatifs avec une réelle expérience",
  supportLink: "Voir les options de soutien",
  supportOptionsHeading: "Gardons les guides gratuits",
  supportMoneroHeading: "Envoyer un pourboire avec Monero",
  supportMoneroNote:
    "Adresse de réception publique uniquement. Ne partagez jamais de clés privées ni de mots de récupération.",
  copyAddress: "Copier l'adresse",
  addressCopied: "Adresse copiée.",
  copyFailed: "Sélectionnez l'adresse ci-dessus pour la copier.",
  socialLinks: "Réseaux sociaux",
  home: "Accueil",
  learnIt: "Apprendre",
  buildIt: "Construire",
  keepIt: "Garder",
  courses: "Cours",
  enterTheDungeon: "Entrer dans le donjon",
  assessment: "Évaluation",
  caseStudies: "Études de cas",
  about: "À propos",
  pricing: "Tarifs",
  blog: "Blogue",
  changelog: "Nouveautés",
  supportOurWork: "Soutenir notre travail",
  community: "Communauté",
  visit: "Visiter",
  joinForKeeps: "Rejoindre For Keeps",
  bookAssessment: "Réserver une évaluation",
  browseCourses: "Voir les cours",
  getUpdates: "Recevoir les nouveautés",
};

const frPages: Record<string, PageCopy> = {
  "/": {
    title: "For Keeps",
    description:
      "Apprendre. Construire. Garder. Guides gratuits en libre et éducation technologique pour les organismes sans but lucratif.",
    eyebrow: "Conçu pour les organismes sans but lucratif. Ouvert à tous.",
    heading: "Vos outils, à vous",
    intro:
      "Avant de payer pour une plateforme de dons, un CRM ou un autre abonnement, connaissez vos options. Nous aidons les équipes associatives à choisir, exploiter et garder des logiciels libres.",
    bullets: [
      "Guides publics gratuits et un cours d'introduction ouvert",
      "Cours payants à paiement unique, sans abonnement",
      "Évaluations ciblées lorsque votre équipe a besoin d'un plan",
    ],
    ctaLabel: frUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: frUi.bookAssessment,
    secondaryUrl: "/assessment",
  },
  "/about": {
    title: "À propos de For Keeps",
    description: "Découvrez la petite équipe derrière For Keeps et pourquoi nous bâtissons cela.",
    eyebrow: "À propos",
    heading: "Nous aidons les équipes à garder ce qu'elles construisent",
    intro:
      "Nous sommes une petite équipe de consultants technologiques associatifs avec une réelle expérience. Nous en avons assez de voir de petites équipes louer les outils dont elles dépendent.",
    bullets: [
      "Logiciel libre d'abord, confidentialité d'abord",
      "Conseils clairs sans jargon d'entreprise",
      "Parcours pratiques de la première installation à l'entretien",
    ],
    ctaLabel: frUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: frUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/assessment": {
    title: "Évaluation",
    description: "Une évaluation ciblée qui se termine par un plan que votre équipe possède.",
    eyebrow: "Évaluation",
    heading: "Découvrez ce que vous pouvez garder",
    intro:
      "Répondez à dix questions courtes pour voir où vos outils vous coûtent du temps ou de l'argent. Envoyez d'abord un accord de confidentialité mutuel, puis nous échangeons une fois et remettons un plan écrit.",
    bullets: [
      "Aucune connexion requise pour commencer",
      "Le score reste privé",
      "Un appel et un plan écrit, puis c'est terminé",
    ],
    ctaLabel: "Répondre aux questions",
    ctaUrl: "#questions",
    secondaryLabel: frUi.pricing,
    secondaryUrl: "/pricing",
  },
  "/blog": {
    title: "Blogue",
    description: "Des textes clairs sur le logiciel libre, l'auto-hébergement et la technologie associative.",
    eyebrow: "Blogue",
    heading: "Notes de construction",
    intro:
      "De courts billets sur ce que le logiciel libre peut remplacer, ce qu'il coûte à exploiter et comment les petites équipes gardent le contrôle.",
    bullets: [
      "Comment fonctionne le piège des fournisseurs",
      "Ce que l'auto-hébergement demande vraiment",
      "Premiers pas avec Docker et un CRM libre",
    ],
    ctaLabel: frUi.learnIt,
    ctaUrl: "/learn-it",
    secondaryLabel: frUi.joinForKeeps,
    secondaryUrl: "https://news.allforkeeps.com/subscription/form",
  },
  "/build-it": {
    title: "Construire",
    description: "Essayez le logiciel libre avec un petit projet réversible.",
    eyebrow: "Construire",
    heading: "Commencez par une petite réalisation",
    intro:
      "Choisissez un outil, faites-le tourner sur votre propre machine et découvrez ce que les sauvegardes et les mises à jour demandent vraiment.",
    bullets: [
      "Matériel minimal et vérifications",
      "Étapes Docker à copier coller",
      "Votre premier contact dans votre propre CRM",
    ],
    ctaLabel: "Ouvrir le cours d'introduction",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: frUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/case-studies": {
    title: "Études de cas",
    description:
      "Des parcours technologiques associatifs qui montrent une évaluation concrète.",
    eyebrow: "Études de cas",
    heading: "À quoi ressemble un parcours d'évaluation",
    intro:
      "Des parcours concrets pour les équipes associatives qui choisissent, construisent et gardent leurs outils.",
    bullets: [
      "Où l'argent s'écoule",
      "Ce que le logiciel libre remplace en premier",
      "Ce que l'équipe garde au bout",
    ],
    ctaLabel: frUi.bookAssessment,
    ctaUrl: "/assessment",
    secondaryLabel: frUi.learnIt,
    secondaryUrl: "/learn-it",
  },
  "/changelog": {
    title: "Nouveautés",
    description: "Ce qui a changé sur le site et les cours de For Keeps.",
    eyebrow: "Nouveautés",
    heading: "Ce que nous avons publié",
    intro: "Un registre clair des versions du site, des cours et des dates.",
    bullets: [
      "Notes de version en langage clair",
      "Mises à jour des cours et des guides",
      "Dates et étapes de lancement",
    ],
    ctaLabel: frUi.blog,
    ctaUrl: "/blog",
    secondaryLabel: frUi.home,
    secondaryUrl: "/",
  },
  "/contact": {
    title: "Contact",
    description: "Écrivez à l'équipe de For Keeps.",
    eyebrow: "Contact",
    heading: "Parlez avec notre équipe",
    intro:
      "Commencez par la page d'évaluation pour que nous sachions ce dont votre équipe a besoin. Pour tout le reste, envoyez un court message.",
    bullets: [
      "Commencer par l'évaluation",
      "Aucun compte requis",
      "Nous répondons par courriel",
    ],
    ctaLabel: frUi.assessment,
    ctaUrl: "/assessment",
    secondaryLabel: frUi.joinForKeeps,
    secondaryUrl: "https://news.allforkeeps.com/subscription/form",
  },
  "/courses": {
    title: "Cours",
    description: "Une introduction gratuite et des cours à paiement unique, sans abonnement.",
    eyebrow: "Cours",
    heading: "Apprendre. Construire. Garder.",
    intro:
      "Commencez par l'introduction gratuite au logiciel libre et à l'auto-hébergement. Passez à Twenty CRM quand vous êtes prêt.",
    bullets: [
      "Introduction gratuite, aucune connexion pour explorer",
      "Cours payants à paiement unique",
      "Copier coller uniquement, aucune programmation",
    ],
    ctaLabel: "Ouvrir le cours d'introduction",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: frUi.pricing,
    secondaryUrl: "/pricing",
  },
  "/enter-the-dungeon": {
    title: "Entrer dans le donjon",
    description: "L'entrée narrative des cours de For Keeps.",
    eyebrow: "Entrer dans le donjon",
    heading: "Cessez de louer vos outils",
    intro:
      "Vous vous réveillez sur une Mars qui loue l'air. Une petite voix dans votre tête dit qu'il existe une autre voie. Votre première leçon est un outil libre que vous possédez.",
    bullets: [
      "Trois chapitres courts",
      "Commandes à copier coller avec vérifications",
      "Aucune connexion pour lire l'introduction",
    ],
    ctaLabel: "Commencer le cours d'introduction",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: frUi.learnIt,
    secondaryUrl: "/learn-it",
  },
  "/keep-it": {
    title: "Garder",
    description: "Gardez les outils choisis et planifiez sur le long terme.",
    eyebrow: "Garder",
    heading: "La propriété est une pratique",
    intro:
      "Garder un outil, c'est les sauvegardes, les mises à jour, la documentation et un plan de sortie. Nous vous montrons comment en faire une routine, pas une crise.",
    bullets: [
      "Sauvegardes et tests de restauration",
      "Mises à jour sans surprises",
      "Pourboires facultatifs qui gardent les guides gratuits",
    ],
    ctaLabel: frUi.supportOurWork,
    ctaUrl: "/support",
    secondaryLabel: frUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/learn-it": {
    title: "Apprendre",
    description: "Guides gratuits sur le logiciel libre et un cours d'introduction pratique.",
    eyebrow: "Apprendre",
    heading: "Apprenez ce que vos outils coûtent vraiment",
    intro:
      "Comprenez le logiciel libre, l'auto-hébergement, le matériel minimal et les cinq étapes pour lancer Docker.",
    bullets: [
      "Ce que le logiciel libre peut remplacer",
      "Vérifications du matériel et trousse de départ",
      "Docker en cinq étapes",
    ],
    ctaLabel: "Ouvrir le cours d'introduction",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: frUi.courses,
    secondaryUrl: "/courses",
  },
  "/not-live": {
    title: "Porte fermée",
    description: "Cette porte n'est pas encore ouverte.",
    eyebrow: "Non disponible",
    heading: "Prenez un autre chemin",
    intro:
      "Cette destination n'est pas ouverte. L'introduction gratuite et l'évaluation sont prêtes maintenant.",
    bullets: [
      "Lire l'introduction gratuite",
      "Réserver une évaluation",
      "Rejoindre la liste de diffusion",
    ],
    ctaLabel: "Ouvrir le cours d'introduction",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: frUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/pricing": {
    title: "Tarifs",
    description: "Guides gratuits, introduction gratuite, cours à paiement unique et évaluations ciblées.",
    eyebrow: "Tarifs",
    heading: "Aucun abonnement",
    intro:
      "Les guides publics et l'introduction sont gratuits. Les cours se paient une seule fois. Les évaluations sont chiffrées selon la portée.",
    bullets: [
      "Guides et introduction gratuits",
      "Paiement unique par cours, sans frais récurrents",
      "Évaluations chiffrées selon la portée",
    ],
    ctaLabel: frUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: frUi.bookAssessment,
    secondaryUrl: "/assessment",
  },
  "/support": {
    title: "Soutenir For Keeps",
    description: "Aidez-nous à garder gratuits les guides pratiques de technologie associative.",
    eyebrow: "Soutien",
    heading: "Gardons les guides accessibles",
    intro: frUi.supportBody,
    bullets: [
      "Les guides publics restent gratuits",
      "Les pourboires facultatifs soutiennent le travail",
      "Les pourboires vont à All For Keeps LLC",
    ],
    ctaLabel: frUi.joinForKeeps,
    ctaUrl: "https://news.allforkeeps.com/subscription/form",
    secondaryLabel: frUi.assessment,
    secondaryUrl: "/assessment",
  },
  "/start": {
    title: "Entrer dans le donjon",
    description: "L'entrée narrative des cours de For Keeps.",
    eyebrow: "Commencer ici",
    heading: "Cessez de louer vos outils",
    intro:
      "Vous vous réveillez sur une Mars qui loue l'air. Votre première leçon est un outil libre que vous possédez.",
    bullets: ["Trois chapitres courts", "Copier coller uniquement", "Aucune connexion pour explorer"],
    ctaLabel: "Ouvrir le cours d'introduction",
    ctaUrl: "https://learn.allforkeeps.com/lms/courses",
    secondaryLabel: frUi.learnIt,
    secondaryUrl: "/learn-it",
  },
  "/404": {
    title: "Page introuvable",
    description: "Cette page n'est pas ici.",
    eyebrow: "Mauvais détour",
    heading: "Cette porte n'est pas ici",
    intro: "La page a déménagé ou n'a jamais existé. Revenez au chemin principal.",
    bullets: ["Retour à l'accueil", "Ouvrir le cours d'introduction", "Réserver une évaluation"],
    ctaLabel: frUi.home,
    ctaUrl: "/",
    secondaryLabel: "Ouvrir le cours d'introduction",
    secondaryUrl: "https://learn.allforkeeps.com/lms/courses",
  },
};

const regionalUi: Partial<Record<SiteLocale, Partial<UiCopy>>> = {
  "en-US": {
    footerDescription:
      "Practical technology education for nonprofit teams that want more control over their tools, data, and operating costs.",
  },
  "es-ES": {
    enterTheDungeon: "Entrar en la mazmorra",
  },
  "fr-CA": {
    blog: "Blogue",
    footerDescription:
      "Formation technologique pratique pour les équipes associatives qui veulent davantage de contrôle sur leurs outils, leurs données et leurs coûts.",
  },
};

const regionalPages: Partial<Record<SiteLocale, Partial<Record<string, Partial<PageCopy>>>>> = {
  "es-ES": {
    "/enter-the-dungeon": { title: "Entrar en la mazmorra", eyebrow: "Entrar en la mazmorra" },
    "/start": { title: "Entrar en la mazmorra" },
  },
};

export const localizedRoutes = Object.keys(enPages);

const baseCopy: Record<"en" | "es" | "fr", SiteCopy> = {
  en: { ui: enUi, pages: enPages },
  es: { ui: esUi, pages: esPages },
  fr: { ui: frUi, pages: frPages },
};

export const siteCopy: Record<SiteLocale, SiteCopy> = {
  "en-GB": baseCopy.en,
  "en-US": { ui: { ...baseCopy.en.ui, ...regionalUi["en-US"] }, pages: baseCopy.en.pages },
  "es-MX": baseCopy.es,
  "es-ES": {
    ui: { ...baseCopy.es.ui, ...regionalUi["es-ES"] },
    pages: Object.fromEntries(
      localizedRoutes.map((route) => [
        route,
        { ...baseCopy.es.pages[route], ...regionalPages["es-ES"]?.[route] },
      ]),
    ),
  },
  fr: baseCopy.fr,
  "fr-CA": { ui: { ...baseCopy.fr.ui, ...regionalUi["fr-CA"] }, pages: baseCopy.fr.pages },
};
