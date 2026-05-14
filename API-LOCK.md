# `@umak/design-tokens` — API Lock

> Wave 0 contract for every downstream `UMak_*` agent.
>
> **Locked at:** `@umak/design-tokens@0.1.0`
> **Source of truth:** `UMak_BrandMD/DESIGN.md` (read by `scripts/generate.mjs`)
> **Never invent token values.** If a token isn't here, it isn't in `DESIGN.md` — stop and report.

Wave 1+ agents **may only consume the entry points listed below.** Anything not on this page is an internal implementation detail and can change without warning.

---

## 1. Subpath exports map (`package.json`)

This is the canonical list. Resolve every consumer import through one of these subpaths only.

```json
{
  ".":            { "types": "./dist/js/index.d.ts",      "import": "./dist/js/index.mjs",       "require": "./dist/js/index.cjs" },
  "./css":        "./dist/css/tokens.css",
  "./css/anti-fouc": "./dist/css/anti-fouc.js",
  "./tailwind":   { "types": "./dist/tailwind/preset.d.ts", "import": "./dist/tailwind/preset.mjs", "require": "./dist/tailwind/preset.cjs" },
  "./dtcg":       "./dist/dtcg/tokens.json",
  "./swift":      "./dist/swift/Tokens.swift",
  "./theme-script": { "types": "./dist/js/theme-script.d.ts", "import": "./dist/js/theme-script.mjs", "require": "./dist/js/theme-script.cjs" },
  "./media":      { "types": "./dist/js/media.d.ts",        "import": "./dist/js/media.mjs",        "require": "./dist/js/media.cjs" },
  "./brand":      { "types": "./dist/js/brand.d.ts",        "import": "./dist/js/brand.mjs",        "require": "./dist/js/brand.cjs" },
  "./css-string": { "types": "./dist/js/css.d.ts",          "import": "./dist/js/css.mjs",          "require": "./dist/js/css.cjs" },
  "./package.json": "./package.json"
}
```

### How each export is meant to be used

| Subpath | Resolution | Consumer pattern |
|---|---|---|
| `@umak/design-tokens` | typed JS exports (ESM + CJS + d.ts) | `import { colors, typography } from "@umak/design-tokens"` |
| `@umak/design-tokens/css` | static `tokens.css` file | `<link rel="stylesheet" href={require.resolve("@umak/design-tokens/css")}/>` or copy the file |
| `@umak/design-tokens/css/anti-fouc` | static JS file (inline in `<head>`) | `fs.readFileSync(require.resolve("@umak/design-tokens/css/anti-fouc"))` then drop into a `<script>` before paint |
| `@umak/design-tokens/tailwind` | Tailwind v3+ preset (ESM + CJS) | `import preset from "@umak/design-tokens/tailwind"; export default { presets: [preset] }` |
| `@umak/design-tokens/dtcg` | static W3C DTCG JSON file | `JSON.parse(fs.readFileSync(require.resolve("@umak/design-tokens/dtcg")))` |
| `@umak/design-tokens/swift` | static `Tokens.swift` file | `cp $(node -p "require.resolve('@umak/design-tokens/swift')") Sources/UMakDesign/Generated/Tokens.swift` |
| `@umak/design-tokens/theme-script` | typed JS — `themeScript` constant | `import { themeScript } from "@umak/design-tokens/theme-script"; <script>{themeScript.inline}</script>` |
| `@umak/design-tokens/media` | typed JS — media query strings | `import { media } from "@umak/design-tokens/media"; styled.div\`${media.mdUp}\`` |
| `@umak/design-tokens/brand` | typed JS — `brand`, `fonts`, `logos` | `import { brand, logos } from "@umak/design-tokens/brand"` |
| `@umak/design-tokens/css-string` | typed JS — raw CSS as a string | `import { css } from "@umak/design-tokens/css-string"` (use when you need to `<style>{css}</style>`) |

---

## 2. Default JS export (`@umak/design-tokens`) — top-level keys

The default entry point re-exports the full token system. **All keys below are stable for `0.x`.**

### Token data (named const exports)

