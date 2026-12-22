import { isExternal, localeDir, stripLocale, withLocale } from './locale-path.mjs';

const isPageLocale = (relativePath = '') => localeDir(relativePath) === 'zh-CN';

const isLocaleLink = (href) => href.startsWith('/zh-CN/') || href === '/zh-CN';

const linkLocale = (href, lang) => {
  if (!href.startsWith('/')) return href;
  return lang === 'zh-CN' ? withLocale(href, lang) : stripLocale(href, lang);
};

const externalLinkAttrs = (token) => {
  token.attrSet('target', '_blank');
  const rel = token.attrGet('rel') ?? '';
  const values = new Set(rel.split(/\s+/).filter(Boolean));
  values.add('noopener');
  values.add('noreferrer');
  token.attrSet('rel', [...values].join(' '));
};

const rewriteLink = (token, lang) => {
  const href = token.attrGet('href');
  if (!href) return;
  if (isExternal(href)) {
    externalLinkAttrs(token);
    return;
  }
  token.attrSet('href', linkLocale(href, lang));
};

const walkLinks = (tokens, lang) => {
  for (const token of tokens ?? []) {
    if (token.type === 'link_open') rewriteLink(token, lang);
    else if (token.children) walkLinks(token.children, lang);
  }
};

export const linkPlugin = (md) => {
  md.core.ruler.push('uilo_docs_links', (state) => {
    const relativePath = state.env?.relativePath ?? '';
    const lang = isPageLocale(relativePath) ? 'zh-CN' : 'en-US';
    walkLinks(state.tokens, lang);
  });
};

export { isLocaleLink };
