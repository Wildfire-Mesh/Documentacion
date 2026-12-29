# Ñandé — sitio institucional

Este repositorio construye el sitio web de **Ñandé** (antes WildFire Mesh): la presentación institucional, la
documentación técnica y la bitácora del trabajo.

Somos una organización que busca brindar una alternativa de comunicación confiable en entornos donde las redes tradicionales suelen fallar, como zonas de cerros y montañas. Nuestro objetivo es que combatientes del fuego y equipos de rescate cuenten con un canal adicional de comunicación crítica para coordinarse y actuar de manera más segura y eficiente durante emergencias forestales.

## 🎯 Objetivo

Centralizar el conocimiento del proyecto en:

- Experimentos de comunicación.  
- Criterio de instalación de nodos.  
- Configuraciones recomendadas.  
- Lecciones aprendidas.  
- Guías operativas.  
- Traducciones al castellano.

## 🗂️ Estructura de la documentación

- Blogs: Relatos de nuestro proceso de aprendizaje, experiencias de campo, y encuentros con la comunidad.  
- Docs: Guías de contenido.

## 🛠️ Tecnologías y herramientas

- **Firmware:** Integración con el ecosistema [*MeshCore*](https://meshcore.co.uk) y [*Meshtastic*](https://meshtastic.org).  
- **Hardware:** Nodos con chips nRF52 y ESP32 y módulos de radio LoRa.
- [**Docusaurus:**](https://docusaurus.io) Generador de sitio estático.  
- **Markdown:** Fuente de documentación.  
- **Node.js:** Entorno de desarrollo y compilación.

## 👥 Equipo y colaboradores

- [**Acosta Cuestas, Pablo**](https://github.com/MrNetsky)  
- [**Las Peñas, Agus**](https://github.com/magush27)  
- [**Pace, Nicolas**](https://github.com/nicopace)

## 🛠️ Desarrollo local

Requisitos: **Node.js 18 o superior** y **pnpm**.

```bash
pnpm install     # instalar dependencias
pnpm start       # servidor de desarrollo en http://localhost:3000/Documentacion/
pnpm build       # generar el sitio estático en build/
pnpm serve       # servir el sitio generado
pnpm typecheck   # verificar los tipos
```

El sitio se publica en GitHub Pages a partir de la rama `main`. El flujo editorial es todo en Markdown:
las secciones institucionales son archivos `.mdx` en `src/pages/`, la documentación vive en `docs/` y la
bitácora en `blog/`. Las traducciones al inglés se mantienen en `i18n/en/`.

### Traducciones

El sitio tiene dos idiomas: el español, que es el de por defecto (`defaultLocale: 'es'`), y el inglés.
El selector del navbar (arriba a la derecha) salta de uno al otro conservando la página en la que se está.

**Todas las traducciones son manuales**: no hay traducción automática, y no hace falta ninguna. El
inglés se completa a medida y todo lo que todavía no está traducido cae al español.

#### Qué hay que tocar según dónde esté el texto

| Dónde está el texto | Archivo | Cómo se traduce |
| --- | --- | --- |
| Textos de la portada (hero, valores, "Por dónde empezar", cierre) | `src/data/portada.ts` | Cada texto es un objeto `{es, en}`: se agrega la versión en inglés al lado de la española y la página la elige sola según el idioma que se está viendo. |
| Página de Financiadores y apoyos | `src/data/financiadores.ts` | Igual que la portada: textos `{es, en}` por entrada. |
| Pie de página | `src/data/pie.ts` | Igual que las anteriores. |
| Secciones de una página escrita a mano | `src/pages/<seccion>.mdx` | Se copia el archivo a `i18n/en/docusaurus-plugin-content-pages/<seccion>.mdx` y se traduce el texto; el `title` y la `description` del frontmatter van traducidos también. |
| Exploraciones (artículos técnicos) | `docs/<articulo>.md` | Se copia a `i18n/en/docusaurus-plugin-content-docs/<articulo>.md` y se traduce. |
| Bitácora (artículos) | `blog/<articulo>.md` | Se copia a `i18n/en/docusaurus-plugin-content-blog/<articulo>.md` y se traduce. |
| Rótulos de la interfaz (navbar, pie del tema, textos internos) | `i18n/en/code.json`, `i18n/en/docusaurus-theme-classic/*.json` | Se editan a mano los valores `"message"`. |

#### Procedimiento para traducir una página

1. Copiar el archivo original a la carpeta del idioma en `i18n/en/`, manteniendo el nombre:
   `cp src/pages/proyecto.mdx i18n/en/docusaurus-plugin-content-pages/proyecto.mdx`
2. Traducir el cuerpo, los títulos y el `frontmatter` (`title` y `description`).
3. Si la página usa componentes con textos (`<Financiadores />`, por ejemplo), no hace falta tocar el
   componente: los textos van en `src/data/financiadores.ts` con su versión en inglés.
4. Regenerar y comprobar:
   ```bash
   pnpm build && pnpm serve
   ```
   Después abrir `http://localhost:3000/Documentacion/en/` y elegir la página desde el selector de idiomas.

#### Para sumar un idioma nuevo (por ejemplo, portugués)

1. Declararlo en `docusaurus.config.ts`, dentro de `i18n.locales` e `i18n.localeConfigs` (con `label`,
   `direction` y `htmlLang`).
2. Generar los archivos de la interfaz: `pnpm docusaurus write-translations --locale <locale>`.
3. Traducir a mano lo que hay listado en la tabla anterior, usando `i18n/<locale>/` en lugar de
   `i18n/en/`.

### Si el servidor de desarrollo se cae con un error de rspack

Si `pnpm start` corta con un panic como `ModuleGraphModule ... not found`, la caché de compilación de
rspack quedó corrupta. Se resuelve limpiando esa caché:

```bash
pnpm start:clean
```

Ese script borra `node_modules/.cache` y `.docusaurus` antes de arrancar. Si el problema vuelve a aparecer
tras limpiar, se puede quitar `@docusaurus/faster` de las dependencias para volver al empaquetador
`webpack`, que es más lento pero más estable.
