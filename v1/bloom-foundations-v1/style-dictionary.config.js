/**
 * Style Dictionary Configuration
 * @bloom/foundations
 *
 * Transforms token JSON source files into:
 *   - CSS custom properties (dist/tokens.css)
 *   - SCSS variables (dist/tokens.scss) — for teams that need it
 *   - ESM JavaScript (dist/tokens.js)
 *   - TypeScript types (dist/tokens.d.ts)
 *   - JSON flat map (dist/tokens.json)
 *
 * Run: npx style-dictionary build
 */

module.exports = {
  source: ["tokens/**/*.json"],

  transform: {
    /**
     * Custom transform: resolve nested {reference} values
     * Style Dictionary handles this natively with the
     * "attribute/cti" and "name/cti/kebab" transforms.
     */
  },

  platforms: {

    /**
     * ─────────────────────────────────────────
     * CSS Custom Properties
     * Output: dist/tokens.css
     *
     * Scoped to .bloom-theme for theming support.
     * Also outputs :root for simpler single-theme usage.
     * ─────────────────────────────────────────
     */
    css: {
      transformGroup: "css",
      prefix: "bloom",
      buildPath: "dist/",
      files: [
        {
          destination: "tokens.css",
          format: "css/variables",
          options: {
            /**
             * Scope to .bloom-theme class.
             * Consumers can apply this class to their root element
             * or to a specific subtree for nested theming.
             *
             * Usage:
             *   <body class="bloom-theme"> — full app theming
             *   <div class="bloom-theme"> — scoped component area
             */
            selector: ":root, .bloom-theme",
            outputReferences: true,
            commentStyle: "long"
          }
        },
        {
          /**
           * Separate file for semantic tokens only.
           * Consumers who want just the semantic layer
           * without primitives can import this.
           */
          destination: "tokens.semantic.css",
          format: "css/variables",
          filter: (token) => token.path.includes("semantic"),
          options: {
            selector: ":root, .bloom-theme",
            outputReferences: true
          }
        }
      ]
    },

    /**
     * ─────────────────────────────────────────
     * SCSS Variables
     * Output: dist/tokens.scss
     *
     * For legacy consumers that need Sass.
     * Note: These are static compiled values —
     * no runtime theming capability.
     * ─────────────────────────────────────────
     */
    scss: {
      transformGroup: "scss",
      prefix: "bloom",
      buildPath: "dist/",
      files: [
        {
          destination: "tokens.scss",
          format: "scss/variables",
          options: {
            outputReferences: false,
            commentStyle: "long"
          }
        }
      ]
    },

    /**
     * ─────────────────────────────────────────
     * JavaScript / ESM
     * Output: dist/tokens.js + dist/tokens.d.ts
     *
     * For JS/TS consumers who want tokens
     * as importable constants.
     * ─────────────────────────────────────────
     */
    js: {
      transformGroup: "js",
      buildPath: "dist/",
      files: [
        {
          destination: "tokens.js",
          format: "javascript/es6",
          options: {
            outputReferences: false
          }
        },
        {
          destination: "tokens.d.ts",
          format: "typescript/es6-declarations"
        }
      ]
    },

    /**
     * ─────────────────────────────────────────
     * JSON flat map
     * Output: dist/tokens.json
     *
     * Useful for tooling, Figma plugins,
     * documentation generators.
     * ─────────────────────────────────────────
     */
    json: {
      transformGroup: "js",
      buildPath: "dist/",
      files: [
        {
          destination: "tokens.json",
          format: "json/flat"
        }
      ]
    }
  }
};
