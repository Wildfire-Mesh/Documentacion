import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const EDIT_URL = 'https://github.com/MrNetsky/Documentacion/tree/main';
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
          // El índice de la sección abre la lista, pero no aparece como
          // opción elegible en la barra lateral.
          sidebarItemsGenerator: ({docs, defaultSidebarItemsGenerator, ...rest}) =>
            defaultSidebarItemsGenerator({
              ...rest,
              docs: docs.filter((doc) => doc.id !== 'index'),
            }),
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
        {to: '/recursos', label: 'Recursos', position: 'left'},
        {
          type: 'docSidebar',
          sidebarId: 'documentacionSidebar',
          label: 'Exploraciones',
          position: 'left',
        },
        {to: '/bitacora', label: 'Bitácora', position: 'left'},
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
      logo: {
        alt: 'Ñandé · el camino de regreso nos une',
        src: 'img/brand/logo-vertical-blanco.svg',
      },
      links: [
        {
          title: 'Ñandé',
          items: [
            {label: 'Proyecto', to: '/proyecto'},
            {label: 'Exploraciones', to: '/exploraciones'},
            {label: 'Bitácora', to: '/bitacora'},
            {label: 'Recursos', to: '/recursos'},
          ],
        },
        {
          title: 'Transparencia',
          items: [
            {label: 'Financiadores y apoyos', to: '/transparencia'},
            {label: 'Contacto y participación', to: '/participacion'},
          ],
        },
        {
          title: 'Comunidad',
          items: [
            {
              label: 'Correo',
              href: 'mailto:nandelatoficial@gmail.com',
            },
            {
              label: 'WhatsApp',
              href: 'https://chat.whatsapp.com/CUYPQRVMW489Nfr76FJgdf',
            },
            {label: 'GitHub', href: 'https://github.com/Wildfire-Mesh/Documentacion'},
            {
              label: 'Facebook',
              href: 'https://www.facebook.com/profile.php?id=61594265843058',
            },
            {label: 'X', href: 'https://x.com/nandelatok'},
            {
              label: 'Instagram',
              href: 'https://www.instagram.com/nandelatok/',
            },
            {label: 'TikTok', href: 'https://www.tiktok.com/@nandelatok'},
            {label: 'YouTube', href: 'https://www.youtube.com/@nandelat'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Ñandé · Wildfire Mesh.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
