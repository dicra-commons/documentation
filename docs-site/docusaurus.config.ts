import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Two build targets, chosen by `npm run build:prod` and `npm run build:preprod`:
// the /docs path of the single domain, and the root of the pre-prod docs host.
const TARGETS = {
  prod: {url: 'https://dicra.nabard.org', baseUrl: '/docs/'},
  preprod: {url: 'https://docs.dicra-pre-prod.dev2prod.co', baseUrl: '/'},
};
const target = TARGETS[process.env.DOCS_TARGET as keyof typeof TARGETS] ?? TARGETS.prod;

const config: Config = {
  title: 'DiCRA Application Documentation',
  tagline: 'Data in Climate Resilient Agriculture (DiCRA)',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: target.url,
  baseUrl: target.baseUrl,

  // Blob/object storage serves objects literally (no /foo -> /foo/index.html
  // rewrite), so emit trailing-slash URLs that map directly to index.html files.
  trailingSlash: true,

  organizationName: 'dicra',
  projectName: 'documentation-dicra',

  onBrokenLinks: 'throw',
  clientModules: ['./src/clientModules/clearSharedTheme.js'],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/misteo-pvt-ltd/Dicra-documentation/edit/main/docs-site/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en'],
      },
    ],
  ],

  themeConfig: {
    image: 'img/dicra-social-card.png',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'DiCRA',
      logo: {
        alt: 'DiCRA / NABARD logo',
        src: 'img/img_2.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Docs',
        },
        {
          to: 'docs/what-is-dicra/overview',
          label: 'About DiCRA',
          position: 'left',
        },
        {
          type: 'search',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Overview',
              to: 'docs',
            },
            {
              label: 'What is DiCRA',
              to: 'docs/what-is-dicra/overview',
            },
          ],
        },
        {
          title: 'Guides',
          items: [
            {
              label: 'Core Themes',
              to: 'docs/core-themes/overview',
            },
            {
              label: 'User Guide',
              to: 'docs/user-guide/overview',
            },
            {
              label: 'Technology',
              to: 'docs/technology/overview',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Knowledge Hub',
              to: 'docs/knowledge-hub/overview',
            },
            {
              label: 'Contributions',
              to: 'docs/community-contributions/overview',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} DiCRA Nabard.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
