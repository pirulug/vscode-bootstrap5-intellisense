# Bootstrap 5 IntelliSense

![GitHub package.json version](https://img.shields.io/github/package-json/v/pirulug/vscode-bootstrap5-intellisense?style=for-the-badge)
[![GitHub stars](https://img.shields.io/github/stars/pirulug/vscode-bootstrap5-intellisense?style=for-the-badge)](https://github.com/pirulug/vscode-bootstrap5-intellisense/stargazers)
[![GitHub license](https://img.shields.io/github/license/pirulug/vscode-bootstrap5-intellisense?style=for-the-badge)](https://github.com/pirulug/vscode-bootstrap5-intellisense/blob/master/LICENSE)

**Bootstrap 5 IntelliSense** is a lightweight, modular Visual Studio Code extension designed to provide fast CSS class autocompletion, color previews, and contextual hover documentation for Bootstrap 5 projects.

It works across **HTML, PHP, JavaScript, TypeScript, React (JSX/TSX), Vue, Svelte, Blade, Twig, EJS, Handlebars, and Astro**, and can be extended to any additional language via settings.

## Features

- **Cached High-Performance IntelliSense**: Pre-built completion items and `Set`-backed lookups keep autocompletion instant even across nearly 2,000 Bootstrap 5 classes.
- **Bootstrap 5.3 Color Previews**: Visual color swatches in completions and hover cards for semantic, subtle, and emphasis color utilities (`text-primary`, `bg-success-subtle`, `btn-outline-danger`, `text-bg-dark`, etc.).
- **Context-Aware Hover Documentation**: Hover over any Bootstrap class inside `class` or `className` attributes to see its category, description, color hex, and a direct link to the corresponding Bootstrap 5.3 documentation section.
- **Duplicate Class Filtering**: Automatically hides classes that are already used in the same `class` attribute.
- **Multi-Line, Template Literal & Helper Support**: Works across multi-line attributes, PHP escaped strings (`\"...\"`), JSX template literals (``className={`btn ${active ? 'active' : ''}`}``), and helper calls (`clsx`, `classNames`, `cn`).
- **Configurable**: Add custom project classes, toggle hover or duplicate filtering, and enable additional languages via VS Code settings.

## Supported Languages

- **HTML** (`.html`, `.htm`)
- **PHP** (`.php`)
- **JavaScript / TypeScript** (`.js`, `.ts`)
- **React** (`.jsx`, `.tsx`)
- **Vue / Svelte / Astro** (`.vue`, `.svelte`, `.astro`)
- **Template Engines** (Blade, Twig, EJS, Handlebars)

## Configuration

| Setting | Default | Description |
| --- | --- | --- |
| `bootstrap5Intellisense.enable` | `true` | Enable or disable Bootstrap 5 IntelliSense. |
| `bootstrap5Intellisense.enableHover` | `true` | Enable hover documentation and color previews. |
| `bootstrap5Intellisense.hoverOnlyInClassAttribute` | `true` | Only trigger hover inside `class`, `className`, or class helper expressions. |
| `bootstrap5Intellisense.filterDuplicateClasses` | `true` | Exclude classes already present in the current attribute. |
| `bootstrap5Intellisense.customClasses` | `[]` | Custom CSS classes to include in autocompletion and hover. |
| `bootstrap5Intellisense.additionalLanguages` | `[]` | Extra VS Code language IDs to activate IntelliSense on. |

## Usage

Start typing Bootstrap classes inside a `class`, `className`, or `clsx`/`classNames`/`cn` expression.

### HTML Example
```html
<div class="row">
  <div class="col-md-6 bg-primary text-white p-3">
    Hello Bootstrap!
  </div>
</div>
```

### React (JSX/TSX) Example
```jsx
export const MyComponent = ({ isActive }) => (
  <button className={`btn btn-outline-danger shadow-sm ${isActive ? "active" : ""}`}>
    Click Me
  </button>
);
```

### PHP Example
```php
<?php
echo "<div class=\"alert alert-info border-3 rounded\">";
?>
```

## Development

1. Clone the repository:
   ```bash
   git clone https://github.com/pirulug/vscode-bootstrap5-intellisense.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Compile the extension:
   ```bash
   npm run compile
   ```
4. Run linter and tests:
   ```bash
   npm run lint
   npm test
   ```
5. Package the extension into a `.vsix` file:
   ```bash
   # Install vsce first if you haven't: npm install -g @vscode/vsce
   vsce package
   ```

## License

[MIT License](https://github.com/pirulug/vscode-bootstrap5-intellisense/blob/master/LICENSE)

Developed by [Pirulug](https://github.com/pirulug)

## Contributing

Contributions are welcome. If you have suggestions or find bugs, please open an issue or pull request in the [repository](https://github.com/pirulug/vscode-bootstrap5-intellisense).
