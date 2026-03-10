const path = require("path");
const fs = require("fs");
const {
  uniqueImports,
  generateModuleRenders,
  uniqueInitParams,
} = require("./template-utils.cjs");

function generateSlotComponents(
  slotConfig,
  processedComponents = new Set(),
  slotList = []
) {
  const components = [];

  if (!slotConfig) {
    return components;
  }

  Object.entries(slotConfig).forEach(([slotKey, config]) => {
    const componentName = typeof config === "string" ? config : config.name;

    if (processedComponents.has(componentName)) {
      return;
    }

    processedComponents.add(componentName);
    slotList.push({
      name: componentName,
      view: config.view || "default",
    });

    const component = new ComponentGenerator(config, slotKey);
    components.push(component);

    if (component.config.slot) {
      const childComponents = generateSlotComponents(
        component.config.slot,
        processedComponents,
        slotList
      );
      components.push(...childComponents);
    }
  });

  return components;
}

class ComponentGenerator {
  constructor(config, mappingName) {
    config = typeof config === "object" ? config : { name: config };
    this.config = this.mergeConfigs(
      config,
      this.loadModuleConfig(config.name)?.[0]
    );

    this.name = this.config.name;
    this.mappingName = mappingName || this.config.name;
    this.logicId = this.config.logic || this.config.name;
    this.view = this.config.view || "default";
    this.slotList = [];

    if (this.config.slot) {
      this.slotComponents = generateSlotComponents(
        this.config.slot,
        new Set(),
        this.slotList
      );
    }

    this.moduleData = this.processModuleData();
    this.renderConfig = this.generateComponentConfig();
    this.componentCode = this.renderComponent();
  }

  mergeConfigs(pageModuleConfig, moduleDefaultConfig) {
    if (
      typeof pageModuleConfig !== "object" ||
      typeof moduleDefaultConfig !== "object"
    ) {
      return pageModuleConfig;
    }

    const mergedConfig = { ...moduleDefaultConfig };

    for (const [key, value] of Object.entries(pageModuleConfig)) {
      if (value !== undefined && value !== null) {
        mergedConfig[key] = value;
      }
    }

    return mergedConfig;
  }

  loadModuleConfig(moduleId) {
    const configPath = path.resolve(
      process.cwd(),
      `tooling/page-templates/modules/${moduleId}/config.json`
    );

    if (!fs.existsSync(configPath)) {
      return [];
    }

    return JSON.parse(fs.readFileSync(configPath, "utf8"));
  }

  loadLogicModule() {
    const logicPath = path.resolve(
      process.cwd(),
      `tooling/page-templates/modules/${this.logicId}/logics/${this.logicId}.logic.cjs`
    );
    const fileContent = require(logicPath);

    return {
      id: fileContent.id || this.logicId,
      name: fileContent.name || this.logicId,
      imports: fileContent.imports || [],
      state: fileContent.state || {},
      atomUse: fileContent.atomUse || {},
      effect: fileContent.effect || {},
      callback: fileContent.callback || {},
      init: fileContent.init || {},
      props: fileContent.props || {},
      extra: fileContent.extra || {},
    };
  }

  loadViewModule() {
    const viewPath = path.resolve(
      process.cwd(),
      `tooling/page-templates/modules/${this.logicId}/views/${this.view}/index.view.cjs`
    );
    const fileContent = require(viewPath);

    return {
      id: fileContent.id || "default",
      imports: fileContent.imports || [],
      init: fileContent.init || {},
      render: fileContent.render || "<div>未找到渲染方法</div>",
    };
  }

  processModuleData() {
    return {
      logic: this.loadLogicModule(),
      view: this.loadViewModule(),
      config: { wrapper: this.config.wrapper },
    };
  }

  processSlotComponents(callback) {
    if (!this.slotComponents || !Array.isArray(this.slotComponents)) {
      return false;
    }

    this.slotComponents.forEach((slotComponent) => {
      if (callback && typeof callback === "function") {
        callback(slotComponent);
      }
    });

    return true;
  }

  collectModuleContent(type) {
    return this.moduleData?.logic[type] || {};
  }

