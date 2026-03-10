import type { ToolchainConfig } from "./loadToolchainConfig";

export interface BuildContext {
  buildEnv: string;
  buildId: string;
  assetsDir: string;
  baseUrl: string;
  shouldUploadCdn: boolean;
  shouldSyncHtml: boolean;
}

export function createBuildContext(
  env: Record<string, string>,
  config: ToolchainConfig
): BuildContext {
  const buildEnv = process.env.BUILD_ENV || env.MODE || "development";
  const buildId =
    env.VITE_BUILD_ID ||
    `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
  const baseDir = config.build.assetsBaseDir || `${config.project}/${config.minisite}`;
  const baseUrl =
    env.VITE_CDN_BASE_URL && buildEnv === "production"
      ? ensureTrailingSlash(env.VITE_CDN_BASE_URL)
      : "/";

  return {
    buildEnv,
    buildId,
    assetsDir: `${baseDir}/${buildEnv}`,
    baseUrl,
    shouldUploadCdn: env.VITE_CDN_UPLOAD === "true",
    shouldSyncHtml: env.VITE_DEPLOY_SYNC_HTML === "true",
  };
}

function ensureTrailingSlash(value: string) {
  return value.endsWith("/") ? value : `${value}/`;
}
