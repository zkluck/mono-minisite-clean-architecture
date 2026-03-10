import { readPlayerSession } from "@/shared/auth/playerSession";
import { QueryMap } from "@/shared/config/query";

/**
 * Token 获取顺序：
 * 1. URL Query
 * 2. localStorage
 * 3. 历史平台 Cookie 解密
 */
export function getToken(
  query: QueryMap = {},
  options?: {
    cookieKey?: string;
    encodeKey?: string;
  }
): string {
  const localToken = window.localStorage.getItem("token") || "";

  if (query.token) {
    return query.token;
  }

  if (localToken) {
    return localToken;
  }

  const session = readPlayerSession(
    query,
    options?.cookieKey || "KKAU_INFO",
    options?.encodeKey || ""
  );

  return session?.token || "";
}
