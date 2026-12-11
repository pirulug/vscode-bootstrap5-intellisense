import { ClassContextResult } from "../types";

/**
 * Regex patterns that match an open class attribute or class helper right before the cursor.
 * Each pattern captures the inner class string in group 1.
 */
const CLASS_CONTEXT_PATTERNS: readonly RegExp[] = [
  // Escaped double quotes (e.g. PHP/JS strings: echo "<div class=\"btn ")
  /(?:class|className)\s*=\s*\\"((?:[^"\\]|\\(?!"))*)$/,
  // Escaped single quotes (e.g. PHP/JS strings: echo '<div class=\'btn ')
  /(?:class|className)\s*=\s*\\'((?:[^'\\]|\\(?!'))*)$/,
  // Standard double-quoted attribute (single or multi-line)
  /(?:class|className)\s*=\s*"([^"]*)$/,
  // Standard single-quoted attribute (single or multi-line)
  /(?:class|className)\s*=\s*'([^']*)$/,
  // JSX/TSX template literal: className={`btn ...`}
  /(?:class|className)\s*=\s*\{\s*`([^`]*)$/,
  // Common class-merging helpers with double quotes: clsx("btn ", "text-
  /\b(?:clsx|classNames|classnames|cn)\s*\([^)]*"([^"]*)$/,
  // Common class-merging helpers with single quotes: clsx('btn ', 'text-
  /\b(?:clsx|classNames|classnames|cn)\s*\([^)]*'([^']*)$/,
  // Common class-merging helpers with template literal: clsx(`btn `)
  /\b(?:clsx|classNames|classnames|cn)\s*\([^)]*`([^`]*)$/,
];

/**
 * Checks if a template-literal fragment currently has an unclosed `${...` expression.
 * If so, extracts a nested quoted string inside that expression if the cursor is inside one.
 */
function resolveTemplateExpression(fragment: string): string | undefined {
  const lastExprStart = fragment.lastIndexOf("${");
  if (lastExprStart === -1) {
    return fragment;
  }

  const afterExprStart = fragment.slice(lastExprStart + 2);
  if (afterExprStart.includes("}")) {
    // Strip completed ${...} blocks so their tokens are not treated as CSS classes
    return fragment.replace(/\$\{[^}]*\}/g, " ");
  }

  // Cursor is inside an unclosed `${...` interpolation.
  // Allow completion if cursor is inside a quoted string inside the expression (e.g. `${active ? 'btn-`)
  const nestedQuoteMatch = afterExprStart.match(/(?:"([^"]*)|'([^']*))$/);
  if (!nestedQuoteMatch) {
    return undefined;
  }

  const completedPrefix = fragment
    .slice(0, lastExprStart)
    .replace(/\$\{[^}]*\}/g, " ");
  const nestedText = nestedQuoteMatch[1] ?? nestedQuoteMatch[2] ?? "";
  return `${completedPrefix} ${nestedText}`;
}

/**
 * Extracts the active Bootstrap class token and already-used classes when the cursor
 * is inside a supported `class`, `className`, or class helper context.
 */
export function extractClassContext(
  textBeforeCursor: string
): ClassContextResult | undefined {
  for (let i = 0; i < CLASS_CONTEXT_PATTERNS.length; i++) {
    const pattern = CLASS_CONTEXT_PATTERNS[i];
    const match = textBeforeCursor.match(pattern);
    if (!match) {
      continue;
    }

    let rawValue = match[1];

    // Template literal patterns (indices 4 and 7) may contain `${...}` expressions
    if (i === 4 || i === 7) {
      const resolved = resolveTemplateExpression(rawValue);
      if (resolved === undefined) {
        return undefined;
      }
      rawValue = resolved;
    }

    const trailingWhitespace = /\s$/.test(rawValue);
    const tokens = rawValue.trim().length > 0 ? rawValue.trim().split(/\s+/) : [];

    const currentWord = trailingWhitespace ? "" : tokens.pop() ?? "";
    const usedClasses = new Set(tokens.filter((token) => token.length > 0));

    return {
      currentWord,
      usedClasses,
    };
  }

  return undefined;
}

/**
 * Returns true if the position right before a word is inside a supported
 * `class`, `className`, or class helper attribute.
 */
export function isInsideClassAttribute(textBeforeWordStart: string): boolean {
  return extractClassContext(textBeforeWordStart) !== undefined;
}
