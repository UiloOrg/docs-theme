import assert from 'node:assert/strict';
import test from 'node:test';

import { DOCS_DEV_HOST_PLACEHOLDER, rewriteDocsDevHref } from '../theme/dev-links.mjs';

test('rewrites dev docs links to the current browser hostname', () => {
  const lanHost = '192.168.1.20';
  assert.equal(
    rewriteDocsDevHref('http://127.0.0.1:6069/kit/', '10.0.0.8'),
    'http://10.0.0.8:6069/kit/',
  );
  assert.equal(
    rewriteDocsDevHref('http://localhost:5173/cli/zh-CN/guide?tab=1#top', lanHost),
    `http://${lanHost}:5173/cli/zh-CN/guide?tab=1#top`,
  );
  assert.equal(
    rewriteDocsDevHref(`http://${DOCS_DEV_HOST_PLACEHOLDER}:5176/uilo-stack/`, lanHost),
    `http://${lanHost}:5176/uilo-stack/`,
  );
  assert.equal(
    rewriteDocsDevHref('http://10.174.38.188:5175/runtime/', '192.168.64.1'),
    'http://192.168.64.1:5175/runtime/',
  );
  assert.equal(
    rewriteDocsDevHref('http://127.0.0.1:6069/kit/', '::1'),
    'http://[::1]:6069/kit/',
  );
});

test('rewrites production docs site links to the local dev ports', () => {
  assert.equal(
    rewriteDocsDevHref('https://uiloorg.github.io/kit/', '10.0.0.8'),
    'http://10.0.0.8:6069/kit/',
  );
  assert.equal(
    rewriteDocsDevHref('https://uiloorg.github.io/cli/zh-CN/guide/?tab=1#top', '10.0.0.8'),
    'http://10.0.0.8:5173/cli/zh-CN/guide/?tab=1#top',
  );
  assert.equal(
    rewriteDocsDevHref('https://uiloorg.github.io/uilo-stack/', '10.0.0.8'),
    'http://10.0.0.8:5176/uilo-stack/',
  );
  assert.equal(
    rewriteDocsDevHref('https://uiloorg.github.io/other/', '10.0.0.8'),
    'https://uiloorg.github.io/other/',
  );
});

test('leaves non-dev and invalid links untouched', () => {
  assert.equal(
    rewriteDocsDevHref('https://example.com/kit/', '10.0.0.8'),
    'https://example.com/kit/',
  );
  assert.equal(
    rewriteDocsDevHref('http://127.0.0.1:8080/api/', '10.0.0.8'),
    'http://127.0.0.1:8080/api/',
  );
  assert.equal(rewriteDocsDevHref('not a url', '10.0.0.8'), 'not a url');
  assert.equal(rewriteDocsDevHref('http://127.0.0.1:6069/kit/', ''), 'http://127.0.0.1:6069/kit/');
});
