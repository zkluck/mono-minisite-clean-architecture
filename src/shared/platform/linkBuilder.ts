/**
 * 平台统一用 JSON 字符串透传链接参数。
 */
export function buildPlatformPayload(payload: Record<string, unknown>) {
  return JSON.stringify(payload);
}

