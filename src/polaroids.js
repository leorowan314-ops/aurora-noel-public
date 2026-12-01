// ============================================================
// DOM 拍立得照片层：环绕圣诞树 / 星河中漂浮 / 手势抓取
// ============================================================
import * as THREE from "three";
import { CONFIG } from "./config.js";
import { clamp, damp, lerp, smoothstep } from "./utils.js";

const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

// 照片地址带上内容指纹（管理端替换照片后会变），避免浏览器/CDN 缓存里还是旧照片。
// data: URI（file:// 内联清单）本身已是最新内容，不加参数。
function photoSrc(photo) {
  const src = photo.src || "";
  if (!photo.v || !src || src.startsWith("data:")) return src;
  return src + (src.includes("?") ? "&" : "?") + "v=" + encodeURIComponent(photo.v);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TREE_ANCHORS = [
  [-1.95, 1.3, 1.35],
  [-2.12, 2.32, 1.15],
  [-1.78, 3.24, 1.2],
  [-1.02, 1.74, 1.95],
  [1.04, 1.44, 1.95],
  [2.06, 1.94, 1.35],
  [2.3, 3.04, 1.0],
  [0.96, 3.68, 1.15],
];

function buildGalaxyAnchors(count) {
  const out = [];
  const rnd = mulberry32(20221225);
  // 三圈均匀铺开，避免照片挤成一团 / 飞出屏幕
  const rings = [
    { rad: 2.05, y: 0.95, n: 5 },
    { rad: 3.5, y: 0.62, n: 6 },
    { rad: 4.9, y: 0.48, n: 7 },
  ];
  let i = 0;
  for (let r = 0; r < rings.length; r++) {
    const ring = rings[r];
    for (let k = 0; k < ring.n && i < count; k++, i++) {
      const a = (k / ring.n) * Math.PI * 2 + (rnd() - 0.5) * 0.5 + r * 0.42;
      const rad = ring.rad * (0.9 + rnd() * 0.18);
      out.push(
        new THREE.Vector3(
          Math.cos(a) * rad,
          CONFIG.galaxy.centerY + Math.sin(a) * rad * ring.y,
          (rnd() - 0.5) * 1.8
        )
      );
    }
  }
  while (out.length < count) {
    const a = rnd() * Math.PI * 2;
    const rad = 5.2 + rnd() * 1.4;
    out.push(
      new THREE.Vector3(
        Math.cos(a) * rad,
        CONFIG.galaxy.centerY + Math.sin(a) * rad * 0.3,
        (rnd() - 0.5) * 1.8
      )
    );
  }
  return out;
}

// 手机竖屏：星河太窄，改用 3 列网格铺开，避免照片互相压住
function buildGalaxyAnchorsNarrow(count) {
  const out = [];
  const rnd = mulberry32(20221226);
  const cols = 3;
  const rows = Math.ceil(count / cols);
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    out.push(
      new THREE.Vector3(
        (col - (cols - 1) / 2) * 1.46 + (rnd() - 0.5) * 0.16,
        3.15 - row * 1.02 + (rnd() - 0.5) * 0.1,
        (rnd() - 0.5) * 0.8
      )
    );
  }
  return out;
}

// ── 用户上传照片的本地持久化（IndexedDB，刷新不丢） ─────────────
const UPLOAD_DB = "aurora-noel-public-photos";
const UPLOAD_STORE = "uploads";

