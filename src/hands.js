// ============================================================
// 手势追踪：MediaPipe HandLandmarker（GPU→CPU 回退）
// 输出：指针位置 / 捏合 / 手掌靠近程度 / 手部世界坐标
// ============================================================
import { HandLandmarker } from "@mediapipe/tasks-vision";
import { clamp, damp, lerp, smoothstep } from "./utils.js";
import { getMediaPipeAssets, subscribeMediaPipeProgress } from "./mp-assets.js";

// 每根手指的 [中节, 指尖] 关键点下标（拇指单独处理）
const FINGERS = [
  [6, 8],
  [10, 12],
  [14, 16],
  [18, 20],
];

export class HandTracker {
  constructor({ video, wasmBase, model, onStatus } = {}) {
    this.video = video;
    this.wasmBase = wasmBase || "assets/mediapipe/wasm";
    this.modelUrl = model || "assets/mediapipe/hand_landmarker.task";
    this.onStatus = onStatus || (() => {});

    this.landmarker = null;
    this.stream = null;
    this.running = false;
    this.detecting = false;
    this.lastVideoTime = -1;
    this.lastDetectAt = 0;
    this.detectInterval = 1000 / 32;
    this.sensitivity = 1;

    this.present = 0;
    this.pinch = false;
    this.pinchRatio = 1;
    this.raw = { x: 0.5, y: 0.5, palm: 0.1 };
    this.sx = 0;
    this.sy = 0;
    this.velocity = 0;
    this.energy = 0;
    this.twoHands = 0;
    this.fps = 0;

    this._lastX = null;
    this._lastY = null;
    this._lastT = 0;
    this._detectFrames = 0;
    this._detectFpsT = 0;
    this._raf = 0;
    this._fpsSmooth = 0;

    // ── 手势扩展 ───────────────────────────────
    // 最近一帧的 21 个手部关键点（归一化坐标），给摄像头预览画骨点用
    this.landmarks = null;
    this.handedness = "";
    this.handIndex = -1;
    this.fingers = 0;
    this.openHold = 0;
    this.fist = false;
    this.gesture = "none";
    // 捏一下：快速捏合又松开（<420ms、几乎没移动）→ 让指尖下的照片放大
    this.pinchTap = null;
    this.pinchHold = 0;
    this.pinchMoved = 0;
    this._pinchPrev = false;
    this._pinchStartAt = 0;
    this._pinchAnchor = { x: 0.5, y: 0.5 };
    this._tapPending = null;
  }

  async start() {
    this.onStatus({ state: "loading", text: "正在准备手势模型…" });
    try {
      await this._openCamera();
      await this._createLandmarker();
    } catch (err) {
      console.warn("[hands] 启动失败", err);
      this.onStatus({ state: "error", text: this._friendlyError(err), error: err });
      this.stop();
      return false;
    }
    this.running = true;
    this.onStatus({ state: "ready", text: "手势已开启 · 手掌靠近试试" });
    this._loop();
    return true;
  }

