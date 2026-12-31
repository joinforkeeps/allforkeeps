export const supportedLocales = [
  "en-GB",
  "en-US",
  "es-MX",
  "es-ES",
  "fr",
  "fr-CA",
] as const;

export type SiteLocale = (typeof supportedLocales)[number];

export const activeLocales: SiteLocale[] = ["en-GB", "es-MX", "fr-CA"];

export const localizedHomePaths: Record<SiteLocale, string> = {
  "en-GB": "/",
  "en-US": "/en-US/",
  "es-MX": "/es-MX/",
  "es-ES": "/es-ES/",
  fr: "/fr/",
  "fr-CA": "/fr-CA/",
};

type HomeCopy = {
  status: "current";
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  mission: string;
  join: string;
  assessment: string;
  courses: string;
  openToAll: string;
  openSourceTitle: string;
  openSourceBody: string;
  pricingTitle: string;
  free: string;
  membership: string;
  paidCourses: string;
  support: string;
};

export const homeCopy: Record<SiteLocale, HomeCopy> = {
  "en-GB": {
    status: "current",
    title: "For Keeps",
    description:
      "Learn to choose, build, and maintain nonprofit technology you control",
    eyebrow: "Built for nonprofits. Open to everyone.",
    headline: "Own your tools",
    headlineAccent: "For Keeps",
    intro:
      "Before you pay for Salesforce, GoFundMe, Perplexity, or DonorSearch, know your options.",
    mission:
      "We help nonprofit teams compare tools and understand what it takes to run them.",
    join: "Join For Keeps",
    assessment: "Book an assessment",
    courses: "Browse courses",
    openToAll: "Open to all",
    openSourceTitle: "Meet open source, without the jargon",
    openSourceBody:
      "Open-source tools make their code available under a licence. You can inspect how they work and, depending on the licence, adapt and share them. Free code does not remove setup, support, hosting, or maintenance. Learn what you can change, then decide what your team wants to carry.",
    pricingTitle: "Clear costs. No subscriptions.",
    free: "Public guides and the introduction are free",
    membership:
      "Mailing-list membership is free. Members get early access and one eligible older course after each release.",
    paidCourses:
      "Premium courses cost $50 USD each, once. Assessments are scoped and quoted.",
    support:
      "We keep the guides free. If they helped, optional tips keep the lights on.",
  },
  "en-US": {
    status: "current",
    title: "For Keeps",
    description:
      "Learn to choose, build, and maintain nonprofit technology you control",
    eyebrow: "Built for nonprofits. Open to everyone.",
    headline: "Own your tools",
    headlineAccent: "For Keeps",
    intro:
      "Before you pay for Salesforce, GoFundMe, Perplexity, or DonorSearch, know your options.",
    mission:
      "We help nonprofit teams compare tools and understand what it takes to run them.",
    join: "Join For Keeps",
    assessment: "Book an assessment",
    courses: "Browse courses",
    openToAll: "Open to all",
    openSourceTitle: "Meet open source, without the jargon",
    openSourceBody:
      "Open-source tools make their code available under a license. You can inspect how they work and, depending on the license, adapt and share them. Free code does not remove setup, support, hosting, or maintenance. Learn what you can change, then decide what your team wants to carry.",
    pricingTitle: "Clear costs. No subscriptions.",
    free: "Public guides and the introduction are free",
    membership:
      "Mailing-list membership is free. Members get early access and one eligible older course after each release.",
    paidCourses:
      "Premium courses cost $50 USD each, once. Assessments are scoped and quoted.",
    support:
      "We keep the guides free. If they helped, optional tips keep the lights on.",
  },
  "es-MX": {
    status: "current",
    title: "For Keeps en español",
    description:
      "Aprende a elegir y mantener tecnología para organizaciones sin fines de lucro",
    eyebrow: "Primero para organizaciones sin fines de lucro. Abierto a todas las personas.",
    headline: "Controla tus herramientas",
    headlineAccent: "Para siempre",
    intro:
      "Antes de pagar por Salesforce, GoFundMe, Perplexity o DonorSearch, conoce tus opciones.",
    mission:
      "Ayudamos a equipos sin fines de lucro a comparar herramientas y entender qué necesitan para operarlas.",
    join: "Únete a For Keeps",
    assessment: "Solicita una evaluación",
    courses: "Explora los cursos",
    openToAll: "Abierto a todas las personas",
    openSourceTitle: "Conoce el código abierto sin rodeos",
    openSourceBody:
      "Las herramientas de código abierto publican su código bajo una licencia. Puedes revisar cómo funcionan y, según la licencia, adaptarlas y compartirlas. El código gratis no elimina la instalación, el soporte, el alojamiento ni el mantenimiento. Aprende qué puedes cambiar y decide qué quiere sostener tu equipo.",
    pricingTitle: "Costos claros. Sin suscripciones.",
    free: "Las guías públicas y la introducción son gratuitas",
    membership:
      "La lista de correo es gratuita. Sus integrantes reciben acceso anticipado y pueden elegir un curso anterior que cumpla los requisitos después de cada lanzamiento.",
    paidCourses:
      "Los cursos premium cuestan $50 USD cada uno, en un solo pago. Las evaluaciones se cotizan según su alcance.",
    support:
      "Mantenemos las guías gratuitas. Si te ayudaron, las propinas opcionales mantienen el proyecto en marcha.",
  },
  "es-ES": {
    status: "current",
    title: "For Keeps en español",
    description:
      "Aprende a elegir y mantener tecnología para organizaciones sin ánimo de lucro",
    eyebrow: "Pensado para organizaciones sin ánimo de lucro. Abierto a todo el mundo.",
    headline: "Controla tus herramientas",
    headlineAccent: "Para siempre",
    intro:
      "Antes de pagar por Salesforce, GoFundMe, Perplexity o DonorSearch, conoce tus opciones.",
    mission:
      "Ayudamos a equipos sin ánimo de lucro a comparar herramientas y entender qué necesitan para mantenerlas.",
    join: "Únete a For Keeps",
    assessment: "Solicita una evaluación",
    courses: "Ver los cursos",
    openToAll: "Abierto a todo el mundo",
    openSourceTitle: "Conoce el código abierto sin rodeos",
    openSourceBody:
      "Las herramientas de código abierto publican su código bajo una licencia. Puedes revisar cómo funcionan y, según la licencia, adaptarlas y compartirlas. El código gratuito no elimina la instalación, el soporte, el alojamiento ni el mantenimiento. Aprende qué puedes cambiar y decide qué quiere mantener tu equipo.",
    pricingTitle: "Costes claros. Sin suscripciones.",
    free: "Las guías públicas y la introducción son gratuitas",
    membership:
      "La lista de correo es gratuita. Sus miembros reciben acceso anticipado y pueden elegir un curso anterior que cumpla los requisitos después de cada lanzamiento.",
    paidCourses:
      "Los cursos premium cuestan 50 USD cada uno, en un solo pago. Las evaluaciones se presupuestan según su alcance.",
    support:
      "Mantenemos las guías gratuitas. Si te han ayudado, las aportaciones opcionales mantienen el proyecto en marcha.",
  },
  fr: {
    status: "current",
    title: "For Keeps en français",
    description:
      "Apprenez à choisir et entretenir les outils numériques que votre organisme contrôle",
    eyebrow: "Conçu pour les organismes sans but lucratif. Ouvert à tout le monde.",
    headline: "Gardez le contrôle",
    headlineAccent: "Pour de bon",
    intro:
      "Avant de payer pour Salesforce, GoFundMe, Perplexity ou DonorSearch, découvrez vos options.",
    mission:
      "Nous aidons les équipes à comparer les outils et à comprendre le travail nécessaire pour les faire fonctionner.",
    join: "Joindre For Keeps",
    assessment: "Demander une évaluation",
    courses: "Voir les cours",
    openToAll: "Ouvert à tout le monde",
    openSourceTitle: "Le code ouvert, sans jargon",
    openSourceBody:
      "Les outils à code ouvert publient leur code sous une licence. Vous pouvez examiner leur fonctionnement et, selon la licence, les adapter et les partager. Le code gratuit ne supprime pas l’installation, le soutien, l’hébergement ni l’entretien. Voyez ce qui peut changer, puis choisissez ce que votre équipe veut prendre en charge.",
    pricingTitle: "Des coûts clairs. Aucun abonnement.",
    free: "Les guides publics et l’introduction sont gratuits",
    membership:
      "L’inscription à la liste courriel est gratuite. Les membres ont un accès anticipé et peuvent choisir un ancien cours admissible après chaque lancement.",
    paidCourses:
      "Les cours avancés coûtent 50 $ US chacun, en un seul paiement. Les évaluations sont définies et tarifées selon leur portée.",
    support:
      "Nous gardons les guides gratuits. Si cela vous a aidé, les pourboires facultatifs soutiennent le projet.",
  },
  "fr-CA": {
    status: "current",
    title: "For Keeps en français",
    description:
      "Apprenez à choisir et entretenir les outils numériques que votre organisme contrôle",
    eyebrow: "Pensé pour les organismes sans but lucratif. Ouvert à tout le monde.",
    headline: "Gardez le contrôle",
    headlineAccent: "Pour de bon",
    intro:
      "Avant de payer pour Salesforce, GoFundMe, Perplexity ou DonorSearch, découvrez vos options.",
    mission:
      "Nous aidons les équipes à comparer les outils et à comprendre le travail nécessaire pour les faire fonctionner.",
    join: "Joindre For Keeps",
    assessment: "Demander une évaluation",
    courses: "Voir les cours",
    openToAll: "Ouvert à tout le monde",
    openSourceTitle: "Le code ouvert, sans jargon",
    openSourceBody:
      "Les outils à code ouvert publient leur code sous une licence. Vous pouvez examiner leur fonctionnement et, selon la licence, les adapter et les partager. Le code gratuit ne supprime pas l’installation, le soutien, l’hébergement ni l’entretien. Voyez ce qui peut changer, puis choisissez ce que votre équipe veut prendre en charge.",
    pricingTitle: "Des coûts clairs. Aucun abonnement.",
    free: "Les guides publics et l’introduction sont gratuits",
    membership:
      "L’inscription à la liste d’envoi est gratuite. Les membres ont un accès anticipé et peuvent choisir un ancien cours admissible après chaque lancement.",
    paidCourses:
      "Les cours avancés coûtent 50 $ US chacun, en un seul paiement. Les évaluations sont définies et tarifées selon leur portée.",
    support:
      "Nous gardons les guides gratuits. Si cela vous a aidé, les pourboires facultatifs soutiennent le projet.",
  },
};

