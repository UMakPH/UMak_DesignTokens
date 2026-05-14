// Public entry: `@umak/design-tokens/theme-script`
// The anti-FOUC inline script that sets `data-theme` on <html> before first
// paint. Every UMak page that supports dark mode should run this synchronously
// in <head>, before any stylesheet links.
//
// Pair this with `@umak/design-tokens/css` (or the static `theme.css`) so the
// dark-mode CSS variables are actually defined.
//
// Usage in Next.js (App Router):
//   import { themeScriptTag } from "@umak/design-tokens/theme-script";
//   ...
//   <head>
//     <script dangerouslySetInnerHTML={{ __html: themeScriptTag.inline }} />
//   </head>
//
// Usage in raw HTML:
//   <script>{INLINE}</script>
// where INLINE is `themeScriptTag.inline`.

const STORAGE_KEY = "umak-theme";

export const themeScript = {
  /** localStorage key used by the official toggle. */
  storageKey: STORAGE_KEY,
  /** Attribute applied to <html>. */
  attribute: "data-theme",
  /** The minified anti-FOUC inline script body (no <script> wrapper). */
  inline: `(function(){var t=localStorage.getItem('${STORAGE_KEY}')||(window.matchMedia&&window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);})();`,
  /** A ready-to-paste <script> tag. */
  tag: `<script>(function(){var t=localStorage.getItem('${STORAGE_KEY}')||(window.matchMedia&&window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);})();</script>`,
} as const;

export const themeScriptTag = themeScript;
export default themeScript;
