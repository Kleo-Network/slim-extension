import { build } from "esbuild";
import { copyFileSync, writeFileSync } from "node:fs";
await build({
  entryPoints: ["panel.tsx"],
  bundle: true,
  jsx: "automatic",
  minify: true,
  outfile: "dist/panel.js",
  legalComments: "external",
});
copyFileSync("index.html", "dist/index.html");
writeFileSync(
  "dist/manifest.json",
  JSON.stringify({
    manifest_version: 3,
    name: "Kleo panel preview",
    version: "1.0",
    permissions: ["sidePanel"],
    side_panel: { default_path: "index.html" },
  }),
);
