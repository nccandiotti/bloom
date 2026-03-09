# Bloom Monorepo

This repository contains multiple packages for the Bloom design system:

- **bloom/** – primary Stencil component library.
- **bloom-foundations/** – design-token package (legacy format).
- **bloom-foundations-2/** – design tokens with converted formats.
- **scripts/** – utility scripts used across the monorepo.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Packages](#packages)
   1. [bloom](#bloom)
   2. [bloom-foundations](#bloom-foundations)
   3. [bloom-foundations-2](#bloom-foundations-2)
3. [Scripts](#scripts)
4. [Token Conversion](#token-conversion)
5. [Git Tips](#git-tips)

---

## Getting Started

Navigate into one of the subfolders (for example `cd bloom/bloom`) and run
`npm install` to install its dependencies. Most development happens inside the
`bloom` component project.

## Packages

### bloom

Stencil component starter project. Use the `scripts` defined in
`bloom/bloom/package.json` (e.g. `npm start`, `npm run test`).

### v1 &rarr; bloom-foundations-v1

Original token set with comment-rich JSON. Contains utilities such as
doing style‑dictionary builds.

### bloom-foundations

Newer token package; this repo includes scripts to convert its tokens to the
W3C DT CG spec.

## Scripts

Run `npm run convert:tokens` from the root to generate `converted-*.json`
files for both foundations packages. Additional utilities should live under
`scripts/`.

## Token Conversion

The script `scripts/convert_tokens.py` flattens hierarchical JSON tokens and
emits a W3C‑compatible format. See that file for usage details.

## References

### Tokens

- [W3C Design Token Community Group](https://www.w3.org/community/design-tokens/)
- [Figma Tokens Studio - Token Format W3C DTCG](https://docs.tokens.studio/manage-settings/token-format)

### Component Library

- Coming Soon ...
