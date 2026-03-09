# @bloom/foundations

Design tokens for the Bloom Design System. The single source of truth for color, typography, spacing, radius, shadow, motion, and z-index — compiled to CSS custom properties, SCSS variables, JavaScript constants, and TypeScript declarations.

---

## Installation

```bash
npm install @bloom/foundations
```

---

## Usage

### CSS (recommended)

Import the full token set and apply the `.bloom-theme` class to your root element:

```html
<link rel="stylesheet" href="node_modules/@bloom/foundations/dist/tokens.css" />
<body class="bloom-theme">...</body>
```

Or import in your CSS/SCSS:

```css
@import '@bloom/foundations/dist/tokens.css';
```

Then use tokens as CSS custom properties:

```css
.button-primary {
  background: var(--bloom-color-action-default);
  color: var(--bloom-color-text-on-action);
  border-radius: var(--bloom-radius-button);
  padding: var(--bloom-spacing-component-padding-md) var(--bloom-spacing-component-padding-lg);
  transition: box-shadow var(--bloom-motion-duration-quick) var(--bloom-motion-easing-spring);
}
```

### Scoped imports

Import only what you need:

```css
/* Semantic tokens only — for theming overrides */
@import '@bloom/foundations/dist/tokens.semantic.css';

/* Primitive ramps only — color steps, spacing scale, etc. */
@import '@bloom/foundations/dist/tokens.primitive.css';
```

### JavaScript / TypeScript

```ts
import { BloomColorActionDefault, BloomRadiusButton } from '@bloom/foundations';

// Use in CSS-in-JS, Storybook args, Jest assertions, etc.
const styles = {
  background: BloomColorActionDefault,
  borderRadius: BloomRadiusButton,
};
```

### SCSS

```scss
@import '@bloom/foundations/dist/tokens.scss';

.button-primary {
  background: $bloom-color-action-default;
  border-radius: $bloom-radius-button;
}
```

> ⚠ SCSS variables are compiled static values — they do not support runtime theming. Use CSS custom properties for any theming or override needs.

---

## Token files

All source tokens live in `tokens/`. Each file has two layers: a **primitive** scale (raw values) and a **semantic** layer (purpose-mapped aliases).

| File | Contents |
|---|---|
| `tokens/color.json` | Primitive color ramps (10 steps each) + semantic tokens for action, accent, secondary, success, warning, error, bg, border, and text |
| `tokens/typography.json` | Font families, type scale, weights, line heights, letter spacing, and named text styles |
| `tokens/spacing.json` | 4px base grid with numeric scale + semantic component, layout, and touch target tokens |
| `tokens/radius.json` | Border radius scale + semantic per-component mappings |
| `tokens/shadow.json` | Elevation scale, colored lift shadows, focus rings, and inset shadows |
| `tokens/motion.json` | Duration scale, easing curves (including spring), and semantic per-interaction animation tokens |
| `tokens/z-index.json` | Named stacking layers for consistent z-index across micro-frontends |

---

## Token naming

Tokens follow a three-part naming convention:

```
--bloom-[category]-[semantic-name]-[variant]
```

Examples:

```css
--bloom-color-action-default      /* Primary button fill */
--bloom-color-action-text-on      /* Text color on primary button */
--bloom-color-accent-default      /* Raspberry — secondary button, links */
--bloom-color-error-surface       /* Background tint for error states */
--bloom-color-text-muted          /* Subdued text */

--bloom-spacing-4                 /* 16px — from numeric scale */
--bloom-spacing-component-padding-md   /* 16px — semantic alias */
--bloom-spacing-touch-target-min  /* 44px — WCAG 2.5.5 minimum */

--bloom-radius-button             /* 9999px — pill */
--bloom-radius-card               /* 28px */
--bloom-radius-input              /* 12px */

--bloom-shadow-md                 /* Default card shadow */
--bloom-shadow-lift-raspberry     /* Raspberry-tinted hover lift */
--bloom-shadow-focus-ink          /* Ink focus ring */
--bloom-shadow-focus-error        /* Error state focus ring */

--bloom-motion-duration-quick     /* 150ms */
--bloom-motion-easing-spring      /* cubic-bezier(0.34, 1.56, 0.64, 1) */

--bloom-z-index-modal             /* 400 */
--bloom-z-index-toast             /* 500 */
--bloom-z-index-tooltip           /* 600 */
```

---

## Color system

The color system has two layers.

**Primitive ramps** are the raw color steps (50–900) for each hue. Use these only when building new semantic tokens — never reference primitive steps directly in component code.

**Semantic tokens** map primitives to purpose. Always use semantic tokens in components.

### Palette

| Name | Default | Role |
|---|---|---|
| Raspberry | `#D4396B` | Brand accent · Secondary button · Focus ring · Links · Toggle on |
| Sea | `#6698CC` | Cool balance · Info states · Radio checked · Decorative surfaces |
| Butter | `#F2D88F` | Warm accent surface · Panel backgrounds |
| Tangerine | `#F08C21` | Warning · CTA accent · Away status |
| Matcha | `#B4B534` | Success · Online status |
| Ink | `#1C1A15` | Primary text · Primary button fill · Near-black |
| Cream | `#FAF7F2` | Page/app background · Warm-tinted white |

### Semantic color tokens

```
color.action.*       Primary button — ink fill
color.accent.*       Raspberry — secondary button, links, toggles
color.secondary.*    Sea — info, radio, decorative
color.success.*      Matcha 700 (#5C6C12) — AA compliant dark step
color.warning.*      Tangerine 700 (#B05E10) — AA compliant dark step
color.error.*        #8B1A1A — dark red, AAA on white (9.29:1)
color.bg.*           Surface backgrounds
color.border.*       Border colors including focus and error states
color.text.*         Text colors for all contexts
```

