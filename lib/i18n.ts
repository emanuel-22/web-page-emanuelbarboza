export type Locale = "es" | "en";

export const locales: Locale[] = ["es", "en"];
export const defaultLocale: Locale = "es";

export const dictionary = {
  es: {
    languageToggle: {
      ariaLabel: "Cambiar idioma",
      switchTo: "English",
      switchToShort: "EN",
    },
    whatsapp: {
      ariaLabel: "Escribir por WhatsApp",
    },
    themeToggle: {
      toLight: "Cambiar a modo claro",
      toDark: "Cambiar a modo oscuro",
    },
    mobileNav: {
      open: "Abrir menú",
      close: "Cerrar menú",
    },
    sections: {
      about: {
        title: "Sobre mí",
        stats: {
          talks: "Charlas y eventos",
          publications: "Publicaciones",
          communities: "Comunidades",
          certifications: "Certificaciones",
        },
      },
      services: {
        title: "Servicios",
        viewAll: "Ver el detalle de mis servicios",
      },
      skills: {
        title: "Habilidades",
        description:
          "Conocimientos y competencias que fui desarrollando a lo largo de mi experiencia profesional, académica y docente en tecnología, gestión, agilidad e inteligencia artificial.",
        categories: {
          language: "Lenguajes",
          framework: "Frameworks y Librerías",
          database: "Bases de Datos",
          tool: "Herramientas",
        },
      },
      communityEvents: {
        title: "Comunidades y Eventos",
        // Shorter label for the top navigation bar.
        navLabel: "Comunidad",
      },
      talks: {
        title: "Charlas y Eventos",
        description:
          "Charlas, talleres, conversatorios y eventos en los que participé como speaker, facilitador u organizador, compartiendo experiencias y aprendizajes.",
        categories: {
          charla: "Charla",
          congreso: "Congreso",
          profesional: "Presentación",
        },
        filters: {
          label: "Filtrar eventos por tipo",
          all: "Todos",
          charla: "Charlas",
          congreso: "Congresos",
          profesional: "Presentaciones",
        },
        viewMore: "Ver más",
      },
      education: {
        title: "Estudios",
        present: "Actualidad",
        viewCertificate: "Ver certificado",
      },
      experience: {
        title: "Experiencia",
        present: "Actualidad",
        viewAll: "Ver toda mi experiencia",
      },
      formation: {
        title: "Formación",
        studiesHeading: "Estudios",
        certificationsHeading: "Certificaciones",
        certificationsIntro:
          "Una selección de certificaciones que mejor representan mi perfil actual.",
        viewAllCertifications: "Ver todas las certificaciones",
        viewCertificate: "Ver certificado",
        linkedinLearning: {
          label: "Cursos en LinkedIn Learning",
          description: "Todos los cursos que completé en la plataforma.",
        },
        platzi: {
          label: "Cursos en Platzi",
          description: "Mi perfil y trayectoria de aprendizaje en Platzi.",
        },
      },
      publications: {
        title: "Publicaciones",
        description:
          "Artículos, trabajos presentados en congresos y tesis sobre ingeniería de software, agilidad e inteligencia artificial.",
        groups: {
          journal: "Artículos en revistas",
          conference: "Congresos y simposios",
          thesis: "Tesis",
          other: "Otras publicaciones",
        },
        scholar: "Ver perfil en Google Scholar",
      },
      testimonials: {
        title: "Recomendaciones",
        description:
          "Lo que dicen colegas y personas con las que trabajé, en sus recomendaciones de LinkedIn.",
        viewOriginal: "Ver todas en LinkedIn",
        carousel: "Carrusel de recomendaciones",
        prev: "Recomendación anterior",
        next: "Siguiente recomendación",
        goTo: (n: number) => `Ver recomendación ${n}`,
        position: (n: number, total: number) => `${n} de ${total}`,
      },
      communities: {
        title: "Comunidades",
        description:
          "Espacios y comunidades en los que participo, colaboro y comparto experiencias alrededor de la tecnología, la agilidad y el aprendizaje colectivo.",
      },
      contact: {
        title: "Contacto",
        description:
          "Un espacio para conversar sobre proyectos, consultoría, capacitaciones, colaboraciones, eventos o nuevas oportunidades profesionales.",
        copiedToClipboard: (network: string) =>
          `${network} copiado al portapapeles!`,
      },
    },
    certificationCategories: {
      "agile-management": "🔄 Agilidad y gestión",
      "software-development": "💻 Desarrollo de software",
      "ai-data": "🤖 Inteligencia artificial y datos",
      leadership: "🤝 Liderazgo y habilidades blandas",
    },
    certificationsPage: {
      title: "Certificaciones",
      backLink: "Volver al inicio",
      intro:
        "Listado completo de certificaciones, cursos y reconocimientos, agrupados por área.",
      otherPlatforms: "Otras plataformas",
    },
    experiencePage: {
      title: "Experiencia",
      backLink: "Volver al inicio",
      intro: "Historial completo de experiencia laboral y docente.",
    },
    servicesPage: {
      title: "Servicios",
      backLink: "Volver al inicio",
      intro: "Detalle de cada servicio que ofrezco.",
      contactLead: "¿Te interesa alguno de estos servicios? Escribime a",
    },
  },
  en: {
    languageToggle: {
      ariaLabel: "Switch language",
      switchTo: "Español",
      switchToShort: "ES",
    },
    whatsapp: {
      ariaLabel: "Message me on WhatsApp",
    },
    themeToggle: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    mobileNav: {
      open: "Open menu",
      close: "Close menu",
    },
    sections: {
      about: {
        title: "About Me",
        stats: {
          talks: "Talks and events",
          publications: "Publications",
          communities: "Communities",
          certifications: "Certifications",
        },
      },
      services: {
        title: "Services",
        viewAll: "See my services in detail",
      },
      skills: {
        title: "Skills",
        description:
          "Knowledge and competencies I've developed throughout my professional, academic, and teaching experience in technology, management, agility, and artificial intelligence.",
        categories: {
          language: "Languages",
          framework: "Frameworks & Libraries",
          database: "Databases",
          tool: "Tools",
        },
      },
      communityEvents: {
        title: "Communities & Events",
        navLabel: "Community",
      },
      talks: {
        title: "Talks & Events",
        description:
          "Talks, workshops, panels, and events where I took part as a speaker, facilitator, or organizer, sharing experiences and lessons learned.",
        categories: {
          charla: "Talk",
          congreso: "Conference",
          profesional: "Presentation",
        },
        filters: {
          label: "Filter events by type",
          all: "All",
          charla: "Talks",
          congreso: "Conferences",
          profesional: "Presentations",
        },
        viewMore: "Learn more",
      },
      education: {
        title: "Education",
        present: "Present",
        viewCertificate: "View certificate",
      },
      experience: {
        title: "Experience",
        present: "Present",
        viewAll: "View my full experience",
      },
      formation: {
        title: "Education & Training",
        studiesHeading: "Education",
        certificationsHeading: "Certifications",
        certificationsIntro:
          "A selection of certifications that best represent my current profile.",
        viewAllCertifications: "View all certifications",
        viewCertificate: "View certificate",
        linkedinLearning: {
          label: "LinkedIn Learning courses",
          description: "All the courses I've completed on the platform.",
        },
        platzi: {
          label: "Platzi courses",
          description: "My profile and learning path on Platzi.",
        },
      },
      publications: {
        title: "Publications",
        description:
          "Journal articles, conference papers and theses on software engineering, agility and artificial intelligence.",
        groups: {
          journal: "Journal articles",
          conference: "Conferences and symposia",
          thesis: "Theses",
          other: "Other publications",
        },
        scholar: "View Google Scholar profile",
      },
      testimonials: {
        title: "Recommendations",
        description:
          "What colleagues and people I've worked with say in their LinkedIn recommendations (translated from Spanish).",
        viewOriginal: "See them all on LinkedIn",
        carousel: "Recommendations carousel",
        prev: "Previous recommendation",
        next: "Next recommendation",
        goTo: (n: number) => `Show recommendation ${n}`,
        position: (n: number, total: number) => `${n} of ${total}`,
      },
      communities: {
        title: "Communities",
        description:
          "Spaces and communities where I take part, collaborate, and share experiences around technology, agility, and collective learning.",
      },
      contact: {
        title: "Contact",
        description:
          "A space to talk about projects, consulting, training, collaborations, events, or new professional opportunities.",
        copiedToClipboard: (network: string) =>
          `${network} copied to clipboard!`,
      },
    },
    certificationCategories: {
      "agile-management": "🔄 Agility & Project Management",
      "software-development": "💻 Software Development",
      "ai-data": "🤖 Artificial Intelligence & Data",
      leadership: "🤝 Leadership & Soft Skills",
    },
    certificationsPage: {
      title: "Certifications",
      backLink: "Back to home",
      intro:
        "Full list of certifications, courses, and recognitions, grouped by area.",
      otherPlatforms: "Other platforms",
    },
    experiencePage: {
      title: "Experience",
      backLink: "Back to home",
      intro: "Full work and teaching experience history.",
    },
    servicesPage: {
      title: "Services",
      backLink: "Back to home",
      intro: "Detail of each service I offer.",
      contactLead: "Interested in any of these services? Email me at",
    },
  },
} as const;

export type Dictionary = (typeof dictionary)[Locale];
