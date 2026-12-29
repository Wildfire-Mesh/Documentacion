import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  pieBajada,
  pieComunidad,
  pieCopyright,
  pieCreditos,
  pieSecciones,
} from '@site/src/data/pie';
import {useCurrentLocale} from '@site/src/utils/locale';

import styles from './styles.module.css';

const ICONOS: Record<string, string> = {
  correo:
    'M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z',
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  whatsapp:
    'M12 2a10 10 0 0 0-8.66 15L2 22l5.17-1.35A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 6.93 12L18.3 17.2l.2.75-2.2.58A8 8 0 1 1 12 4zm-3.4 3.5c-.2 0-.5.07-.75.35-.25.28-.95.93-.95 2.27s.97 2.63 1.1 2.81c.14.18 1.9 3.05 4.7 4.15 2.32.91 2.8.73 3.3.68.5-.05 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.12-.25-.2-.53-.34-.28-.14-1.62-.8-1.87-.89-.25-.09-.43-.14-.61.14-.18.28-.7.89-.86 1.07-.16.18-.32.2-.6.07-.28-.14-1.16-.43-2.2-1.37-.81-.72-1.36-1.61-1.52-1.89-.16-.28-.02-.43.12-.57.12-.12.28-.32.41-.48.14-.16.18-.28.27-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.48-.84-2.03-.22-.53-.45-.46-.61-.46h-.55z',
  facebook:
    'M14 8h3V4h-3c-3.3 0-5 1.7-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.7.3-1 1-1z',
  x: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.964 6.817H1.684l7.73-8.835L1.74 2.25H8.564l4.713 6.231 4.967-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z',
  instagram:
    'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z',
  tiktok:
    'M19.59 6.69a4.83 4.83 0 0 1-3.77-3.77V2h-3.45v13.67a2.9 2.9 0 1 1-2-2.74v-3.5a6.4 6.4 0 1 0 5.45 6.31V8.8a8.3 8.3 0 0 0 4.87 1.57V6.92a4.84 4.84 0 0 1-1.1-.23z',
  youtube:
    'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.5v-7l6.2 3.5-6.2 3.5z',
};

/**
 * Pie de página: la marca y la comunidad arriba, las secciones en una línea
 * centrada y los créditos finos debajo.
 */
export default function Footer(): ReactNode {
  const simbolo = useBaseUrl('/img/brand/logo-simbolo-blanco.svg');
  const currentLocale = useCurrentLocale();
  const es = currentLocale !== 'en';
  const t = (texto: {es: string; en: string}) => (es ? texto.es : texto.en);

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.fila}>
          <div className={styles.marca}>
            <img
              src={simbolo}
              alt=""
              className={styles.simbolo}
              width={56}
              height={56}
            />
            <div>
              <p className={styles.nombre}>ñandé</p>
              <p className={styles.bajada}>{pieBajada}</p>
            </div>
          </div>

          <div className={styles.comunidad}>
            {pieComunidad.map((item) => {
              const destino = item.href ?? item.to ?? '#';
              const etiqueta = t(item.texto);
              return (
                <a
                  key={item.clave}
                  className={styles.icono}
                  href={destino}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={etiqueta}
                  aria-label={etiqueta}>
                  <svg
                    viewBox="0 0 24 24"
                    width={20}
                    height={20}
                    aria-hidden="true"
                    fill="currentColor">
                    <path d={ICONOS[item.clave]} />
                  </svg>
                </a>
              );
            })}
          </div>
        </div>

        <nav
          className={styles.enlaces}
          aria-label={es ? 'Secciones del sitio' : 'Site sections'}>
          {pieSecciones.map((item) => (
            <Link key={item.clave} to={item.to ?? item.href ?? '#'}>
              {t(item.texto)}
            </Link>
          ))}
        </nav>

        <div className={styles.pie}>
          <p>{pieCopyright}</p>
          <p className={styles.creditos}>
            {t(pieCreditos)} <Link to="https://docusaurus.io">Docusaurus</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
