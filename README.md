# UMak_DesignTokens

> Design tokens for the UMak design system — the keystone library every other UMak ecosystem tool consumes.

**npm:** `@umak/design-tokens` · **Category:** NPM library · foundational · **Effort:** S (1–3 days)

The single source of truth for tokens, published as a tiny zero-dependency package. Re-exports the `DESIGN.md` YAML front-matter as typed JavaScript constants, CSS custom properties, a Tailwind theme object, and W3C DTCG JSON.

## Usage (planned)

```ts
import { colors, typography, spacing } from '@umak/design-tokens';
import tokens from '@umak/design-tokens/css'; // raw CSS string
import preset from '@umak/design-tokens/tailwind';

console.log(colors.primary); // '#111c4e'
```

## Why it matters

- Every other tool in the [`UMakPH`](https://github.com/UMakPH) ecosystem consumes it — making it the keystone library.
- Demonstrates monorepo discipline (typed builds, ESM + CJS dual output, semver discipline).
- Closes the gap between [`UMak_BrandMD/DESIGN.md`](https://github.com/UMakPH/UMak_BrandMD/blob/main/DESIGN.md) (markdown) and code (typed imports).

## Tech stack

TypeScript, tsup, changesets, `@google/design.md` as a build dependency to read tokens from `UMak_BrandMD/DESIGN.md` directly.

## Status

Skeleton. See [`UMak_Workspace/ECOSYSTEM.md`](https://github.com/UMakPH/UMak_Workspace) for the full roadmap.

## License

MIT — Maintained by JR Grate, Center for Integrated Communications (CIC), University of Makati.
