import Cookies from "js-cookie";
import { Crypto } from "@/shared/auth/crypto";
import { QueryMap } from "@/shared/config/query";

export interface PlayerSession {
  playerId: string;
  token: string;
  name: string;
}

/**
 * 兼容旧活动通过 Cookie 保存的登录态格式：playerId|token|name
 */
export function readPlayerSession(
  query: QueryMap,
  cookieKey: string,
  encodeKey: string
): PlayerSession | null {
  if (query.token) {
    return {
      playerId: query.playerId || "",
      token: query.token,
      name: query.name || "",
    };
  }

  const cookieValue = Cookies.get(cookieKey);

  if (!cookieValue || !encodeKey) {
    return null;
  }

  const decoded = new Crypto(cookieValue, encodeKey).decode();

  if (!decoded) {
    return null;
  }

  const [playerId = "", token = "", name = ""] = decoded.split("|");

  if (!token) {
    return null;
  }

  return {
    playerId,
    token,
    name,
  };
}

