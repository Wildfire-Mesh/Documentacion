import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/**
 * Idioma de la página que se está viendo.
 *
 * El config que viaja al cliente no incluye `i18n.currentLocale`, pero cada
 * idioma se sirve con su propia baseUrl ("/Documentacion/" y
 * "/Documentacion/en/"), así que el último segmento identifica el idioma.
 */
export function useCurrentLocale(): string {
  const {siteConfig} = useDocusaurusContext();
  const segmentos = siteConfig.baseUrl.split('/').filter(Boolean);
  const ultimo = segmentos[segmentos.length - 1] ?? '';
  const locales = siteConfig.i18n.locales;
  return locales.includes(ultimo) ? ultimo : siteConfig.i18n.defaultLocale;
}
