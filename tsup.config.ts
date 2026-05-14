import { copyFileSync } from "node:fs";
import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    css: "src/css.ts",
    tailwind: "src/tailwind.ts",
    dtcg: "src/dtcg.ts",
    "theme-script": "src/theme-script.ts",
    media: "src/media.ts",
    brand: "src/brand.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: false,
  clean: true,
  treeshake: true,
  splitting: false,
  target: "es2022",
  outExtension: ({ format }) => ({ js: format === "cjs" ? ".cjs" : ".js" }),
  async onSuccess() {
    copyFileSync("src/generated/theme.css", "dist/theme.css");
    copyFileSync("src/generated/tokens.json", "dist/tokens.json");
  },
});
