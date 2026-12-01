// 静态服务器：node tools/serve.mjs [--port 8080] [--open|--no-open]
// 以项目根目录为站点根，带正确 MIME（wasm 必须 application/wasm）。
import http from "node:http";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);

function flag(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}

const PORT = Number(flag("--port", process.env.PORT || 8080));
const OPEN = !args.includes("--no-open");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".wasm": "application/wasm",
  ".task": "application/octet-stream",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

const securityHeaders = {
  "Cache-Control": "no-cache",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "credentialless",
};

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  const rel = decoded === "/" ? "/index.html" : decoded;
  const full = path.resolve(root, "." + rel);
  if (!full.startsWith(root)) return null;
  return full;
}

const server = http.createServer(async (req, res) => {
  try {
    let file = safePath(req.url || "/");
    if (!file) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    let stat;
    try {
      stat = await fsp.stat(file);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404 Not Found: " + req.url);
      return;
    }
    if (stat.isDirectory()) {
      file = path.join(file, "index.html");
      try {
        stat = await fsp.stat(file);
      } catch {
        res.writeHead(404).end("404");
        return;
      }
    }
    const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": type,
      "Content-Length": stat.size,
      ...securityHeaders,
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    fs.createReadStream(file).pipe(res);
  } catch (err) {
    console.error(err);
    try {
      res.writeHead(500).end("Server Error");
    } catch {}
  }
});

function listen(port, tries = 0) {
  server.listen(port, "127.0.0.1", () => {
    const url = `http://127.0.0.1:${port}/`;
    console.log("");
    console.log("  ❄  Aurora Noel · 极光圣诞树");
    console.log("  " + url);
    console.log("  （按 Ctrl+C 停止）");
    console.log("");
    if (OPEN) openBrowser(url);
  });
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE" && tries < 20) {
      server.removeAllListeners("error");
      listen(port + 1, tries + 1);
    } else {
      console.error("[serve] 启动失败：", err.message);
      process.exit(1);
    }
  });
}

function openBrowser(url) {
  try {
    if (process.platform === "win32") {
      spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore" }).unref();
    } else if (process.platform === "darwin") {
      spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
    } else {
      spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
    }
  } catch {}
}

listen(PORT);
