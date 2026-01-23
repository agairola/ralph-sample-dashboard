// Test pattern: Prototype pollution vulnerability

export function mergeObjects(target: Record<string, unknown>, source: Record<string, unknown>): Record<string, unknown> {
  // INTENTIONAL: Prototype pollution - no __proto__ check
  for (const key in source) {
    if (typeof source[key] === "object" && source[key] !== null) {
      target[key] = mergeObjects(
        (target[key] as Record<string, unknown>) || {},
        source[key] as Record<string, unknown>
      );
    } else {
      target[key] = source[key];
    }
  }
  return target;
}
