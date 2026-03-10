const fs = require("fs");
const path = require("path");
const { mergeImportsEnhanced } = require("./utils.cjs");

const rootDir = process.cwd();
const configPath = path.join(rootDir, "tooling", "page.config.json");
const serviceDir = path.join(rootDir, "src", "generated", "service");
const outputPath = path.join(serviceDir, "index.ts");

function apiPathToFunctionName(apiPath) {
  let currentPath = apiPath.startsWith("/") ? apiPath.substring(1) : apiPath;
  const parts = currentPath.split("/");

  const camelCaseParts = parts.map((part, index) => {
    if (part.includes("-")) {
      return part
        .split("-")
        .map((subPart, subIndex) => {
          if (index === 0 && subIndex === 0 && subPart.toLowerCase() === "api") {
            return "Api";
          }
          return subPart.charAt(0).toUpperCase() + subPart.slice(1).toLowerCase();
        })
        .join("");
    }

    if (index === 0 && part.toLowerCase() === "api") {
      return "Api";
    }

    return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
  });

  return "get" + camelCaseParts.join("");
}

function toCamelCase(str) {
  if (!str.includes("-")) {
    return str;
  }

  return str
    .split("-")
    .map((part, index) => {
      if (index === 0) {
        return part.toLowerCase();
      }
      return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
    })
    .join("");
}

function findFilesRecursively(dir, pattern, fileList = []) {
  if (!fs.existsSync(dir)) {
    return fileList;
  }

  const files = fs.readdirSync(dir);

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      findFilesRecursively(filePath, pattern, fileList);
    } else if (pattern.test(file)) {
      fileList.push(filePath);
    }
  }

  return fileList;
}

function findApiControllerFiles() {
  const pattern = /Controller\.ts$/;
  return findFilesRecursively(serviceDir, pattern).filter(
    (file) => file.includes(`${path.sep}api${path.sep}`)
  );
}

function parseApiControllers() {
  const apiFiles = findApiControllerFiles();
  const apiPathToFunction = {};

  for (const file of apiFiles) {
    const content = fs.readFileSync(file, "utf8");
    const exportedFunctions = content.match(/export function ([a-zA-Z0-9_]+)/g) || [];

    for (const funcDecl of exportedFunctions) {
      const funcName = funcDecl.replace("export function ", "").trim();
      const funcContent = content.substring(content.indexOf(funcDecl));
      const apiPathMatch = funcContent.match(/const requestUrl = ([^;]+)/);

      if (apiPathMatch) {
        const apiPath = normalizeRequestUrl(apiPathMatch[1]);

        if (apiPath) {
          apiPathToFunction[apiPath] = {
            functionName: funcName,
            filePath: path
              .relative(serviceDir, file)
              .replace(/\\/g, "/")
              .replace(".ts", ""),
          };
        }
      }
    }
  }

  return apiPathToFunction;
}

function normalizeRequestUrl(expression) {
  return expression
    .replace(/[`'"]/g, "")
    .replace(/\$\{[^}]*\.([A-Za-z0-9_]+)\}/g, "{$1}")
    .replace(/\$\{[^}]+\}/g, "{}")
    .trim();
}

function generateServiceMapperContent(serviceConfig, apiPathToFunction) {
  const imports = [];
  const exports = [];

  for (const [serviceName, apiPath] of Object.entries(serviceConfig)) {
    const camelCaseServiceName = toCamelCase(serviceName);
    const apiFunc = apiPathToFunction[apiPath];

    if (apiFunc) {
      imports.push(`import { ${apiFunc.functionName} } from './${apiFunc.filePath}';`);
      exports.push(`export const ${camelCaseServiceName} = ${apiFunc.functionName};`);
    } else {
      const possibleFuncName = apiPathToFunctionName(apiPath);
      exports.push(`// 未匹配到自动生成的接口函数，请手动确认`);
      exports.push(`// export const ${camelCaseServiceName} = ${possibleFuncName};`);
    }
  }

  const mergedImports = mergeImportsEnhanced(imports);

  return `/**
 * 服务映射文件
 * 由 scripts/toolchain/generate-service-mapper.cjs 自动生成
 */

${mergedImports.join("\n")}

${exports.join("\n")}
`;
}

function generateServiceMapper() {
  try {
    const configData = fs.readFileSync(configPath, "utf8");
    const config = JSON.parse(configData);

    if (!config.service || typeof config.service !== "object") {
      console.error("错误: 配置文件中未找到 service 部分或格式不正确");
      process.exit(1);
    }

    const apiPathToFunction = parseApiControllers();
    const content = generateServiceMapperContent(config.service, apiPathToFunction);

    if (!fs.existsSync(serviceDir)) {
      fs.mkdirSync(serviceDir, { recursive: true });
    }

    fs.writeFileSync(outputPath, content, "utf8");
    console.log(`服务映射文件已成功生成: ${outputPath}`);
  } catch (error) {
    console.error("生成服务映射文件时出错:", error.message);
    process.exit(1);
  }
}

generateServiceMapper();
