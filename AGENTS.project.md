# @uilo/docs-theme — 子项目规则

> 本文件只写本仓差异与强制红线，不复制通用规则。

## 差异

- 定位：共享 VitePress 主题、通用文档组件、Markdown 插件与基础样式。
- 命令：`pnpm install`、`pnpm test`、`pnpm lint`、`pnpm format:check`、`pnpm test:rules`、`pnpm ci`

## 强制红线

- 通用主题组件与插件只维护本仓，站点与 kit 不复制副本。
- 站点内链接与语言前缀统一经共享插件处理，不硬编码语言前缀。
- 只依赖具体 kit 子包，不依赖聚合 `@uilo/kit`。
