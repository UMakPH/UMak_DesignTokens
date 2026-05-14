// Public entry: `@umak/design-tokens/tailwind`
// A Tailwind v3+ preset that surfaces the full UMak token system under the
// standard theme keys.
//
// Usage (tailwind.config.ts):
//   import umakPreset from "@umak/design-tokens/tailwind";
//   export default { presets: [umakPreset], content: [...] };

import { avatarSize } from "./generated/avatar-size.js";
import { borderWidth } from "./generated/border-width.js";
import { breakpoints } from "./generated/breakpoints.js";
import { colors } from "./generated/colors.js";
import { iconSize } from "./generated/icon-size.js";
import { motion } from "./generated/motion.js";
import { opacity } from "./generated/opacity.js";
import { rounded } from "./generated/rounded.js";
import { shadows } from "./generated/shadows.js";
import { sizes } from "./generated/sizes.js";
import { spacing } from "./generated/spacing.js";
import { typography } from "./generated/typography.js";
import { zIndex } from "./generated/z-index.js";

const fontStack = [
  "Metropolis",
  "-apple-system",
  "BlinkMacSystemFont",
  "Segoe UI",
  "Helvetica Neue",
  "Arial",
  "sans-serif",
] as const;
const serifStack = ["Marcellus", "Georgia", "serif"] as const;

type TypographyScale = {
  fontFamily: string;
  fontSize: string;
  fontWeight: number;
  lineHeight: number | string;
  letterSpacing?: string;
};

const fontSize: Record<
  string,
  [string, { lineHeight: string; letterSpacing?: string; fontWeight: number }]
> = {};
for (const [key, raw] of Object.entries(typography)) {
  const t = raw as TypographyScale;
  fontSize[key] = [
    t.fontSize,
    {
      lineHeight: String(t.lineHeight),
      ...(t.letterSpacing ? { letterSpacing: t.letterSpacing } : {}),
      fontWeight: t.fontWeight,
    },
  ];
}

// Tailwind expects `screens` keyed by breakpoint name with `min-width` values.
const screens: Record<string, string> = {};
for (const [key, value] of Object.entries(breakpoints)) {
  screens[key] = String(value);
}

// Merge spacing + icon/avatar/component sizes into Tailwind's `spacing` scale
// so consumers can use `w-icon-md`, `h-avatar-lg`, `h-button-md-height`, etc.
const fullSpacing: Record<string, string | number> = { ...spacing };
for (const [k, v] of Object.entries(iconSize)) fullSpacing[`icon-${k}`] = v;
for (const [k, v] of Object.entries(avatarSize)) fullSpacing[`avatar-${k}`] = v;
for (const [k, v] of Object.entries(sizes)) fullSpacing[k] = v;

const preset = {
  theme: {
    screens,
    extend: {
      colors: { ...colors },
      spacing: fullSpacing,
      borderRadius: { ...rounded },
      borderWidth: { ...borderWidth },
      boxShadow: { ...shadows },
      zIndex: Object.fromEntries(
        Object.entries(zIndex).map(([k, v]) => [k, String(v)]),
      ),
      opacity: Object.fromEntries(
        Object.entries(opacity).map(([k, v]) => [k, String(v)]),
      ),
      transitionDuration: { ...motion.duration },
      transitionTimingFunction: { ...motion.easing },
      fontFamily: {
        sans: fontStack as unknown as string[],
        metropolis: fontStack as unknown as string[],
        marcellus: serifStack as unknown as string[],
      },
      fontSize,
    },
  },
} as const;

export default preset;
export { preset };
