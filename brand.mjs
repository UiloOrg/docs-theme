const BRAND_IDS = new Set(['root', 'cli', 'kit', 'runtime', 'platform']);

const COLORS = {
  light: { stroke: '#5763c4', glyph: '#18181b', faviconBg: '#5763c4', faviconFg: '#ffffff' },
  dark: { stroke: '#90a0f9', glyph: '#f4f4f5', faviconBg: '#4f59b8', faviconFg: '#ffffff' },
};

const path = (stroke) =>
  `<path d="M7.5 5v14a7 7 0 0 0 7 7h3a7 7 0 0 0 7-7V5" fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

const glyph = (siteId, color) => {
  if (siteId === 'cli') {
    return `<path d="M12.7 9.7 15.6 12.3 12.7 14.9M16.8 14.9h3" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (siteId === 'kit') {
    return `<rect x="13" y="8.5" width="6" height="6" rx="1.75" fill="${color}"/>`;
  }
  if (siteId === 'runtime') {
    return `<path d="M14.2 8.9 18.8 11.5 14.2 14.1Z" fill="${color}"/>`;
  }
  if (siteId === 'platform') {
    return `<path d="M12.4 10.1h7.2M12.4 13h4.4" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`;
  }
  return `<circle cx="16" cy="11.5" r="2.75" fill="${color}"/>`;
};

const normalizeSiteId = (siteId) => (BRAND_IDS.has(siteId) ? siteId : 'root');

const logoSvg = (siteId, mode) => {
  const colors = COLORS[mode] ?? COLORS.light;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-hidden="true" focusable="false">${path(colors.stroke)}${glyph(siteId, colors.glyph)}</svg>`;
};

const faviconSvg = (siteId) => {
  const colors = COLORS.light;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${colors.faviconBg}"/>${path(colors.faviconFg)}${glyph(siteId, colors.faviconFg)}</svg>`;
};

const dataUri = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

/**
 * 统一品牌风格下各站点的定制 Logo 与 favicon。
 * @en Site-specific logo and favicon in the shared brand style.
 * @param siteId 文档站标识。 @paramEn siteId Docs site identifier.
 * @param title Logo 替代文本。 @paramEn title Logo alt text.
 */
export const docsSiteBrand = (siteId, title = '') => {
  const normalized = normalizeSiteId(siteId);
  return {
    logo: {
      light: dataUri(logoSvg(normalized, 'light')),
      dark: dataUri(logoSvg(normalized, 'dark')),
      alt: title || normalized,
    },
    favicon: dataUri(faviconSvg(normalized)),
  };
};

/**
 * 返回指定站点与模式的 Logo 地址。
 * @en Return the logo URL for a site and color mode.
 * @param siteId 文档站标识。 @paramEn siteId Docs site identifier.
 * @param mode 颜色模式。 @paramEn mode Color mode.
 */
export const docsSiteLogoUrl = (siteId, mode = 'light') =>
  docsSiteBrand(siteId).logo[mode === 'dark' ? 'dark' : 'light'];
