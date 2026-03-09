# @bloom/foundations

Design token foundation for the Bloom Design System. Six full color ramps, typography scale, spacing grid, border radius, shadow elevation, and motion tokens — all built with Style Dictionary.

---

## Installation

```bash
npm install @bloom/foundations
```

---

## Usage

### CSS Custom Properties (recommended)

Import the full token file into your root stylesheet. All tokens are scoped to `:root` and `.bloom-theme`.

```css
/* In your global CSS */
@import '@bloom/foundations/css';
```

Then use tokens anywhere:

```css
.my-button {
  background: var(--bloom-color-semantic-action-default);
  border-radius: var(--bloom-radius-semantic-button);
  padding: var(--bloom-spacing-semantic-component-padding-md);
  transition: transform var(--bloom-motion-semantic-button-hover-duration)
              var(--bloom-motion-semantic-button-hover-easing);
}
```

### Semantic tokens only

If you only want the semantic layer (not primitives):

```css
@import '@bloom/foundations/semantic';
```

### JavaScript / TypeScript

```ts
import { BloomColorSemanticActionDefault } from '@bloom/foundations';

// Use in CSS-in-JS, inline styles, or token validation
console.log(BloomColorSemanticActionDefault); // "#D4396B"
```

### SCSS (legacy consumers)

```scss
@import '@bloom/foundations/scss';

.my-button {
  background: $bloom-color-semantic-action-default;
}
```

> ⚠️ SCSS tokens are static compiled values — no runtime theming capability. Use CSS custom properties for theming support.

---

## Token Structure

```
tokens/
  color.json       6 color ramps (raspberry, sea, butter, tangerine, matcha, neutral)
                   + semantic color mappings
  typography.json  Font families, sizes, weights, line heights, letter spacing
                   + semantic text style tokens
  spacing.json     4px base grid scale (0–128px) + semantic layout/component tokens
  radius.json      Border radius scale (none–pill) + semantic component mappings
  shadow.json      Elevation system with warm-tinted and color-tinted shadows
  motion.json      Duration scale + spring easing curves + semantic animation tokens
  z-index.json     Named stacking layers for multi-MFE environments
```

---

## Color Ramps

Each palette has 10 steps (50–900) with WCAG contrast ratios documented.

| Palette     | Role                        | Primary Step | AA on White |
|-------------|-----------------------------|--------------|-------------|
| Raspberry   | Primary / Brand             | 500          | ✓ 500+      |
| Sea         | Secondary / Informational   | 500          | ✓ 500+      |
| Butter      | Warm Surface / Accent       | 400          | ✓ 600+      |
| Tangerine   | Warning / Accent CTA        | 500          | ✓ 600+      |
| Matcha      | Success / Positive          | 500          | ✓ 500+      |
| Neutral     | Text / Borders / Surfaces   | 900          | ✓ 500+      |

### Semantic Color Token Convention

```
--bloom-color-semantic-{role}-{variant}

Examples:
  --bloom-color-semantic-action-default     Primary button, links
  --bloom-color-semantic-action-hover       Button hover state
  --bloom-color-semantic-action-text        Colored text (AAA)
  --bloom-color-semantic-success-default    Success border
  --bloom-color-semantic-bg-base            Page background
  --bloom-color-semantic-text-default       Primary body text
```

---

## Typography

Two typefaces:

- **Fraunces** — display, headings, logotype (variable optical size, 9–144)
- **DM Sans** — all UI text, labels, body copy

```css
/* Load fonts — add to your HTML <head> or global CSS */
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,900;1,9..144,300&family=DM+Sans:wght@400;500;600&display=swap');
```

---

## Motion

Bloom DS uses spring-based easing for interactive elements:

```
spring:        cubic-bezier(0.34, 1.56, 0.64, 1)   — buttons, cards
spring-soft:   cubic-bezier(0.34, 1.20, 0.64, 1)   — panels, modals
spring-snappy: cubic-bezier(0.34, 1.80, 0.64, 1)   — icon buttons
```

Always respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: var(--bloom-motion-reduce-motion-duration-override) !important;
    transition-duration: var(--bloom-motion-reduce-motion-duration-override) !important;
    animation-timing-function: var(--bloom-motion-reduce-motion-easing-override) !important;
    transition-timing-function: var(--bloom-motion-reduce-motion-easing-override) !important;
  }
}
```

---

## Theming

Tokens are scoped to `:root, .bloom-theme`. For nested theming (e.g. dark mode, white-label):

```css
/* Override semantic tokens in a scoped theme */
.bloom-theme-dark {
  --bloom-color-semantic-bg-base: #1C1A15;
  --bloom-color-semantic-text-default: #FAF7F2;
  /* ... */
}
```

Apply to any element:
```html
<div class="bloom-theme-dark">
  <!-- All child components use dark theme tokens -->
</div>
```

---

## Building from Source

```bash
# Install dependencies
npm install

# Build all output formats
npm run build

# Watch mode during development
npm run build:watch
```

Output files:
```
dist/
  tokens.css          All tokens as CSS custom properties
  tokens.semantic.css Semantic tokens only
  tokens.scss         SCSS variables (static)
  tokens.js           ESM JavaScript export
  tokens.d.ts         TypeScript declarations
  tokens.json         Flat JSON map
```

---

## Related Packages

```
@bloom/foundations    ← you are here
@bloom/components     StencilJS web components
@bloom/react          Auto-generated React wrappers
@bloom/angular        Auto-generated Angular wrappers
```

---

## Accessibility

- All semantic color tokens documented with WCAG contrast ratios
- Semantic text tokens paired with appropriate color tokens for compliant combinations
- Touch target minimums in spacing semantic tokens (44px per WCAG 2.5.5)
- Motion tokens include `prefers-reduced-motion` override values
- Z-index scale includes skip-link layer for keyboard navigation

---

## WCAG Quick Reference

| Token                                | Contrast | Level    |
|--------------------------------------|----------|----------|
| `action-default` on white            | 4.6:1    | AA       |
| `action-text` on white               | 7.2:1    | AAA      |
| `secondary-default` on white         | 4.5:1    | AA       |
| `secondary-text` on white            | 8.1:1    | AAA      |
| `text-default` on `bg-base`          | 18.5:1   | AAA      |
| `text-secondary` on `bg-base`        | 5.4:1    | AA       |
| `text-on-action` (white) on raspberry| 4.6:1    | AA       |
