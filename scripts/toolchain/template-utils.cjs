function generateInitCode(param) {
  if (!param || typeof param !== "object") return "";

  const { varer = "const", name, module, method, args = [] } = param;

  if (!name || !module) return "";

  if (!method) {
    return `${varer} ${name} = ${module};`;
  }

  const argsStr = args
    .map((arg) => {
      if (typeof arg === "string" && arg.startsWith("$$")) {
        return arg.substring(2);
      }

      if (typeof arg === "string") {
        return `"${arg}"`;
      }

      return arg;
    })
    .join(", ");

  return `${varer} ${name} = ${module}.${method}(${argsStr});`;
}

function uniqueImports(importsArray) {
  const modulesByPath = new Map();

  importsArray?.forEach((item) => {
    if (typeof item !== "object" || !item.path) {
      return;
    }

    const existingData = modulesByPath.get(item.path) || {
      modules: [],
      defaultImport: null,
    };

    if (item.module) {
      const modulesToAdd = Array.isArray(item.module) ? item.module : [item.module];
      existingData.modules = [
        ...new Set([...existingData.modules, ...modulesToAdd]),
      ];
    }

    if (item.defaultImport) {
      existingData.defaultImport = item.defaultImport;
    }

    modulesByPath.set(item.path, existingData);
  });

  const importStrings = Array.from(modulesByPath.entries()).map(
    ([importPath, data]) => {
      const { modules, defaultImport } = data;

      if (defaultImport && (!modules || modules.length === 0)) {
        return `import ${defaultImport} from '${importPath}';`;
      }

      if (defaultImport && modules && modules.length > 0) {
        return `import ${defaultImport}, { ${modules.join(", ")} } from '${importPath}';`;
      }

      return `import { ${modules.join(", ")} } from '${importPath}';`;
    }
  );

  return {
    code: importStrings.join("\n"),
    params: importsArray.filter((item) => typeof item === "object"),
  };
}

function uniqueInitParams(initParams) {
  if (!initParams || !initParams.length) {
    return { code: "", params: [] };
  }

  const uniqueParams = new Map();

  initParams.forEach((param) => {
    if (!param || typeof param !== "object" || !param.name) return;
    const key = `${param.name}:${param.module}:${param.method || ""}`;
    if (!uniqueParams.has(key)) {
      uniqueParams.set(key, param);
    }
  });

  const codeArray = Array.from(uniqueParams.values())
    .map((param) => generateInitCode(param))
    .filter(Boolean);

  return {
    code: codeArray.join("\n"),
    params: Array.from(uniqueParams.values()),
  };
}

function generateModuleRenders(moduleData) {
  if (!moduleData) {
    return { code: "", params: [] };
  }

  let render =
    typeof moduleData.view.render === "object"
      ? moduleData.view.render.code
      : moduleData.view.render;

  if (moduleData.config.wrapper) {
    render = moduleData.config.wrapper.replace("{module}", render);
  }

  return {
    code: render,
    params: moduleData.view.render?.params || [],
  };
}

module.exports = {
  uniqueImports,
  uniqueInitParams,
  generateModuleRenders,
};

