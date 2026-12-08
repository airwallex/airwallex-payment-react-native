function camelCaseToSnakeCase(str: string): string {
  return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}

function isPlainObject(val: unknown): val is Record<string, any> {
  if (typeof val !== "object" || val === null || Array.isArray(val)) {
    return false;
  }
  const proto = Object.getPrototypeOf(val);
  return proto === Object.prototype || proto === null;
}

export function transformKeysToSnakeCase(
  obj: Record<string, any> | undefined
): Record<string, any> {
  if (!obj || typeof obj !== "object") {
    return {};
  }

  const transformed: Record<string, any> = {};

  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) {
      continue;
    }
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      continue;
    }
    const snakeKey = camelCaseToSnakeCase(key);
    const val = obj[key];
    if (Array.isArray(val)) {
      transformed[snakeKey] = val.map((item) =>
        isPlainObject(item) ? transformKeysToSnakeCase(item) : item
      );
    } else if (isPlainObject(val)) {
      transformed[snakeKey] = transformKeysToSnakeCase(val);
    } else {
      transformed[snakeKey] = val;
    }
  }

  return transformed;
}