  async _openCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("当前环境不支持摄像头（需 https 或 localhost）");
    }
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: "user",
        width: { ideal: 960 },
        height: { ideal: 720 },
        frameRate: { ideal: 30, max: 60 },
      },
    });
    this.video.srcObject = this.stream;
    this.video.muted = true;
    this.video.playsInline = true;
    await this.video.play();
    if (this.video.videoWidth === 0) {
      await new Promise((resolve) => {
        const done = () => resolve();
        this.video.addEventListener("loadeddata", done, { once: true });
        setTimeout(done, 2500);
      });
    }
  }

  async _createLandmarker() {
    let fileset;
    let modelAssetPath = this.modelUrl;
    const embedded = window.__AURORA_MP_EMBEDDED__;
    if (embedded) {
      // 单文件版：wasm/task 内联成 base64（放在 text/plain 标签里，避免大字符串参与 JS 解析），
      // 这里再转成 Blob URL 交给 MediaPipe。
      const b64Of = (v) => {
        if (!v) return "";
        if (v.startsWith("data:")) return v.slice(v.indexOf(",") + 1);
        const el = document.getElementById(v);
        return (el ? el.textContent : "").replace(/\s+/g, "");
      };
      const toBlobUrl = (v, type) => {
        const b64 = b64Of(v);
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type }));
      };
      fileset = {
        wasmLoaderPath: toBlobUrl(embedded.loader, "text/javascript"),
        wasmBinaryPath: toBlobUrl(embedded.wasm, "application/wasm"),
      };
      modelAssetPath = toBlobUrl(embedded.task, "application/octet-stream");
    } else {
      // 镜像优先（国内直连快），失败自动换源，成功后写入 CacheStorage
      const unsubscribe = subscribeMediaPipeProgress((p) => {
        if (!p || p.done || p.error) return;
        this.onStatus({
          state: "loading",
          text: `正在下载手势模型 ${p.percent}% · 约 22MB（只需一次）`,
        });
      });
      try {
        const assets = await getMediaPipeAssets();
        fileset = {
          wasmLoaderPath: assets.loaderUrl,
          wasmBinaryPath: assets.wasmUrl,
        };
        modelAssetPath = assets.taskUrl;
      } finally {
        unsubscribe();
      }
    }
    const make = (delegate) =>
      HandLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath, delegate },
        runningMode: "VIDEO",
        numHands: 2,
        minHandDetectionConfidence: 0.45,
        minHandPresenceConfidence: 0.4,
        minTrackingConfidence: 0.4,
      });
    try {
      this.landmarker = await make("GPU");
    } catch (err) {
      console.warn("[hands] GPU 不可用，回退 CPU", err);
      this.onStatus({ state: "loading", text: "GPU 不可用 · 切换 CPU 模式" });
      this.landmarker = await make("CPU");
    }
  }

  _friendlyError(err) {
    const name = err?.name || "";
    if (name === "NotAllowedError" || name === "PermissionDeniedError")
      return "摄像头权限被拒绝 · 可改用鼠标模式";
    if (name === "NotFoundError") return "没有找到摄像头 · 可改用鼠标模式";
    if (name === "NotReadableError") return "摄像头被其他程序占用 · 可改用鼠标模式";
    return "手势启动失败 · 可改用鼠标模式";
  }

  setSensitivity(v) {
    this.sensitivity = clamp(v, 0.6, 1.6);
  }

  _loop() {
    const tick = () => {
      if (!this.running) return;
      this._raf = requestAnimationFrame(tick);
      this._detect();
    };
    this._raf = requestAnimationFrame(tick);
  }

  _detect() {
    const v = this.video;
    if (!this.landmarker || !v || v.readyState < 2) return;
    const now = performance.now();
    if (now - this.lastDetectAt < this.detectInterval) return;
    if (v.currentTime === this.lastVideoTime) return;
    this.lastVideoTime = v.currentTime;
    this.lastDetectAt = now;

    let result = null;
    try {
      result = this.landmarker.detectForVideo(v, now);
    } catch (err) {
      console.warn("[hands] detect 失败", err);
      return;
    }

    const hands = result?.landmarks?.length || 0;
    this.twoHands = hands;
    if (!hands) {
      this._hasHand = false;
      this.landmarks = null;
      this.handedness = "";
      this.fist = false;
      this.openHold = 0;
      this._openSince = 0;
      this._fistSince = 0;
      this._fistFrames = 0;
      this._pinchPrev = false;
      this._pinchStartAt = 0;
      this.pinch = false;
      return;
    }
    this._hasHand = true;

    // 优先取最靠近镜头的（手掌最大）
    let best = null;
    let bestSize = -1;
    let bestIndex = 0;
    for (let i = 0; i < result.landmarks.length; i++) {
      const lm = result.landmarks[i];
      const size = Math.hypot(lm[0].x - lm[9].x, lm[0].y - lm[9].y);
      if (size > bestSize) {
        bestSize = size;
        best = lm;
        bestIndex = i;
      }
    }
    if (!best) return;
    const lm = best;
    this.landmarks = lm;
    this.handIndex = bestIndex;
    this.handedness = result.handedness?.[bestIndex]?.[0]?.categoryName || "";

    const palmX = (lm[0].x + lm[5].x + lm[9].x + lm[13].x + lm[17].x) / 5;
    const palmY = (lm[0].y + lm[5].y + lm[9].y + lm[13].y + lm[17].y) / 5;
    const palmSize = Math.hypot(lm[0].x - lm[9].x, lm[0].y - lm[9].y) + 1e-5;

    const thumbTip = lm[4];
    const indexTip = lm[8];
    const pinchDist = Math.hypot(thumbTip.x - indexTip.x, thumbTip.y - indexTip.y);
    const pinchRatio = pinchDist / palmSize;

    // 捏合迟滞：进入 0.35 / 退出 0.60，各确认 60ms（参考作者提示词）
    const tnow = now;
    if (!this.pinch) {
      if (pinchRatio < 0.35) {
        if (!this._pinchOnAt) this._pinchOnAt = tnow;
        if (tnow - this._pinchOnAt > 60) {
          this.pinch = true;
          this._pinchOnAt = 0;
        }
      } else {
        this._pinchOnAt = 0;
      }
    } else {
      if (pinchRatio > 0.6) {
        if (!this._pinchOffAt) this._pinchOffAt = tnow;
        if (tnow - this._pinchOffAt > 60) {
          this.pinch = false;
          this._pinchOffAt = 0;
        }
      } else {
        this._pinchOffAt = 0;
      }
    }

    // 手指张开 / 握拳：拇指除外的四指，指尖比中节离手腕更远视为伸直
    let extended = 0;
    for (const [pip, tip] of FINGERS) {
      const dPip = Math.hypot(lm[pip].x - lm[0].x, lm[pip].y - lm[0].y);
      const dTip = Math.hypot(lm[tip].x - lm[0].x, lm[tip].y - lm[0].y);
      if (dTip > dPip * 1.08) extended++;
    }
    this.fingers = extended;
    const openNow = extended >= 4;
    const fistNow = extended <= 1;
    if (openNow) {
      if (!this._openSince) this._openSince = tnow;
    } else {
      this._openSince = 0;
    }
    this.openHold = this._openSince ? tnow - this._openSince : 0;
    // 握拳：卷曲 120ms 且至少 3 帧
    if (fistNow) {
      if (!this._fistSince) this._fistSince = tnow;
      this._fistFrames = (this._fistFrames || 0) + 1;
    } else {
      this._fistSince = 0;
      this._fistFrames = 0;
    }
    this.fist =
      fistNow && this._fistFrames >= 3 && this._fistSince && tnow - this._fistSince > 120;

    // 指针：捏合时跟随指尖（更精确），张手时跟随掌心
    const gx = this.pinch ? (thumbTip.x + indexTip.x) / 2 : palmX;
    const gy = this.pinch ? (thumbTip.y + indexTip.y) / 2 : palmY;

    // 镜像 + 灵敏放大
    const gain = 1.28 * this.sensitivity;
    this.raw.x = clamp(0.5 + (1 - gx - 0.5) * gain, -0.15, 1.15);
    this.raw.y = clamp(0.5 + (gy - 0.5) * gain, -0.15, 1.15);
    this.raw.palm = palmSize;
    this.pinchRatio = pinchRatio;

    // 接近程度：手掌在画面里越大 → 越靠近屏幕
    this.proximity = smoothstep(0.055, 0.20, palmSize);

    // 捏一下：捏合 → 松开时若时间短、位移小，记一次「点击」
    const pinchNow = this.pinch;
    if (pinchNow && !this._pinchPrev) {
      this._pinchStartAt = tnow;
      this._pinchAnchor.x = this.raw.x;
      this._pinchAnchor.y = this.raw.y;
      this.pinchMoved = 0;
    } else if (pinchNow && this._pinchPrev) {
      this.pinchMoved = Math.max(
        this.pinchMoved,
        Math.hypot(this.raw.x - this._pinchAnchor.x, this.raw.y - this._pinchAnchor.y)
      );
    } else if (!pinchNow && this._pinchPrev && this._pinchStartAt) {
      const dur = tnow - this._pinchStartAt;
      if (dur < 420 && this.pinchMoved < 0.055) {
        this._tapPending = { x: this.raw.x, y: this.raw.y, at: tnow };
      }
      this._pinchStartAt = 0;
    }
    this.pinchHold = pinchNow && this._pinchStartAt ? tnow - this._pinchStartAt : 0;
    this._pinchPrev = pinchNow;
  }

  /** 每帧调用：返回平滑后的状态 */
  update(dt, width, height) {
    const hasHand = this.running && this._hasHand;
    this.present = damp(this.present, hasHand ? 1 : 0, hasHand ? 7 : 4.5, dt);

    const tx = this.raw.x * width;
    const ty = this.raw.y * height;

    if (this._lastX == null) {
      this.sx = tx;
      this.sy = ty;
      this._lastX = tx;
      this._lastY = ty;
    }
    this.sx = damp(this.sx, tx, 16, dt);
    this.sy = damp(this.sy, ty, 16, dt);

    const now = performance.now();
    const dtw = Math.max(1 / 120, (now - (this._lastT || now)) / 1000);
    const instV = Math.hypot(this.sx - this._lastX, this.sy - this._lastY) / dtw;
    this.velocity = damp(this.velocity, instV, 8, dt);
    this._lastX = this.sx;
    this._lastY = this.sy;
    this._lastT = now;

    const moveEnergy = clamp(this.velocity / 900);
    const targetEnergy = hasHand ? clamp(0.35 + moveEnergy * 0.65 + (this.pinch ? 0.15 : 0)) : 0;
    this.energy = damp(this.energy, targetEnergy, 6, dt);

    this.fps = damp(this.fps, this.twoHands ? 30 : 0, 3, dt);

    // 捏一下：只在松开后的 500ms 内派发一次
    let tap = null;
    if (this._tapPending) {
      if (now - this._tapPending.at < 500) {
        tap = { x: this._tapPending.x, y: this._tapPending.y };
      }
      this._tapPending = null;
    }

    const gesture = !hasHand
      ? "none"
      : this.pinch
        ? "pinch"
        : this.fist
          ? "fist"
          : this.openHold > 150
            ? "open"
            : "hand";
    this.gesture = gesture;

    return {
      active: this.present > 0.12,
      present: this.present,
      x: this.sx,
      y: this.sy,
      pinch: this.pinch && this.present > 0.3,
      // 张开手掌 120ms 后开始绽放，松开合拢后收回（0→1 平滑）
      openPalm: hasHand ? clamp(this.openHold / 220) : 0,
      fist: !!(this.fist && hasHand),
      fingers: this.fingers || 0,
      energy: this.energy,
      proximity: this.proximity || 0,
      hands: this.twoHands,
      velocity: this.velocity,
      // ── 新增：手上节点 / 手势类型 / 捏一下 ──
      landmarks: hasHand ? this.landmarks : null,
      handedness: this.handedness,
      gesture,
      pinchHold: this.pinchHold,
      pinchTap: hasHand && this.present > 0.3 ? tap : null,
    };
  }

  /** 手在场景中的近似世界坐标（用于推开粒子） */
  getWorldPosition(rig, out = { x: 0, y: 0, z: 0 }) {
    const nx = (this.sx / Math.max(1, rig.width)) * 2 - 1;
    const ny = -((this.sy / Math.max(1, rig.height)) * 2 - 1);
    const dist = 8.2;
    const h = 2 * dist * Math.tan((rig.camera.fov * Math.PI) / 360);
    const w = h * rig.camera.aspect;
    out.x = rig.camera.position.x + (nx * w) / 2;
    out.y = rig.camera.position.y + (ny * h) / 2;
    out.z = rig.camera.position.z - dist;
    return out;
  }

  stop() {
    this.running = false;
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
    if (this.stream) {
      for (const track of this.stream.getTracks()) track.stop();
      this.stream = null;
    }
    if (this.video) this.video.srcObject = null;
    if (this.landmarker) {
      try {
        this.landmarker.close();
      } catch {}
      this.landmarker = null;
    }
    this._hasHand = false;
    this.present = 0;
    this.landmarks = null;
    this.handedness = "";
    this.gesture = "none";
    this.pinchTap = null;
    this.fist = false;
  }
}
