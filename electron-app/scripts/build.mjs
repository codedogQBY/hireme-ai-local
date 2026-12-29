import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "src");
const dist = path.join(root, "dist");

function findEsbuild() {
  if (process.env.ESBUILD_BINARY_PATH && fs.existsSync(process.env.ESBUILD_BINARY_PATH)) {
    return { command: process.env.ESBUILD_BINARY_PATH, prefix: [] };
  }
  const bin = path.join(
    root,
    "node_modules",
    ".bin",
    process.platform === "win32" ? "esbuild.cmd" : "esbuild",
  );
  if (fs.existsSync(bin)) {
    return { command: bin, prefix: [] };
  }
  return { command: "npx", prefix: ["-y", "esbuild@0.25.12"] };
}

function runEsbuild(args) {
  const { command, prefix } = findEsbuild();
  const result = spawnSync(command, [...prefix, ...args], { stdio: "inherit" });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, "main"), { recursive: true });
fs.mkdirSync(path.join(dist, "preload"), { recursive: true });
fs.mkdirSync(path.join(dist, "renderer"), { recursive: true });

console.log("[build] main process -> dist/main/index.js");
runEsbuild([
  path.join(src, "main", "index.js"),
  "--bundle",
  "--platform=node",
  "--format=cjs",
  "--packages=external",
  "--external:./region-capture.js",
  "--target=node22",
  "--log-level=warning",
  `--outfile=${path.join(dist, "main", "index.js")}`,
]);

console.log("[build] preload -> dist/preload/index.js");
runEsbuild([
  path.join(src, "preload", "index.js"),
  "--bundle",
  "--platform=node",
  "--format=cjs",
  "--packages=external",
  "--target=node22",
  "--log-level=warning",
  `--outfile=${path.join(dist, "preload", "index.js")}`,
]);

for (const name of ["local-asr-process.js", "worker.js", "region-capture.js"]) {
  fs.copyFileSync(path.join(src, "main", "workers", name), path.join(dist, "main", name));
}
for (const name of ["m-solve.html", "mobile-page.html"]) {
  fs.copyFileSync(path.join(src, "main", "pages", name), path.join(dist, "main", name));
}
for (const name of ["capture-host.js", "orphan-backstop.js"]) {
  fs.copyFileSync(path.join(src, "preload", name), path.join(dist, "preload", name));
}
fs.cpSync(path.join(src, "renderer"), path.join(dist, "renderer"), { recursive: true });

console.log("[build] done:", dist);
