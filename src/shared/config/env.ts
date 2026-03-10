export interface RuntimeEnv {
  appName: string;
  activityCode: string;
  apiOrigin: string;
  trackEnabled: boolean;
  trackKey: string;
  enableMock: boolean;
  authCookieKey: string;
  authEncodeKey: string;
  platformOrigin: string;
  mallOrigin: string;
}

export function readEnv(): RuntimeEnv {
  return {
    appName:
      import.meta.env.VITE_APP_NAME || "Mono Minisite Clean Architecture",
    activityCode: import.meta.env.VITE_ACTIVITY_CODE || "battlepass",
    apiOrigin: import.meta.env.VITE_API_ORIGIN || window.location.origin,
    trackEnabled: import.meta.env.VITE_TRACK_ENABLED !== "false",
    trackKey: import.meta.env.VITE_TRACK_KEY || "",
    enableMock: import.meta.env.VITE_ENABLE_MOCK !== "false",
    authCookieKey: import.meta.env.VITE_AUTH_COOKIE_KEY || "KKAU_INFO",
    authEncodeKey: import.meta.env.VITE_AUTH_ENCODE_KEY || "",
    platformOrigin: import.meta.env.VITE_PLATFORM_ORIGIN || "",
    mallOrigin: import.meta.env.VITE_MALL_ORIGIN || "",
  };
}
