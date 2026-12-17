import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  pieComunidad,
  pieCopyright,
  pieSecciones,
} from '@site/src/data/pie';

import styles from './styles.module.css';

const ICONOS: Record<string, string> = {
  Facebook:
    'M14 8h3V4h-3c-3.3 0-5 1.7-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.7.3-1 1-1z',
  X: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.964 6.817H1.684l7.73-8.835L1.74 2.25H8.564l4.713 6.231 4.967-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z',
  Instagram:
    'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z',
  TikTok:
    'M19.59 6.69a4.83 4.83 0 0 1-3.77-3.77V2h-3.45v13.67a2.9 2.9 0 1 1-2-2.74v-3.5a6.4 6.4 0 1 0 5.45 6.31V8.8a8.3 8.3 0 0 0 4.87 1.57V6.92a4.84 4.84 0 0 1-1.1-.23z',
  YouTube:
    'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.5v-7l6.2 3.5-6.2 3.5z',
  WhatsApp:
    'M12 2a10 10 0 0 0-8.66 15L2 22l5.17-1.35A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 6.93 12L18.3 17.2l.2.75-2.2.58A8 8 0 1 1 12 4zm-3.4 3.5c-.2 0-.5.07-.75.35-.25.28-.95.93-.95 2.27s.97 2.63 1.1 2.81c.14.18 1.9 3.05 4.7 4.15 2.32.91 2.8.73 3.3.68.5-.05 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.12-.25-.2-.53-.34-.28-.14-1.62-.8-1.87-.89-.25-.09-.43-.14-.61.14-.18.28-.7.89-.86 1.07-.16.18-.32.2-.6.07-.28-.14-1.16-.43-2.2-1.37-.81-.72-1.36-1.61-1.52-1.89-.16-.28-.02-.43.12-.57.12-.12.28-.32.41-.48.14-.16.18-.28.27-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.48-.84-2.03-.22-.53-.45-.46-.61-.46h-.55z',
};

type Item = {
  label: string;
  to?: string;
  href?: string;
};

type Grupo = {
  title?: string;
  items: Item[];
};

/**
 * Pie de página compacto: la marca a la izquierda, las secciones del sitio y
 * la comunidad en una sola línea, y los créditos finos debajo.
 */
export default function Footer(): ReactNode {
  const simbolo = useBaseUrl('/img/brand/logo-simbolo-blanco.svg');
  const secciones = pieSecciones;
  const comunidad = pieComunidad;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.fila}>
          <div className={styles.marca}>
            <img src={simbolo} alt="" className={styles.simbolo} width={44} height={44} />
            <div>
              <p className={styles.nombre}>ñandé</p>
              <p className={styles.bajada}>el camino de regreso nos une</p>
            </div>
          </div>

          <nav className={styles.enlaces} aria-label="Secciones del sitio">
            {secciones.map((item) => (
              <Link key={item.label} to={item.to ?? item.href ?? '#'}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.comunidad}>
            {comunidad.map((item) => {
              const icono = ICONOS[item.label];
              const destino = item.href ?? item.to ?? '#';
              if (icono) {
                return (
                  <a
                    key={item.label}
                    className={styles.icono}
                    href={destino}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.label}
                    aria-label={item.label}>
                    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" fill="currentColor">
                      <path d={icono} />
                    </svg>
                  </a>
                );
              }
              return (
                <a
                  key={item.label}
                  className={styles.enlaceDirecto}
                  href={destino}
                  target={item.href ? '_blank' : undefined}
                  rel={item.href ? 'noopener noreferrer' : undefined}>
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className={styles.pie}>
          <p>{pieCopyright}</p>
          <p className={styles.creditos}>
            Hecho con <Link to="https://docusaurus.io">Docusaurus</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
