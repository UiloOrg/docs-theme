import assert from 'node:assert/strict';
import test from 'node:test';

import { tableComponentPlugin } from '../markdown-table.mjs';
import { linkInlineCodeTypes, typeTextParts } from '../theme/type-links.ts';

const token = (type, content = '') => ({ type, content, level: 1 });

function Token(type, tag, level) {
  this.type = type;
  this.tag = tag;
  this.level = level;
  this.content = '';
  this.block = false;
}

const renderTable = (headers, cells) => {
  const tokens = [
    token('table_open'),
    token('thead_open'),
    token('tr_open'),
    ...headers.flatMap((header) => [token('th_open'), token('inline', header), token('th_close')]),
    token('tr_close'),
    token('thead_close'),
    token('tbody_open'),
    token('tr_open'),
    ...cells.flatMap((cell) => [token('td_open'), token('inline', cell), token('td_close')]),
    token('tr_close'),
    token('tbody_close'),
    token('table_close'),
  ];
  let rule;
  const md = {
    core: { ruler: { push: (_name, fn) => (rule = fn) } },
    renderInline: (content) => content.replace(/`([^`]*)`/g, '<code>$1</code>'),
  };
  tableComponentPlugin(md);
  rule({ tokens, Token, env: {} });
  return tokens;
};

test('type text splits identifiers and links only known types', () => {
  assert.deepEqual(typeTextParts('Patch<T> | ArrayOp<T>', { Patch: '#type-Patch' }), [
    { text: 'Patch', href: '#type-Patch' },
    { text: '<' },
    { text: 'T' },
    { text: '> | ' },
    { text: 'ArrayOp' },
    { text: '<' },
    { text: 'T' },
    { text: '>' },
  ]);
  assert.deepEqual(typeTextParts('defineDocsConfig', { DocsConfig: '#type-DocsConfig' }), [
    { text: 'defineDocsConfig' },
  ]);
});

test('inline code type links are applied without touching surrounding HTML', () => {
  const html = '<strong>see</strong> <code>DocsConfig</code> and <code>DocsConfig[]</code>';
  assert.equal(
    linkInlineCodeTypes(html, { DocsConfig: '#type-DocsConfig' }),
    '<strong>see</strong> <code><a href="#type-DocsConfig" class="doc-link">DocsConfig</a></code> and <code><a href="#type-DocsConfig" class="doc-link">DocsConfig</a>[]</code>',
  );
  assert.equal(linkInlineCodeTypes('<code>x</code>', { X: 'a"b' }), '<code>x</code>');
  assert.equal(
    linkInlineCodeTypes('<code>X</code>', { X: 'a"b' }),
    '<code><a href="a&quot;b" class="doc-link">X</a></code>',
  );
});

test('markdown tables render through ContentTable with type links', () => {
  const tokens = renderTable(
    ['入口', '说明'],
    ['`@uilo/config`', '`DocsConfig`、`defineUiloConfig`'],
  );
  assert.equal(tokens.length, 1);
  assert.equal(tokens[0].type, 'html_block');
  assert.match(tokens[0].content, /^<ContentTable :headers='/);
  assert.match(tokens[0].content, /:type-links="typeLinks"/);
  assert.match(tokens[0].content, /DocsConfig/);
  assert.doesNotMatch(tokens[0].content, /\|/);
});
