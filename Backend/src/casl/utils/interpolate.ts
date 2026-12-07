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
 * Interpolates a JSON string by replacing {{placeholders}} with actual values
 * from vars. Placeholders use the double-brace form (e.g. "{{userId}}") to
 * match the format used when seeding permissions.
 */
export function interpolate<T = unknown>(
  template: string,
  vars: Record<string, unknown>,
): T {
  return JSON.parse(template, (_, rawValue: unknown) => {
    if (typeof rawValue !== 'string') {
      return rawValue;
    }

    const match = rawValue.match(/^\{\{\s*([\w.]+)\s*\}\}$/);
    if (!match) {
      return rawValue;
    }

    const value = get(vars, match[1]);

    return typeof value === 'undefined' ? '' : value;
  }) as T;
}
