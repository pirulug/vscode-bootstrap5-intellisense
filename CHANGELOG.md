# Change Log

## [0.2.0] - 2026-12-11
### Added
- **Modular Architecture**: Refactored the extension into dedicated modules under `src/config`, `src/data`, `src/providers`, and `src/utils`.
- **Extension Settings**: Added VS Code configuration options for enabling/disabling IntelliSense, hover behavior, duplicate class filtering, custom classes, and additional languages.
- **Expanded Language Support**: Added out-of-the-box support for Vue, Svelte, Blade, Twig, EJS, Handlebars, and Astro.
- **Template Literals, Escaped Strings & Class Helpers**: Added support for multi-line attributes, PHP escaped quotes (`\"`), JSX template literals, and `clsx` / `classNames` / `cn` helpers.
- **Bootstrap 5.3 Colors & Direct Docs Links**: Added subtle/emphasis color tokens and direct section links to Bootstrap 5.3 documentation.

### Improved
- **Completion Performance**: Pre-built and cached completion items instead of recreating all items on every keystroke.
- **Duplicate Filtering**: Automatically hides classes already used in the active `class` attribute.
- **Context-Aware Hover**: Prevents false-positive hover tooltips outside `class` / `className` attributes by default.
- **Repository Metadata**: Updated repository, homepage, and issue links to `https://github.com/pirulug/vscode-bootstrap5-intellisense`.

## [0.1.0] - 2026-04-06
### Added
- **Full JavaScript & TypeScript Support**: IntelliSense now works in `.js` and `.ts` files.
- **React (JSX & TSX) Support**: Automatically detects `className="..."` attributes.
- **Color Previews**: Visual color swatches in the IntelliSense list for color-related classes (`text-*`, `bg-*`, `btn-*`, etc.).
- **Hover Documentation**: Hovering over a Bootstrap class shows its description, color hex (if applicable), and a link to official documentation.
- **Expanded Language Support**: Support for `javascript`, `javascriptreact`, `typescript`, and `typescriptreact`.

### Improved
- **Better Detection Regex**: Improved matching for `class` and `className` across multiple lines.
- **Performance**: Optimized class lookups using `Set` for hover providers.
- **Project Structure**: Refactored extension logic into dedicated provider classes.

## [0.0.2] - 2026-01-29
### Added
- IntelliSense support for Bootstrap 5 classes inside PHP files (`.php`).
- Class autocompletion inside HTML embedded in PHP strings (e.g. `echo`, `print`, quoted strings).

### Improved
- Smarter class suggestions filtered by the currently typed class name.
- Correct replacement of the active class fragment instead of appending text.
- Autocompletion triggered after spaces inside the `class` attribute.
- Performance improvement by loading `classes.json` only once on extension activation.

## [0.0.1] - Initial Release
### Added
- Bootstrap 5 class IntelliSense for HTML files.
