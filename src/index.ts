// Public entry — re-exports the full UMak design token system.
//
// For asset-only subpaths see also:
//   "@umak/design-tokens/css"           raw CSS string
//   "@umak/design-tokens/theme.css"     static CSS file
//   "@umak/design-tokens/tailwind"      Tailwind preset
//   "@umak/design-tokens/dtcg"          W3C DTCG JSON
//   "@umak/design-tokens/tokens.json"   raw DTCG JSON file
//   "@umak/design-tokens/theme-script"  anti-FOUC dark-mode init script
//   "@umak/design-tokens/media"         media-query helpers
//   "@umak/design-tokens/brand"         tagline, copyright, fonts, logos

export * from "./generated/index.js";
export { themeScript, themeScriptTag } from "./theme-script.js";
export { media } from "./media.js";
