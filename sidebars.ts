import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const sidebars: SidebarsConfig = {
  documentacionSidebar: [
    {
      type: 'doc',
      id: 'intro',
    },
    {
      type: 'link',
      href: '/recursos',
      label: 'Recursos y materiales',
    },
    {
      type: 'link',
      href: '/bitacora',
      label: 'Bitácora por temas',
    },
  ],
};

export default sidebars;
