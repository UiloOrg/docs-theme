Shared VitePress theme for Uilo documentation sites: unified tables and API components, code blocks, link/locale prefix plugins, type links and base styles, reused by cli / runtime / platform / kit / root sites.

## Usage

Site config only declares site identity, navigation and sidebar data; no handwritten `base`, `locales`, Markdown plugins or theme component registration:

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

`.vitepress/theme/index.ts` forwards the shared theme with no site customization:

```ts
import SharedTheme from '@uilo/docs-theme/theme';

export default SharedTheme;
```

## Shared capabilities

- [`defineDocsSiteConfig`](/packages/config#definedocssiteconfig): wraps the [`@uilo/config/docs-site`](/packages/config) factory with default table and link plugins.
- `DocLink` / `TypeText`: external documentation references and cross-page type links.
- `DocTable` / `ContentTable`: shared table foundation on `@uilo/kit-table` `UTable` with consistent cells, type links and narrow-screen behavior.
- `FunctionTable` / `ValueTable` / `TypesTable` / `ClassTable` / `PropsTable`: API tables rendered through `DocTable`.
- `DocCode`: Shiki-highlighted code block with copy button; theme constants come from [`@uilo/config/docs-site/theme`](/packages/config).
- `markdown-table` / `markdown-links` / `locale-path`: table components, locale prefixes and external link safety.

## Boundaries

- Only shared components, plugins, helpers and styles; no playground, gallery or report business pages.
- Table cells come from repository Markdown and type declarations, never user input.
- Column labels follow the current VitePress locale.
