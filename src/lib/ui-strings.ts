import type { Lang } from "@/lib/i18n";
import { useLang } from "@/lib/i18n";

const en = {
  nav: {
    home: "Home",
    projects: "Projects",
    gallery: "Gallery",
    cv: "CV",
    contact: "Contact",
  },
  header: {
    toggleTheme: "Toggle theme",
    toggleMenu: "Toggle menu",
    menu: "Menu",
    switchLanguage: "Ver el sitio en español",
  },
  footer: {
    tagline: "Studying incomputability, AI explainability, and epistemic concerns in machine learning.",
    rights: "All rights reserved.",
  },
  notFound: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has been moved.",
    home: "Go home",
  },
  error: {
    title: "This page didn't load",
    body: "Something went wrong on our end. You can try refreshing or head back home.",
    retry: "Try again",
    home: "Go home",
  },
  meta: {
    siteTitle: "Laura Dimayuga — Computer Science Student & Explainable AI Researcher",
    siteDescription:
      "Portfolio, projects, and CV from Laura Dimayuga — a Computer Science student at UNAM working at the intersection of Artificial Intelligence and Philosophy of Science.",
    ogDescription:
      "Portfolio, projects, and CV from a Computer Science student working at the intersection of Artificial Intelligence and Philosophy of Science.",
    homeDescription:
      "Computer Science student at UNAM working at the intersection of theoretical computing and explainable AI. Portfolio, projects, and CV.",
    homeOgDescription:
      "Computer Science student at UNAM working at the intersection of theoretical computing and explainable AI.",
  },
  home: {
    greeting: "Hi, I'm",
    viewProjects: "View projects",
    getInTouch: "Get in touch",
    portraitAlt: "Portrait of Laura Dimayuga",
    portraitSunsetAlt: "Portrait of Laura Dimayuga in warm sunset light",
    switchPortrait: "Switch portrait",
    selectedWork: "Selected work",
    allProjects: "All projects →",
    readMore: "Read more →",
    howIWork: "How I work",
    howIWorkBody:
      "I move between theoretical computing and the philosophy of technology, always looking for the room where a hard proof, an ethical question, and an explainability model meet.",
    readCv: "Read my CV →",
    stats: [
      ["100+", "Students mentored"],
      ["Top 2%", "ICPC World Finals 2024"],
      ["9,362", "Harvard Aspire Leaders finalist"],
      ["1st", "Geometric Intelligence hackathon"],
    ] as [string, string][],
  },
  projects: {
    metaTitle: "Projects — Laura Dimayuga",
    metaDescription:
      "Selected projects across AI research, agent workflows, automation, and community-building by Laura Dimayuga.",
    ogDescription: "Selected projects across AI research, agent workflows, automation, and community-building.",
    eyebrow: "Projects",
    title: "Selected work",
    intro:
      "A handful of projects across AI research, agent workflows, and community-building. Each one taught me something about restraint.",
    caseStudy: "View case study →",
  },
  cv: {
    metaTitle: "CV — Laura Dimayuga",
    metaDescription:
      "Experience, skills, and education for Laura Dimayuga, Computer Science student & explainable AI researcher.",
    eyebrow: "CV",
    title: "Experience & skills",
    intro: (location: string) =>
      `Finishing my Computer Science thesis at UNAM, working at the intersection of Causal Inference and AI. Currently based in ${location}.`,
    download: "Download PDF",
    experience: "Experience",
    skills: "Skills",
    education: "Education",
    languages: "Languages",
    activities: "Activities & milestones",
    activitiesIntro: "A fuller timeline: competitions, mentoring, research, and organizing.",
    viewAnnouncement: "View announcement ↗",
  },
  gallery: {
    metaTitle: "Gallery — Laura Dimayuga",
    metaDescription: "Photos from conferences, hackathons, and awards — Laura Dimayuga.",
    ogDescription: "Photos from conferences, hackathons, and awards.",
    eyebrow: "Gallery",
    title: "Conferences & awards",
    intro: "Moments from conferences, competitions, and hackathons along the way.",
    readMore: "Read more →",
    back: "← Back to gallery",
    viewPdf: "View presentation (PDF) →",
  },
  contact: {
    metaTitle: "Contact — Laura Dimayuga",
    metaDescription: "Get in touch with Laura Dimayuga for projects, collaborations, or just to say hello.",
    eyebrow: "Contact",
    title: "Let's talk",
    intro:
      "For projects, collaborations, or a quiet hello — I read everything and reply within a couple of days.",
    email: "Email",
    basedIn: "Based in",
    elsewhere: "Elsewhere",
    sentTitle: "Message sent",
    sentBody: "Thanks for reaching out. I'll get back to you shortly.",
    name: "Name",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@example.com",
    subject: "Subject",
    subjectPlaceholder: "What's this about?",
    message: "Message",
    messagePlaceholder: "Tell me a little about your project…",
    sending: "Sending…",
    send: "Send message",
    error: "Something went wrong sending your message. Please try again or email me directly.",
  },
  blog: {
    metaTitle: "Blog — Laura Dimayuga",
    metaDescription: "Writing on design, engineering, systems, and craft from Laura Dimayuga.",
    eyebrow: "Blog",
    title: "Writing",
    intro: "Notes on design, engineering, and the craft of building software that feels considered.",
    readPost: "Read post →",
    dateLocale: "en-US",
  },
};

