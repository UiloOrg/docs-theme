import assert from 'node:assert/strict';
import test from 'node:test';

import { docsSiteBrand, docsSiteLogoUrl } from '../brand.mjs';
import { defineDocsSiteConfig } from '../config.mjs';

const SITE_IDS = ['root', 'cli', 'kit', 'runtime', 'platform'];

test('every site has a distinct unified-style logo and favicon', () => {
  const lightLogos = new Set();
  for (const siteId of SITE_IDS) {
    const brand = docsSiteBrand(siteId, 'Title');
    assert.match(brand.logo.light, /^data:image\/svg\+xml/);
    assert.match(brand.logo.dark, /^data:image\/svg\+xml/);
    assert.notEqual(brand.logo.light, brand.logo.dark);
    assert.equal(brand.logo.alt, 'Title');
    assert.match(brand.favicon, /^data:image\/svg\+xml/);
    lightLogos.add(brand.logo.light);
    assert.equal(docsSiteLogoUrl(siteId), brand.logo.light);
    assert.equal(docsSiteLogoUrl(siteId, 'dark'), brand.logo.dark);
  }
  assert.equal(lightLogos.size, SITE_IDS.length);
});

test('unknown site ids fall back to the root brand', () => {
  const root = docsSiteBrand('root');
  const fallback = docsSiteBrand('unknown');
  assert.equal(fallback.logo.light, root.logo.light);
  assert.equal(fallback.favicon, root.favicon);
});

test('defineDocsSiteConfig injects brand assets and honors explicit overrides', () => {
  const config = defineDocsSiteConfig({ siteId: 'kit', title: 'Uilo Kit' });
  const logo = config.themeConfig.logo;
  assert.equal(logo.alt, 'Uilo Kit');
  assert.equal(logo.light, docsSiteBrand('kit', 'Uilo Kit').logo.light);
  const favicon = config.head.find((item) => item[0] === 'link' && item[1].rel === 'icon');
  assert.match(favicon[1].href, /^data:image\/svg\+xml/);

  const override = defineDocsSiteConfig({
    siteId: 'cli',
    title: 'Uilo CLI',
    logo: { light: '/custom.svg', dark: '/custom-dark.svg', alt: 'Custom' },
    favicon: 'custom.ico',
  });
  assert.deepEqual(override.themeConfig.logo, {
    light: '/custom.svg',
    dark: '/custom-dark.svg',
    alt: 'Custom',
  });
  const overrideFavicon = override.head.find(
    (item) => item[0] === 'link' && item[1].rel === 'icon',
  );
  assert.equal(overrideFavicon[1].href, '/cli/custom.ico');
});
