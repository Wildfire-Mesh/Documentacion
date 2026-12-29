import type {ReactNode} from 'react';
import {articulos} from '@site/src/data/articulos';
import ListaSidebar from '@site/src/components/ListaSidebar';

/** Columna lateral de la sección Bitácora: los artículos y sus fechas. */
export default function ArticulosSidebar(): ReactNode {
  return (
    <ListaSidebar
      titulo="Artículos"
      items={articulos.map((articulo) => ({
        etiqueta: articulo.etiqueta,
        fecha: articulo.fecha,
        href: `/blog/${articulo.slug}`,
      }))}
    />
  );
}
