// Public entry: `@umak/design-tokens/media`
// Ready-built media-query strings keyed by breakpoint name.
//
// Usage with CSS-in-JS or styled-components:
//   import { media } from "@umak/design-tokens/media";
//   const Hero = styled.div`
//     padding: var(--space-md);
//     ${media.mdUp} { padding: var(--space-2xl); }
//   `;

import { breakpoints } from "./generated/breakpoints.js";

type BP = keyof typeof breakpoints;

function withoutPx(v: string): number {
  return parseFloat(String(v));
}

const up: Record<string, string> = {};
const down: Record<string, string> = {};
for (const key of Object.keys(breakpoints) as BP[]) {
  const w = String(breakpoints[key]);
  up[`${key}Up`] = `@media (min-width: ${w})`;
  // `down` is one CSS pixel below the breakpoint so the two ranges don't overlap.
  down[`${key}Down`] = `@media (max-width: ${withoutPx(w) - 0.02}px)`;
}

export const media = { ...up, ...down } as Record<string, string>;
export default media;
