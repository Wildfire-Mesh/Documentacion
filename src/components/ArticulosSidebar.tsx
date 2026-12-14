import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {articulos} from '@site/src/data/articulos';

import styles from './ArticulosSidebar.module.css';

/**
 * Lista de los artículos de la bitácora, con su fecha de publicación.
 * Los datos salen de blog/*.md a través de scripts/sync-articulos.mjs.
 */
export default function ArticulosSidebar(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const currentLocale = (siteConfig.i18n as {currentLocale?: string}).currentLocale;
  const locale = currentLocale === 'en' ? 'en' : 'es';
  const formato = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <nav className={styles.sidebar} aria-label={locale === 'en' ? 'Articles' : 'Artículos'}>
      <div className={styles.titulo}>{locale === 'en' ? 'Articles' : 'Artículos'}</div>
      <ul className={styles.lista}>
        {articulos.map((articulo) => (
          <li className={styles.item} key={articulo.slug}>
            <Link className={styles.enlace} to={`/blog/${articulo.slug}`}>
              <span className={styles.nombre}>{articulo.etiqueta}</span>
              <span className={styles.fecha}>
                {formato.format(new Date(`${articulo.fecha}T00:00:00Z`))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
