import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {exploraciones} from '@site/src/data/exploraciones';

import styles from './styles.module.css';

type Props = {
  item: {
    href?: string;
    label: string;
    className?: string;
    autoAddBaseUrl?: boolean;
  };
  onItemClick?: (item: unknown) => void;
  activePath?: string;
  level: number;
  [key: string]: unknown;
};

/**
 * Ítem de la barra lateral de documentación: suma la fecha de publicación
 * de cada exploración, que el plugin no muestra por defecto.
 */
export default function DocSidebarItemLink({
  item,
  onItemClick,
  activePath,
  level,
  ...props
}: Props): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const {href, label, className, autoAddBaseUrl} = item;
  const isActive = Boolean(
    activePath &&
      (activePath === href ||
        `${activePath}/` === href ||
        href === `${activePath}/`),
  );

  const currentLocale = (siteConfig.i18n as {currentLocale?: string}).currentLocale;
  const locale = currentLocale === 'en' ? 'en' : 'es';
  const formato = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

  const slug = href?.split('/').filter(Boolean).pop();
  const exploracion = slug
    ? exploraciones.find((itemExploracion) => itemExploracion.slug === slug)
    : undefined;

  return (
    <li
      className={clsx(
        'theme-doc-sidebar-item-link',
        `theme-doc-sidebar-item-link-level-${level}`,
        'menu__list-item',
        className,
      )}
      key={label}>
      <Link
        className={clsx('menu__link', {'menu__link--active': isActive})}
        autoAddBaseUrl={autoAddBaseUrl}
        aria-current={isActive ? 'page' : undefined}
        to={href}
        {...(onItemClick ? {onClick: () => onItemClick(item)} : {})}
        {...props}>
        <span title={label} className={styles.linkLabel}>
          {label}
        </span>
        {exploracion?.fecha && (
          <span className={styles.fecha}>
            {formato.format(new Date(`${exploracion.fecha}T00:00:00Z`))}
          </span>
        )}
      </Link>
    </li>
  );
}
