import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'index',
    {
      type: 'doc',
      label: 'What is DiCRA',
      id: 'what-is-dicra/overview',
    },
    {
      type: 'doc',
      label: 'Core Themes',
      id: 'core-themes/overview',
    },
    {
      type: 'category',
      label: 'User Guide',
      link: {type: 'doc', id: 'user-guide/overview'},
      items: [
        'user-guide/geospatial',
        'user-guide/livestock',
        'user-guide/weather',
        {
          type: 'doc',
          label: 'Yield Estimation',
          id: 'user-guide/yield-estimation',
        },
        {
          type: 'doc',
          label: 'Climate Dashboard',
          id: 'user-guide/climate-dashboard',
        },
        {
          type: 'doc',
          label: 'PLP',
          id: 'user-guide/plp',
        },
        {
          type: 'doc',
          label: 'STAC',
          id: 'user-guide/stac',
        },
      ],
    },
    {
      type: 'category',
      label: 'Technology',
      link: {type: 'doc', id: 'technology/overview'},
      items: [
        'technology/tech-stack-and-architecture',
        'technology/notebook-access',
        'technology/api-documentation',
        'technology/datasets-used',
        'technology/methodology',
        'technology/installation-guide',
      ],
    },
    {
      type: 'category',
      label: 'Knowledge Hub',
      link: {type: 'doc', id: 'knowledge-hub/overview'},
      items: ['knowledge-hub/overview'],
    },
    {
      type: 'category',
      label: 'Community Contributions',
      link: {type: 'doc', id: 'community-contributions/overview'},
      items: ['community-contributions/overview'],
    },
    {
      type: 'doc',
      label: 'Testing & Troubleshooting',
      id: 'troubleshooting/overview',
    },
    {
      type: 'category',
      label: 'Roadmap',
      link: {type: 'doc', id: 'roadmap/overview'},
      items: ['roadmap/overview'],
    },
    {
      type: 'category',
      label: 'Open Source Standards',
      link: {type: 'doc', id: 'open-source-standards/overview'},
      items: [
        'open-source-standards/alignment-with-digital-public-goods-principles',
        'open-source-standards/terms-and-conditions',
        'open-source-standards/intellectual-property',
        'open-source-standards/privacy-policy',
      ],
    },
  ],
};

export default sidebars;
