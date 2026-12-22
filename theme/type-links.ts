export interface TypeTextPart {
  text: string;
  href?: string;
}

const IDENTIFIER = /\b([A-Z][A-Za-z0-9_]*)\b/g;

const escapeAttribute = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const typeTextParts = (text = '', links: Record<string, string> = {}): TypeTextPart[] =>
  text
    .split(IDENTIFIER)
    .filter(Boolean)
    .map((part) => {
      const href = links[part];
      return href ? { text: part, href } : { text: part };
    });

const insideAnchor = (html: string, offset: number): boolean => {
  const prefix = html.slice(0, offset);
  const lastOpen = prefix.lastIndexOf('<a ');
  const lastClose = prefix.lastIndexOf('</a>');
  return lastOpen > lastClose;
};

export const linkInlineCodeTypes = (html = '', links: Record<string, string> = {}): string => {
  if (!html || Object.keys(links).length === 0) return html;
  return html.replace(/<code>([\s\S]*?)<\/code>/g, (match, inner: string, offset: number) => {
    if (insideAnchor(html, offset)) return match;
    const linked = inner
      .split(IDENTIFIER)
      .filter(Boolean)
      .map((part) => {
        const href = links[part];
        return href ? `<a href="${escapeAttribute(href)}" class="doc-link">${part}</a>` : part;
      })
      .join('');
    return `<code>${linked}</code>`;
  });
};
