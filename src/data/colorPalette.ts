/**
 * Bootstrap 5.3 color palette and color-class matching utilities.
 */
const BOOTSTRAP_COLORS: ReadonlyArray<readonly [string, string]> = [
  // Subtle & emphasis variants (must come before shorter base tokens)
  ["primary-subtle", "#cfe2ff"],
  ["secondary-subtle", "#e2e3e5"],
  ["success-subtle", "#d1e7dd"],
  ["danger-subtle", "#f8d7da"],
  ["warning-subtle", "#fff3cd"],
  ["info-subtle", "#cff4fc"],
  ["light-subtle", "#fcfcfd"],
  ["dark-subtle", "#ced4da"],
  ["primary-emphasis", "#052c65"],
  ["secondary-emphasis", "#2b2f32"],
  ["success-emphasis", "#0a3622"],
  ["danger-emphasis", "#58151c"],
  ["warning-emphasis", "#664d03"],
  ["info-emphasis", "#055160"],
  ["light-emphasis", "#495057"],
  ["dark-emphasis", "#495057"],
  ["body-secondary", "#6c757d"],
  ["body-tertiary", "#f8f9fa"],
  ["black-50", "rgba(0, 0, 0, 0.5)"],
  ["white-50", "rgba(255, 255, 255, 0.5)"],

  // Core theme colors
  ["primary", "#0d6efd"],
  ["secondary", "#6c757d"],
  ["success", "#198754"],
  ["danger", "#dc3545"],
  ["warning", "#ffc107"],
  ["info", "#0dcaf0"],
  ["light", "#f8f9fa"],
  ["dark", "#212529"],

  // Base colors
  ["white", "#ffffff"],
  ["black", "#000000"],
  ["body", "#212529"],
  ["muted", "#6c757d"],
  ["transparent", "transparent"],
];

const COLOR_CLASS_PREFIXES: readonly string[] = [
  "text-bg-",
  "btn-outline-",
  "list-group-item-",
  "bg-",
  "text-",
  "border-",
  "btn-",
  "link-",
  "alert-",
  "badge-",
  "table-",
];

/**
 * Returns the Bootstrap 5.3 color value for a color-bearing utility/component class,
 * or undefined if the class is not a color class.
 */
export function getColorHex(className: string): string | undefined {
  const matchedPrefix = COLOR_CLASS_PREFIXES.find((prefix) =>
    className.startsWith(prefix)
  );

  if (!matchedPrefix) {
    return undefined;
  }

  const suffix = className.slice(matchedPrefix.length);
  for (const [token, hex] of BOOTSTRAP_COLORS) {
    if (suffix === token) {
      return hex;
    }
  }

  return undefined;
}
