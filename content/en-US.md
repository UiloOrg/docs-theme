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

- [`defineDocsSiteConfig`](/packages/config#definedocssiteconfig): wraps the [`@uilo/config/docs-site`](/packages/config) factory with default table and link plugins and injects site-specific logo / favicon assets.
- `docsSiteBrand` / `docsSiteLogoUrl`: unified-style light / dark logos and favicons for root / cli / kit / runtime / platform; sites can override `logo` / `favicon` and do not need to maintain public assets themselves.
- Shared desktop and mobile header layout, touch navigation, search entry and narrow-screen adaptations; sites do not duplicate navbar overrides.
- In dev, ecosystem links are rewritten to the browser's current hostname (supports `localhost`, LAN IPs and IPv6 without restarting the server); unfinished sites with `listed: false` are omitted from the site switcher.
- `DocLink` / `TypeText`: external documentation references and cross-page type links.
- `DocTable` / `ContentTable`: shared table foundation on `@uilo/kit-table` `UTable` with consistent cells, type links and narrow-screen behavior.
- `FunctionTable` / `ValueTable` / `TypesTable` / `ClassTable` / `PropsTable`: API tables rendered through `DocTable`.
- `DocCode`: Shiki-highlighted code block with copy button; theme constants come from [`@uilo/config/docs-site/theme`](/packages/config).
- `markdown-table` / `markdown-links` / `locale-path`: table components, locale prefixes and external link safety.

## Boundaries

- Only shared components, plugins, helpers and styles; no playground, gallery or report business pages.
- Table cells come from repository Markdown and type declarations, never user input.
- Column labels follow the current VitePress locale.
