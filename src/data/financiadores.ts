/**
 * Contenido editable de la página "Financiadores y apoyos".
 *
 * Es la única fuente de la página: para sumar un financiador, una brigada o
 * una pieza de equipamiento alcanza con agregar una entrada acá. Cada texto
 * viene en español e inglés, así que la página se arma sola en el idioma
 * que esté viendo el visitante.
 *
 * Para quitar o dar de baja cualquier bloque, se borra su entrada en el
 * arreglo correspondiente: si un grupo queda sin elementos, no se muestra.
 * Las cifras de Open Collective no viven acá: llegan desde
 * `src/data/opencollective.json`, que genera `scripts/sync-opencollective.mjs`
 * con los datos públicos del colectivo.
 */

export type Texto = {es: string; en: string};

export type Financiador = {
  clave: string;
  nombre: string;
  /** Texto sobre el logotipo, si lo hay. */
  marca?: Texto;
  descripcion: Texto;
  href?: string;
  logo?: string;
  enlace?: Texto;
  rol: Texto;
};

export type Enlace = {
  clave: string;
  titulo: Texto;
  descripcion: Texto;
  href: string;
};

export type PasoTransparencia = {
  clave: string;
  pregunta: Texto;
  respuesta: Texto;
};

export type Equipamiento = {
  clave: string;
  nombre: string;
  descripcion: Texto;
  imagen: string;
};

export type Organizacion = {
  clave: string;
  nombre: string;
  descripcion: Texto;
  href?: string;
  enlace?: Texto;
};

export type Aportacion = {
  clave: string;
  titulo: Texto;
  texto: Texto;
};

