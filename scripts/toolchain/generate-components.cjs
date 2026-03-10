const fs = require("fs");
const path = require("path");
const ComponentGenerator = require("./component-generator.cjs");

function mergeStylesAndImages(componentPath, moduleList) {
  const allModules = moduleList.map((module) => ({
    name: module.name,
    view: module.view || "default",
  }));

  const allStyles = [];

  allModules.forEach((module) => {
    const styleFilePath = path.resolve(
      process.cwd(),
      `tooling/page-templates/modules/${module.name}/views/${module.view}/styles.module.scss`
    );

    if (fs.existsSync(styleFilePath)) {
      const styleContent = fs.readFileSync(styleFilePath, "utf8");
      allStyles.push(`/* 模块: ${module.name} */\n${styleContent}`);
    }
  });

  if (allStyles.length > 0) {
    const destStyleFile = path.join(componentPath, "styles.module.scss");
    fs.writeFileSync(destStyleFile, allStyles.join("\n\n"));
  }

  allModules.forEach((module) => {
    const imagesDir = path.resolve(
      process.cwd(),
      `tooling/page-templates/modules/${module.name}/views/${module.view}/images`
    );

    if (!fs.existsSync(imagesDir)) {
      return;
    }

    const destImagesDir = path.join(componentPath, "images");
    if (!fs.existsSync(destImagesDir)) {
      fs.mkdirSync(destImagesDir, { recursive: true });
    }

    const files = fs.readdirSync(imagesDir);
    files.forEach((file) => {
      const srcFile = path.join(imagesDir, file);
      const destFile = path.join(destImagesDir, file);

      if (fs.statSync(srcFile).isFile()) {
        fs.copyFileSync(srcFile, destFile);
      }
    });
  });
}

function generateComponents(configPath = "./tooling/page.config.json") {
  try {
    const pageConfigContent = fs.readFileSync(configPath, "utf8");
    const pageConfig = JSON.parse(pageConfigContent);
    const generatedComponents = [];

    pageConfig?.modules?.forEach((pageModuleConfig) => {
      const renderComponent = new ComponentGenerator(pageModuleConfig);
      generatedComponents.push(renderComponent);
    });

    generatedComponents.forEach((renderComponent) => {
      const outputDir = path.resolve(process.cwd(), renderComponent.config.outputPath);

      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      fs.writeFileSync(outputDir + "/index.tsx", renderComponent.renderTree());

      const moduleList = [
        {
          name: renderComponent.logicId,
          view: renderComponent.view,
        },
        ...renderComponent.slotList,
      ];

      mergeStylesAndImages(outputDir, moduleList);
    });

    console.log("组件生成完成");
  } catch (error) {
    console.error("读取配置文件时出错:", error.message);
    process.exit(1);
  }
}

generateComponents(process.argv[2] || "./tooling/page.config.json");
