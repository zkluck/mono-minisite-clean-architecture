/**
 * 清洗 HTML 文本。
 */
export function formatText(text: string) {
  return text ? text.replace(/<[^>]*>/g, "\n") : "";
}

export function formatAltTitle(name: string, remark: string) {
  return remark ? formatText(remark) : name;
}