### Accessibility notes

- `color.success.default` and `color.warning.default` point to **step 700** of their ramps, not the brand step. The brand steps (tangerine-500, matcha-400) fail WCAG AA on white. Brand steps are surface/decorative only.
- `color.error.default` (`#8B1A1A`) is a dark red chosen for maximum luminance separation from raspberry (2.03:1) while remaining AAA on white (9.29:1).
- All semantic text and interactive tokens meet WCAG AA at minimum.

---

## Input states

Bloom's input state system satisfies WCAG 1.4.1 (color not the sole means of conveying information). Each state is differentiated by multiple independent signals:

| State | Border | Ring | Background | Icon | Label | Helper text |
|---|---|---|---|---|---|---|
| Default | Neutral thin | — | White | Neutral | Muted | Hint |
| Focused | Ink 2px | Ink glow | White | Neutral | Ink | Hint |
| Error | Dark red 2px | — | Red tint | ✕ | Red | ✕ Error message |
| Focused + Error | Dark red 2px | Red glow | Red tint | ✕ | Red | ✕ Error message |
| Valid | Matcha 2px | — | Green tint | ✓ | Matcha | ✓ Positive |
| Disabled | Neutral thin | — | Warm grey | 🔒 | Muted | Instructional |

Focus and error are always distinguishable: **focus owns the ring shape, error owns the icon + label color + background tint + helper text**. When both states are present simultaneously, error wins the border color and focus wins the ring.

---

## Motion

The motion system includes spring easing curves for expressive interactions and always respects `prefers-reduced-motion`.

```css
/* Standard usage */
transition: transform var(--bloom-motion-duration-quick) var(--bloom-motion-easing-spring);

/* Reduced motion — apply in your component or globally */
@media (prefers-reduced-motion: reduce) {
  * {
    transition-duration: var(--bloom-motion-duration-reduce-motion-duration-override) !important;
    animation-duration: var(--bloom-motion-duration-reduce-motion-duration-override) !important;
    transition-timing-function: var(--bloom-motion-easing-reduce-motion-easing-override) !important;
  }
}
```

Spring easing curves:

| Token | Curve | Character |
|---|---|---|
| `--bloom-motion-easing-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Overshoots slightly — playful |
| `--bloom-motion-easing-spring-soft` | `cubic-bezier(0.34, 1.20, 0.64, 1)` | Gentle overshoot — cards, modals |
| `--bloom-motion-easing-spring-snappy` | `cubic-bezier(0.34, 1.80, 0.64, 1)` | Pronounced bounce — use sparingly |

---

## Z-index layers

Always reference z-index by semantic name. Never hardcode z-index values in component code.

| Token | Value | Use |
|---|---|---|
| `--bloom-z-index-below` | `-1` | Background decorative elements |
| `--bloom-z-index-base` | `0` | Default document flow |
| `--bloom-z-index-raised` | `1` | Card hover lift |
| `--bloom-z-index-dropdown` | `100` | Dropdowns, popovers, date pickers |
| `--bloom-z-index-sticky` | `200` | Sticky headers, floating toolbars |
| `--bloom-z-index-overlay` | `300` | Modal/drawer backdrops |
| `--bloom-z-index-modal` | `400` | Modal dialogs, drawers |
| `--bloom-z-index-toast` | `500` | Toast notifications |
| `--bloom-z-index-tooltip` | `600` | Tooltips |
| `--bloom-z-index-skip-link` | `9999` | Accessibility skip navigation |

---

## Build

```bash
# Install dependencies
npm install

# Build all platforms
npm run build

# Watch mode
npm run dev
```

Output is written to `dist/`. The `dist/` folder is committed and published — consumers do not need to run the build themselves.

### Build outputs

```
dist/
  tokens.css           All tokens as CSS custom properties
  tokens.semantic.css  Semantic layer only
  tokens.primitive.css Primitive ramps only
  tokens.scss          SCSS variables (static)
  tokens.js            ESM JavaScript constants
  tokens.d.ts          TypeScript declarations
  tokens.json          Flat JSON map
```

---

## Package scripts

```json
{
  "build": "style-dictionary build --config style-dictionary.config.js",
  "dev":   "style-dictionary build --config style-dictionary.config.js --watch",
  "clean": "rm -rf dist"
}
```

---

## Architecture

Bloom DS follows a layered package architecture:

```
@bloom/foundations     ← You are here
    ↓ tokens (CSS custom properties)
@bloom/components      ← StencilJS web components
    ↓ compiled to custom elements
@bloom/react           ← React wrapper (auto-generated)
@bloom/angular         ← Angular wrapper (auto-generated)
```

`@bloom/foundations` has zero runtime dependencies. It is a pure token package — no JavaScript framework, no component code.

---

## Typography

Two typefaces, three weights each.

**Fraunces** — display face. Variable font with optical sizing. Use at 900 for headings and logotype, 300 italic for accent/subtitle moments.

**DM Sans** — body and UI face. Use at 400 for body copy, 500 for emphasis, 600 for labels and buttons.

```html
<!-- Google Fonts — include once in your app shell -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,900;1,9..144,300&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
```

---

## Contributing

Token changes must go through a design review before merging. When proposing new semantic tokens:

1. Check whether an existing token covers the use case
2. Confirm WCAG AA compliance for any color token used for text or interactive states
3. Add a `note` field in the source JSON documenting the token's purpose and any constraints
4. Run `npm run build` and commit the `dist/` output alongside the source change

---

## License

MIT
