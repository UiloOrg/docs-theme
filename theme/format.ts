/** 表格与 API 描述来自 TSDoc，展示前移除行内代码标记。 */
export const plainText = (value = ''): string => value.replace(/`/g, '');
