import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import legacy from "@vitejs/plugin-legacy";
import react from "@vitejs/plugin-react-swc";
import { createBuildContext } from "./tooling/vite/buildContext";
import { loadToolchainConfig } from "./tooling/vite/loadToolchainConfig";
import { createCdnUploadPlugin } from "./tooling/vite/plugins/createCdnUploadPlugin";
import { createHtmlInjectPlugin } from "./tooling/vite/plugins/createHtmlInjectPlugin";
import { createHtmlSyncPlugin } from "./tooling/vite/plugins/createHtmlSyncPlugin";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const { config: toolchainConfig } = loadToolchainConfig();

export default defineConfig(({ mode }) => {
  const env = {
    MODE: mode,
    VITE_BUILD_ID: process.env.VITE_BUILD_ID || "",
    VITE_CDN_UPLOAD: process.env.VITE_CDN_UPLOAD || "false",
    VITE_CDN_BASE_URL: process.env.VITE_CDN_BASE_URL || "",
    VITE_DEPLOY_SYNC_HTML: process.env.VITE_DEPLOY_SYNC_HTML || "false",
  };
  const buildContext = createBuildContext(env, toolchainConfig);

  const plugins = [
    react(),
    toolchainConfig.build.legacy &&
      legacy({
        targets: ["ie >= 11"],
      }),
    createHtmlInjectPlugin(toolchainConfig),
    buildContext.shouldSyncHtml &&
      createHtmlSyncPlugin(toolchainConfig.deploy.htmlOutputDir),
    buildContext.shouldUploadCdn &&
      createCdnUploadPlugin({
        bucket: toolchainConfig.cdn.bucket,
        endpoint: toolchainConfig.cdn.endpoint,
        baseUrl: buildContext.baseUrl,
        accessKeyEnv: "NOS_ACCESS_KEY",
        accessSecretEnv: "NOS_ACCESS_SECRET",
      }),
  ].filter(Boolean);

  return {
    base: buildContext.baseUrl,
    plugins,
    resolve: {
      alias: {
        "@": path.resolve(rootDir, "src"),
      },
    },
    build: {
      assetsDir: buildContext.assetsDir,
      rollupOptions: {
        output: {
          manualChunks: toolchainConfig.build.manualChunks,
          entryFileNames: `${buildContext.assetsDir}/[name].${buildContext.buildId}-[hash].js`,
          assetFileNames: `${buildContext.assetsDir}/[name].${buildContext.buildId}-[hash].[ext]`,
        },
      },
    },
    server: {
      host: toolchainConfig.server.host,
      port: toolchainConfig.server.port,
      proxy: toolchainConfig.server.proxy as Record<string, string>,
    },
  };
});
