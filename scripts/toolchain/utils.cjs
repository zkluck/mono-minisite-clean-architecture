const fs = require("fs");

function mergeImportsEnhanced(imports) {
  if (!imports || imports.length === 0) return [];

  const moduleImports = new Map();
  const importRegex =
    /import\s+(?:(type)\s+)?(?:{([^}]*)}\s+from\s+['"]([^'"]+)['"]|([^{;]+?)(?:,\s*{([^}]*)})??\s+from\s+['"]([^'"]+)['"])/g;

  for (const importStr of imports) {
    let match;
    importRegex.lastIndex = 0;

    if ((match = importRegex.exec(importStr)) !== null) {
      const isTypeImport = !!match[1];

      if (match[2] && match[3]) {
        const modulePath = match[3];
        const namedItems = match[2]
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);

        if (!moduleImports.has(modulePath)) {
          moduleImports.set(modulePath, {
            defaultImport: null,
            namedImports: new Set(namedItems),
            isTypeImport,
          });
        } else {
          const moduleData = moduleImports.get(modulePath);
          namedItems.forEach((item) => moduleData.namedImports.add(item));
          if (moduleData.isTypeImport && !isTypeImport) {
            moduleData.isTypeImport = false;
          }
        }
      } else if (match[4] && match[6]) {
        const modulePath = match[6];
        const defaultImport = match[4].trim();
        const namedItems = match[5]
          ? match[5]
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
          : [];

        if (!moduleImports.has(modulePath)) {
          moduleImports.set(modulePath, {
            defaultImport,
            namedImports: new Set(namedItems),
            isTypeImport,
          });
        } else {
          const moduleData = moduleImports.get(modulePath);
          if (!moduleData.defaultImport && defaultImport) {
            moduleData.defaultImport = defaultImport;
          }
          namedItems.forEach((item) => moduleData.namedImports.add(item));
          if (moduleData.isTypeImport && !isTypeImport) {
            moduleData.isTypeImport = false;
          }
        }
      }
    }
  }

  const mergedImports = [];

  moduleImports.forEach((moduleData, modulePath) => {
    let importStatement = "import ";

    if (moduleData.isTypeImport) {
      importStatement += "type ";
    }

    if (moduleData.defaultImport) {
      importStatement += moduleData.defaultImport;
      if (moduleData.namedImports.size > 0) {
        importStatement += ", ";
      }
    }

    if (moduleData.namedImports.size > 0) {
      importStatement += `{ ${Array.from(moduleData.namedImports).join(", ")} }`;
    }

    importStatement += ` from '${modulePath}';`;
    mergedImports.push(importStatement);
  });

  return mergedImports;
}

function addImportsToComponent(componentPath, imports) {
  if (!imports || imports.length === 0) return;

  const componentCode = fs.readFileSync(componentPath, "utf8");
  const existingImports = [];
  const importRegex = /import\s+[^;]+;/g;
  let match;

  while ((match = importRegex.exec(componentCode)) !== null) {
    existingImports.push(match[0]);
  }

  const allImports = [...existingImports, ...imports];
  const mergedImports = mergeImportsEnhanced(allImports);
  const firstImportIndex = componentCode.indexOf("import ");

  if (firstImportIndex === -1) return;

  let endOfImportsBlock = -1;
  const lastImportEndRegex = /import[^;]*;/g;
  let lastMatch;

  while ((match = lastImportEndRegex.exec(componentCode)) !== null) {
    lastMatch = match;
  }

  if (lastMatch) {
    endOfImportsBlock = lastMatch.index + lastMatch[0].length;
    const nextNewline = componentCode.indexOf("\n", endOfImportsBlock);
    if (nextNewline !== -1) {
      endOfImportsBlock = nextNewline + 1;
    }
  } else {
    endOfImportsBlock = firstImportIndex;
  }

  const newComponentCode =
    componentCode.substring(0, firstImportIndex) +
    mergedImports.join("\n") +
    "\n\n" +
    componentCode.substring(endOfImportsBlock);

  fs.writeFileSync(componentPath, newComponentCode);
}

function replaceTemplateVariables(code, variables) {
  if (!code || !variables) return code;

  return code.replace(/<%=\s*([^%\s]+)\s*%>/g, (match, variableName) => {
    if (variables && variables[variableName] !== undefined) {
      return variables[variableName];
    }
    return match;
  });
}

module.exports = {
  addImportsToComponent,
  mergeImportsEnhanced,
  replaceTemplateVariables,
};

