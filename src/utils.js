// ============================================================
// 小工具：数学、画布纹理、颜色
// ============================================================
import * as THREE from "three";

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));

export function rand(min, max) {
  return min + Math.random() * (max - min);
}
export function randn() {
  // Box-Muller（近似足够）
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
export function pick(arr) {
  return arr[(Math.random() * arr.length) | 0];
}

export function formatNumber(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

/** 基础软光点纹理 */
export function makeSoftDotTexture(size = 128) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.22, "rgba(255,255,255,0.92)");
  g.addColorStop(0.55, "rgba(255,255,255,0.24)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 树顶星星纹理：五角星 + 光晕 + 光芒 */
export function makeStarTexture(size = 512) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const c = size / 2;

  // 外光晕
  const halo = ctx.createRadialGradient(c, c, 0, c, c, c);
  halo.addColorStop(0, "rgba(255,252,235,0.95)");
  halo.addColorStop(0.10, "rgba(255,236,176,0.55)");
  halo.addColorStop(0.30, "rgba(255,205,120,0.16)");
  halo.addColorStop(1, "rgba(255,190,90,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // 十字光芒
  ctx.save();
  ctx.translate(c, c);
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2);
    const ray = ctx.createLinearGradient(0, 0, c * 1.05, 0);
    ray.addColorStop(0, "rgba(255,248,215,0.85)");
    ray.addColorStop(0.35, "rgba(255,225,150,0.26)");
    ray.addColorStop(1, "rgba(255,210,120,0)");
    ctx.fillStyle = ray;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(c * 1.05, -c * 0.028);
    ctx.lineTo(c * 1.05, c * 0.028);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // 五角星
  const star = ctx.createRadialGradient(c, c * 0.94, 2, c, c, c * 0.42);
  star.addColorStop(0, "rgba(255,255,248,1)");
  star.addColorStop(0.45, "rgba(255,238,180,0.98)");
  star.addColorStop(1, "rgba(255,196,92,0.86)");
  ctx.fillStyle = star;
  ctx.beginPath();
  const outer = size * 0.21;
  const inner = outer * 0.44;
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = c + Math.cos(a) * r;
    const y = c + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  // 星星中心加亮
  const core = ctx.createRadialGradient(c, c, 0, c, c, outer * 0.55);
  core.addColorStop(0, "rgba(255,255,255,1)");
  core.addColorStop(0.5, "rgba(255,248,220,0.65)");
  core.addColorStop(1, "rgba(255,235,180,0)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(c, c, outer * 0.55, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 地面光晕纹理 */
export function makeGlowTexture(size = 256, color = "rgba(120,235,225,") {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const c = size / 2;
  const g = ctx.createRadialGradient(c, c, 0, c, c, c);
  g.addColorStop(0, color + "0.55)");
  g.addColorStop(0.32, color + "0.22)");
  g.addColorStop(0.68, color + "0.06)");
  g.addColorStop(1, color + "0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** HSL 字符串 → 线性空间 [r,g,b] */
export function hslToLinear(h, s, l) {
  const color = new THREE.Color().setHSL(h, s, l, THREE.SRGBColorSpace);
  color.convertSRGBToLinear();
  return [color.r, color.g, color.b];
}

/** 十六进制 → 线性 [r,g,b] */
export function hexToLinear(hex) {
  const color = new THREE.Color(hex).convertSRGBToLinear();
  return [color.r, color.g, color.b];
}

export function mixLinear(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

/** 世界坐标 → 屏幕像素 */
export function projectToScreen(camera, vec, width, height, out = {}) {
  const p = out._v || (out._v = new THREE.Vector3());
  p.copy(vec).project(camera);
  out.x = (p.x * 0.5 + 0.5) * width;
  out.y = (-p.y * 0.5 + 0.5) * height;
  out.z = p.z;
  return out;
}

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function rafLoop(cb) {
  let last = performance.now();
  let raf = 0;
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    cb(dt, now / 1000);
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}
