import type {ReactNode} from 'react';
import {exploraciones} from '@site/src/data/exploraciones';
import ListaSidebar from '@site/src/components/ListaSidebar';

/** Columna lateral de la sección Exploraciones: las exploraciones y sus fechas. */
export default function ExploracionesSidebar(): ReactNode {
  return (
    <ListaSidebar
      titulo="Exploraciones"
      items={exploraciones.map((exploracion) => ({
        etiqueta: exploracion.etiqueta,
        fecha: exploracion.fecha,
        href: `/exploraciones/${exploracion.slug}`,
      }))}
    />
  );
}