| Key | Type | Source token group in DESIGN.md |
|---|---|---|
| `colors` | `Record<ColorToken, string>` | `colors:` |
| `darkColors` | `Record<DarkColorToken, string>` | `dark-colors:` |
| `typography` | `Record<TypographyToken, { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing? }>` | `typography:` |
| `spacing` | `Record<SpacingToken, string>` | `spacing:` |
| `rounded` | `Record<RoundedToken, string>` | `rounded:` |
| `components` | `Record<ComponentToken, ResolvedComponent>` (refs already resolved) | `components:` |
| `shadows` | `Record<ShadowToken, string>` | `shadows:` |
| `zIndex` | `Record<ZIndexToken, number>` | `z-index:` |
| `breakpoints` | `Record<BreakpointToken, string>` | `breakpoints:` |
| `motion` | `{ duration: Record<string,string>, easing: Record<string,string> }` | `motion:` |
| `borderWidth` | `Record<BorderWidthToken, string>` | `border-width:` |
| `focusRing` | `{ color, width, offset, alpha }` (resolved) | `focus-ring:` |
| `opacity` | `Record<OpacityToken, number>` | `opacity:` |
| `iconSize` | `Record<IconSizeToken, string>` | `icon-size:` |
| `avatarSize` | `Record<AvatarSizeToken, string>` | `avatar-size:` |
| `sizes` | `Record<SizeToken, string>` | `sizes:` |
| `toggle` | `{ bg, border, shadow, "hover-bg", icon }` (light mode) | `toggle:` |
| `darkToggle` | `{ bg, border, shadow, "hover-bg", icon }` | `dark-toggle:` |
| `fonts` | `{ ui: {...}, formal: {...} }` | `fonts:` |
| `brand` | `{ tagline, contact-email, copyright-short, copyright-notice, brand-personality[], core-values[], brand-guide-url }` | `brand:` |
| `logos` | `Record<LogoToken, { file, use }>` | `logos:` |
| `meta` | `{ version, name, description }` | top of frontmatter |

### Helper / convenience exports

| Key | Type | What it is |
|---|---|---|
| `themeScript` | `{ storageKey, attribute, inline, tag }` | Anti-FOUC dark-mode init helper |
| `themeScriptTag` | alias of `themeScript` | back-compat name |
| `media` | `Record<\`${BreakpointToken}Up\` \| \`${BreakpointToken}Down\`, string>` | Pre-built media query strings |

### Type exports

`AvatarSizeToken`, `BorderWidthToken`, `BreakpointToken`, `ColorToken`, `ComponentToken`, `DarkColorToken`, `IconSizeToken`, `LogoToken`, `OpacityToken`, `RoundedToken`, `ShadowToken`, `SizeToken`, `SpacingToken`, `TypographyToken`, `ZIndexToken`.

---

## 3. CSS export (`@umak/design-tokens/css`) — variable shape

`tokens.css` defines:

```css
:root { /* light-mode CSS custom properties */ }
:root[data-theme="dark"] { /* dark-mode overrides — brand colors stay constant */ }
```

Variable name conventions (stable):

| Group | Prefix | Example |
|---|---|---|
| Colors (light + dark) | none | `--primary`, `--secondary`, `--surface`, `--text-primary` |
| Spacing | `--space-` | `--space-md`, `--space-lg`, `--space-2xl` |
| Radius | `--radius-` | `--radius-md`, `--radius-lg`, `--radius-full` |
| Border width | `--border-w-` | `--border-w-thin`, `--border-w-thick` |
| Shadows | `--shadow-` | `--shadow-sm`, `--shadow-focus` |
| Z-index | `--z-` | `--z-modal`, `--z-toast` |
| Breakpoints | `--bp-` | `--bp-md`, `--bp-app-mobile` |
| Motion duration | `--duration-` | `--duration-fast`, `--duration-base` |
| Motion easing | `--ease-` | `--ease-standard` |
| Opacity | `--opacity-` | `--opacity-disabled` |
| Icon size | `--icon-` | `--icon-md`, `--icon-hamburger` |
| Avatar size | `--avatar-` | `--avatar-md` |
| Component sizes | `--size-` | `--size-navbar-height`, `--size-modal-max-width` |
| Focus ring | `--ring-` | `--ring-color`, `--ring-width`, `--ring-offset`, `--ring-alpha` |
| Theme toggle chrome | `--toggle-` | `--toggle-bg`, `--toggle-icon` |

---

## 4. DTCG export (`@umak/design-tokens/dtcg`) — top-level groups

