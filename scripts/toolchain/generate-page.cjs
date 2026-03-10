const fs = require("fs");
const path = require("path");

function readAllComponentConfigs(configPath) {
  try {
    const configContent = fs.readFileSync(configPath, "utf8");
    const config = JSON.parse(configContent);
    const containerConfigs = config.container;

    if (!containerConfigs || !Array.isArray(containerConfigs) || !containerConfigs.length) {
      console.error("未在配置文件中找到有效的页面组件配置");
      return null;
    }

    return containerConfigs;
  } catch (error) {
    console.error(`读取配置文件时出错: ${error.message}`);
    return null;
  }
}

function ensureDirectoryExists(outputPath) {
  const directory = path.dirname(outputPath);

  if (!fs.existsSync(directory)) {
    fs.mkdirSync(directory, { recursive: true });
  }
}

function processInitCode(init) {
  if (!init || !Array.isArray(init) || init.length === 0) {
    return "";
  }

  return init.join("\n  ");
}

function processModules(modules) {
  if (!modules || !Array.isArray(modules) || modules.length === 0) {
    return "";
  }

  return modules
    .map((module) => {
      const { id, wrapper } = module;

      if (wrapper) {
        return wrapper.replace("{module}", `<${id} />`);
      }

      return `<${id} />`;
    })
    .join("\n      ");
}

function generateComponent(config) {
  if (!config) return "";

  const { imports = [], modules = [], init = [], name } = config;
  const importsCode = imports.join("\n");
  const initCode = processInitCode(init);
  const modulesCode = processModules(modules);

  return `${importsCode}

${initCode ? initCode + "\n\n" : ""}export function ${name}() {
  return (
    <div className={cn("container")}>
      ${modulesCode}
    </div>
  );
}

export default ${name};
`;
}

function generateStyleModuleScss(config) {
  if (!config) return "";

  const { theme } = config;
  let styleCode = `.container {
  width: 100%;
  min-height: 100vh;
}

.content {
  width: min(1200px, calc(100% - 32px));
  margin: 0 auto;
}
`;

  if (theme) {
    const themeStylePath = path.join(
      process.cwd(),
      "tooling/page-templates/pages/theme",
      theme,
      "styles.module.scss"
    );

    if (fs.existsSync(themeStylePath)) {
      styleCode = fs.readFileSync(themeStylePath, "utf8");
    }
  }

  return styleCode;
}

function copyThemeImages(theme, outputPath) {
  if (!theme) return;

  const themeDir = path.join(
    process.cwd(),
    "tooling/page-templates/pages/theme",
    theme
  );
  const imagesDir = path.join(themeDir, "images");

  if (!fs.existsSync(imagesDir)) {
    return;
  }

  const targetImagesDir = path.join(path.dirname(outputPath), "images");
  fs.mkdirSync(targetImagesDir, { recursive: true });

  const files = fs.readdirSync(imagesDir);
  files.forEach((file) => {
    const sourcePath = path.join(imagesDir, file);
    const targetPath = path.join(targetImagesDir, file);
    if (fs.statSync(sourcePath).isFile()) {
      fs.copyFileSync(sourcePath, targetPath);
    }
  });
}

function writeComponentFile(outputPath, componentCode) {
  ensureDirectoryExists(outputPath);
  fs.writeFileSync(outputPath, componentCode, "utf8");
}

function writeStyleFile(componentOutputPath, styleCode) {
  const directory = path.dirname(componentOutputPath);
  const styleFilePath = path.join(directory, "styles.module.scss");
  fs.writeFileSync(styleFilePath, styleCode, "utf8");
}

function resolveOutputPath(relativePath) {
  const cleanPath = relativePath.replace(/^\.\//, "");
  return path.resolve(process.cwd(), cleanPath);
}

function generateSingleComponent(componentConfig) {
  const componentCode = generateComponent(componentConfig);
  const outputPath = resolveOutputPath(componentConfig.outputPath);
  writeComponentFile(outputPath + "/index.tsx", componentCode);
  writeStyleFile(outputPath + "/styles.module.scss", generateStyleModuleScss(componentConfig));
  copyThemeImages(componentConfig.theme, outputPath + "/images");
}

function main(configPath) {
  const componentConfigs = readAllComponentConfigs(configPath);

  if (!componentConfigs) {
    process.exit(1);
  }

  componentConfigs.forEach((componentConfig) => {
    generateSingleComponent(componentConfig);
  });

  console.log("页面生成完成");
}

main(process.argv[2] || "./tooling/page.config.json");
