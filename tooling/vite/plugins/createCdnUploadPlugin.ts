import fs from "node:fs/promises";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";

interface CreateCdnUploadPluginOptions {
  bucket: string;
  endpoint: string;
  baseUrl: string;
  accessKeyEnv: string;
  accessSecretEnv: string;
}

export function createCdnUploadPlugin(
  options: CreateCdnUploadPluginOptions
): Plugin {
  let resolvedConfig: ResolvedConfig | null = null;

  return {
    name: "mono-cdn-upload",
    apply: "build",
    configResolved(config) {
      resolvedConfig = config;
    },
    async closeBundle() {
      if (!resolvedConfig) {
        return;
      }

      const accessKey = process.env[options.accessKeyEnv] || "";
      const accessSecret = process.env[options.accessSecretEnv] || "";

      if (!accessKey || !accessSecret || !options.bucket || !options.endpoint) {
        console.warn("[mono-cdn-upload] 缺少 CDN 配置，跳过上传。");
        return;
      }

      let NosClient: {
        new (params: {
          accessKey: string;
          accessSecret: string;
          endpoint: string;
          defaultBucket: string;
        }): {
          putObject(params: { objectKey: string; body: Buffer }): Promise<unknown>;
        };
      };

      try {
        const sdk = await import("@xgheaven/nos-node-sdk");
        NosClient = sdk.NosClient;
      } catch {
        console.warn("[mono-cdn-upload] 未安装 @xgheaven/nos-node-sdk，跳过上传。");
        return;
      }

      const client = new NosClient({
        accessKey,
        accessSecret,
        endpoint: options.endpoint,
        defaultBucket: options.bucket,
      });

      const outDir = path.resolve(resolvedConfig.root, resolvedConfig.build.outDir);
      const files = await walkFiles(outDir, (filePath) => !filePath.endsWith(".html"));

      for (const filePath of files) {
        const relativePath = path.relative(outDir, filePath).replaceAll("\\", "/");
        const objectKey = `/${relativePath}`;
        const body = await fs.readFile(filePath);
        await client.putObject({ objectKey, body });
        console.info(
          `[mono-cdn-upload] ${relativePath} -> ${options.baseUrl.replace(/\/$/, "")}${objectKey}`
        );
      }
    },
  };
}

async function walkFiles(
  rootDir: string,
  filter: (filePath: string) => boolean
): Promise<string[]> {
  const files: string[] = [];
  const entries = await fs.readdir(rootDir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(rootDir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await walkFiles(fullPath, filter)));
      continue;
    }

    if (filter(fullPath)) {
      files.push(fullPath);
    }
  }

  return files;
}