export const navigationLabels: Record<SiteLocale, Record<string, string>> = {
  "en-GB": {},
  "en-US": {},
  "es-MX": {
    Courses: "Cursos",
    "Support our Work": "Apoya nuestro trabajo",
    "Learn it": "Aprender",
    "Build it": "Construir",
    "Keep it": "Conservar",
    Home: "Inicio",
    About: "Nosotros",
    Assessment: "Evaluación",
    Learn: "Cursos",
    Shop: "Tienda",
    Pricing: "Precios",
    Changelog: "Novedades",
    Blog: "Blog",
    "Case Studies": "Casos",
    "Enter the Dungeon": "Entrar al calabozo",
    Discord: "Discord",
  },
  "es-ES": {
    Courses: "Cursos",
    "Support our Work": "Apoya nuestro trabajo",
    "Learn it": "Aprender",
    "Build it": "Construir",
    "Keep it": "Conservar",
    Home: "Inicio",
    About: "Nosotros",
    Assessment: "Evaluación",
    Learn: "Cursos",
    Shop: "Tienda",
    Pricing: "Precios",
    Changelog: "Novedades",
    Blog: "Blog",
    "Case Studies": "Casos",
    "Enter the Dungeon": "Entrar en la mazmorra",
    Discord: "Discord",
  },
  fr: {
    Courses: "Cours",
    "Support our Work": "Soutenir notre travail",
    "Learn it": "Apprendre",
    "Build it": "Construire",
    "Keep it": "Garder",
    Home: "Accueil",
    About: "À propos",
    Assessment: "Évaluation",
    Learn: "Cours",
    Shop: "Boutique",
    Pricing: "Tarifs",
    Changelog: "Nouveautés",
    Blog: "Blogue",
    "Case Studies": "Études de cas",
    "Enter the Dungeon": "Entrer dans le donjon",
    Discord: "Discord",
  },
  "fr-CA": {
    Courses: "Cours",
    "Support our Work": "Soutenir notre travail",
    "Learn it": "Apprendre",
    "Build it": "Construire",
    "Keep it": "Garder",
    Home: "Accueil",
    About: "À propos",
    Assessment: "Évaluation",
    Learn: "Cours",
    Shop: "Boutique",
    Pricing: "Tarifs",
    Changelog: "Nouveautés",
    Blog: "Blogue",
    "Case Studies": "Études de cas",
    "Enter the Dungeon": "Entrer dans le donjon",
    Discord: "Discord",
  },
};