`tokens.json` is W3C DTCG-shaped. Top-level groups (each value is `{ "$value": ..., "$type": ... }`):

```
$schema
color           ($type: color)        — light palette
color-dark      ($type: color)        — dark overrides
spacing         ($type: dimension)
radius          ($type: dimension)
border-width    ($type: dimension)
typography      ($type: typography)   — fontFamily/fontSize/fontWeight/lineHeight[/letterSpacing]
shadow          ($type: shadow)
z-index         ($type: number)
breakpoint      ($type: dimension)
duration        ($type: duration)
easing          ($type: cubicBezier)
opacity         ($type: number)
icon-size       ($type: dimension)
avatar-size     ($type: dimension)
size            ($type: dimension)
font-family     ($type: fontFamily)   — { ui, formal }
```

---

## 5. Tailwind export (`@umak/design-tokens/tailwind`) — preset shape

Default export is a Tailwind preset object:

```ts
{
  theme: {
    screens,                       // breakpoints
    extend: {
      colors,                      // light palette as-is
      spacing,                     // spacing + icon-* + avatar-* + component sizes merged
      borderRadius,                // = rounded
      borderWidth,
      boxShadow,                   // = shadows
      zIndex,
      opacity,
      transitionDuration,          // = motion.duration
      transitionTimingFunction,    // = motion.easing
      fontFamily: { sans, metropolis, marcellus },
      fontSize,                    // typography keys → [size, { lineHeight, letterSpacing?, fontWeight }]
    }
  }
}
```

Both `default` and a named `preset` export are available.

---

## 6. Swift export (`@umak/design-tokens/swift`) — file shape

`Tokens.swift` is a plain Swift file (resolved via `require.resolve`, **not** imported). Top-level identifiers:

```
public enum UMakTokens     { version, name }
public enum UMakColors     { /* every key from `colors` as UInt32 RGB literal */ }
public enum UMakDarkColors { /* every key from `dark-colors` as UInt32 RGB literal */ }
public enum UMakSpacing    { /* CGFloat per key */ }
public enum UMakRadius     { /* CGFloat per key */ }
public enum UMakBorderWidth{ /* CGFloat per key */ }
public enum UMakIconSize   { /* CGFloat per key */ }
public enum UMakAvatarSize { /* CGFloat per key */ }
public enum UMakSizes      { /* CGFloat per key */ }
public enum UMakBreakpoints{ /* CGFloat per key */ }
public enum UMakTypography { /* nested enum per scale w/ fontFamily, fontSize, fontWeight, lineHeight[, letterSpacing] */ }
public enum UMakDuration   { /* String per key */ }
public enum UMakEasing     { /* String per key */ }
public enum UMakBrand      { tagline, contactEmail, copyrightShort, copyrightNotice }
```

Identifier rule: dash-separated YAML keys are camel-cased (`primary-60` → `primary60`, `text-on-primary` → `textOnPrimary`). Identifiers starting with a digit get an underscore prefix.

---

## 7. Build pipeline (for downstream agents auditing)

1. `node scripts/generate.mjs` parses `../UMak_BrandMD/DESIGN.md` (YAML frontmatter only) and writes:
   - typed TS modules → `src/generated/*.ts`
   - `src/generated/tokens.css`
   - `src/generated/anti-fouc.js`
   - `src/generated/tokens.json`
   - `src/generated/Tokens.swift`
2. `tsup` compiles `src/index.ts` + `src/tailwind.ts` (and the convenience entries) into `dist/js/` and `dist/tailwind/`.
3. `tsup`'s `onSuccess` copies the four static assets above into `dist/css/`, `dist/dtcg/`, `dist/swift/`.

`npm run build` is `npm run generate && tsup`.

The generator is idempotent — a second run with no input change produces zero diff.

---

## 8. Stability guarantee

For all of `0.x`:

- The subpath export map is **append-only**. Existing paths and their resolution targets do not change.
- The set of keys on the default JS export is **append-only**.
- The top-level groups in DTCG, the variable prefixes in CSS, and the top-level enums in Swift are **append-only**.
- A breaking rename (e.g. removing a token from DESIGN.md, or renaming a CSS variable prefix) requires a new major version.

---

_Updated automatically when DESIGN.md changes. Do not hand-edit token values here — edit DESIGN.md and re-run `npm run build`._
