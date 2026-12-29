/**
 * Contenido del pie de página. Es la única fuente: lo usan la configuración
 * del sitio y el componente del pie (src/theme/Footer).
 *
 * Cada texto viene en español e inglés, así que el pie se arma en el idioma
 * que esté viendo el visitante.
 */

export type TextoPie = {es: string; en: string};

export type ItemPie = {
  clave: string;
  texto: TextoPie;
  to?: string;
  href?: string;
};

export const pieSecciones: ItemPie[] = [
  {clave: 'proyecto', texto: {es: 'Proyecto', en: 'Project'}, to: '/proyecto'},
  {
    clave: 'exploraciones',
    texto: {es: 'Exploraciones', en: 'Explorations'},
    to: '/exploraciones/',
  },
  {clave: 'bitacora', texto: {es: 'Bitácora', en: 'Logbook'}, to: '/bitacora'},
  {
    clave: 'financiadores',
    texto: {es: 'Financiadores y apoyos', en: 'Funders and support'},
    to: '/transparencia',
  },
];

export const pieComunidad: ItemPie[] = [
  {
    clave: 'correo',
    texto: {es: 'Correo', en: 'Email'},
    href: 'mailto:nandelatoficial@gmail.com',
  },
  {
    clave: 'github',
    texto: {es: 'GitHub', en: 'GitHub'},
    href: 'https://github.com/Wildfire-Mesh/Documentacion',
  },
  {
    clave: 'whatsapp',
    texto: {es: 'WhatsApp', en: 'WhatsApp'},
    href: 'https://chat.whatsapp.com/CUYPQRVMW489Nfr76FJgdf',
  },
  {
    clave: 'facebook',
    texto: {es: 'Facebook', en: 'Facebook'},
    href: 'https://www.facebook.com/profile.php?id=61594265843058',
  },
  {clave: 'x', texto: {es: 'X', en: 'X'}, href: 'https://x.com/nandelatok'},
  {
    clave: 'instagram',
    texto: {es: 'Instagram', en: 'Instagram'},
    href: 'https://www.instagram.com/nandelatok/',
  },
  {
    clave: 'tiktok',
    texto: {es: 'TikTok', en: 'TikTok'},
    href: 'https://www.tiktok.com/@nandelatok/',
  },
  {
    clave: 'youtube',
    texto: {es: 'YouTube', en: 'YouTube'},
    href: 'https://www.youtube.com/@nandelat',
  },
];

/** La bajada de la marca: es el lema del logotipo y no se traduce. */
export const pieBajada = 'El camino de regreso nos une';

export const pieCopyright = `Copyright © ${new Date().getFullYear()} Ñandé · WildFire Mesh.`;

export const pieCreditos: TextoPie = {
  es: 'Hecho con',
  en: 'Built with',
};