function openUploadDB() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("no indexedDB"));
    const req = indexedDB.open(UPLOAD_DB, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(UPLOAD_STORE)) db.createObjectStore(UPLOAD_STORE, { keyPath: "id" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbPut(record) {
  const db = await openUploadDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(UPLOAD_STORE, "readwrite");
    tx.objectStore(UPLOAD_STORE).put(record);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function idbAll() {
  const db = await openUploadDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(UPLOAD_STORE, "readonly");
    const req = tx.objectStore(UPLOAD_STORE).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

async function idbDelete(id) {
  const db = await openUploadDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(UPLOAD_STORE, "readwrite");
    tx.objectStore(UPLOAD_STORE).delete(id);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export class PolaroidCloud {
  constructor({ rig, container, onGrab, onRelease, onTap }) {
    this.rig = rig;
    this.container = container;
    this.onGrab = onGrab || (() => {});
    this.onRelease = onRelease || (() => {});
    this.onTap = onTap || (() => {});

    this.cards = [];
    this.photos = [];
    this.galaxyAnchors = [];
    this.pointer = { x: 0, y: 0, down: false, active: false, source: "mouse" };
    this.source = "mouse";
    this.grabbed = null;
    this.hovered = null;
    this.focusCard = null;
    this._pointerId = null;
    this._downInfo = null;
    this._v = new THREE.Vector3();

    // 树「打开」程度：0 = 纯圣诞树，照片全部隐藏；1 = 星河展开，照片出现
    this.reveal = 0;
    this.revealTarget = 0;

    this._bindDomEvents();
  }

  // ── 数据加载 ────────────────────────────────
  async load(manifestUrl = "assets/photos/manifest.json") {
    let data;
    // 双击 index.html（file://）时 fetch 必被 CORS 拦，直接用 manifest.js 里的清单，避免报错
    // file:// 双击打开：优先用内联了 data URI 的清单（WebGL 纹理才不会被判 cross-origin）
    if (location.protocol === "file:" && window.__AURORA_FILE_MANIFEST__) {
      data = window.__AURORA_FILE_MANIFEST__;
    } else if (location.protocol === "file:" && window.__AURORA_MANIFEST__) {
      data = window.__AURORA_MANIFEST__;
    } else {
      try {
        const res = await fetch(manifestUrl, { cache: "no-cache" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        data = await res.json();
      } catch (err) {
        // 其它协议下的兜底：普通 <script> 引入的清单
        if (window.__AURORA_MANIFEST__) {
          data = window.__AURORA_MANIFEST__;
        } else {
          console.error("[photos] manifest 加载失败", err);
          data = { photos: [] };
        }
      }
    }
    this.photos = (data.photos || []).slice().sort((a, b) => a.order - b.order);
    this.galaxyAnchors = buildGalaxyAnchors(Math.max(18, this.photos.length + 6));
    this.galaxyAnchorsNarrow = buildGalaxyAnchorsNarrow(Math.max(18, this.photos.length + 6));
    this._buildCards(this.photos);
    await this._decodeAll();
    // 把上次上传、存在浏览器本地的照片也挂回来（刷新不丢）
    await this._restoreUploads().catch(() => {});
    return this.photos.length + this.uploadCount;
  }

  // 从 IndexedDB 恢复用户上传的照片（空相框里填过的，回到原来的相框）
  async _restoreUploads() {
    let records = [];
    try {
      records = await idbAll();
    } catch {
      return 0;
    }
    records.sort((a, b) => (a.ts || 0) - (b.ts || 0));
    let n = 0;
    for (const rec of records) {
      if (!rec || !rec.blob) continue;
      const url = URL.createObjectURL(rec.blob);
      const meta = await this._probeImage(url).catch(() => null);
      if (!meta) {
        URL.revokeObjectURL(url);
        continue;
      }
      // 先放回它原来的空相框
      if (rec.slotId) {
        const slot = this.cards.find((c) => c.slot && c.photo.id === rec.slotId);
        if (slot) {
          this._fillSlot(slot, {
            url,
            w: meta.w,
            h: meta.h,
            aspect: meta.w / meta.h,
            caption: rec.caption || "",
            blob: rec.blob,
            name: rec.name || "photo",
          });
          slot.record = rec;
          n++;
          continue;
        }
      }
      if (this.cards.length >= 40) {
        URL.revokeObjectURL(url);
        break;
      }
      const photo = {
        id: rec.id,
        file: rec.name || "photo",
        src: url,
        w: meta.w,
        h: meta.h,
        aspect: meta.w / meta.h,
        place: "自选",
        caption: rec.caption || "",
        dominant: [120, 120, 130],
        blur: "",
        featured: false,
        order: 200 + this.cards.length,
      };
      const card = this._addUploadCard(photo, { blob: rec.blob, record: rec });
      card.record = rec;
      n++;
    }
    this.uploadCount = this.uploadedCards().length;
    return n;
  }

  _addUploadCard(photo, opts = {}) {
    const idx = this.cards.length;
    const card = this._makeCard(photo, idx);
    card.featured = false;
    card.photo.featured = false;
    card.uploaded = true;
    card.blob = opts.blob || null;
    card.record = opts.record || null;
    this.container.appendChild(card.el);
    this.cards.push(card);
    card.img.onload = () => {
      card.el.classList.add("ready");
      requestAnimationFrame(() => card.img.classList.add("loaded"));
    };
    card.img.src = photoSrc(photo);
    return card;
  }

  _buildCards(photos) {
    const frag = document.createDocumentFragment();
    photos.forEach((photo, i) => {
      const card = this._makeCard(photo, i);
      frag.appendChild(card.el);
      this.cards.push(card);
    });
    this.container.appendChild(frag);
  }

  _makeCard(photo, index) {
    const el = document.createElement("div");
    el.className = "photo-card settling";
    el.dataset.id = photo.id;

    const inner = document.createElement("div");
    inner.className = "photo-inner";
    inner.style.setProperty("--ar", String(photo.aspect || 0.75));
    if (photo.blur) inner.style.backgroundImage = `url("${photo.blur}")`;

    const img = document.createElement("img");
    img.alt = photo.caption || photo.place || "";
    img.draggable = false;
    img.decoding = "async";
    inner.appendChild(img);

    const caption = document.createElement("div");
    caption.className = "photo-caption";
    caption.textContent = photo.caption || photo.place || "";

    el.appendChild(inner);
    el.appendChild(caption);

    const featured = !!photo.featured;
    const treeIndex = featured ? this.cards.filter((c) => c.featured).length : -1;
    const treeAnchor =
      featured && TREE_ANCHORS[treeIndex]
        ? new THREE.Vector3(...TREE_ANCHORS[treeIndex])
        : new THREE.Vector3(0, 1.9, 1.2);

    const rnd = mulberry32(1000 + index * 7919);
    const card = {
      el,
      img,
      inner,
      photo,
      index,
      featured,
      treeAnchor,
      galaxyAnchor: this.galaxyAnchors[index % this.galaxyAnchors.length].clone(),
      galaxyAnchorNarrow: this.galaxyAnchorsNarrow[index % this.galaxyAnchorsNarrow.length].clone(),
      worldW: (0.55 + rnd() * 0.12) * (featured ? 1.03 : 1),
      rot: (rnd() - 0.5) * 7,
      phase: rnd() * TAU,
      off: { x: 0, y: 0 },
      vel: { x: 0, y: 0 },
      sx: 0,
      sy: 0,
      scale: 1,
      opacity: 0,
      hover: false,
      grabbed: false,
      rect: { w: 0, h: 0 },
      z: 0,
      // 树打开时按顺序错峰出现（0~0.28s 左右的先后差）
      revealDelay: (index % 6) * 0.055,
      // 公开版的空相框：slot=true 表示这是占位相框，可以被访客的照片填满
      slot: !!photo.slot,
      filled: false,
      uploaded: false,
      blob: null,
      record: null,
      slotSrc: photo.slot ? photo.src : null,
      slotAspect: photo.slot ? photo.aspect : 0,
    };

    el.addEventListener("pointerenter", () => {
      if (this.source === "mouse" && !card.grabbed) {
        card.hover = true;
        el.classList.add("hover");
      }
    });
    el.addEventListener("pointerleave", () => {
      card.hover = false;
      el.classList.remove("hover");
    });

    return card;
  }

  _decodeAll() {
    return Promise.all(
      this.cards.map(
        (card) =>
          new Promise((resolve) => {
            const img = card.img;
            img.onload = () => {
              card.el.classList.add("ready");
              requestAnimationFrame(() => img.classList.add("loaded"));
              resolve();
            };
            img.onerror = () => resolve();
            img.src = photoSrc(card.photo);
          })
      )
    );
  }

  // ── 输入 ────────────────────────────────────
  setSource(source) {
    this.source = source;
    if (source !== "mouse") {
      this.releaseAll();
      this._clearHover();
    }
  }

  _bindDomEvents() {
    const toXY = (e) => ({ x: e.clientX, y: e.clientY });

    window.addEventListener("pointermove", (e) => {
      if (this.source !== "mouse") return;
      const p = toXY(e);
      this.pointer.x = p.x;
      this.pointer.y = p.y;
      this.pointer.active = true;

      if (this.pointer.down) {
        // 移动超过阈值才真正“抓起”，否则算一次点击
        if (!this.grabbed && this._downInfo?.card) {
          const moved = Math.hypot(p.x - this._downInfo.x, p.y - this._downInfo.y);
          if (moved > 6) {
            this._grab(this._downInfo.card, this._downInfo.x, this._downInfo.y);
            this._downInfo = null;
          }
        }
        if (this.grabbed) this._drag(p.x, p.y);
      } else {
        this._hover(p.x, p.y);
      }
    });

    window.addEventListener("pointerdown", (e) => {
      if (this.source !== "mouse") return;
      const p = toXY(e);
      this.pointer.x = p.x;
      this.pointer.y = p.y;
      this.pointer.down = true;
      this.pointer.active = true;
      this._pointerId = e.pointerId;
      this._downInfo = { x: p.x, y: p.y, t: performance.now(), card: this._pick(p.x, p.y) };
      if (this._downInfo.card) {
        // 阻止拖拽选中 / 原生图片拖动
        e.preventDefault();
      }
    });

    window.addEventListener("pointerup", (e) => {
      if (this.source !== "mouse") return;
      const p = toXY(e);
      const grabbedNow = this.grabbed;
      this.pointer.down = false;
      this.pointer.x = p.x;
      this.pointer.y = p.y;
      const info = this._downInfo;
      this._downInfo = null;
      this._pointerId = null;
      if (grabbedNow) {
        this._release(grabbedNow, p.x, p.y);
        return;
      }
      if (info && info.card) {
        const dist = Math.hypot(p.x - info.x, p.y - info.y);
        if (dist < 8 && performance.now() - info.t < 420) {
          this.onTap(info.card.photo, info.card.el);
        }
      }
    });

    window.addEventListener("pointercancel", () => {
      this.pointer.down = false;
      this.releaseAll();
    });

    window.addEventListener("blur", () => {
      this.pointer.down = false;
      this.releaseAll();
    });
  }

  /** 由手势 / 鼠标统一驱动的指针 */
  setPointer(x, y, down, active = true) {
    this.pointer.x = x;
    this.pointer.y = y;
    this.pointer.active = active;
    this.pointer.down = down && active;
    if (!active) {
      this.releaseAll();
      this._clearHover();
      return;
    }
    if (this.pointer.down && !this.grabbed) {
      const card = this._pick(x, y);
      if (card) this._grab(card, x, y);
    } else if (this.pointer.down && this.grabbed) {
      this._drag(x, y);
    } else if (!this.pointer.down && this.grabbed) {
      this._release(this.grabbed, x, y);
    } else {
      this._hover(x, y);
    }
  }

  _pick(x, y) {
    let best = null;
    let bestD = Infinity;
    for (const card of this.cards) {
      if (card.opacity < 0.25) continue;
      if (card.el.classList.contains("grabbed")) continue;
      // 用「屏幕上真正看到的位置」（含拖动偏移/悬停拉近），而不是锚点位置
      const s = card.sync;
      const cx = s ? s.sx : card.sx;
      const cy = s ? s.sy : card.sy;
      const cw = s ? s.w : card.rect.w;
      const halfW = cw / 2 + 8;
      const halfH = cw / ((card.photo.aspect || 0.75) * 2) + 8;
      const dx = Math.abs(x - cx);
      const dy = Math.abs(y - cy);
      if (dx < halfW && dy < halfH) {
        const d = dx / halfW + dy / halfH;
        // 偏好的最近者（偏前 / 上层）
        if (d < bestD) {
          bestD = d;
          best = card;
        }
      }
    }
    return best;
  }

  _hover(x, y) {
    const card = this._pick(x, y);
    if (card === this.hovered) return;
    this._clearHover();
    if (card) {
      this.hovered = card;
      card.hover = true;
      card.el.classList.add("hover");
      this.container.style.cursor = "grab";
    } else {
      this.container.style.cursor = "";
    }
  }

  _clearHover() {
    if (this.hovered) {
      this.hovered.hover = false;
      this.hovered.el.classList.remove("hover");
      this.hovered = null;
    }
    this.container.style.cursor = "";
  }

  _grab(card, x, y) {
    this._clearHover();
    this.grabbed = card;
    card.grabbed = true;
    card.grabDX = x - (card.sx + card.off.x);
    card.grabDY = y - (card.sy + card.off.y);
    // 捏住那一刻的指针位置和照片偏移：拖动时只算「相对这一刻」的位移，避免抖动
    card.grabStartX = x;
    card.grabStartY = y;
    card.grabOffX = card.off.x;
    card.grabOffY = card.off.y;
    card.lastX = x;
    card.lastY = y;
    card.vel.x = 0;
    card.vel.y = 0;
    card.el.classList.add("grabbed");
    card.el.classList.remove("settling");
    this.onGrab(card, { x, y });
  }

  _drag(x, y) {
    const card = this.grabbed;
    if (!card) return;
    const dt = 1 / 60;
    const nx = (card.grabOffX || 0) + (x - card.grabStartX);
    const ny = (card.grabOffY || 0) + (y - card.grabStartY);
    card.vel.x = clamp((nx - card.off.x) / dt, -2600, 2600);
    card.vel.y = clamp((ny - card.off.y) / dt, -2600, 2600);
    card.off.x = nx;
    card.off.y = ny;
    card.lastX = x;
    card.lastY = y;
  }

  _release(card, x, y) {
    card.grabbed = false;
    card.el.classList.remove("grabbed");
    card.el.classList.add("settling");
    card.vel.x = clamp(card.vel.x, -1800, 1800);
    card.vel.y = clamp(card.vel.y, -1800, 1800);
    this.grabbed = null;
    this.onRelease(card, { x, y, vx: card.vel.x, vy: card.vel.y });
  }

  releaseAll() {
    for (const card of this.cards) {
      if (card.grabbed) {
        card.grabbed = false;
        card.el.classList.remove("grabbed");
        card.el.classList.add("settling");
      }
    }
    this.grabbed = null;
    this.pointer.down = false;
  }

  resetPositions() {
    for (const card of this.cards) {
      card.off.x = card.off.y = 0;
      card.vel.x = card.vel.y = 0;
    }
  }

  // 照片整体大小（设置里的「照片大小」）
  setPhotoScale(scale) {
    this.sizeScale = clamp(scale, 0.6, 1.6);
  }

  // 按住绽放时，让一张照片飞到画面中央放大（参考站的效果）
  setFocus(card) {
    this.focusCard = card || null;
  }

  // 树「打开」程度：0 → 照片全部隐去（只剩圣诞树）；1 → 星河展开、照片出现
  setReveal(v) {
    const next = clamp(v, 0, 1);
    this.revealTarget = next;
    if (next < 0.02 && this.grabbed) this.releaseAll();
  }

  // 手势「捏一下」用：指尖下的照片（没有就返回 null）
  pickAt(x, y) {
    if (this.reveal < 0.35) return null;
    return this._pick(x, y);
  }

  // ── 每帧更新 ────────────────────────────────
  update(dt, elapsed) {
    const rig = this.rig;
    const sm = rig.galaxySmooth;
    // 树打开 → 照片淡入；收拢 → 淡出（带一点阻尼，手感不生硬）
    this.reveal = damp(this.reveal, this.revealTarget, 9, dt);
    const viewportScale = (rig.height / 2) / Math.tan((rig.camera.fov * Math.PI) / 360);
    const w = rig.width;
    const h = rig.height;

    for (const card of this.cards) {
      const isGrabbed = card.grabbed;

      // 世界锚点 → 屏幕（手机竖屏换用网格布局）
      const a = card.treeAnchor;
      const b = w < 760 ? card.galaxyAnchorNarrow : card.galaxyAnchor;
      // 竖屏手机：树边锚点横向收窄、纵向拉开（别被屏幕切掉，也别挤成一团）
      const narrowK = w < 760 ? 0.72 : 1;
      const narrowY = w < 760 ? 1.18 : 1;
      const v = this._v.set(
        lerp(a.x * narrowK, b.x, sm),
        lerp((a.y - 1.95) * narrowY + 1.95, b.y, sm),
        lerp(a.z, b.z, sm)
      );
      // 轻微浮游
      const bob = 0.055;
      v.x += Math.sin(elapsed * 0.53 + card.phase) * bob;
      v.y += Math.sin(elapsed * 0.71 + card.phase * 1.7) * bob;
      v.z += Math.sin(elapsed * 0.41 + card.phase * 2.3) * 0.04;

      const p = rig.project(v);
      const dist = Math.max(2.2, rig.camera.position.distanceTo(v));
      const worldW =
        card.worldW *
        (this.sizeScale || 1) *
        (0.82 + sm * 0.55) *
        (w < 760 ? lerp(0.78, 0.55, sm) : 1);
      const widthPx = (worldW * viewportScale) / dist;
      // 3D 金属相框的比例与照片一致：外框宽高比 = 照片宽高比
      const heightPx = widthPx / (card.photo.aspect || 0.75);
      const tiny = widthPx < 58;

      card.rect.w = widthPx;
      card.rect.h = heightPx;
      card.sx = p.x;
      card.sy = p.y;

      // 基础透明度：环绕时只显示精选，星河时全部出现
      const baseOpacity = card.featured ? 1 : smoothstep(0.18, 0.62, sm);
      const galaxyExtra = card.featured ? 0 : 0.95;
      const openOpacity = clamp(
        card.featured ? baseOpacity : smoothstep(0.15, 0.55, sm) * galaxyExtra
      );
      // 只有圣诞树「打开」后照片才出现：按卡片顺序错峰淡入
      const revealK = smoothstep(0, 0.5, this.reveal - card.revealDelay);
      const targetOpacity = openOpacity * revealK;
      const visOpacity = isGrabbed ? 1 : targetOpacity;

      // 弹簧回到锚点
      if (!isGrabbed) {
        const k = 26;
        const c = 8.6;
        const ax = -k * card.off.x - c * card.vel.x;
        const ay = -k * card.off.y - c * card.vel.y;
        card.vel.x += ax * dt;
        card.vel.y += ay * dt;
        card.off.x += card.vel.x * dt;
        card.off.y += card.vel.y * dt;
        if (Math.abs(card.off.x) < 0.02 && Math.abs(card.off.y) < 0.02) {
          card.off.x = card.off.y = 0;
          card.vel.x = card.vel.y = 0;
        }
      }

      const tx = p.x + card.off.x;
      const ty = p.y + card.off.y;

      // 悬停：放大 1.3 倍并略微飘向镜头（参考站的手感）
      const hoverK = damp(card.hoverK || 0, card.hover && !isGrabbed ? 1 : 0, 9, dt);
      card.hoverK = hoverK;
      const pull = hoverK * 0.22;
      const hx = lerp(tx, w * 0.5, pull);
      const hy = lerp(ty, h * 0.46, pull);

      // 按住绽放时：一张照片飞到画面中央放大（参考站最抓人的那一下）
      const focusK =
        this.focusCard === card && !isGrabbed ? smoothstep(0.34, 0.92, sm) : 0;
      const finalX = lerp(hx, w * 0.5, focusK);
      const finalY = lerp(hy, h * 0.53, focusK);

      // 缩放：悬停 1.3×、抓取 1.4×、绽放中央 2.6×（约 300-450px，参考站尺寸）
      const targetScale =
        (isGrabbed ? 1.4 : 1) *
        (0.94 + sm * 0.1) *
        lerp(1, 1.3, hoverK) *
        lerp(1, 2.6, focusK);
      card.scale = damp(card.scale, targetScale, 12, dt);
      const focusOpacity = focusK > 0.02 ? 1 : visOpacity;
      card.opacity = damp(card.opacity, focusOpacity, isGrabbed ? 20 : 7.5, dt);

      // 倾斜：基础角度 + 被拖拽时的惯性倾斜 + 面向镜头的 3D 透视（越靠边越侧）
      const tilt = clamp(card.vel.x * 0.0075, -13, 13);
      const rot = card.rot + Math.sin(elapsed * 0.42 + card.phase) * 0.9 + tilt;
      const faceK = (card.hover || isGrabbed ? 0.22 : 1) * (1 - focusK);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const nx = (p.x - cx) / Math.max(1, w * 0.5);
      const ny = (p.y - cy) / Math.max(1, h * 0.5);
      const ry = clamp(nx * 13, -13, 13) * faceK;
      const rx = clamp(-ny * 9, -9, 9) * faceK;
      // 远处照片轻微虚化，近处清晰
      const blurPx =
        card.hover || isGrabbed || focusK > 0.4
          ? clamp(1 - focusK, 0, 1) * 0.6
          : clamp((dist - 11.4) / 3.4, 0, 1) * 0.9;

      // 供 3D 金属相框层同步（frames.js）：屏幕位置 / 尺寸 / 不透明度 / 深度 / 选中高亮
      card.sync = {
        sx: finalX,
        sy: finalY,
        w: Math.max(24, widthPx) * card.scale,
        op: card.opacity,
        rot,
        hot: isGrabbed ? 1 : card.hover ? 0.55 : 0,
        dist: focusK > 0.01 ? lerp(dist, 5.4, focusK) : dist,
        // 卡片面向镜头时的透视角度：3D 相框跟着一起转，边角才会露出金属厚度
        tiltX: rx,
        tiltY: ry,
      };

      const el = card.el;
      el.style.setProperty("--x", `${finalX.toFixed(2)}px`);
      el.style.setProperty("--y", `${finalY.toFixed(2)}px`);
      el.style.setProperty("--w", `${Math.max(24, widthPx).toFixed(2)}px`);
      el.style.setProperty("--s", card.scale.toFixed(4));
      el.style.setProperty("--r", `${rot.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--blur", `${blurPx.toFixed(2)}px`);
      el.style.setProperty("--o", card.opacity.toFixed(3));
      el.style.setProperty("--ar", String(card.photo.aspect || 0.75));
      // 手机上星河里的照片变小，就不再挤手写 caption，画面更干净
      el.classList.toggle("tiny", tiny);

      // 深度排序（中央放大的照片压在最上层）
      const zIndex = isGrabbed || focusK > 0.5 ? 9000 : Math.round(3000 - p.z * 1000);
      if (card.z !== zIndex) {
        card.z = zIndex;
        el.style.zIndex = String(zIndex);
      }
      // 隐身卡片不拦截鼠标
      const hidden = card.opacity < 0.14 && !isGrabbed;
      el.style.pointerEvents = hidden ? "none" : "auto";
      if (hidden && el.classList.contains("ready")) el.classList.remove("ready");
      else if (!hidden && !el.classList.contains("ready") && card.img.classList.contains("loaded"))
        el.classList.add("ready");
    }
  }

  // ── 公开版：空相框 + 访客照片（只存浏览器本地） ──────────
  // 优先把照片放进空相框，放满了再挂成新的卡片
  async appendPhotos(files) {
    const list = Array.from(files || []).filter((f) => f.type.startsWith("image/"));
    if (!list.length) return 0;
    let added = 0;
    for (const file of list) {
      const url = URL.createObjectURL(file);
      const meta = await this._probeImage(url).catch(() => null);
      if (!meta) {
        URL.revokeObjectURL(url);
        continue;
      }
      const caption = file.name.replace(/\.[^.]+$/, "").slice(0, 18);
      const slot = this.cards.find((c) => c.slot && !c.filled);
      if (slot) {
        this._fillSlot(slot, {
          url,
          w: meta.w,
          h: meta.h,
          aspect: meta.w / meta.h,
          caption,
          blob: file,
          name: file.name,
        });
        this._persistCard(slot);
        added++;
        continue;
      }
      if (this.cards.length >= 40) {
        URL.revokeObjectURL(url);
        break;
      }
      const id = `u${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
      const photo = {
        id,
        file: file.name,
        src: url,
        w: meta.w,
        h: meta.h,
        aspect: meta.w / meta.h,
        place: "自选",
        caption,
        dominant: [120, 120, 130],
        blur: "",
        featured: false,
        order: 200 + this.cards.length,
      };
      this._addUploadCard(photo, { blob: file });
      added++;
    }
    this.uploadCount = this.uploadedCards().length;
    return added;
  }

  /** 空相框被填满 / 换图（相框身份不变，只换内容） */
  _fillSlot(card, { url, w, h, aspect, caption, blob, name }) {
    if (card.photo.src && card.photo.src.startsWith("blob:")) URL.revokeObjectURL(card.photo.src);
    Object.assign(card.photo, {
      file: name || "photo",
      src: url,
      w,
      h,
      aspect,
      place: "自选",
      caption: caption || "",
      featured: false,
      v: null,
      blur: "",
      dominant: [120, 120, 130],
      slot: false,
    });
    card.filled = true;
    card.blob = blob || null;
    card.el.style.setProperty("--ar", String(aspect || 0.75));
    card.img.src = photoSrc(card.photo);
    card.img.onload = () => {
      card.el.classList.add("ready");
      requestAnimationFrame(() => card.img.classList.add("loaded"));
    };
  }

  /** 清空一只相框：照片删除后回到「空相框」占位图 */
  _revertSlot(card) {
    if (card.photo.src && card.photo.src.startsWith("blob:")) URL.revokeObjectURL(card.photo.src);
    Object.assign(card.photo, {
      file: "slot.jpg",
      src: card.slotSrc,
      w: 900,
      h: 1200,
      aspect: card.slotAspect || 0.75,
      place: "",
      caption: "",
      featured: false,
      v: null,
      blur: "",
      dominant: [120, 120, 130],
      slot: true,
    });
    card.filled = false;
    card.blob = null;
    card.record = null;
    card.el.style.setProperty("--ar", String(card.slotAspect || 0.75));
    card.img.src = photoSrc(card.photo);
  }

  /** 把当前照片（含说明）写回 IndexedDB，刷新后还在 */
  _persistCard(card) {
    if (!card.blob) return;
    const rec = {
      id: card.photo.id,
      name: card.photo.file || "photo",
      caption: card.photo.caption || "",
      blob: card.blob,
      ts: Date.now(),
    };
    if (card.slot) rec.slotId = card.photo.id;
    card.record = rec;
    idbPut(rec).catch(() => {});
  }

  /** 「我的照片」列表：填过的相框 + 额外添加的照片 */
  uploadedCards() {
    return this.cards.filter((c) => c.uploaded || (c.slot && c.filled));
  }

  listPhotos() {
    return this.uploadedCards().map((c) => ({
      id: c.photo.id,
      src: c.photo.src,
      caption: c.photo.caption || "",
      name: c.photo.file || "photo",
    }));
  }

  async removePhoto(id) {
    const idx = this.cards.findIndex((c) => c.photo.id === id);
    if (idx < 0) return false;
    const card = this.cards[idx];
    idbDelete(card.photo.id).catch(() => {});
    if (card.slot) {
      this._revertSlot(card);
    } else {
      if (card.photo.src && card.photo.src.startsWith("blob:")) URL.revokeObjectURL(card.photo.src);
      card.el.remove();
      this.cards.splice(idx, 1);
    }
    this.uploadCount = this.uploadedCards().length;
    return true;
  }

  async replacePhoto(id, file) {
    const card = this.cards.find((c) => c.photo.id === id);
    if (!card || !file || !file.type.startsWith("image/")) return false;
    const url = URL.createObjectURL(file);
    const meta = await this._probeImage(url).catch(() => null);
    if (!meta) {
      URL.revokeObjectURL(url);
      return false;
    }
    const caption = card.photo.caption || file.name.replace(/\.[^.]+$/, "").slice(0, 18);
    this._fillSlot(card, {
      url,
      w: meta.w,
      h: meta.h,
      aspect: meta.w / meta.h,
      caption,
      blob: file,
      name: file.name,
    });
    if (!card.slot) card.uploaded = true;
    this._persistCard(card);
    this.uploadCount = this.uploadedCards().length;
    return true;
  }

  setCaption(id, caption) {
    const card = this.cards.find((c) => c.photo.id === id);
    if (!card) return false;
    card.photo.caption = String(caption || "").slice(0, 28);
    if (card.blob) this._persistCard(card);
    return true;
  }

  _probeImage(url) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve({ w: im.naturalWidth, h: im.naturalHeight });
      im.onerror = reject;
      im.src = url;
    });
  }
}
