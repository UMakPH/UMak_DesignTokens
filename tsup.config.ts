import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "tsup";

// Output layout matches the contract in PLANS/multi-agent-finish/01-wave-0-foundation.md §3:
//
//   dist/js/index.{cjs,mjs,d.ts}        ← typed JS exports
//   dist/css/tokens.css                 ← CSS custom properties (light + dark)
//   dist/css/anti-fouc.js               ← inline anti-FOUC dark-mode init
//   dist/tailwind/preset.{cjs,mjs}      ← Tailwind preset
//   dist/dtcg/tokens.json               ← W3C DTCG JSON
//   dist/swift/Tokens.swift             ← SwiftUI codegen input
//
// Entry keys include their subdirectory so tsup writes to the right paths.
// Static (non-TS) assets are produced by scripts/generate.mjs into
// src/generated/ and copied into dist/ here in onSuccess (because tsup wipes
// dist/ before each build).

export default defineConfig({
  entry: {
    "js/index": "src/index.ts",
    "tailwind/preset": "src/tailwind.ts",
    // Internal compatibility entries — exposed via package.json `exports`
    // for backward compat and convenience subpaths.
    "js/css": "src/css.ts",
    "js/dtcg": "src/dtcg.ts",
    "js/theme-script": "src/theme-script.ts",
    "js/media": "src/media.ts",
    "js/brand": "src/brand.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: false,
  clean: true,
  treeshake: true,
  splitting: false,
  target: "es2022",
  outExtension: ({ format }) => ({ js: format === "cjs" ? ".cjs" : ".mjs" }),
  async onSuccess() {
    const out = (rel: string) => resolve("dist", rel);
    const src = (rel: string) => resolve("src/generated", rel);

    // Place static assets in their canonical wave-0 paths.
    mkdirSync(out("css"), { recursive: true });
    mkdirSync(out("dtcg"), { recursive: true });
    mkdirSync(out("swift"), { recursive: true });

    copyFileSync(src("tokens.css"), out("css/tokens.css"));
    copyFileSync(src("anti-fouc.js"), out("css/anti-fouc.js"));
    copyFileSync(src("tokens.json"), out("dtcg/tokens.json"));
    copyFileSync(src("Tokens.swift"), out("swift/Tokens.swift"));
  },
});
