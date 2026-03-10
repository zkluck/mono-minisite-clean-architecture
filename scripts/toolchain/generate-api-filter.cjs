const fs = require("fs");
const path = require("path");

const rootDir = process.cwd();
const configPath = path.join(rootDir, "tooling", "page.config.json");
const outputPath = path.join(rootDir, "tooling", "api-filter.json");

function generateApiFilter() {
  try {
    const configData = fs.readFileSync(configPath, "utf8");
    const config = JSON.parse(configData);

    if (!config.service || typeof config.service !== "object") {
      console.error("错误: 配置文件中未找到 service 部分或格式不正确");
      process.exit(1);
    }

    const apiFilter = {};

    Object.values(config.service).forEach((apiPath) => {
      if (typeof apiPath === "string" && apiPath.startsWith("/")) {
        apiFilter[apiPath] = 1;
      }
    });

    fs.writeFileSync(outputPath, JSON.stringify(apiFilter, null, 2), "utf8");
    console.log(`API 过滤器已成功生成: ${outputPath}`);
  } catch (error) {
    console.error("生成 API 过滤器时出错:", error.message);
    process.exit(1);
  }
}

generateApiFilter();
