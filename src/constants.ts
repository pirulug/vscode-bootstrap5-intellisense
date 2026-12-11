export const EXTENSION_NAMESPACE = "bootstrap5Intellisense";

export const BOOTSTRAP_DOCS_VERSION = "5.3";
export const BOOTSTRAP_DOCS_BASE_URL = `https://getbootstrap.com/docs/${BOOTSTRAP_DOCS_VERSION}`;

export const DEFAULT_LANGUAGES: readonly string[] = [
  "html",
  "php",
  "javascript",
  "javascriptreact",
  "typescript",
  "typescriptreact",
  "vue",
  "svelte",
  "blade",
  "twig",
  "ejs",
  "handlebars",
  "astro",
];

export const COMPLETION_TRIGGER_CHARACTERS: readonly string[] = [
  " ",
  '"',
  "'",
  "`",
  "=",
  "-",
];

export const MAX_CONTEXT_LOOKBACK_LINES = 10;
