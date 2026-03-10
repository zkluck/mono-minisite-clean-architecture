import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export interface ToolchainConfig {
  project: string;
  minisite: string;
  appId: string;
  deploy: {
    htmlOutputDir: string;
  };
  build: {
    legacy: boolean;
    assetsBaseDir: string;
    manualChunks: Record<string, string[]>;
  };
  html: {
    title: string;
    keywords: string;
    description: string;
    icon: string;
    pageConfig: Record<string, unknown>;
  };
  cdn: {
    bucket: string;
    endpoint: string;
    ignore: string;
  };
  server: {
    host: string;
    port: number;
    proxy: Record<string, unknown>;
  };
}

export function loadToolchainConfig() {
  const configPath = fileURLToPath(
    new URL("../toolchain.config.json", import.meta.url)
  );
  const raw = fs.readFileSync(configPath, "utf8");
  const config = JSON.parse(raw) as ToolchainConfig;

  return {
    config,
    configPath,
    rootDir: path.resolve(path.dirname(configPath), "..", ".."),
  };
}

