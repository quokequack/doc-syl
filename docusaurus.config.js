// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';
import baseUrl from './scripts/site-base-url.cjs';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Syl',
  tagline: 'Planejamento, implementação e revisão no terminal.',
  favicon: 'img/syl-mark.svg',
  url: 'https://quokequack.github.io',
  baseUrl,
  organizationName: 'quokequack',
  projectName: 'doc-syl',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR', 'en'],
    localeConfigs: {
      'pt-BR': {label: 'Português (Brasil)'},
      en: {label: 'English'},
    },
  },
  scripts: [{src: `${baseUrl}locale-preference.js`, defer: true}],
  markdown: {mermaid: true, hooks: {onBrokenMarkdownLinks: 'throw'}},
  themes: ['@docusaurus/theme-mermaid'],
  presets: [
    ['classic', {
      docs: {
        sidebarPath: './sidebars.js',
        editUrl: 'https://github.com/quokequack/doc-syl/tree/main/',
        editLocalizedFiles: true,
      },
      blog: {
        blogTitle: 'Novidades da documentação',
        blogDescription: 'Atualizações dos guias e referências da Syl em português.',
        showReadingTime: true,
        editUrl: 'https://github.com/quokequack/doc-syl/tree/main/',
        editLocalizedFiles: true,
        feedOptions: {type: ['rss', 'atom'], xslt: true},
        onInlineTags: 'throw',
        onInlineAuthors: 'throw',
        onUntruncatedBlogPosts: 'throw',
      },
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  themeConfig: {
    image: 'img/syl-social.svg',
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
    navbar: {
      title: 'Syl',
      logo: {alt: 'Syl — esfera de luz azul e branca', src: 'img/syl-mark.svg'},
      items: [
        {type: 'docSidebar', sidebarId: 'tutorialSidebar', position: 'left', label: 'Documentação'},
        {to: '/blog', label: 'Novidades', position: 'left'},
        {to: '/sobre', label: 'Sobre', position: 'left'},
        {type: 'localeDropdown', position: 'right', queryString: '?setLocale=1'},
        {href: 'https://github.com/igorrochap/syl', label: 'GitHub da Syl', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {title: 'Aprender', items: [
          {label: 'Instalação', to: '/docs/guia-do-usuario/instalacao'},
          {label: 'Primeiros passos', to: '/docs/guia-do-usuario/primeiros-passos'},
        ]},
        {title: 'Consultar', items: [
          {label: 'Arquitetura', to: '/docs/arquitetura/visao-geral'},
          {label: 'Comandos', to: '/docs/guia-do-usuario/comandos'},
        ]},
        {title: 'Projeto', items: [
          {label: 'Código da Syl', href: 'https://github.com/igorrochap/syl'},
          {label: 'Código da documentação', href: 'https://github.com/quokequack/doc-syl'},
        ]},
      ],
      copyright: `© ${new Date().getFullYear()} Maria Luisa Alaquoke &amp; Igor Rocha Pereira · IFAL · Docusaurus`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'powershell', 'toml', 'go'],
    },
  },
};

export default config;
