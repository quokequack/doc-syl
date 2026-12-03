import config from './docusaurus.config.js';

const {navbar} = config.themeConfig;

export default {
  ...config,
  scripts: [],
  themeConfig: {
    ...config.themeConfig,
    navbar: {
      ...navbar,
      items: navbar.items.filter(({type}) => type !== 'localeDropdown'),
    },
  },
};
