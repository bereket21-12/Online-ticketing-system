/**
 * Safely gets a nested property value from an object using dot-notation path.
 */
export function get(
  obj: Record<string, unknown>,
  path: string,
  defaultValue?: unknown,
): unknown {
  const keys = path.split('.');
  let result: unknown = obj;

  for (const key of keys) {
    if (typeof result !== 'object' || result === null) {
      return defaultValue;
    }
    result = (result as Record<string, unknown>)[key];
    if (typeof result === 'undefined') {
      return defaultValue;
    }
  }

  return result;
}

/**
 * Interpolates a JSON string by replacing $placeholders with actual values from vars.
 */
export function interpolate<T = unknown>(
  template: string,
  vars: Record<string, unknown>,
): T {
  return JSON.parse(template, (_, rawValue: unknown) => {
    if (typeof rawValue !== 'string' || !rawValue.startsWith('$')) {
      return rawValue;
    }

    const name = rawValue.slice(1);
    const value = get(vars, name);

    return typeof value === 'undefined' ? '' : value;
  }) as T;
}
