# UMak_DesignTokens

> The complete UMak design system as code — typed JS constants, CSS custom properties, a Tailwind preset, W3C DTCG JSON, an anti-FOUC theme script, media-query helpers, and brand metadata. All generated from [`UMak_BrandMD/DESIGN.md`](https://github.com/UMakPH/UMak_BrandMD/blob/main/DESIGN.md).

**npm:** `@umak/design-tokens` · **Category:** NPM library · foundational · **Status:** v0.1.0 — Implemented (API locked; not yet published)

The keystone library of the [UMakPH](https://github.com/UMakPH) ecosystem. Every other UMak tool — the Tailwind preset, the React components, the Figma plugin, the TUI, the SwiftUI package — consumes this package so the brand stays in lockstep with `DESIGN.md` (the source of truth maintained by CIC).

## Install

```bash
npm i @umak/design-tokens
# or
pnpm add @umak/design-tokens
```

## What's inside

The package surfaces the entire UMak Identity System as code. Tokens are grouped into 16 named categories plus three helpers (theme script, media queries, brand metadata) and four interchange formats (typed JS, CSS, Tailwind, DTCG).

| Category | Count | Example tokens |
| --- | --- | --- |
| Colors (light) | 33 | `primary`, `primary-60`, `secondary`, `tertiary-30`, `text-muted`, `error-light`, `border-focus`, … |
| Colors (dark overrides) | 25 | `surface`, `text-primary`, `border`, `tertiary` lightened, … |
| Typography scales | 10 | `headline-display`, `headline-lg`, `body-md`, `label-md`, … |
| Spacing | 10 | `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `base`, `gutter`, `margin` |
| Rounded | 6 | `sm`, `md`, `lg`, `xl`, `full` |
| Shadows | 7 | `xs`, `sm`, `md`, `lg`, `xl`, `focus`, `focus-strong` |
| Z-index | 10 | `dropdown`, `sticky`, `overlay`, `modal`, `tooltip`, `toggle`, … |
| Breakpoints | 5 | `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `app-mobile` 600 |
| Motion | 5 + 4 | `duration.{instant,fast,base,slow,slower}`, `easing.{linear,standard,accelerate,decelerate}` |
| Border widths | 4 | `thin`, `base`, `thick`, `accent` |
| Focus ring | — | `color`, `width`, `offset`, `alpha` (resolves to live token values) |
| Opacity | 5 | `disabled`, `muted`, `overlay`, `hero-overlay-max`, `sidebar-label` |
| Icon size | 6 | `xs` 12 → `xl` 32, plus `hamburger` 36 |
| Avatar size | 5 | `xs` 24, `sm` 32, `md` 40, `lg` 56, `xl` 80 |
| Component sizes | 12 | `top-bar-height`, `navbar-height`, `sidebar-width`, `modal-max-width`, `button-md-height`, `input-height`, … |
| Theme toggle | 5 × 2 | Light + dark variants of `bg`, `border`, `shadow`, `hover-bg`, `icon` |
| Components | 35 | Fully-resolved tokens for buttons, inputs, cards, alerts, nav, sidebar, table, hero, badges, checkboxes, radios |
| Logos | 6 | Approved PNG manifest from `UMak_PublicAssets/assets/logos/PNGs/` |
| Brand metadata | — | Tagline, contact, copyright (short + full notice), brand personality, R.I.S.E. core values, font stacks |

## Usage

### Typed JS constants

```ts
import {
  // tokens
  colors, darkColors,
  typography, spacing, rounded, borderWidth,
  shadows, opacity, focusRing,
  zIndex, breakpoints,
  motion,
  iconSize, avatarSize, sizes,
  toggle, darkToggle,
  components,
  // brand
  fonts, brand, logos, meta,
  // helpers
  themeScript, media,
} from "@umak/design-tokens";

colors.primary;             // '#111c4e'
colors["primary-60"];       // '#47528a'
spacing.md;                 // '16px'
rounded.full;               // '9999px'
shadows.md;                 // '0 2px 8px rgba(17, 28, 78, 0.10)'
zIndex.modal;               // 1300
breakpoints.lg;             // '1024px'
motion.duration.slow;       // '250ms'
motion.easing.standard;     // 'cubic-bezier(0.4, 0, 0.2, 1)'
sizes["sidebar-width"];     // '256px'
focusRing;                  // { color: '#105389', width: '3px', offset: 0, alpha: 0.15 }
components["button-primary"];
// {
//   backgroundColor: '#111c4e',
//   textColor: '#ffffff',
//   rounded: '4px',
//   padding: '10px 24px',
//   typography: { fontFamily: 'Metropolis', fontSize: '14px', fontWeight: 600, ... }
// }
```

Every nested `{token.path}` reference from `DESIGN.md` is fully resolved at build time — no runtime pointer-chasing.

### Raw CSS

The CSS string matches the conventions already used in [`UMak_PublicAssets/assets/theme.css`](https://github.com/UMakPH/UMak_PublicAssets/blob/master/assets/theme.css) and now includes every category.

```ts
import css from "@umak/design-tokens/css";
document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);
```

Variable conventions inside the `:root` block:

```
--primary             /* colors — no prefix */
--space-md            /* spacing */
--radius-lg           /* rounded */
--border-w-accent     /* border width */
--shadow-md           /* shadows */
--z-modal             /* z-index */
--bp-lg               /* breakpoints */
--duration-slow       /* motion duration */
--ease-standard       /* motion easing */
--opacity-disabled    /* opacity */
--icon-md             /* icon size */
--avatar-lg           /* avatar size */
--size-sidebar-width  /* component sizes */
--ring-color/width/offset/alpha   /* focus ring */
--toggle-bg/border/shadow/hover-bg/icon  /* theme toggle */
```

A static file is also shipped at `@umak/design-tokens/theme.css`.

### Tailwind preset

```ts
// tailwind.config.ts
import umakPreset from "@umak/design-tokens/tailwind";

export default {
  presets: [umakPreset],
  content: ["./src/**/*.{ts,tsx,html}"],
};
```

Surfaces every category under standard Tailwind theme keys:

- `screens` — `sm` / `md` / `lg` / `xl` / `app-mobile`
- `colors` — every UMak palette token
- `spacing` — base spacing **plus** icon-`*`, avatar-`*`, and all component sizes, so `w-icon-md`, `h-avatar-lg`, `w-sidebar-width`, `h-button-md-height` all work
- `borderRadius` / `borderWidth` / `boxShadow` / `zIndex` / `opacity`
- `transitionDuration` (`duration-slow`) / `transitionTimingFunction` (`ease-standard`)
- `fontFamily` — `font-metropolis` (web UI), `font-marcellus` (print only)
- `fontSize` — `text-headline-display` … `text-label-sm`

### W3C DTCG JSON

```ts
import tokens from "@umak/design-tokens/dtcg";

tokens.color.primary;       // { $value: '#111c4e', $type: 'color' }
tokens.shadow.md;           // { $value: '0 2px 8px rgba(17, 28, 78, 0.10)', $type: 'shadow' }
tokens.duration.slow;       // { $value: '250ms', $type: 'duration' }
tokens.easing.standard;     // { $value: 'cubic-bezier(0.4, 0, 0.2, 1)', $type: 'cubicBezier' }
tokens.size["sidebar-width"]; // { $value: '256px', $type: 'dimension' }
```

DTCG categories: `color`, `color-dark`, `spacing`, `radius`, `border-width`, `typography`, `shadow`, `z-index`, `breakpoint`, `duration`, `easing`, `opacity`, `icon-size`, `avatar-size`, `size`, `font-family`. The raw file is also shipped at `@umak/design-tokens/tokens.json`.

### Anti-FOUC theme script

Drop this synchronously into `<head>` *before* any stylesheet so dark mode is applied on first paint:

```tsx
import { themeScript } from "@umak/design-tokens/theme-script";

<head>
  <script dangerouslySetInnerHTML={{ __html: themeScript.inline }} />
  <link rel="stylesheet" href="/theme.css" />
</head>
```

For raw HTML, `themeScript.tag` is a ready-to-paste `<script>…</script>` string. The toggle UX (storage key, attribute name, `prefers-color-scheme` fallback) matches the canonical [`theme.js`](https://github.com/UMakPH/UMak_PublicAssets/blob/master/assets/theme.js).

### Media-query helpers

```ts
import { media } from "@umak/design-tokens/media";

const Hero = styled.div`
  padding: var(--space-md);
  ${media.mdUp}  { padding: var(--space-lg); }
  ${media.lgUp}  { padding: var(--space-2xl); }
  ${media.smDown} { font-size: var(--space-md); }
`;
```

For every breakpoint key (`sm`, `md`, `lg`, `xl`, `app-mobile`) you get a `<key>Up` (min-width) and `<key>Down` (max-width, offset by 0.02px to avoid overlap).

### Brand metadata

```ts
import { brand, fonts, logos } from "@umak/design-tokens/brand";

brand.tagline;                  // 'RISE. SHINE. ANYWHERE.'
brand["contact-email"];         // 'cic@umak.edu.ph'
brand["core-values"];           // ['Resilience', 'Innovativeness', 'Social Responsibility', 'Excellence']
brand["copyright-short"];       // '© 2025 University of Makati®. All rights reserved.'
brand["copyright-notice"];      // Full registered-trademark notice (use on public-facing pages)

fonts.ui.family;                // 'Metropolis'
fonts.ui.stack;                 // ['Metropolis', '-apple-system', ...]
fonts.formal["print-only"];     // true

logos.primary.file;             // 'UMak Logo - Black R.png'
logos["primary-inverse"].use;   // 'On dark or primary-colored backgrounds'
```

**Logo files are not bundled.** Self-host them from `UMak_PublicAssets/assets/logos/PNGs/` per the [brand usage policy](https://github.com/UMakPH/UMak_PublicAssets/blob/master/COPYRIGHT.md) — do not hotlink and do not re-publish without authorization.

## Subpath exports

| Path | Contents |
| --- | --- |
| `@umak/design-tokens` | Typed constants for every category + helpers |
| `@umak/design-tokens/css` | Raw CSS string (`:root` + dark-mode block) |
| `@umak/design-tokens/theme.css` | Static CSS file (same content) |
| `@umak/design-tokens/tailwind` | Tailwind v3+ preset |
| `@umak/design-tokens/dtcg` | W3C DTCG JSON (typed import) |
| `@umak/design-tokens/tokens.json` | W3C DTCG JSON (raw file) |
| `@umak/design-tokens/theme-script` | Anti-FOUC inline dark-mode init |
| `@umak/design-tokens/media` | Media-query helper strings |
| `@umak/design-tokens/brand` | Tagline, copyright, fonts, logos manifest |

## How it's built

`DESIGN.md` is the single source of truth. The generator at `scripts/generate.mjs` parses its YAML front-matter, resolves every `{token.path}` reference (recursively), and emits typed TypeScript modules into `src/generated/`. `tsup` then bundles those into ESM + CJS + `.d.ts` outputs in `dist/`.

```bash
# Regenerate src/generated/ from ../UMak_BrandMD/DESIGN.md
npm run generate

# Generate + bundle
npm run build
```

The generator expects `UMak_BrandMD/` to live as a sibling repo in the same workspace (matching the [`UMak_Workspace`](https://github.com/UMakPH/UMak_Workspace) layout).

## Brand-critical rules

The tokens encode the visual system, but a few rules from `DESIGN.md` and the audit are non-mechanical and apply wherever you consume them:

- **`primary #111c4e` is the navbar background — never white.**
- **`secondary #f5ec3a` is a restricted accent** — only for the active nav state, the single highest-priority CTA per view, or a small accent badge.
- **One `button-primary` per card or view, maximum.**
- **Metropolis is the only on-screen typeface.** Marcellus is for print/PDF only.
- **Brand colors stay constant across light and dark modes** — `primary`, `primary-80`, and `secondary` are intentionally not overridden in `darkColors`.
- **Never use `var(--primary)` as text or border color without a matching `:root[data-theme="dark"]` override** — navy text on dark-navy backgrounds is invisible. The canonical overrides live in `UMak_PublicAssets/assets/theme.css`.
- **All public-facing and printed pages must carry the UMak copyright notice** — use `brand["copyright-notice"]`.

See `UMak_BrandMD/DESIGN.md`, `UMak_BrandMD/docs/audit.md`, and `UMak_PublicAssets/COPYRIGHT.md` for the full context.

## Status

Alpha — token shapes may still shift before `1.0.0`. The set of exports is stable; if a shape changes it'll be called out in a `CHANGELOG.md` entry once changesets are wired up.

Roadmap of the surrounding ecosystem lives in [`UMak_Workspace/ECOSYSTEM.md`](https://github.com/UMakPH/UMak_Workspace).

## License

MIT — Maintained by JR Grate, Center for Integrated Communications (CIC), University of Makati.
