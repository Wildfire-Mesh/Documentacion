/**
 * Contenido editable de la página "Financiadores y apoyos".
 *
 * Es la única fuente de la página: para sumar un financiador, una brigada o
 * una pieza de equipamiento alcanza con agregar una entrada acá. Cada texto
 * viene en español e inglés, así que la página se arma sola en el idioma
 * que esté viendo el visitante.
 *
 * Las cifras de Open Collective no viven acá: llegan desde
 * `src/data/opencollective.json`, que genera `scripts/sync-opencollective.mjs`
 * con los datos públicos del colectivo.
 */

export type Texto = {es: string; en: string};

export type Financiador = {
  clave: string;
  nombre: string;
  /** Sigla o subtítulo, si la organización lo usa. */
  sigla?: string;
  /** Descripción institucional. */
  descripcion: Texto;
  /** Sitio de la organización, si se puede enlazar. */
  href?: string;
  /** Logotipo propio, si la organización autoriza su uso. */
  logo?: string;
  /** Texto del enlace al sitio de la organización. */
  enlace?: Texto;
  /** Rol dentro del proyecto. */
  rol: Texto;
};

export type Enlace = {
  clave: string;
  titulo: Texto;
  descripcion: Texto;
  href: string;
  /** Los enlaces externos se abren en otra pestaña. */
  externo?: boolean;
};

export type PasoTransparencia = {
  clave: string;
  titulo: Texto;
  texto: Texto;
};

export type Equipamiento = {
  clave: string;
  nombre: string;
  descripcion: Texto;
  imagen: string;
  /** Enlace al gasto público que lo respalda, en Open Collective. */
  href?: string;
};

export type Organizacion = {
  clave: string;
  nombre: string;
  descripcion: Texto;
  href?: string;
  logo?: string;
};

