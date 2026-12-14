#!/usr/bin/env node
/**
 * Genera src/data/articulos.ts con los artículos de la bitácora a partir del
 * frontmatter de blog/*.md, para que la barra lateral de /bitacora no se
 * desincronice del blog. Se ejecuta antes de cada build y al arrancar el
 * servidor de desarrollo.
 */
import {readdirSync, readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const carpetaBlog = join(raiz, 'blog');

function valor(frontmatter, clave) {
  const linea = frontmatter.match(new RegExp(`^${clave}:\\s*(.*)$`, 'm'));
  if (!linea) {
    return undefined;
  }
  return linea[1].trim().replace(/^['"]|['"]$/g, '');
}

function bloqueTags(frontmatter) {
  const linea = frontmatter.match(/^tags:\s*(.*)$/m);
  if (!linea) {
    return [];
  }
  if (linea[1].trim().startsWith('[')) {
    return linea[1]
      .replace(/^\[|\]$/g, '')
      .split(',')
      .map((t) => t.trim().replace(/^['"]|['"]$/g, ''))
      .filter(Boolean);
  }
  const resto = frontmatter.slice(frontmatter.indexOf(linea[0]) + linea[0].length);
  return [...resto.matchAll(/^\s+-\s+(.+?)\s*$/gm)].map((m) => m[1].replace(/^['"]|['"]$/g, ''));
}

const articulos = readdirSync(carpetaBlog)
  .filter((archivo) => archivo.endsWith('.md'))
  .map((archivo) => {
    const texto = readFileSync(join(carpetaBlog, archivo), 'utf8');
    const [, frontmatter = ''] = texto.split(/^---$/m);
    return {
      slug: valor(frontmatter, 'slug') ?? archivo.replace(/\.md$/, ''),
      titulo: valor(frontmatter, 'title') ?? archivo,
      etiqueta: valor(frontmatter, 'sidebar_label') ?? valor(frontmatter, 'title') ?? archivo,
      fecha: valor(frontmatter, 'date') ?? '',
      tags: bloqueTags(frontmatter),
    };
  })
  .filter((articulo) => articulo.fecha)
  .sort((a, b) => (a.fecha < b.fecha ? 1 : -1));

const salida = `// Generado por scripts/sync-articulos.mjs — no editar a mano.
export type Articulo = {
  slug: string;
  titulo: string;
  etiqueta: string;
  fecha: string;
  tags: string[];
};

export const articulos: Articulo[] = ${JSON.stringify(articulos, null, 2)};
`;

mkdirSync(join(raiz, 'src/data'), {recursive: true});
writeFileSync(join(raiz, 'src/data/articulos.ts'), salida);
console.log(`articulos: ${articulos.length} artículos sincronizados`);
