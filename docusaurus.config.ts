import {themes as prismThemes} from 'prism-react-renderer';
import {pieComunidad, pieCopyright, pieSecciones} from './src/data/pie';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const EDIT_URL = 'https://github.com/Wildfire-Mesh/Documentacion/edit/main';
const ORGANIZATION_URL = 'https://github.com/Wildfire-Mesh';

const config: Config = {
  title: 'ñandé',
  tagline: 'el camino de regreso nos une',
  favicon: 'img/brand/favicon.png',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  markdown: {
    mdx1Compat: {
      admonitions: true,
    },
  },

  // Set the production url of your site here
  url: 'https://wildfire-mesh.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/Documentacion/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'wildfire-mesh', // Usually your GitHub org/user name.
  projectName: 'Documentacion', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    localeConfigs: {
      es: {
        label: 'Español',
        direction: 'ltr',
        htmlLang: 'es',
      },
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/exploraciones',
          sidebarPath: './sidebars.ts',
          editUrl: EDIT_URL,
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: {
          showReadingTime: true,
          blogSidebarCount: 'ALL',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: EDIT_URL,
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/components.css'],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Tarjeta para compartir en redes
    image: 'img/brand/social-card-nande.png',
    navbar: {
      title: 'ñandé',
      logo: {
        alt: 'Logo Ñandé',
        src: 'img/brand/logo-simbolo-color.svg',
      },
      items: [
        {to: '/proyecto', label: 'Proyecto', position: 'left'},
        {
          type: 'dropdown',
          label: 'Recursos',
          to: '/recursos',
          position: 'left',
          items: [
            {to: '/exploraciones/', label: 'Exploraciones'},
            {to: '/bitacora', label: 'Bitácora'},
          ],
        },
        {
          to: '/transparencia',
          label: 'Financiadores y apoyos',
          position: 'left',
        },
        {
          href: ORGANIZATION_URL,
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Secciones',
          items: pieSecciones.map((seccion) => ({
            label: seccion.texto.es,
            to: seccion.to,
          })),
        },
        {
          title: 'Comunidad',
          items: pieComunidad.map((item) => ({
            label: item.texto.es,
            href: item.href,
          })),
        },
      ],
      copyright: pieCopyright,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
