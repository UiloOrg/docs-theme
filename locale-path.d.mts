export declare const withLocale: (path: string, lang: string) => string;
export declare const useLocalePath: (lang: string) => (path: string) => string;
export declare const isExternal: (href: string) => boolean;
export declare const stripLocale: (href: string, lang: string) => string;
export declare const localeDir: (lang: string) => '' | 'zh-CN';