export const financiadores = {
  banda: {
    antetitulo: {
      es: 'Transparencia y participación',
      en: 'Transparency and participation',
    },
    bajada: {
      es: 'Ñandé se sostiene con aportaciones de personas y organizaciones que comparten el objetivo de mejorar las comunicaciones en el combate contra incendios. Acá vas a encontrar quién apoya el proyecto, cómo podés aportar y dónde se publican los datos del colectivo.',
      en: 'Ñandé is sustained by contributions from people and organisations that share the goal of improving communications in wildfire fighting. Here you will find who supports the project, how you can contribute and where the collective publishes its data.',
    },
    botonPrimario: {es: 'Aportar al proyecto', en: 'Contribute to the project'},
    botonSecundario: {es: 'Ver los datos públicos', en: 'See the public data'},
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
        descripcion: {
          es: 'ARDC es el financiador actual de Ñandé. Su apoyo sostiene la adquisición del equipamiento de comunicación que las brigadas usan para operar donde no llega la cobertura celular.',
          en: 'ARDC is Ñandé’s current funder. Its support sustains the acquisition of the communication equipment that brigades use to operate where cellular coverage does not reach.',
        },
        href: 'https://ardc.edu.au/',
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
          en: 'A one-off or recurring donation, from the collective.',
        },
        href: 'https://opencollective.com/wildfiremesh/donate',
        externo: true,
      },
      {
        clave: 'formas',
        titulo: {es: 'Todas las formas de aportar', en: 'All the ways to contribute'},
        descripcion: {
          es: 'Aportaciones únicas, recurrentes y otras modalidades, como el apadrinamiento.',
          en: 'One-off and recurring contributions, plus other options such as sponsorship.',
        },
        href: 'https://opencollective.com/wildfiremesh/contribute',
        externo: true,
      },
      {
        clave: 'colectivo',
        titulo: {es: 'El colectivo', en: 'The collective'},
        descripcion: {
          es: 'El perfil completo del proyecto en Open Collective, con su balance y su actividad.',
          en: 'The project’s full profile on Open Collective, with its balance and activity.',
        },
        href: 'https://opencollective.com/wildfiremesh',
        externo: true,
      },
    ] as Enlace[],
  },

  transparencia: {
    titulo: {es: 'Transparencia financiera', en: 'Financial transparency'},
    bajada: {
      es: 'Los datos del colectivo son públicos y se consultan sin intermediarios. No hay resúmenes privados: lo que se gastó y lo que entró está en el registro abierto de Open Collective.',
      en: 'The collective’s data is public and can be consulted without intermediaries. There are no private summaries: what was spent and what came in is on Open Collective’s open ledger.',
    },
    pasos: [
      {
        clave: 'registro',
        titulo: {es: 'Todo queda registrado', en: 'Everything is recorded'},
        texto: {
          es: 'Cada gasto y cada ingreso del proyecto se registra en el colectivo con su descripción y su fecha.',
          en: 'Every expense and every contribution to the project is recorded in the collective, with its description and date.',
        },
      },
      {
        clave: 'publico',
        titulo: {es: 'El registro es público', en: 'The ledger is public'},
        texto: {
          es: 'Los gastos y las transacciones se pueden consultar en abierto, sin pedir permiso ni enviar una solicitud.',
          en: 'Expenses and transactions can be consulted openly, with no request or permission needed.',
        },
      },
      {
        clave: 'enlace',
        titulo: {es: 'El sitio apunta ahí', en: 'This page points there'},
        texto: {
          es: 'Ñandé enlaza el registro en vez de reproducirlo: la fuente de verdad es una sola y es pública.',
          en: 'Ñandé links to the ledger instead of reproducing it: there is a single source of truth and it is public.',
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
        externo: true,
      },
      {
        clave: 'transacciones',
        titulo: {es: 'Ver las transacciones', en: 'See the transactions'},
        descripcion: {
          es: 'Ingresos, aportes y cobros, en orden y con su fecha.',
          en: 'Income, contributions and payments, in order and with their date.',
        },
        href: 'https://opencollective.com/wildfiremesh/transactions',
        externo: true,
      },
    ] as Enlace[],
  },

  equipamiento: {
    titulo: {es: 'Equipamiento y apoyo a las brigadas', en: 'Equipment and support to the brigades'},
    bajada: {
      es: 'Parte del equipamiento que el proyecto puso a disposición de las brigadas para las tareas de combate contra incendios. Cada equipo viene con su fotografía y el respaldo del gasto público que lo financió.',
      en: 'Part of the equipment the project made available to the brigades for wildfire fighting tasks. Each item comes with its photograph and the public expense that funded it.',
    },
    items: [
      {
        clave: 't-deck',
        nombre: 'T-Deck',
        descripcion: {
          es: 'Terminal de bolsillo con pantalla táctil y teclado, para configurar y operar nodos en terreno.',
          en: 'Pocket terminal with touchscreen and keyboard, for setting up and operating nodes in the field.',
        },
        imagen: '/img/financiadores/equipo-t-deck.jpg',
      },
      {
        clave: 'sensecap-t1000e',
        nombre: 'SenseCAP T1000-E',
        descripcion: {
          es: 'Nodo de seguimiento para personal y animales, con posicionamiento y conectividad de bajo consumo.',
          en: 'Tracking node for people and animals, with positioning and low-power connectivity.',
        },
        imagen: '/img/financiadores/equipo-sensecap-t1000e.jpg',
      },
      {
        clave: 'sensecap-solar',
        nombre: 'SenseCAP Solar Node P1',
        descripcion: {
          es: 'Nodo alimentado por solar para puntos de observación y cobertura en zonas sin energía.',
          en: 'Solar-powered node for observation and coverage points in areas without power.',
        },
        imagen: '/img/financiadores/equipo-sensecap-solar-p1.jpg',
      },
      {
        clave: 'meshpocket',
        nombre: 'MeshPocket Qi2',
        descripcion: {
          es: 'Radio con carga por inducción y pantalla, pensado para ser llevado por quien opera en el terreno.',
          en: 'Radio with Qi charging and a display, meant to be carried by whoever operates in the field.',
        },
        imagen: '/img/financiadores/equipo-meshpocket-qi2.jpg',
      },
      {
        clave: 'thinknode-m5',
        nombre: 'ThinkNode M5 Pro',
        descripcion: {
          es: 'Radio reforzado con pantalla grande y botones físicos, para usarlo con guantes y en condiciones exigentes.',
          en: 'Rugged radio with a large display and physical buttons, for use with gloves and demanding conditions.',
        },
        imagen: '/img/financiadores/equipo-thinknode.jpg',
      },
    ] as Equipamiento[],
  },

  organizaciones: {
    titulo: {es: 'Organizaciones y brigadas', en: 'Organisations and brigades'},
    bajada: {
      es: 'La sección distingue tres vínculos distintos con el proyecto. Solo se publica lo que cada organización confirmó.',
      en: 'This section distinguishes three different relationships with the project. Only what each organisation has confirmed is published.',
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
    brigadas: [] as Organizacion[],
  },
};
