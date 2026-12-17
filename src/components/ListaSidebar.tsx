import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import styles from './ListaSidebar.module.css';

export type ItemLista = {
  etiqueta: string;
  fecha: string;
  href: string;
};

type Props = {
  titulo: string;
  items: ItemLista[];
};

/**
 * Columna lateral con una lista de piezas y sus fechas. Es la misma que usan
 * las secciones de Bitácora y Exploraciones.
 */
export default function ListaSidebar({titulo, items}: Props): ReactNode {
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
    <nav className={styles.sidebar} aria-label={titulo}>
      <div className={styles.titulo}>{titulo}</div>
      <ul className={styles.lista}>
        {items.map((item) => (
          <li className={styles.item} key={item.href}>
            <Link className={styles.enlace} to={item.href}>
              <span className={styles.nombre}>{item.etiqueta}</span>
              <span className={styles.fecha}>
                {formato.format(new Date(`${item.fecha}T00:00:00Z`))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