  collectImports() {
    const importsArray = [
      ...(this.config.imports || []),
      ...(this.moduleData?.logic.imports || []),
      ...(this.moduleData?.view.imports || []),
    ];

    const imports = uniqueImports(importsArray);
    return {
      code: imports.code,
      params: imports.params,
      array: importsArray,
    };
  }

  collectInit() {
    const logicInitParams = this.moduleData?.logic.init?.params || [];
    const viewInitParams = this.moduleData?.view.init?.params || [];
    const allInitParams = [...logicInitParams, ...viewInitParams];
    const uniqueInits = uniqueInitParams(allInitParams);

    return {
      array: allInitParams,
      code: uniqueInits.code,
      params: uniqueInits.params,
    };
  }

  generateComponentConfig() {
    return {
      name: this.name,
      imports: this.collectImports(),
      allInits: this.collectInit(),
      allStates: this.collectModuleContent("state"),
      atomUses: this.collectModuleContent("atomUse"),
      allProps: this.collectModuleContent("props"),
      allEffects: this.collectModuleContent("effect"),
      allCallbacks: this.collectModuleContent("callback"),
      allExtras: this.collectModuleContent("extra"),
      moduleRenders: generateModuleRenders(this.moduleData),
    };
  }

  renderComponent() {
    const config = this.renderConfig;
    let componentCode = "";

    if (config.allStates.code) {
      componentCode += config.allStates.code + "\n\n";
    }

    componentCode += `export function ${this.mappingName}(${config.allProps.code || ""}) {\n`;

    if (config.atomUses.code) {
      componentCode += "  " + config.atomUses.code.replace(/\n/g, "\n  ") + "\n\n";
    }

    if (config.allEffects.code) {
      componentCode += "  " + config.allEffects.code.replace(/\n/g, "\n  ") + "\n\n";
    }

    if (config.allCallbacks.code) {
      componentCode += "  " + config.allCallbacks.code.replace(/\n/g, "\n  ") + "\n\n";
    }

    componentCode += "  return (\n";
    componentCode += "    " + config.moduleRenders.code.replace(/\n/g, "\n    ") + "\n";
    componentCode += "  );\n";
    componentCode += "}\n";

    if (config.allExtras.code) {
      componentCode += config.allExtras.code + "\n\n";
    }

    return componentCode;
  }

  renderTree() {
    const config = this.renderConfig;
    const importsArray = config.imports.array;
    const initArray = config.allInits.array;
    const slotComponentsCode = [];

    if (this.slotComponents && this.slotComponents.length > 0) {
      this.processSlotComponents((slotComponent) => {
        if (!slotComponent || !slotComponent.renderConfig) {
          return;
        }

        importsArray.push(...(slotComponent.renderConfig.imports.array || []));
        initArray.push(...(slotComponent.renderConfig.allInits.array || []));

        if (slotComponent.componentCode) {
          slotComponentsCode.push(slotComponent.componentCode || "");
        }
      });
    }

    let componentCode = "";
    componentCode += uniqueImports(importsArray).code + "\n\n";

    if (initArray.length > 0) {
      componentCode += uniqueInitParams(initArray).code + "\n\n";
    }

    if (slotComponentsCode.length > 0) {
      componentCode += slotComponentsCode.join("\n\n") + "\n\n";
    }

    if (config.allStates.code) {
      componentCode += config.allStates.code + "\n\n";
    }

    componentCode += `export function ${config.name}(${config.allProps.code || ""}) {\n`;

    if (config.atomUses.code) {
      componentCode += "  " + config.atomUses.code.replace(/\n/g, "\n  ") + "\n\n";
    }

    if (config.allEffects.code) {
      componentCode += "  " + config.allEffects.code.replace(/\n/g, "\n  ") + "\n\n";
    }

    if (config.allCallbacks.code) {
      componentCode += "  " + config.allCallbacks.code.replace(/\n/g, "\n  ") + "\n\n";
    }

    componentCode += "  return (\n";
    componentCode += "    " + config.moduleRenders.code.replace(/\n/g, "\n    ") + "\n";
    componentCode += "  );\n";
    componentCode += "}\n";

    if (config.allExtras.code) {
      componentCode += config.allExtras.code + "\n\n";
    }

    componentCode += `export default ${config.name};\n`;

    return componentCode;
  }
}

module.exports = ComponentGenerator;
