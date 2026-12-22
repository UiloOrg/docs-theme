import { defineUiloConfig } from '@uilo/config/docs';
import { cli } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: cli,
  docs: {
    package: {
      title: { 'zh-CN': '文档站主题', 'en-US': 'Docs Theme' },
      summary: {
        'zh-CN': '提供共享 VitePress 主题、基础样式、表格组件与 Markdown 表格插件。',
        'en-US':
          'Shared VitePress theme with base styles, table components and the Markdown table plugin.',
      },
      whenToUse: {
        'zh-CN': '创建或统一 Uilo 文档站的视觉、布局与通用文档组件时使用。',
        'en-US':
          'Use when creating or aligning the look, layout and shared components of Uilo docs sites.',
      },
      kind: 'library',
      name: '@uilo/docs-theme',
      slug: 'docs-theme',
      siteId: 'cli',
      sitePath: 'packages/docs-theme',
      category: { 'zh-CN': '文档工具链', 'en-US': 'Docs Toolchain' },
      since: '0.1.0',
    },
  },
});
