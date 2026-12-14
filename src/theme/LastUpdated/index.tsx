import type {ReactNode} from 'react';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Props = {
  lastUpdatedAt?: number;
  lastUpdatedBy?: string;
};

/**
 * Los artículos del sitio no se actualizan una vez publicados: la fecha que
 * se muestra es la de publicación, no la de última edición.
 */
export default function LastUpdated({
  lastUpdatedAt,
  lastUpdatedBy,
}: Props): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  if (!lastUpdatedAt) {
    return null;
  }

  const currentLocale = (siteConfig.i18n as {currentLocale?: string}).currentLocale;
  const locale = currentLocale === 'en' ? 'en' : 'es';
  const atDate = new Date(lastUpdatedAt);
  const formatted = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(atDate);

  return (
    <span className="theme-common-last-updated">
      <Translate
        id="nande.published.atDateBy"
        description="Fecha de publicación de un artículo y sus autores"
        values={{
          atDate: (
            <Translate
              id="nande.published.atDate"
              description="La fecha de publicación de un artículo"
              values={{
                date: (
                  <b>
                    <time dateTime={atDate.toISOString()} itemProp="datePublished">
                      {formatted}
                    </time>
                  </b>
                ),
              }}>
              {' el {date}'}
            </Translate>
          ),
          byUser: lastUpdatedBy ? (
            <Translate
              id="nande.published.byUser"
              description="Los autores de un artículo"
              values={{user: <b>{lastUpdatedBy}</b>}}>
              {' por {user}'}
            </Translate>
          ) : (
            ''
          ),
        }}>
        {'Publicado{atDate}{byUser}'}
      </Translate>
    </span>
  );
}
