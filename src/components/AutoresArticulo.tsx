import type {ReactNode} from 'react';
import clsx from 'clsx';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import BlogAuthor from '@theme/Blog/Components/Author';
import {autores} from '@site/src/data/autores';

import styles from './AutoresArticulo.module.css';

type AutorFrontMatter = {
  key?: string;
  name?: string;
  title?: string;
  url?: string;
  image_url?: string;
};

function claveUrl(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}

export default function AutoresArticulo(): ReactNode {
  const {frontMatter} = useDoc();
  const {withBaseUrl} = useBaseUrlUtils();
  const autoresFrontMatter = (frontMatter as {authors?: unknown}).authors;
  const entradas = Array.isArray(autoresFrontMatter)
    ? (autoresFrontMatter as AutorFrontMatter[])
    : [];

  if (entradas.length === 0) {
    return null;
  }

  return (
    <div className={clsx('row', styles.autores)}>
      {entradas.map((entrada, indice) => {
        const perfil = entrada.key ? autores[entrada.key] : undefined;
        const imageURL = entrada.image_url ?? perfil?.image_url;
        const autor = {
          key: entrada.key ?? null,
          name: entrada.name ?? perfil?.name ?? entrada.key,
          title: entrada.title ?? perfil?.title,
          url: entrada.url ?? perfil?.url,
          imageURL: imageURL
            ? imageURL.startsWith('http') || imageURL.startsWith('data:')
              ? imageURL
              : withBaseUrl(imageURL)
            : undefined,
          page:
            entrada.key && perfil?.page
              ? {permalink: withBaseUrl(`/blog/authors/${claveUrl(entrada.key)}`)}
              : null,
        };

        return (
          <div
            className={clsx('col col--6', styles.autor)}
            key={entrada.key ?? indice}>
            <BlogAuthor author={autor} />
          </div>
        );
      })}
    </div>
  );
}
