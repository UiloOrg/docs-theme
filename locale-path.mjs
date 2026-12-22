const LOCALE_PREFIX = '/zh-CN';
const LOCALE_DIR = /^zh-CN(\/|$)/;

const isLocalizablePath = (href) => {
  if (!href.startsWith('/') || href.startsWith('//')) return false;
  if (href.startsWith(`${LOCALE_PREFIX}/`) || href === LOCALE_PREFIX) return false;
  const path = href.split(/[?#]/, 1)[0];
  const last = path.split('/').pop() ?? '';
  return !last.includes('.');
};

export const withLocale = (path, lang) =>
  lang === 'zh-CN' && isLocalizablePath(path) ? `${LOCALE_PREFIX}${path}` : path;

export const useLocalePath = (lang) => (path) => withLocale(path, lang);

export const isExternal = (href) => /^https?:\/\//.test(href);

export const stripLocale = (href, lang) => {
  if (lang !== 'en-US') return href;
  if (href === LOCALE_PREFIX) return '/';
  return href.startsWith(`${LOCALE_PREFIX}/`) ? href.slice(LOCALE_PREFIX.length) || '/' : href;
};

export const localeDir = (lang) => (LOCALE_DIR.test(lang) ? 'zh-CN' : '');
