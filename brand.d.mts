import type { DocSiteId } from '@uilo/config/docs-site';

export interface DocsSiteBrandLogo {
  /** 浅色模式 Logo 地址。 */
  light: string;
  /** 深色模式 Logo 地址。 */
  dark: string;
  /** Logo 替代文本。 */
  alt: string;
}

export interface DocsSiteBrand {
  /** 主题配置使用的 Logo 对象。 */
  logo: DocsSiteBrandLogo;
  /** favicon 地址。 */
  favicon: string;
}

/**
 * 获取指定站点的统一风格定制品牌资源。
 * @en Get site-specific brand assets in the shared style.
 * @param siteId 文档站标识。 @paramEn siteId Docs site identifier.
 * @param title Logo 替代文本。 @paramEn title Logo alt text.
 */
export declare const docsSiteBrand: (siteId: DocSiteId | string, title?: string) => DocsSiteBrand;

/**
 * 返回指定站点与颜色模式的 Logo 地址。
 * @en Return the logo URL for a site and color mode.
 * @param siteId 文档站标识。 @paramEn siteId Docs site identifier.
 * @param mode 颜色模式。 @paramEn mode Color mode.
 */
export declare const docsSiteLogoUrl: (
  siteId: DocSiteId | string,
  mode?: 'light' | 'dark',
) => string;
