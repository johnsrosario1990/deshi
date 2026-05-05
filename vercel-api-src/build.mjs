import { build } from "esbuild";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const apiDir = resolve(root, "api");

mkdirSync(apiDir, { recursive: true });

await build({
  entryPoints: [resolve(__dirname, "handler.ts")],
  bundle: true,
  platform: "node",
  target: "node20",
  format: "esm",
  outfile: resolve(apiDir, "index.mjs"),
  banner: {
    js: "import { createRequire as __createRequire } from 'module'; const require = __createRequire(import.meta.url);",
  },
  loader: { ".json": "json" },
  logLevel: "info",
});

writeFileSync(
  resolve(apiDir, "package.json"),
  JSON.stringify({ name: "vercel-api", version: "0.0.0", private: true, type: "module" }, null, 2) + "\n",
);

console.log("API bundle built at api/index.mjs");
