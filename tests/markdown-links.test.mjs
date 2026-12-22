import assert from 'node:assert/strict';
import test from 'node:test';

import { linkPlugin } from '../markdown-links.mjs';
import { linkInlineCodeTypes } from '../theme/type-links.ts';

class Token {
  constructor(type, attrs = {}) {
    this.type = type;
    this.attrs = { ...attrs };
    this.children = null;
  }

  attrGet(name) {
    return this.attrs[name] ?? null;
  }

  attrSet(name, value) {
    this.attrs[name] = value;
  }
}

const render = (href, relativePath) => {
  const link = new Token('link_open', { href });
  const inline = new Token('inline');
  inline.children = [link];
  const tokens = [new Token('paragraph_open'), inline, new Token('paragraph_close')];
  let rule;
  const md = { core: { ruler: { push: (name, fn) => (rule = fn) } } };
  linkPlugin(md);
  rule({ tokens, env: { relativePath } });
  return link.attrs;
};

const ZH_GUIDE_USAGE = 'zh-CN/guide/usage.md';
const ZH_GUIDE_THEME = '/zh-CN/guide/theme';
const GUIDE_THEME = '/guide/theme';

test('Chinese pages localize internal links and assets stay untouched', () => {
  assert.equal(render(GUIDE_THEME, ZH_GUIDE_USAGE).href, ZH_GUIDE_THEME);
  assert.equal(
    render('/zh-CN/components/kit-i18n', 'zh-CN/guide/i18n.md').href,
    '/zh-CN/components/kit-i18n',
  );
  assert.equal(render('/screenshots/a.png', ZH_GUIDE_USAGE).href, '/screenshots/a.png');
  assert.equal(render('#section', ZH_GUIDE_USAGE).href, '#section');
});

test('English pages strip stray locale prefixes', () => {
  assert.equal(render(GUIDE_THEME, 'guide/usage.md').href, GUIDE_THEME);
  assert.equal(render(ZH_GUIDE_THEME, 'guide/usage.md').href, GUIDE_THEME);
});

test('external links get complete rel attributes', () => {
  const external = render('https://github.com/UiloOrg/kit', ZH_GUIDE_USAGE);
  assert.equal(external.target, '_blank');
  assert.equal(external.rel, 'noopener noreferrer');
  const link = new Token('link_open', { href: 'https://example.com', rel: 'nofollow' });
  const inline = new Token('inline');
  inline.children = [link];
  let rule;
  linkPlugin({ core: { ruler: { push: (name, fn) => (rule = fn) } } });
  rule({ tokens: [inline], env: { relativePath: ZH_GUIDE_USAGE } });
  assert.equal(link.attrs.rel, 'nofollow noopener noreferrer');
});

test('type links are not nested inside existing anchors', () => {
  const html = '<a href="/cli"><code>DocsConfig</code></a> <code>DocsConfig</code>';
  assert.equal(
    linkInlineCodeTypes(html, { DocsConfig: '#type-DocsConfig' }),
    '<a href="/cli"><code>DocsConfig</code></a> <code><a href="#type-DocsConfig" class="doc-link">DocsConfig</a></code>',
  );
});
