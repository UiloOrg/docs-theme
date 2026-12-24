# 文档站主题 @uilo/docs-theme

[English](https://github.com/UiloOrg/docs-theme/blob/main/README.md) | 简体中文

提供共享 VitePress 主题、基础样式、表格组件与 Markdown 表格插件。

**何时使用**：创建或统一 Uilo 文档站的视觉、布局与通用文档组件时使用。

- 分类：文档工具链
- 起始版本：0.1.0
- 仓库：[UiloOrg/docs-theme](https://github.com/UiloOrg/docs-theme)
- 文档：[uiloorg.github.io/cli/zh-CN/packages/docs-theme](https://uiloorg.github.io/cli/zh-CN/packages/docs-theme)

## 安装

```bash
pnpm add @uilo/docs-theme
```

## 使用

站点配置只声明站点身份、导航与侧栏数据，不再手写 `base`、`locales`、Markdown 插件或主题组件注册：

```ts
import { defineDocsSiteConfig } from '@uilo/docs-theme/config';

export default defineDocsSiteConfig({
  siteId: 'cli',
  title: 'Uilo CLI',
  nav: { 'en-US': [], 'zh-CN': [] },
  sidebar: { 'en-US': {}, 'zh-CN': {} },
  themeConfig: {},
});
```

`.vitepress/theme/index.ts` 直接转发共享主题，无站点定制：

```ts
import SharedTheme from '@uilo/docs-theme/theme';

export default SharedTheme;
```

## 共享能力

- [`defineDocsSiteConfig`](https://uiloorg.github.io/cli/zh-CN/packages/config#definedocssiteconfig)：在 [`@uilo/config/docs-site`](https://uiloorg.github.io/cli/zh-CN/packages/config) 工厂之上默认接入表格与语言前缀插件，并注入站点定制 Logo / favicon。
- `docsSiteBrand` / `docsSiteLogoUrl`：统一风格的 root / cli / kit / runtime / platform 定制 Logo（浅色 / 深色）与 favicon；站点可用 `logo` / `favicon` 显式覆盖，无需各自维护 public 资源。
- 共享 Header 桌面与移动端布局、触屏导航、搜索入口和窄屏适配，站点不重复写导航栏覆写样式。
- 开发模式的生态系统链接按页面当前访问主机名重写（支持 `localhost`、局域网 IP 与 IPv6，无需重启服务）；`listed: false` 的未完成站点不进入站点切换器。
- `DocLink` / `TypeText`：外链文档引用与跨页类型链接。
- `DocTable` / `ContentTable`：统一表格基座（基于 `@uilo/kit-table` 的 `UTable`），单元格渲染、类型链接与窄屏适配一致。
- `FunctionTable` / `ValueTable` / `TypesTable` / `ClassTable` / `PropsTable`：基于 `DocTable` 的 API 表格。
- `DocCode`：Shiki 高亮代码块与复制按钮，主题常量来自 [`@uilo/config/docs-site/theme`](https://uiloorg.github.io/cli/zh-CN/packages/config)。
- `markdown-table` / `markdown-links` / `locale-path`：Markdown 表格组件化、站内语言前缀与外链安全属性。

## 边界

- 只放跨站点复用的通用组件、插件、工具与样式，不放组件演练场、画廊、报告等业务页面。
- 表格单元格来自仓库 Markdown 与类型声明，不接受用户输入。
- 中文与英文列名通过 VitePress 当前 locale 自动选择。
