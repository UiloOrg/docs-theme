import { defineDocsSiteConfig as defineBaseDocsSiteConfig } from '@uilo/config/docs-site';

import { linkPlugin } from './markdown-links.mjs';
import { tableComponentPlugin } from './markdown-table.mjs';

/**
 * 在共享 docs-site 工厂之上默认接入文档表格与语言前缀插件。
 *
 * @param {Parameters<typeof defineBaseDocsSiteConfig>[0]} options
 */
export const defineDocsSiteConfig = (options) => {
  const base = defineBaseDocsSiteConfig(options);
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
