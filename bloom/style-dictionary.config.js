/**
 * Style Dictionary Configuration
 * @bloom/foundations
 *
 * Source token files (tokens/*.json) → compiled output formats:
 *
 *   dist/tokens.css          All tokens as CSS custom properties
 *   dist/tokens.semantic.css Semantic layer only (for scoped imports)
 *   dist/tokens.primitive.css Primitive ramps only
 *   dist/tokens.scss         SCSS variables (static, for legacy consumers)
 *   dist/tokens.js           ESM JavaScript constants
 *   dist/tokens.d.ts         TypeScript declarations
 *   dist/tokens.json         Flat JSON map (for Figma plugins, tooling)
 *
 * Usage:
 *   npx style-dictionary build --config style-dictionary.config.js
 *   npx style-dictionary build --config style-dictionary.config.js --watch
 *
 * Token file structure:
 *   tokens/color.json        Primitive ramps + semantic color tokens
 *   tokens/typography.json   Font families, scale, weights, named styles
 *   tokens/spacing.json      4px base grid + semantic layout/component tokens
 *   tokens/radius.json       Border radius scale + semantic component mappings
 *   tokens/shadow.json       Elevation system + focus rings + colored lifts
 *   tokens/motion.json       Duration scale + easing curves + semantic animations
 *   tokens/z-index.json      Named stacking layers
 */

'use strict';

// ─────────────────────────────────────────────────────────────────────────────
// Custom transforms
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Custom transform: flatten nested token structure.
 *
 * Our token files use a two-tier structure (primitive + semantic) with
 * keys like "scale", "semantic", "primitive" that should not appear
 * in the final custom property names.
 *
 * e.g. color.semantic.action.default → --bloom-color-action-default
 *      color.primitive.raspberry.500 → --bloom-color-raspberry-500
 *      spacing.scale.4               → --bloom-spacing-4
 *      radius.semantic.button        → --bloom-radius-button
 */
const StyleDictionary = require('style-dictionary');

// Strip structural wrapper keys from token paths
StyleDictionary.registerTransform({
  name: 'bloom/name/flatten',
  type: 'name',
  transformer: (token) => {
    const skipKeys = new Set(['scale', 'semantic', 'primitive', 'colored', 'focus', 'inset', 'styles', 'faces']);
    const filtered = token.path.filter(segment => !skipKeys.has(segment));
    return ['bloom', ...filtered].join('-').toLowerCase().replace(/[_.]/g, '-');
  }
});

// Ensure z-index values are unitless integers (not quoted strings)
StyleDictionary.registerTransform({
  name: 'bloom/value/zindex',
  type: 'value',
  matcher: (token) => token.path[0] === 'z-index',
  transformer: (token) => String(token.value)
});

// Strip non-CSS keys (note, rationale, use, wcag_level, etc.)
StyleDictionary.registerFilter({
  name: 'bloom/filter/css-only',
  matcher: (token) => {
    const nonCssKeys = ['note', 'rationale', 'use', 'wcag_level', 'contrast_on_white',
      'google_fonts', 'fallback', 'iteration', 'property', 'usage', 'decisions'];
    // Only include tokens whose value is a string, number, or valid CSS value
    return typeof token.value === 'string' || typeof token.value === 'number';
  }
});

// Filter: semantic tokens only
StyleDictionary.registerFilter({
  name: 'bloom/filter/semantic',
  matcher: (token) => token.path.includes('semantic')
});

// Filter: primitive tokens only
StyleDictionary.registerFilter({
  name: 'bloom/filter/primitive',
  matcher: (token) => token.path.includes('primitive') || token.path.includes('scale')
});

// ─────────────────────────────────────────────────────────────────────────────
// Transform groups
// ─────────────────────────────────────────────────────────────────────────────

StyleDictionary.registerTransformGroup({
  name: 'bloom/css',
  transforms: [
    'bloom/name/flatten',
    'bloom/value/zindex',
    'attribute/cti',
    'color/css',
    'time/seconds'
  ]
});

