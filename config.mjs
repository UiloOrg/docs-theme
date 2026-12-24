import { defineDocsSiteConfig as defineBaseDocsSiteConfig } from '@uilo/config/docs-site';

import { docsSiteBrand } from './brand.mjs';
import { linkPlugin } from './markdown-links.mjs';
import { tableComponentPlugin } from './markdown-table.mjs';

/**
 * 在共享 docs-site 工厂之上默认接入文档表格、语言前缀插件与站点定制品牌资源。
 *
 * @param {Parameters<typeof defineBaseDocsSiteConfig>[0]} options
 */
export const defineDocsSiteConfig = (options) => {
  const brand = docsSiteBrand(options.siteId, options.title);
  const base = defineBaseDocsSiteConfig({
    ...options,
    logo: options.logo ?? brand.logo,
    favicon: options.favicon ?? brand.favicon,
  });
  const overrides = options.markdown ?? {};
  const userConfig = overrides.config;
  return {
    ...base,
    markdown: {
      ...base.markdown,
      ...overrides,
      config: (md) => {
        tableComponentPlugin(md);
        linkPlugin(md);
        userConfig?.(md);
      },
    },
  };
};