export type UiStrings = typeof en;

const es: UiStrings = {
  nav: {
    home: "Inicio",
    projects: "Proyectos",
    gallery: "Galería",
    cv: "CV",
    contact: "Contacto",
  },
  header: {
    toggleTheme: "Cambiar tema",
    toggleMenu: "Abrir o cerrar menú",
    menu: "Menú",
    switchLanguage: "View the site in English",
  },
  footer: {
    tagline:
      "Estudio la incomputabilidad, la explicabilidad de la IA y las preocupaciones epistémicas del aprendizaje automático.",
    rights: "Todos los derechos reservados.",
  },
  notFound: {
    title: "Página no encontrada",
    body: "La página que buscas no existe o se movió.",
    home: "Ir al inicio",
  },
  error: {
    title: "Esta página no cargó",
    body: "Algo salió mal de nuestro lado. Puedes intentar recargar o volver al inicio.",
    retry: "Intentar de nuevo",
    home: "Ir al inicio",
  },
  meta: {
    siteTitle: "Laura Dimayuga — Estudiante de Ciencias de la Computación e investigadora en IA explicable",
    siteDescription:
      "Portafolio, proyectos y CV de Laura Dimayuga, estudiante de Ciencias de la Computación en la UNAM que trabaja en la intersección entre la inteligencia artificial y la filosofía de la ciencia.",
    ogDescription:
      "Portafolio, proyectos y CV de una estudiante de Ciencias de la Computación que trabaja en la intersección entre la inteligencia artificial y la filosofía de la ciencia.",
    homeDescription:
      "Estudiante de Ciencias de la Computación en la UNAM, en la intersección entre la computación teórica y la IA explicable. Portafolio, proyectos y CV.",
    homeOgDescription:
      "Estudiante de Ciencias de la Computación en la UNAM, en la intersección entre la computación teórica y la IA explicable.",
  },
  home: {
    greeting: "Hola, soy",
    viewProjects: "Ver proyectos",
    getInTouch: "Contáctame",
    portraitAlt: "Retrato de Laura Dimayuga",
    portraitSunsetAlt: "Retrato de Laura Dimayuga con luz cálida de atardecer",
    switchPortrait: "Cambiar retrato",
    selectedWork: "Trabajo destacado",
    allProjects: "Todos los proyectos →",
    readMore: "Leer más →",
    howIWork: "Cómo trabajo",
    howIWorkBody:
      "Me muevo entre la computación teórica y la filosofía de la tecnología, siempre buscando el lugar donde se encuentran una demostración difícil, una pregunta ética y un modelo de explicabilidad.",
    readCv: "Lee mi CV →",
    stats: [
      ["100+", "Estudiantes asesorados"],
      ["Top 2%", "Final Mundial del ICPC 2024"],
      ["9,362", "Finalista de Harvard Aspire Leaders"],
      ["1.er", "Hackatón de Geometric Intelligence"],
    ],
  },
  projects: {
    metaTitle: "Proyectos — Laura Dimayuga",
    metaDescription:
      "Proyectos seleccionados de investigación en IA, flujos de agentes, automatización y construcción de comunidad, por Laura Dimayuga.",
    ogDescription:
      "Proyectos seleccionados de investigación en IA, flujos de agentes, automatización y construcción de comunidad.",
    eyebrow: "Proyectos",
    title: "Trabajo destacado",
    intro:
      "Algunos proyectos de investigación en IA, flujos de agentes y construcción de comunidad. Cada uno me enseñó algo sobre la mesura.",
    caseStudy: "Ver caso de estudio →",
  },
  cv: {
    metaTitle: "CV — Laura Dimayuga",
    metaDescription:
      "Experiencia, habilidades y formación de Laura Dimayuga, estudiante de Ciencias de la Computación e investigadora en IA explicable.",
    eyebrow: "CV",
    title: "Experiencia y habilidades",
    intro: (location: string) =>
      `Terminando mi tesis de Ciencias de la Computación en la UNAM, en la intersección entre la inferencia causal y la IA. Actualmente vivo en ${location}.`,
    download: "Descargar PDF",
    experience: "Experiencia",
    skills: "Habilidades",
    education: "Formación",
    languages: "Idiomas",
    activities: "Actividades y logros",
    activitiesIntro: "Una línea de tiempo más completa: competencias, mentorías, investigación y organización.",
    viewAnnouncement: "Ver anuncio ↗",
  },
  gallery: {
    metaTitle: "Galería — Laura Dimayuga",
    metaDescription: "Fotos de conferencias, hackatones y premios — Laura Dimayuga.",
    ogDescription: "Fotos de conferencias, hackatones y premios.",
    eyebrow: "Galería",
    title: "Conferencias y premios",
    intro: "Momentos de conferencias, competencias y hackatones a lo largo del camino.",
    readMore: "Leer más →",
    back: "← Volver a la galería",
    viewPdf: "Ver presentación (PDF) →",
  },
  contact: {
    metaTitle: "Contacto — Laura Dimayuga",
    metaDescription: "Contacta a Laura Dimayuga para proyectos, colaboraciones o simplemente para saludar.",
    eyebrow: "Contacto",
    title: "Hablemos",
    intro:
      "Para proyectos, colaboraciones o un simple hola: leo todo y respondo en un par de días.",
    email: "Correo",
    basedIn: "Ubicación",
    elsewhere: "En otros sitios",
    sentTitle: "Mensaje enviado",
    sentBody: "Gracias por escribir. Te responderé pronto.",
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    emailPlaceholder: "tu@ejemplo.com",
    subject: "Asunto",
    subjectPlaceholder: "¿De qué se trata?",
    message: "Mensaje",
    messagePlaceholder: "Cuéntame un poco sobre tu proyecto…",
    sending: "Enviando…",
    send: "Enviar mensaje",
    error: "Algo salió mal al enviar tu mensaje. Intenta de nuevo o escríbeme directamente por correo.",
  },
  blog: {
    metaTitle: "Blog — Laura Dimayuga",
    metaDescription: "Textos sobre diseño, ingeniería, sistemas y oficio, por Laura Dimayuga.",
    eyebrow: "Blog",
    title: "Escritos",
    intro: "Notas sobre diseño, ingeniería y el oficio de construir software pensado con cuidado.",
    readPost: "Leer →",
    dateLocale: "es-MX",
  },
};

export const uiStrings: Record<Lang, UiStrings> = { en, es };

/** UI strings for the current language. */
export function useT(): UiStrings {
  return uiStrings[useLang()];
}
