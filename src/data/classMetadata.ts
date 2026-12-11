import { BOOTSTRAP_DOCS_BASE_URL } from "../constants";
import { BootstrapClassMetadata } from "../types";
import { getColorHex } from "./colorPalette";

interface MetadataRule {
  prefixes: readonly string[];
  category: string;
  description: string;
  docsPath: string;
}

const METADATA_RULES: readonly MetadataRule[] = [
  // Components
  {
    prefixes: ["accordion"],
    category: "Components",
    description: "Accordion component style",
    docsPath: "components/accordion/",
  },
  {
    prefixes: ["alert"],
    category: "Components",
    description: "Alert component style",
    docsPath: "components/alerts/",
  },
  {
    prefixes: ["badge"],
    category: "Components",
    description: "Badge component style",
    docsPath: "components/badge/",
  },
  {
    prefixes: ["breadcrumb"],
    category: "Components",
    description: "Breadcrumb navigation component",
    docsPath: "components/breadcrumb/",
  },
  {
    prefixes: ["btn-group", "btn-toolbar"],
    category: "Components",
    description: "Button group component",
    docsPath: "components/button-group/",
  },
  {
    prefixes: ["btn-close"],
    category: "Components",
    description: "Close button component",
    docsPath: "components/close-button/",
  },
  {
    prefixes: ["btn"],
    category: "Components",
    description: "Button component style",
    docsPath: "components/buttons/",
  },
  {
    prefixes: ["card"],
    category: "Components",
    description: "Card component style",
    docsPath: "components/card/",
  },
  {
    prefixes: ["carousel"],
    category: "Components",
    description: "Carousel slideshow component",
    docsPath: "components/carousel/",
  },
  {
    prefixes: ["collapse", "collapsing"],
    category: "Components",
    description: "Collapse visibility toggle component",
    docsPath: "components/collapse/",
  },
  {
    prefixes: ["dropdown", "dropup", "dropend", "dropstart"],
    category: "Components",
    description: "Dropdown menu component",
    docsPath: "components/dropdowns/",
  },
  {
    prefixes: ["list-group"],
    category: "Components",
    description: "List group component",
    docsPath: "components/list-group/",
  },
  {
    prefixes: ["modal"],
    category: "Components",
    description: "Modal dialog component",
    docsPath: "components/modal/",
  },
  {
    prefixes: ["navbar"],
    category: "Components",
    description: "Navbar component style",
    docsPath: "components/navbar/",
  },
  {
    prefixes: ["nav", "tab-"],
    category: "Components",
    description: "Navigation and tabs component",
    docsPath: "components/navs-tabs/",
  },
  {
    prefixes: ["offcanvas"],
    category: "Components",
    description: "Offcanvas sidebar component",
    docsPath: "components/offcanvas/",
  },
  {
    prefixes: ["page-", "pagination"],
    category: "Components",
    description: "Pagination component",
    docsPath: "components/pagination/",
  },
  {
    prefixes: ["placeholder"],
    category: "Components",
    description: "Loading placeholder component",
    docsPath: "components/placeholders/",
  },
  {
    prefixes: ["popover"],
    category: "Components",
    description: "Popover overlay component",
    docsPath: "components/popovers/",
  },
  {
    prefixes: ["progress"],
    category: "Components",
    description: "Progress bar component",
    docsPath: "components/progress/",
  },
  {
    prefixes: ["spinner-"],
    category: "Components",
    description: "Loading spinner component",
    docsPath: "components/spinners/",
  },
  {
    prefixes: ["toast"],
    category: "Components",
    description: "Toast notification component",
    docsPath: "components/toasts/",
  },
  {
    prefixes: ["tooltip"],
    category: "Components",
    description: "Tooltip component",
    docsPath: "components/tooltips/",
  },

  // Forms
  {
    prefixes: ["input-group"],
    category: "Forms",
    description: "Input group form control",
    docsPath: "forms/input-group/",
  },
  {
    prefixes: ["form-floating"],
    category: "Forms",
    description: "Floating form label",
    docsPath: "forms/floating-labels/",
  },
  {
    prefixes: ["form-check", "form-switch"],
    category: "Forms",
    description: "Checkbox, radio, or switch form control",
    docsPath: "forms/checks-radios/",
  },
  {
    prefixes: ["form-select"],
    category: "Forms",
    description: "Select dropdown form control",
    docsPath: "forms/select/",
  },
  {
    prefixes: ["form-range"],
    category: "Forms",
    description: "Range slider form control",
    docsPath: "forms/range/",
  },
  {
    prefixes: ["form-", "col-form-label"],
    category: "Forms",
    description: "Form control or layout utility",
    docsPath: "forms/overview/",
  },
  {
    prefixes: ["is-valid", "is-invalid", "valid-", "invalid-", "was-validated"],
    category: "Forms",
    description: "Form validation state or feedback",
    docsPath: "forms/validation/",
  },

  // Layout
  {
    prefixes: ["container"],
    category: "Layout",
    description: "Responsive layout container",
    docsPath: "layout/containers/",
  },
  {
    prefixes: ["row", "col", "offset-"],
    category: "Layout",
    description: "Responsive grid system utility",
    docsPath: "layout/grid/",
  },
  {
    prefixes: ["g-", "gx-", "gy-"],
    category: "Layout",
    description: "Grid gutter spacing utility",
    docsPath: "layout/gutters/",
  },
  {
    prefixes: ["z-"],
    category: "Layout",
    description: "Z-index stacking utility",
    docsPath: "utilities/z-index/",
  },

  // Content
  {
    prefixes: ["table"],
    category: "Content",
    description: "Table styling or responsive wrapper",
    docsPath: "content/tables/",
  },
  {
    prefixes: ["img-"],
    category: "Content",
    description: "Image styling utility",
    docsPath: "content/images/",
  },
  {
    prefixes: ["figure"],
    category: "Content",
    description: "Figure and caption styling",
    docsPath: "content/figures/",
  },
  {
    prefixes: [
      "display-",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "lead",
      "blockquote",
      "list-unstyled",
      "list-inline",
      "initialism",
      "mark",
      "small",
    ],
    category: "Content",
    description: "Typography styling class",
    docsPath: "content/typography/",
  },

  // Helpers
  {
    prefixes: ["text-bg-"],
    category: "Helpers",
    description: "Combined background and contrasting text color helper",
    docsPath: "helpers/color-background/",
  },
  {
    prefixes: ["link-"],
    category: "Helpers",
    description: "Colored or styled link utility",
    docsPath: "helpers/colored-links/",
  },
  {
    prefixes: ["ratio"],
    category: "Helpers",
    description: "Aspect ratio helper",
    docsPath: "helpers/ratio/",
  },
  {
    prefixes: ["fixed-", "sticky-"],
    category: "Helpers",
    description: "Fixed or sticky positioning helper",
    docsPath: "helpers/position/",
  },
  {
    prefixes: ["vstack", "hstack"],
    category: "Helpers",
    description: "Vertical or horizontal flex stack helper",
    docsPath: "helpers/stacks/",
  },
  {
    prefixes: ["visually-hidden"],
    category: "Helpers",
    description: "Screen-reader accessibility helper",
    docsPath: "helpers/visually-hidden/",
  },
  {
    prefixes: ["stretched-link"],
    category: "Helpers",
    description: "Stretched clickable container link helper",
    docsPath: "helpers/stretched-link/",
  },
  {
    prefixes: ["text-truncate"],
    category: "Helpers",
    description: "Ellipsis text truncation helper",
    docsPath: "helpers/text-truncation/",
  },
  {
    prefixes: ["vr"],
    category: "Helpers",
    description: "Vertical rule divider helper",
    docsPath: "helpers/vertical-rule/",
  },
  {
    prefixes: ["clearfix"],
    category: "Helpers",
    description: "Clearfix float helper",
    docsPath: "helpers/clearfix/",
  },
  {
    prefixes: ["focus-ring"],
    category: "Helpers",
    description: "Custom focus ring helper",
    docsPath: "helpers/focus-ring/",
  },
  {
    prefixes: ["icon-link"],
    category: "Helpers",
    description: "Icon link alignment helper",
    docsPath: "helpers/icon-link/",
  },

  // Utilities
  {
    prefixes: ["bg-"],
    category: "Utilities",
    description: "Background color or gradient utility",
    docsPath: "utilities/background/",
  },
  {
    prefixes: ["border"],
    category: "Utilities",
    description: "Border width, color, or style utility",
    docsPath: "utilities/borders/",
  },
  {
    prefixes: ["rounded"],
    category: "Utilities",
    description: "Border radius utility",
    docsPath: "utilities/borders/#radius",
  },
  {
    prefixes: ["d-"],
    category: "Utilities",
    description: "Display property utility",
    docsPath: "utilities/display/",
  },
  {
    prefixes: ["flex-", "justify-", "align-items-", "align-self-", "align-content-", "order-"],
    category: "Utilities",
    description: "Flexbox layout utility",
    docsPath: "utilities/flex/",
  },
  {
    prefixes: ["align-"],
    category: "Utilities",
    description: "Vertical alignment utility",
    docsPath: "utilities/vertical-align/",
  },
  {
    prefixes: ["float-"],
    category: "Utilities",
    description: "Float positioning utility",
    docsPath: "utilities/float/",
  },
  {
    prefixes: ["user-select-", "pe-none", "pe-auto"],
    category: "Utilities",
    description: "User interaction utility",
    docsPath: "utilities/interactions/",
  },
  {
    prefixes: ["object-fit-"],
    category: "Utilities",
    description: "Object fit utility",
    docsPath: "utilities/object-fit/",
  },
  {
    prefixes: ["opacity-"],
    category: "Utilities",
    description: "Opacity utility",
    docsPath: "utilities/opacity/",
  },
  {
    prefixes: ["overflow-"],
    category: "Utilities",
    description: "Overflow behavior utility",
    docsPath: "utilities/overflow/",
  },
  {
    prefixes: ["position-", "top-", "bottom-", "start-", "end-", "translate-"],
    category: "Utilities",
    description: "Positioning utility",
    docsPath: "utilities/position/",
  },
  {
    prefixes: ["shadow"],
    category: "Utilities",
    description: "Box shadow utility",
    docsPath: "utilities/shadows/",
  },
  {
    prefixes: ["w-", "h-", "mw-", "mh-", "vw-", "vh-", "min-vw-", "min-vh-"],
    category: "Utilities",
    description: "Width or height sizing utility",
    docsPath: "utilities/sizing/",
  },
  {
    prefixes: [
      "m-",
      "mt-",
      "mb-",
      "ms-",
      "me-",
      "mx-",
      "my-",
      "p-",
      "pt-",
      "pb-",
      "ps-",
      "pe-",
      "px-",
      "py-",
      "gap-",
      "row-gap-",
      "column-gap-",
    ],
    category: "Utilities",
    description: "Margin, padding, or gap spacing utility",
    docsPath: "utilities/spacing/",
  },
  {
    prefixes: ["text-", "fs-", "fw-", "fst-", "lh-", "font-"],
    category: "Utilities",
    description: "Text color, alignment, size, or font utility",
    docsPath: "utilities/text/",
  },
  {
    prefixes: ["visible", "invisible"],
    category: "Utilities",
    description: "Visibility utility",
    docsPath: "utilities/visibility/",
  },
];

/**
 * Returns rich metadata (category, description, Bootstrap 5.3 docs URL, and optional color hex)
 * for a given Bootstrap class name.
 */
export function getClassMetadata(className: string): BootstrapClassMetadata {
  const colorHex = getColorHex(className);

  for (const rule of METADATA_RULES) {
    if (
      rule.prefixes.some((prefix) =>
        prefix.endsWith("-")
          ? className.startsWith(prefix)
          : className === prefix || className.startsWith(`${prefix}-`)
      )
    ) {
      return {
        category: rule.category,
        description: rule.description,
        docsUrl: `${BOOTSTRAP_DOCS_BASE_URL}/${rule.docsPath}`,
        colorHex,
      };
    }
  }

  return {
    category: "Bootstrap 5",
    description: "Bootstrap 5 utility or component class",
    docsUrl: `${BOOTSTRAP_DOCS_BASE_URL}/search/?q=${encodeURIComponent(
      className
    )}`,
    colorHex,
  };
}
