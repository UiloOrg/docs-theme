export const DOCS_DEV_HOST_PLACEHOLDER = 'uilo-docs-dev.invalid';
export const DOCS_DEV_PORTS = new Set([6069, 5173, 5174, 5175, 5176]);
const DOCS_PROD_ORIGIN = 'https://uiloorg.github.io';
const DOCS_PROD_BASE_PORTS = {
  '/kit/': 6069,
  '/cli/': 5173,
  '/platform/': 5174,
  '/runtime/': 5175,
  '/uilo-stack/': 5176,
};

const formatHost = (hostname) =>
  hostname.includes(':') && !hostname.startsWith('[') ? `[${hostname}]` : hostname;

const prodDevPort = (pathname) =>
  Object.entries(DOCS_PROD_BASE_PORTS).find(
    ([base]) => pathname.startsWith(base) || pathname === base.slice(0, -1),
  )?.[1];

export const rewriteDocsDevHref = (href, hostname) => {
  if (!href || !hostname) return href;
  let url;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return href;
  const host = formatHost(hostname);
  if (url.origin === DOCS_PROD_ORIGIN) {
    const port = prodDevPort(url.pathname);
    if (!port) return href;
    return `http://${host}:${port}${url.pathname}${url.search}${url.hash}`;
  }
  if (url.hostname !== DOCS_DEV_HOST_PLACEHOLDER && !DOCS_DEV_PORTS.has(Number(url.port))) {
    return href;
  }
  const origin = `${url.protocol}//${host}${url.port ? `:${url.port}` : ''}`;
  return `${origin}${url.pathname}${url.search}${url.hash}`;
};

export const setupDocsDevLinkRewrite = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => undefined;
  let observer;

  const rewriteLinks = () => {
    const hostname = window.location.hostname;
    if (!hostname) return;
    for (const anchor of document.querySelectorAll('a[href]')) {
      const href = anchor.getAttribute('href');
      const next = rewriteDocsDevHref(href, hostname);
      if (next !== href) anchor.setAttribute('href', next);
    }
  };

  const handleClick = (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    const next = rewriteDocsDevHref(href, window.location.hostname);
    if (next !== href) anchor.setAttribute('href', next);
  };

  const start = () => {
    rewriteLinks();
    observer?.disconnect();
    observer = new MutationObserver(rewriteLinks);
    observer.observe(document.body ?? document.documentElement, {
      childList: true,
      subtree: true,
    });
    document.addEventListener('click', handleClick, true);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }

  return () => {
    observer?.disconnect();
    document.removeEventListener('click', handleClick, true);
  };
};
