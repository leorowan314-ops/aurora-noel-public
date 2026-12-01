// 生成 assets/photos/manifest.js —— 让 file:// 双击打开时也能读到照片清单。
// （file:// 下 fetch 会被 CORS 拦掉，普通 <script> 不受影响）
//
// 同时生成 manifest-file.js：照片全部内联成 data: URI。
// 原因：file:// 下 <img> 指向本地文件时，WebGL 会把图片当 cross-origin，
// 纹理上传会抛 SecurityError / Tainted canvas；data: URI 是同源安全的。
// 这个文件只在 file: 协议下按需加载，线上不会多下载。
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const MIME = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };

async function toDataUri(rel) {
  const abs = path.join(root, rel);
  const buf = await readFile(abs);
  const ext = path.extname(abs).slice(1).toLowerCase();
  return `data:${MIME[ext] || "image/jpeg"};base64,${buf.toString("base64")}`;
}

// options.inline=false 时只写小的 manifest.js（管理后台频繁改说明时用，避免反复写 5MB 文件）
export async function makeManifestJs({ inline = true } = {}) {
  const jsonPath = path.join(root, "assets/photos/manifest.json");
  const jsPath = path.join(root, "assets/photos/manifest.js");
  const raw = await readFile(jsonPath, "utf8");
  const data = JSON.parse(raw);
  const out = `// 自动生成，请勿手改；源文件 manifest.json\nwindow.__AURORA_MANIFEST__ = ${JSON.stringify(data)};\n`;
  await writeFile(jsPath, out, "utf8");
  if (!inline) return jsPath;

  // file:// 用的内联版：src 换成 data URI（DOM 与 WebGL 都能直接用）
  const inlineData = { ...data, photos: [] };
  for (const p of data.photos) {
    inlineData.photos.push({ ...p, src: await toDataUri(p.src) });
  }
  const inlinePath = path.join(root, "assets/photos/manifest-file.js");
  const out2 =
    `// 自动生成，请勿手改；manifest.json 的 data URI 内联版（仅供 file:// 双击打开使用）\n` +
    `window.__AURORA_FILE_MANIFEST__ = ${JSON.stringify(inlineData)};\n`;
  await writeFile(inlinePath, out2, "utf8");
  return jsPath;
}

if (process.argv[1] && process.argv[1].endsWith("make-manifest-js.mjs")) {
  const p = await makeManifestJs();
  console.log("[manifest] " + p);
}
