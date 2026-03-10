import { getToken } from "@/shared/auth/token";
import { readEnv } from "@/shared/config/env";
import { getAllQueryString, QueryMap } from "@/shared/config/query";

export interface AppConfig {
  appName: string;
  apiOrigin: string;
  activityCode: string;
  query: QueryMap;
  token: string;
  trackEnabled: boolean;
  trackKey: string;
  enableMock: boolean;
  authCookieKey: string;
  authEncodeKey: string;
  platformOrigin: string;
  mallOrigin: string;
}

export function createAppConfig(): AppConfig {
  const env = readEnv();
  const query = getAllQueryString();

  return {
    ...env,
    query,
    token: getToken(query, {
      cookieKey: env.authCookieKey,
      encodeKey: env.authEncodeKey,
    }),
    activityCode: query.activityCode || env.activityCode,
  };
}

export const AppConfigStore = createAppConfig();
