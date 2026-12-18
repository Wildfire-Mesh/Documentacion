/**
 * Contenido editable de la portada. Cada texto viene en español e inglés,
 * así que la página se arma sola en el idioma que esté viendo el visitante.
 */

export type Texto = {es: string; en: string};

export type ItemConIcono = {
  clave: string;
  titulo: Texto;
  texto: Texto;
  icono: 'comunidad' | 'tecnologia' | 'territorio' | 'prevencion';
};

export type ItemPuerta = {
  clave: string;
  titulo: Texto;
  texto: Texto;
  href: string;
};

export const portada = {
  heroe: {
    antetitulo: {
      es: 'Comunicaciones complementarias para el combate contra el fuego',
      en: 'Complementary communications for wildfire fighting',
    },
    titular: {
      es: 'El camino de regreso nos une',
      en: 'The way back brings us together',
    },
    bajada: {
      es:
        'Ñandé investiga, desarrolla y valida soluciones de código abierto para que los combatientes del fuego puedan comunicarse mejor cuando la red no alcanza.',
      en:
        'Ñandé researches, develops and validates open source solutions so that firefighters can communicate better when the network does not reach.',
    },
    botonPrimario: {es: 'Ver la guía', en: 'See the guide'},
    botonSecundario: {es: 'Explorar la bitácora', en: 'Explore the logbook'},
    pieDeHero: {
      es: 'Meshtastic es la tecnología con la que trabajamos hoy; no define lo que Ñandé puede llegar a ser.',
      en:
        'Meshtastic is the technology we work with today; it does not define what Ñandé can become.',
    },
  },

  valores: {
    titulo: {es: 'En qué creemos', en: 'What we believe in'},
    items: [
      {
        clave: 'comunidad',
        titulo: {es: 'Comunidad', en: 'Community'},
        texto: {
          es: 'Personas que comparten conocimiento real en el terreno.',
          en: 'People who share real knowledge on the ground.',
        },
        icono: 'comunidad',
      },
      {
        clave: 'tecnologia',
        titulo: {es: 'Tecnología', en: 'Technology'},
        texto: {
          es: 'Comunicación fuera de la red, cuando más se necesita.',
          en: 'Communication beyond the network, when it is needed most.',
        },
        icono: 'tecnologia',
      },
      {
        clave: 'territorio',
        titulo: {es: 'Territorio', en: 'Territory'},
        texto: {
          es: 'Experiencias desde la realidad de nuestros bosques.',
          en: 'Experience coming from the reality of our forests.',
        },
        icono: 'territorio',
      },
      {
        clave: 'prevencion',
        titulo: {es: 'Prevención', en: 'Prevention'},
        texto: {
          es: 'Información para actuar antes y mejor.',
          en: 'Information to act earlier and better.',
        },
        icono: 'prevencion',
      },
    ] as ItemConIcono[],
  },

  puertas: {
    titulo: {es: 'Por dónde empezar', en: 'Where to start'},
    items: [
      {
        clave: 'exploraciones',
        titulo: {es: 'Exploraciones', en: 'Explorations'},
        texto: {
          es: 'Los experimentos, los análisis y los materiales que surgieron del trabajo.',
          en: 'The experiments, analysis and materials that came out of the work.',
        },
        href: '/exploraciones/',
      },
      {
        clave: 'bitacora',
        titulo: {es: 'Bitácora', en: 'Logbook'},
        texto: {
          es: 'Los encuentros, las capacitaciones y las pruebas de campo, con lo que aprendimos.',
          en: 'The meetings, training sessions and field tests, with what we learned.',
        },
        href: '/bitacora',
      },
      {
        clave: 'proyecto',
        titulo: {es: 'Proyecto', en: 'Project'},
        texto: {
          es: 'Quiénes somos, por qué existimos y en qué estado está cada línea de trabajo.',
          en: 'Who we are, why we exist and where each line of work stands.',
        },
        href: '/proyecto',
      },
      {
        clave: 'transparencia',
        titulo: {es: 'Financiadores y apoyos', en: 'Funders and support'},
        texto: {
          es: 'Quiénes sostienen el proyecto y cómo se puede aportar.',
          en: 'Who supports the project and how to contribute.',
        },
        href: '/transparencia',
      },
    ] as ItemPuerta[],
  },

  cierre: {
    titular: {es: 'Todos conectados combatiendo el fuego', en: 'All connected, fighting the fire'},
    texto: {
      es: 'Contanos una experiencia, reportá un problema o sumate a un taller. La comunicación de emergencia mejora entre quienes la usan.',
      en: 'Tell us about an experience, report a problem or join a workshop. Emergency communication improves among the people who use it.',
    },
    boton: {es: 'Cómo participar', en: 'How to take part'},
  },
};
