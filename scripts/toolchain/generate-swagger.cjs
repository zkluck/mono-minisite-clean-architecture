const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const rootDir = process.cwd();
const configPath = path.join(rootDir, "tooling", "swagger.config.json");
const templateDir = path.join(rootDir, "tooling", "swagger-tpl");

function resolveSwaggerCli() {
  try {
    const packageJsonPath = require.resolve("swagger-trans-ts/package.json", {
      paths: [rootDir],
    });
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    const binEntry =
      typeof packageJson.bin === "string"
        ? packageJson.bin
        : packageJson.bin?.["swagger-trans-ts"];

    if (!binEntry) {
      return null;
    }

    return path.resolve(path.dirname(packageJsonPath), binEntry);
  } catch {
    return null;
  }
}

function run() {
  if (!fs.existsSync(configPath)) {
    console.error("未找到 swagger.config.json");
    process.exit(1);
  }

  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  const targets = config.targets || [];

  if (!targets.length) {
    console.log("swagger.config.json 中没有配置 target，已跳过。");
    return;
  }

  const cliPath = resolveSwaggerCli();

  if (!cliPath) {
    console.error("未检测到 swagger-trans-ts，请先执行 pnpm install。");
    process.exit(1);
  }

  targets.forEach((target) => {
    if (!target.source || !target.output) {
      console.warn(`target ${target.name || "unknown"} 缺少 source 或 output，已跳过。`);
      return;
    }

    const args = [
      cliPath,
      "-t",
      templateDir,
      "-o",
      target.output,
      "-f",
      target.source,
      "-h",
      target.hostExpression || "AppConfigStore.apiOrigin",
    ];

    if (target.filter) {
      args.push("-j", target.filter);
    }

    const result = spawnSync(process.execPath, args, {
      cwd: rootDir,
      stdio: "inherit",
    });

    if (result.status !== 0) {
      process.exit(result.status || 1);
    }
  });
}

run();
