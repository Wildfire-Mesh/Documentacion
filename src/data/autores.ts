// Generado por scripts/sync-articulos.mjs — no editar a mano.
export type Autor = {
  name?: string;
  title?: string;
  url?: string;
  image_url?: string;
  page?: boolean;
  socials?: Record<string, string>;
};

export const autores: Record<string, Autor> = {
  "nicopace": {
    "name": "Nicolas Pace",
    "title": "Ingeniero en Sistemas",
    "url": "https://nico.today",
    "image_url": "https://github.com/nicopace.png",
    "page": true,
    "socials": {
      "github": "nicopace"
    }
  },
  "aguslasp": {
    "name": "Agus Las Peñas",
    "title": "Lic. en Artes Electrónicas",
    "image_url": "/img/authors/agus.png",
    "page": true,
    "socials": {
      "linkedin": "aguslaspe",
      "github": "magush27"
    }
  },
  "MrNetsky": {
    "name": "Pablo Acosta Cuestas",
    "title": "Fullstack en Python",
    "url": "https://www.linkedin.com/in/pablo-ac97",
    "image_url": "https://github.com/MrNetsky.png",
    "page": true,
    "socials": {
      "x": "PablitooAC97",
      "linkedin": "pablo-ac97",
      "github": "MrNetsky"
    }
  }
};
