// Public entry: `@umak/design-tokens/brand`
// Brand-level metadata that doesn't fit under tokens but is part of the
// official UMak Identity System — tagline, contact, copyright, core values,
// font stacks, and the approved logo manifest.
//
// Logo files themselves are NOT bundled. Consume them from
// `UMak_PublicAssets/assets/logos/PNGs/<file>` per the brand policy
// (self-host, do not hotlink).

export { brand } from "./generated/brand.js";
export { fonts } from "./generated/fonts.js";
export { logos, type LogoToken } from "./generated/logos.js";
