import type {ReactNode} from 'react';
import clsx from 'clsx';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';
import MDXContent from '@theme/MDXContent';
import AutoresArticulo from '@site/src/components/AutoresArticulo';

/**
 * Título sintético cuando el artículo no trae un h1 propio en el contenido.
 * Es el mismo criterio del componente original de Docusaurus.
 */
function useSyntheticTitle() {
  const {metadata, frontMatter, contentTitle} = useDoc();
  const shouldRender =
    !frontMatter.hide_title && typeof contentTitle === 'undefined';
  if (!shouldRender) {
    return null;
  }
  return metadata.title;
}

export default function DocItemContent({children}: {children: ReactNode}): ReactNode {
  const syntheticTitle = useSyntheticTitle();
  return (
    <div className={clsx('theme-doc-markdown', 'markdown')}>
      {syntheticTitle && (
        <header>
          <Heading as="h1">{syntheticTitle}</Heading>
        </header>
      )}
      <AutoresArticulo />
      <MDXContent>{children}</MDXContent>
    </div>
  );
}
