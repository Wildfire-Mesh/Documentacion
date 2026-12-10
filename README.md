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
- **Hardware:** Nodos con chips nRF25 y ESP32 y módulos de radio LoRa.  
- [**Docusaurus:**](https://docusaurus.io) Generador de sitio estático.  
- **Markdown:** Fuente de documentación.  
- **Node.js:** Entornos de comunicación.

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

### Agregar un idioma

La arquitectura multilingüe ya está preparada, así que sumar un idioma no requiere rehacer el sitio:

1. Declarar el idioma en `docusaurus.config.ts`, dentro de `i18n.locales` e `i18n.localeConfigs`.
2. Generar los archivos de traducción de la interfaz:
   `pnpm docusaurus write-translations --locale <locale>`
3. Traducir a mano el contenido, que queda en:
   - interfaz: `i18n/<locale>/code.json` y `i18n/<locale>/docusaurus-theme-classic/`
   - páginas: `i18n/<locale>/docusaurus-plugin-content-pages/`
   - documentación: `i18n/<locale>/docusaurus-plugin-content-docs/`
   - bitácora: `i18n/<locale>/docusaurus-plugin-content-blog/`

Las traducciones son manuales: no hay traducción automática. El español es el idioma por defecto
(`defaultLocale: 'es'`) y el sitio se mantiene completo en español; el inglés se completa a medida.

### Si el servidor de desarrollo se cae con un error de rspack

Si `pnpm start` corta con un panic como `ModuleGraphModule ... not found`, la caché de compilación de
rspack quedó corrupta. Se resuelve limpiando esa caché:

```bash
pnpm start:clean
```

Ese script borra `node_modules/.cache` y `.docusaurus` antes de arrancar. Si el problema vuelve a aparecer
tras limpiar, se puede quitar `@docusaurus/faster` de las dependencias para volver al empaquetador
`webpack`, que es más lento pero más estable.
