/**
 * Contenido editable de la portada. Cada texto viene en español e inglés,
 * así que la página se arma sola en el idioma que esté viendo el visitante.
 */

export type Texto = {es: string; en: string};

export type ItemConIcono = {
  clave: string;
  titulo: Texto;
  texto: Texto;
  icono: 'documento' | 'terreno' | 'aprendizaje';
};

export type ItemExploracion = {
  clave: string;
  titulo: Texto;
  texto: Texto;
  estado: 'en-exploracion' | 'objetivo';
};

export type ItemGaleria = {
  clave: string;
  imagen: string;
  alt: Texto;
  pie: Texto;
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

  contadores: [
    {clave: 'exploraciones', valor: null, etiqueta: {es: 'Exploraciones', en: 'Explorations'}},
    {clave: 'articulos', valor: null, etiqueta: {es: 'Artículos de bitácora', en: 'Logbook articles'}},
    {clave: 'guias', valor: 1, etiqueta: {es: 'Guía completa', en: 'Complete guide'}},
    {clave: 'idiomas', valor: 2, etiqueta: {es: 'Idiomas', en: 'Languages'}},
  ],

  hacemos: {
    titulo: {es: 'Qué hacemos hoy', en: 'What we do today'},
    items: [
      {
        clave: 'documentar',
        titulo: {es: 'Documentar y capacitar', en: 'Document and train'},
        texto: {
          es: 'Una guía en español, materiales de taller y soporte técnico para que el uso de la herramienta no dependa de ser experto.',
          en: 'A guide in Spanish, workshop material and technical support so that using the tool does not require being an expert.',
        },
        icono: 'documento',
      },
      {
        clave: 'terreno',
        titulo: {es: 'Probar en el terreno', en: 'Test in the field'},
        texto: {
          es: 'Equipos, cobertura y conversaciones con las brigadas: lo que se prueba en el monte es lo que manda.',
          en: 'Devices, coverage and conversations with the brigades: what gets tested in the field is what counts.',
        },
        icono: 'terreno',
      },
      {
        clave: 'aprendizaje',
        titulo: {es: 'Publicar el aprendizaje', en: 'Publish the learning'},
        texto: {
          es: 'Bitácora abierta con lo que funcionó y lo que no, para que nadie tenga que repetir los mismos errores.',
          en: 'An open logbook with what worked and what did not, so nobody has to repeat the same mistakes.',
        },
        icono: 'aprendizaje',
      },
    ] as ItemConIcono[],
  },

  explorando: {
    titulo: {es: 'Lo que estamos explorando', en: 'What we are exploring'},
    bajada: {
      es: 'Estas líneas no son funcionalidades disponibles: son preguntas que todavía estamos respondiendo.',
      en: 'These lines are not available features: they are questions we are still answering.',
    },
    items: [
      {
        clave: 'dron',
        titulo: {es: 'Repetidor aéreo con dron', en: 'Aerial repeater with a drone'},
        texto: {
          es: 'Un dron que extienda la cobertura de radio en terrenos donde la geografía la dificulta.',
          en: 'A drone extending radio coverage over terrain where geography gets in the way.',
        },
        estado: 'en-exploracion',
      },
      {
        clave: 'vitales',
        titulo: {es: 'Telemetría LoRa y signos vitales', en: 'LoRa telemetry and vital signs'},
        texto: {
          es: 'Recopilar datos de salud de los combatientes y compartirlos por la red, con las etiquetas de bajo costo que todavía estamos evaluando.',
          en: 'Collecting health data from firefighters and sharing it over the network, with the low-cost tags we are still evaluating.',
        },
        estado: 'en-exploracion',
      },
      {
        clave: 'gps',
        titulo: {es: 'Uso del GPS en el terreno', en: 'Using GPS in the field'},
        texto: {
          es: 'Hacer el GPS más práctico, preciso y cómodo de usar con guantes, movimiento y poca luz.',
          en: 'Making GPS more practical, precise and comfortable with gloves, movement and little light.',
        },
        estado: 'en-exploracion',
      },
      {
        clave: 'protocolos',
        titulo: {es: 'Protocolos reutilizables', en: 'Reusable protocols'},
        texto: {
          es: 'Procedimientos que puedan compartirse y adaptarse entre contextos distintos.',
          en: 'Procedures that can be shared and adapted across different contexts.',
        },
        estado: 'objetivo',
      },
    ] as ItemExploracion[],
  },

  galeria: {
    titulo: {es: 'El trabajo en el terreno', en: 'The work in the field'},
    items: [
      {
        clave: 'kit',
        imagen: '/img/portada/kit.jpg',
        alt: {
          es: 'Los nodos y accesorios del kit usado en los primeros talleres.',
          en: 'The nodes and accessories of the kit used in the first workshops.',
        },
        pie: {
          es: 'El kit de los primeros talleres',
          en: 'The kit of the first workshops',
        },
      },
      {
        clave: 'dron',
        imagen: '/img/portada/dron.jpg',
        alt: {
          es: 'El dron con la antena repetidora, en pruebas.',
          en: 'The drone with the repeater antenna, under test.',
        },
        pie: {
          es: 'El repetidor aéreo, en pruebas',
          en: 'The aerial repeater, under test',
        },
      },
      {
        clave: 'compra',
        imagen: '/img/portada/equipamiento.jpg',
        alt: {
          es: 'El equipamiento recibido de la primera compra.',
          en: 'The equipment received from the first purchase.',
        },
        pie: {
          es: 'El equipamiento de la primera compra',
          en: 'The equipment of the first purchase',
        },
      },
    ] as ItemGaleria[],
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
        clave: 'recursos',
        titulo: {es: 'Recursos y guía', en: 'Resources and guide'},
        texto: {
          es: 'La guía para el combate del fuego, descargas y materiales de taller.',
          en: 'The wildfire fighting guide, downloads and workshop material.',
        },
        href: '/recursos',
      },
      {
        clave: 'participacion',
        titulo: {es: 'Contacto y participación', en: 'Contact and participation'},
        texto: {
          es: 'Cómo escribirnos, cómo proponer una mejora y cómo acompañar un taller.',
          en: 'How to reach us, propose an improvement or support a workshop.',
        },
        href: '/participacion',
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
