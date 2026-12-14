import type {ReactNode} from 'react';
import ArticulosSidebar from '@site/src/components/ArticulosSidebar';

type Props = {
  children: ReactNode;
};

/**
 * Estructura de la página de la bitácora: la lista de artículos al costado
 * y el contenido al lado, igual que en la sección de Exploraciones.
 */
export default function BitacoraLayout({children}: Props): ReactNode {
  return (
    <div className="row">
      <aside className="col col--3">
        <ArticulosSidebar />
      </aside>
      <div className="col col--9">{children}</div>
    </div>
  );
}
