const nargs = /\{([0-9a-zA-Z_\|]+)\}/g;

/**
 * 迁移自 mono-core 的轻量模板替换能力。
 */
export function stringTemplate(
  source: string,
  params: Record<string, string | number | undefined | null>
) {
  return source.replace(nargs, (match, key, index) => {
    if (source[index - 1] === "{" && source[index + match.length] === "}") {
      return key;
    }

    const keys = key.split("|");

    for (const currentKey of keys) {
      const value = params[currentKey];

      if (value !== null && value !== undefined) {
        return String(value);
      }
    }

    return "";
  });
}

