// 构建脚本：esbuild 打包 src/main.js → dist/app.js
// 用法：node tools/build.mjs [--dev] [--watch]
import { build, context } from "esbuild";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { makeManifestJs } from "./make-manifest-js.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = new Set(process.argv.slice(2));
const dev = args.has("--dev");
const watch = args.has("--watch") || args.has("-w");

const options = {
  entryPoints: [path.join(root, "src/main.js")],
  outfile: path.join(root, "dist/app.js"),
  bundle: true,
  format: "iife",
  target: ["es2020"],
  platform: "browser",
  charset: "utf8",
  minify: !dev,
  sourcemap: dev ? "inline" : false,
  legalComments: "none",
  logLevel: "info",
  define: {
    "process.env.NODE_ENV": JSON.stringify(dev ? "development" : "production"),
  },
};

function kb(bytes) {
  return (bytes / 1024).toFixed(1) + " KB";
}

async function run() {
  fs.mkdirSync(path.join(root, "dist"), { recursive: true });
  // file:// 双击打开时 fetch 会被拦，照片清单再生成一份 <script> 版本
  try {
    await makeManifestJs({ inline: false });
  } catch (err) {
    console.warn("[build] manifest.js 生成跳过：", err.message);
  }
  const t0 = performance.now();
  if (watch) {
    const ctx = await context(options);
    await ctx.watch();
    console.log("[build] watching src/ …");
    return;
  }
  await build(options);
  const out = path.join(root, "dist/app.js");
  const size = fs.existsSync(out) ? fs.statSync(out).size : 0;
  console.log(`[build] dist/app.js  ${kb(size)}  in ${(performance.now() - t0).toFixed(0)} ms${dev ? "  (dev)" : ""}`);
}

run().catch((err) => {
  console.error("[build] 失败：", err);
  process.exit(1);
});
