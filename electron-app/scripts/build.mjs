import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "src");
const dist = path.join(root, "dist");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, "main"), { recursive: true });
fs.mkdirSync(path.join(dist, "preload"), { recursive: true });
fs.mkdirSync(path.join(dist, "renderer", "assets"), { recursive: true });

const nodeCommon = {
  bundle: true,
  platform: "node",
  target: "node20",
  packages: "external",
  logLevel: "info",
};

await build({
  ...nodeCommon,
  entryPoints: [path.join(src, "main", "index.ts")],
  format: "esm",
  outfile: path.join(dist, "main", "index.js"),
});

await build({
  ...nodeCommon,
  entryPoints: [path.join(src, "main", "audio", "asr-worker.ts")],
  format: "cjs",
  outfile: path.join(dist, "main", "asr-worker.cjs"),
});

await build({
  ...nodeCommon,
  entryPoints: [path.join(src, "preload", "index.ts")],
  format: "cjs",
  external: ["electron"],
  outfile: path.join(dist, "preload", "index.cjs"),
});

await build({
  bundle: true,
  platform: "browser",
  target: "es2020",
  format: "esm",
  jsx: "automatic",
  logLevel: "info",
  entryPoints: [path.join(src, "renderer", "main.tsx")],
  outfile: path.join(dist, "renderer", "assets", "app.js"),
});

await build({
  bundle: true,
  platform: "browser",
  target: "es2020",
  format: "esm",
  jsx: "automatic",
  logLevel: "info",
  entryPoints: [path.join(src, "renderer", "overlay.tsx")],
  outfile: path.join(dist, "renderer", "assets", "overlay.js"),
});

for (const file of ["index.html", "overlay.html"]) {
  fs.copyFileSync(path.join(src, "renderer", file), path.join(dist, "renderer", file));
}

console.log("[build] done:", dist);
