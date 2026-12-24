import DefaultTheme from 'vitepress/theme';

import ClassTable from './components/ClassTable.vue';
import ContentTable from './components/ContentTable.vue';
import DocCode from './components/DocCode.vue';
import DocLink from './components/DocLink.vue';
import DocTable from './components/DocTable.vue';
import FunctionTable from './components/FunctionTable.vue';
import PropsTable from './components/PropsTable.vue';
import TypeText from './components/TypeText.vue';
import TypesTable from './components/TypesTable.vue';
import ValueTable from './components/ValueTable.vue';
import { setupDocsDevLinkRewrite } from './dev-links.mjs';
import './style.css';

import type { App } from 'vue';

export {
  ClassTable,
  ContentTable,
  DocCode,
  DocLink,
  DocTable,
  FunctionTable,
  PropsTable,
  TypeText,
  TypesTable,
  ValueTable,
};

export const docsThemeComponents = {
  DocCode: DocCode,
  DocLink: DocLink,
  ContentTable: ContentTable,
  DocTable: DocTable,
  FunctionTable: FunctionTable,
  ValueTable: ValueTable,
  TypesTable: TypesTable,
  ClassTable: ClassTable,
  PropsTable: PropsTable,
  TypeText: TypeText,
};

export const registerDocsComponents = (app: App, skip: string[] = []) => {
  const globals = app.config.globalProperties as Record<string, unknown>;
  if (!('typeLinks' in globals)) globals.typeLinks = {};
  for (const [name, component] of Object.entries(docsThemeComponents)) {
    if (skip.includes(name)) continue;
    app.component(name, component);
  }
};

const theme = {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: App }) {
    registerDocsComponents(app);
    if (import.meta.env.DEV) setupDocsDevLinkRewrite();
  },
};

export default theme;