StyleDictionary.registerTransformGroup({
  name: 'bloom/scss',
  transforms: [
    'bloom/name/flatten',
    'bloom/value/zindex',
    'attribute/cti',
    'color/css',
    'time/seconds'
  ]
});

StyleDictionary.registerTransformGroup({
  name: 'bloom/js',
  transforms: [
    'bloom/name/flatten',
    'bloom/value/zindex',
    'attribute/cti',
    'color/css',
    'name/cti/pascal'
  ]
});

// ─────────────────────────────────────────────────────────────────────────────
// Config
// ─────────────────────────────────────────────────────────────────────────────

module.exports = {
  source: ['tokens/**/*.json'],

  platforms: {

    // ─────────────────────────────────────────
    // CSS Custom Properties — full token set
    // Output: dist/tokens.css
    //
    // Scoped to :root and .bloom-theme.
    // .bloom-theme enables nested/scoped theming:
    //   <body class="bloom-theme">    → full app
    //   <div class="bloom-theme">     → subtree only
    // ─────────────────────────────────────────
    css: {
      transformGroup: 'bloom/css',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          filter: 'bloom/filter/css-only',
          options: {
            selector: ':root, .bloom-theme',
            outputReferences: true,
            commentStyle: 'long'
          }
        }
      ]
    },

    // ─────────────────────────────────────────
    // CSS — semantic tokens only
    // Output: dist/tokens.semantic.css
    //
    // For consumers who want to override just
    // the semantic layer for theming without
    // re-importing the full primitive ramps.
    // ─────────────────────────────────────────
    'css-semantic': {
      transformGroup: 'bloom/css',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.semantic.css',
          format: 'css/variables',
          filter: 'bloom/filter/semantic',
          options: {
            selector: ':root, .bloom-theme',
            outputReferences: true,
            commentStyle: 'short'
          }
        }
      ]
    },

    // ─────────────────────────────────────────
    // CSS — primitive tokens only
    // Output: dist/tokens.primitive.css
    //
    // The raw ramps (color steps, spacing scale,
    // radius scale etc.) without semantic mappings.
    // ─────────────────────────────────────────
    'css-primitive': {
      transformGroup: 'bloom/css',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.primitive.css',
          format: 'css/variables',
          filter: 'bloom/filter/primitive',
          options: {
            selector: ':root, .bloom-theme',
            outputReferences: false,
            commentStyle: 'short'
          }
        }
      ]
    },

    // ─────────────────────────────────────────
    // SCSS Variables — static, legacy consumers
    // Output: dist/tokens.scss
    //
    // ⚠ No runtime theming. Values are compiled
    // at build time. Use CSS custom properties
    // for any theming or runtime override needs.
    // ─────────────────────────────────────────
    scss: {
      transformGroup: 'bloom/scss',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.scss',
          format: 'scss/variables',
          filter: 'bloom/filter/css-only',
          options: {
            outputReferences: false,
            commentStyle: 'long'
          }
        }
      ]
    },

    // ─────────────────────────────────────────
    // JavaScript ESM + TypeScript declarations
    // Output: dist/tokens.js, dist/tokens.d.ts
    //
    // For CSS-in-JS, Jest token assertions,
    // Storybook args, or any JS/TS consumer.
    //
    // Usage:
    //   import { BloomColorActionDefault } from '@bloom/foundations'
    // ─────────────────────────────────────────
    js: {
      transformGroup: 'bloom/js',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.js',
          format: 'javascript/es6',
          filter: 'bloom/filter/css-only',
          options: {
            outputReferences: false
          }
        },
        {
          destination: 'tokens.d.ts',
          format: 'typescript/es6-declarations',
          filter: 'bloom/filter/css-only'
        }
      ]
    },

    // ─────────────────────────────────────────
    // JSON flat map
    // Output: dist/tokens.json
    //
    // For Figma plugins, documentation site,
    // token visualizers, and build tooling.
    // ─────────────────────────────────────────
    json: {
      transformGroup: 'bloom/js',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.json',
          format: 'json/flat',
          filter: 'bloom/filter/css-only'
        }
      ]
    }
  }
};
