/**
 * Contenido del pie de página. Es la única fuente: lo usan la configuración
 * del sitio y el componente del pie (src/theme/Footer).
 */

export type ItemPie = {
  label: string;
  to?: string;
  href?: string;
};

export const pieSecciones: ItemPie[] = [
  {label: 'Proyecto', to: '/proyecto'},
  {label: 'Exploraciones', to: '/exploraciones/'},
  {label: 'Bitácora', to: '/bitacora'},
  {label: 'Recursos', to: '/recursos'},
  {label: 'Financiadores y apoyos', to: '/transparencia'},
  {label: 'Contacto y participación', to: '/participacion'},
];

export const pieComunidad: ItemPie[] = [
  {label: 'Correo', href: 'mailto:nandelatoficial@gmail.com'},
  {label: 'WhatsApp', href: 'https://chat.whatsapp.com/CUYPQRVMW489Nfr76FJgdf'},
  {label: 'GitHub', href: 'https://github.com/Wildfire-Mesh/Documentacion'},
  {label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61594265843058'},
  {label: 'X', href: 'https://x.com/nandelatok'},
  {label: 'Instagram', href: 'https://www.instagram.com/nandelatok/'},
  {label: 'TikTok', href: 'https://www.tiktok.com/@nandelatok'},
  {label: 'YouTube', href: 'https://www.youtube.com/@nandelat'},
];

export const pieCopyright = `Copyright © ${new Date().getFullYear()} Ñandé · WildFire Mesh.`;