export const financiadores = {
  banda: {
    antetitulo: {
      es: 'Transparencia y participación',
      en: 'Transparency and participation',
    },
    bajada: {
      es: 'Ñandé se sostiene con aportaciones de personas y organizaciones que comparten el objetivo de mejorar las comunicaciones en el combate contra incendios. Acá vas a encontrar quién apoya el proyecto, cómo podés aportar y dónde se publica el registro del colectivo.',
      en: 'Ñandé is sustained by contributions from people and organisations that share the goal of improving communications in wildfire fighting. Here you will find who supports the project, how you can contribute and where the collective’s ledger is published.',
    },
    botonPrimario: {es: 'Aportar al proyecto', en: 'Contribute to the project'},
    botonSecundario: {es: 'Ver la transparencia', en: 'See the transparency'},
  },

  nombre: {
    titulo: {es: 'Ñandé y WildFire Mesh', en: 'Ñandé and WildFire Mesh'},
    texto: {
      es: 'Ñandé es el nombre con el que nos identificamos hoy. El proyecto se llamó WildFire Mesh y, para ARDC y para Open Collective, sigue figurando con ese nombre: **son el mismo proyecto**, no una relación entre dos organizaciones. Cuando se habla de la subvención o del registro del colectivo, aparece ese nombre.',
      en: 'Ñandé is the name we identify with today. The project was called WildFire Mesh and, for ARDC and for Open Collective, it still appears under that name: they are the same project, not a relationship between two organisations. The grant and the collective’s records use that name.',
    },
  },

  apoyantes: {
    titulo: {es: 'Apoyan el proyecto', en: 'Supporting the project'},
    bajada: {
      es: 'Organizaciones que aportan recursos económicos para que el trabajo siga adelante.',
      en: 'Organisations providing financial resources so the work can keep going.',
    },
    items: [
      {
        clave: 'ardc',
        nombre: 'ARDC',
        marca: {
          es: 'Este proyecto existe gracias a la subvención de:',
          en: 'This project is made possible by a grant from:',
        },
        descripcion: {
          es: 'Amateur Radio Digital Communications (ARDC) es una fundación privada de California que apoya a la radioafición, a la investigación y al desarrollo en comunicaciones digitales. Su subvención sostiene el equipamiento de comunicación que el proyecto entrega a las brigadas y las capacitaciones que se hacen con ellas.',
          en: 'Amateur Radio Digital Communications (ARDC) is a private California-based foundation that supports amateur radio, research and development in digital communications. Its grant sustains the communication equipment the project delivers to the brigades and the training sessions run with them.',
        },
        href: 'https://www.ardc.net/',
        logo: '/img/financiadores/ardc-logo.jpg',
        enlace: {
          es: 'Conocer ARDC',
          en: 'Visit ARDC',
        },
        rol: {
          es: 'Financiador actual',
          en: 'Current funder',
        },
      },
    ] as Financiador[],
  },

  organizaciones: {
    titulo: {es: 'Organizaciones y brigadas', en: 'Organisations and brigades'},
    bajada: {
      es: 'La sección distingue tres vínculos distintos con el proyecto. Solo se publica lo que cada organización confirmó.',
      en: 'This section distinguishes three different relationships with the project. Only what each organisation has confirmed is published.',
    },
    acuerdo: {
      es: 'Con las brigadas hay un convenio de ayuda mutua: ellas no invierten en equipamiento, el proyecto se lo pone a cada una y, a cambio, recibimos su experiencia en el terreno. Lo que cada brigada prueba y lo que falla en la práctica es lo que permite fortalecer el proyecto.',
      en: 'With the brigades there is a mutual aid agreement: they do not invest in equipment, the project provides each of them with a set, and in return we receive their experience in the field. What each brigade tests, and what fails in practice, is what allows the project to get stronger.',
    },

    categorias: [
      {
        clave: 'financiadores',
        titulo: {es: 'Financiadores', en: 'Funders'},
        texto: {
          es: 'Aportan recursos económicos al proyecto.',
          en: 'Provide financial resources to the project.',
        },
      },
      {
        clave: 'colaboradoras',
        titulo: {es: 'Organizaciones colaboradoras', en: 'Partner organisations'},
        texto: {
          es: 'Aportan tiempo, conocimiento, infraestructura o visibilidad.',
          en: 'Contribute time, expertise, infrastructure or visibility.',
        },
      },
      {
        clave: 'brigadas',
        titulo: {es: 'Brigadas', en: 'Brigades'},
        texto: {
          es: 'Participan en el trabajo de campo y reciben el apoyo del proyecto.',
          en: 'Take part in the field work and receive the project’s support.',
        },
      },
    ] as {clave: string; titulo: Texto; texto: Texto}[],

    /** Se muestran solo cuando hay entradas confirmadas. */
    colaboradoras: [] as Organizacion[],
    brigadas: [
      {
        clave: 'chiviquin',
        nombre: 'Brigada Comunitaria Chiviquín',
        descripcion: {
          es: 'Brigada de combatientes del fuego de Córdoba con la que trabajamos en el terreno. Participó de la primera capacitación práctica y en una entrevista sobre cómo se comunican durante un incendio.',
          en: 'A volunteer fire brigade from Córdoba that we work with in the field. They took part in the first hands-on workshop and in an interview about how they communicate during a wildfire.',
        },
        href: 'https://www.instagram.com/brigadachiviquin/',
        enlace: {
          es: 'Ver su perfil',
          en: 'See their profile',
        },
      },
      {
        clave: 'la-chilca',
        nombre: 'Brigada La Chilca',
        descripcion: {
          es: 'Brigada de combatientes del fuego con la que se hizo la prueba de campo en la zona de José de la Quintana, evaluando el comportamiento de la red sin cobertura de telefonía móvil.',
          en: 'A volunteer fire brigade we ran a field test with in the José de la Quintana area, assessing how the network behaves without mobile coverage.',
        },
        href: 'https://www.instagram.com/brigadalachilca/',
        enlace: {
          es: 'Ver su perfil',
          en: 'See their profile',
        },
      },
      {
        clave: 'inchin',
        nombre: 'Brigada Inchín',
        descripcion: {
          es: 'Brigada de combatientes del fuego que participó del primer taller práctico de Ñandé, en San Isidro, y del trabajo con el equipo entregado.',
          en: 'A volunteer fire brigade that took part in Ñandé’s first hands-on workshop in San Isidro and in the work with the equipment provided.',
        },
        href: 'https://www.instagram.com/brigadainchin/',
        enlace: {
          es: 'Ver su perfil',
          en: 'See their profile',
        },
      },
    ] as Organizacion[],
  },

  aportar: {
    titulo: {es: 'Cómo aportar', en: 'How to contribute'},
    bajada: {
      es: 'El proyecto recibe aportaciones por Open Collective, que actúa como sponsor fiscal y publica de forma abierta los ingresos, los gastos y las transacciones del colectivo. El proyecto aparece en el colectivo con el nombre de WildFire Mesh.',
      en: 'The project receives contributions through Open Collective, which acts as fiscal sponsor and openly publishes the collective’s income, expenses and transactions. The project appears in the collective under the name WildFire Mesh.',
    },
    enlaces: [
      {
        clave: 'donar',
        titulo: {es: 'Hacer una aportación', en: 'Make a contribution'},
        descripcion: {
          es: 'Una donación única o recurrente, desde el colectivo.',
          en: 'A one-off or recurring donation, through the collective.',
        },
        href: 'https://opencollective.com/wildfiremesh/donate',
      },
      {
        clave: 'formas',
        titulo: {es: 'Todas las formas de aportar', en: 'All the ways to contribute'},
        descripcion: {
          es: 'Aportaciones únicas, recurrentes y otras modalidades, como el apadrinamiento.',
          en: 'One-off and recurring contributions, plus other options such as sponsorship.',
        },
        href: 'https://opencollective.com/wildfiremesh/contribute',
      },
      {
        clave: 'colectivo',
        titulo: {es: 'El colectivo', en: 'The collective'},
        descripcion: {
          es: 'El perfil completo del proyecto en Open Collective, con su balance y su actividad.',
          en: 'The project’s full profile on Open Collective, with its balance and activity.',
        },
        href: 'https://opencollective.com/wildfiremesh',
      },
    ] as Enlace[],
  },

  transparencia: {
    titulo: {es: 'Transparencia financiera', en: 'Financial transparency'},
    bajada: {
      es: 'Los proyectos de código abierto que viven de financiación externa suelen publicar quién apoya, en qué se usa el dinero y dónde está el registro, sin publicar cifras. Esta es la versión de Ñandé de ese patrón.',
      en: 'Open source projects that live on outside funding usually publish who supports them, what the money is used for and where the ledger is, without publishing figures. This is Ñandé’s version of that pattern.',
    },
    pasos: [
      {
        clave: 'recibe',
        pregunta: {es: 'Quién recibe las aportaciones', en: 'Who receives the contributions'},
        respuesta: {
          es: 'Open Collective Europe Foundation, que actúa como sponsor fiscal y publica el registro del colectivo.',
          en: 'Open Collective Europe Foundation, which acts as fiscal sponsor and publishes the collective’s ledger.',
        },
      },
      {
        clave: 'nombre',
        pregunta: {es: 'Con qué nombre aparece el proyecto', en: 'Under which name the project appears'},
        respuesta: {
          es: 'WildFire Mesh, el nombre anterior de Ñandé. Es el mismo proyecto.',
          en: 'WildFire Mesh, Ñandé’s former name. It is the same project.',
        },
      },
      {
        clave: 'uso',
        pregunta: {es: 'En qué se usa', en: 'What it is used for'},
        respuesta: {
          es: 'Equipamiento de comunicación para las brigadas, materiales, traducción, impresión y logística.',
          en: 'Communication equipment for the brigades, materials, translation, printing and logistics.',
        },
      },
      {
        clave: 'consulta',
        pregunta: {es: 'Qué se puede consultar', en: 'What can be consulted'},
        respuesta: {
          es: 'Los gastos y las transacciones del colectivo, en abierto y sin pedir permiso.',
          en: 'The collective’s expenses and transactions, in the open and with no request needed.',
        },
      },
      {
        clave: 'privado',
        pregunta: {es: 'Qué no se publica', en: 'What is not published'},
        respuesta: {
          es: 'Los acuerdos económicos, las rendiciones y los datos personales de quienes aportan: no son públicos y no hacen falta para sostener la confianza.',
          en: 'Economic agreements, financial reports and the personal details of contributors: they are not public and are not needed to build trust.',
        },
      },
      {
        clave: 'frecuencia',
        pregunta: {es: 'Cada cuánto se informa', en: 'How often it is reported'},
        respuesta: {
          es: 'El registro se actualiza con cada movimiento y esta página se actualiza cuando cambia la información.',
          en: 'The ledger is updated with every transaction, and this page is updated whenever the information changes.',
        },
      },
    ] as PasoTransparencia[],
    enlaces: [
      {
        clave: 'gastos',
        titulo: {es: 'Ver los gastos', en: 'See the expenses'},
        descripcion: {
          es: 'El detalle de en qué se usó cada aportación.',
          en: 'The detail of what each contribution was spent on.',
        },
        href: 'https://opencollective.com/wildfiremesh/expenses',
      },
      {
        clave: 'transacciones',
        titulo: {es: 'Ver las transacciones', en: 'See the transactions'},
        descripcion: {
          es: 'Ingresos, aportes y cobros, en orden y con su fecha.',
          en: 'Income, contributions and payments, in order and with their date.',
        },
        href: 'https://opencollective.com/wildfiremesh/transactions',
      },
    ] as Enlace[],
  },

  otrasAportaciones: {
    titulo: {es: 'También podés aportar sin dinero', en: 'You can also contribute without money'},
    bajada: {
      es: 'El proyecto necesita cosas que no se compran: tiempo, conocimiento, documentación y equipos. Todas estas formas de aportar son tan valiosas como una donación.',
      en: 'The project needs things that are not bought: time, expertise, documentation and equipment. All of these are as valuable as a donation.',
    },
    items: [
      {
        clave: 'problema',
        titulo: {es: 'Reportar un problema', en: 'Report a problem'},
        texto: {
          es: 'Si un procedimiento documentado no funciona como debería, contánoslo: se corrige y se publica.',
          en: 'If a documented procedure does not work as it should, tell us: it gets fixed and published.',
        },
      },
      {
        clave: 'experiencia',
        titulo: {es: 'Documentar una experiencia', en: 'Document an experience'},
        texto: {
          es: 'Contar cómo se usó el equipo y qué dificultades aparecieron es material de estudio para el proyecto.',
          en: 'Describing how the equipment was used and which problems showed up is study material for the project.',
        },
      },
      {
        clave: 'traduccion',
        titulo: {es: 'Traducir', en: 'Translate'},
        texto: {
          es: 'Las traducciones se sostienen en el mismo repositorio, dentro de la carpeta de cada idioma.',
          en: 'Translations live in the same repository, in each language’s folder.',
        },
      },
      {
        clave: 'capacitacion',
        titulo: {es: 'Acompañar una capacitación', en: 'Help run a training session'},
        texto: {
          es: 'Las jornadas con las brigadas se hacen con el equipo del proyecto y con quienes quieran compartirlas.',
          en: 'The sessions with the brigades are run by the project team together with those willing to share them.',
        },
      },
      {
        clave: 'materiales',
        titulo: {es: 'Sumar materiales o dispositivos', en: 'Add materials or devices'},
        texto: {
          es: 'Hardware, baterías, cables y accesorios que ya no se usan también sirven para armar equipos nuevos.',
          en: 'Hardware, batteries, cables and accessories that are no longer in use also help build new sets.',
        },
      },
      {
        clave: 'brigada',
        titulo: {es: 'Conectar una brigada', en: 'Connect a brigade'},
        texto: {
          es: 'Si una brigada quiere trabajar con la red, hay lugar para una conversación.',
          en: 'If a brigade wants to work with the network, there is room for a conversation.',
        },
      },
    ] as Aportacion[],
    boton: {es: 'Escribinos', en: 'Get in touch'},
  },

  equipamiento: {
    titulo: {es: 'Equipamiento y apoyo a las brigadas', en: 'Equipment and support to the brigades'},
    bajada: {
      es: 'El proyecto suministró a cada brigada con la que trabaja una unidad de cada uno de estos equipos, con sus baterías y lo necesario para ponerlo en marcha. La misma lista, el mismo material y el mismo criterio para todas.',
      en: 'The project supplied each brigade it works with one unit of each of these devices, with their batteries and everything needed to get them running. The same list, the same gear and the same criteria for everyone.',
    },
    items: [
      {
        clave: 'sensecap-solar-p1',
        nombre: 'SenseCAP Solar Node P1',
        descripcion: {
          es: 'Nodo solar para puntos de observación y cobertura. Se entregó con las baterías que aportó el proyecto; el modelo que las incluye de fábrica es el P1 Pro, y esta unidad no tiene GPS.',
          en: 'Solar node for observation and coverage points. It was delivered with the batteries the project provided; the model that includes them is the P1 Pro, and this unit has no GPS.',
        },
        imagen: '/img/financiadores/equipo-sensecap-solar-p1.jpg',
      },
      {
        clave: 'sensecap-t1000e',
        nombre: 'SenseCAP Card Tracker T-1000-E',
        descripcion: {
          es: 'Tarjeta de seguimiento para personal, con posicionamiento y conectividad de bajo consumo.',
          en: 'Tracking card for people, with positioning and low-power connectivity.',
        },
        imagen: '/img/financiadores/equipo-sensecap-t1000e.jpg',
      },
      {
        clave: 'wismesh-tag',
        nombre: 'WisMesh Tag',
        descripcion: {
          es: 'Etiqueta pequeña y liviana para llevar encima y para marcar posiciones o puntos en el mapa.',
          en: 'Small, light tag to carry and to mark places on the map.',
        },
        imagen: '/img/financiadores/equipo-wismesh-tag.jpg',
      },
      {
        clave: 'thinknode-m1',
        nombre: 'ThinkNode M1',
        descripcion: {
          es: 'Radio de bolsillo con pantalla y botones, para configurar nodos y operar en terreno.',
          en: 'Pocket radio with display and buttons, for setting up nodes and operating in the field.',
        },
        imagen: '/img/financiadores/equipo-thinknode-m1.jpg',
      },
      {
        clave: 'meshnology-n37',
        nombre: 'Meshnology N37',
        descripcion: {
          es: 'Radio basada en el Wio Tracker L1: la más compacta del equipo, para llevar encima y para nodos de cobertura.',
          en: 'Radio based on the Wio Tracker L1: the smallest of the set, to carry and to use as coverage nodes.',
        },
        imagen: '/img/financiadores/equipo-meshnology-n37.jpg',
      },
    ] as Equipamiento[],
  },
};
