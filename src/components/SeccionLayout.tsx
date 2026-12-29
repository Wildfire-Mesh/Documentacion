import type {ReactNode} from 'react';

import styles from './SeccionLayout.module.css';

type Props = {
  children: ReactNode;
  sidebar: ReactNode;
};

/**
 * Estructura de las páginas de sección: la columna lateral con las piezas de
 * la sección y el contenido al lado. Es la misma en Bitácora y Exploraciones.
 */
export default function SeccionLayout({children, sidebar}: Props): ReactNode {
  return (
    <div className="row">
      <aside className={`col col--3 ${styles.sidebar}`}>{sidebar}</aside>
      <div className={`col col--9 ${styles.contenido}`}>{children}</div>
    </div>
  );
}
