import fs from "node:fs";
import path from "node:path";

/**
 * 根据 feature 名称生成标准目录。
 * 用法：
 * pnpm create:feature user-center
 */
const featureName = process.argv[2];

if (!featureName) {
  console.error("缺少 feature 名称，例如：pnpm create:feature user-center");
  process.exit(1);
}

const rootDir = process.cwd();
const featureDir = path.join(rootDir, "src", "features", featureName);
const modelName = toPascalCase(featureName);

const files = {
  "api/index.ts": `/**
 * ${modelName} 的接口层。
 * 这里负责和 shared/http 对接，不在组件里直接写请求。
 */
export const ${toCamelCase(featureName)}Service = {};
`,
  "components/index.tsx": `/**
 * ${modelName} 页面入口。
 * 后续可以继续拆成 page、section、dialog 等子组件。
 */
export function ${modelName}Page() {
  return <div>${modelName} feature 已创建</div>;
}
`,
  "hooks/index.ts": `/**
 * ${modelName} 的业务 hooks。
 * 这里放状态编排、请求时机和副作用逻辑。
 */
export {};
`,
  "model/index.ts": `/**
 * ${modelName} 的领域模型。
 * 这里放接口类型、页面状态类型和业务枚举。
 */
export {};
`,
};

Object.entries(files).forEach(([relativePath, content]) => {
  const fullPath = path.join(featureDir, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
});

console.log(`Feature 已生成：${featureDir}`);

function toPascalCase(value) {
  return value
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function toCamelCase(value) {
  const pascal = toPascalCase(value);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
}

