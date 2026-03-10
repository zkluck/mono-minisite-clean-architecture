import fs from "node:fs/promises";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";

export function createHtmlSyncPlugin(deployDir: string): Plugin {
  let resolvedConfig: ResolvedConfig | null = null;

  return {
    name: "mono-html-sync",
    apply: "build",
    configResolved(config) {
      resolvedConfig = config;
    },
    async closeBundle() {
      if (!resolvedConfig) {
        return;
      }

      const outDir = path.resolve(resolvedConfig.root, resolvedConfig.build.outDir);
      const targetDir = path.resolve(resolvedConfig.root, deployDir);

      const htmlFiles = await walkFiles(outDir, (filePath) =>
        filePath.endsWith(".html")
      );

      await Promise.all(
        htmlFiles.map(async (filePath) => {
          const relativePath = path.relative(outDir, filePath);
          const targetPath = path.join(targetDir, relativePath);
          await fs.mkdir(path.dirname(targetPath), { recursive: true });
          await fs.copyFile(filePath, targetPath);
        })
      );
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

