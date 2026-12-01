// ============================================================
// 入口：场景 + 圣诞树 + 照片 + 手势 + HUD + 音乐
// ============================================================
import { CONFIG, MOODS } from "./config.js";
import { SceneRig } from "./scene.js";
import { ChristmasTree } from "./tree.js";
import { PolaroidCloud } from "./polaroids.js";
import { FrameLayer } from "./frames.js";
import { HandTracker } from "./hands.js";
import { UI } from "./ui.js";
import { ChristmasAudio } from "./audio.js";
import { preloadMediaPipe, subscribeMediaPipeProgress, mediaPipeReady } from "./mp-assets.js";
import { clamp, damp, rafLoop, smoothstep } from "./utils.js";

const params = new URLSearchParams(location.search);

// MediaPipe 手部 21 个关键点的连接关系（给右下角预览画骨架）
const HAND_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

// ?lite 低配模式：粒子、灯串、彩球数量减半，配合 1× DPR
if (params.has("lite")) {
  CONFIG.tree.particles = Math.round(CONFIG.tree.particles * 0.42);
  CONFIG.tree.garland = Math.round(CONFIG.tree.garland * 0.5);
  CONFIG.tree.ornaments = Math.round(CONFIG.tree.ornaments * 0.5);
}
const DEFAULTS = {
  greeting: CONFIG.greeting.text,
  sub: CONFIG.greeting.sub,
  music: true,
  volume: 0.72,
  sensitivity: 1,
  photoSize: 1,
  snow: 1,
  autoRotate: false,
  mood: 0,
  preview: false,
};

// 旧版本（私人版）和公开版如果部署在同一个域名下，localStorage 是共享的。
// 这里做一层兜底：万一读到私人版留下的祝福语，自动退回公开版的默认文案。
const PERSONAL_PATTERN = /悦悦|替我记(得|著)|一起走过/;

function loadSettings() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw);
    let greeting = parsed.greeting || DEFAULTS.greeting;
    let sub = parsed.sub ?? DEFAULTS.sub;
    if (PERSONAL_PATTERN.test(greeting)) greeting = DEFAULTS.greeting;
    if (PERSONAL_PATTERN.test(sub)) sub = DEFAULTS.sub;
    return {
      ...DEFAULTS,
      ...parsed,
      greeting,
      sub,
      mood: clamp(Number(parsed.mood) || 0, 0, MOODS.length - 1),
    };
  } catch {
    return { ...DEFAULTS };
  }
}

class App {
  constructor() {
    this.canvas = document.getElementById("scene");
    this.settings = loadSettings();
    this.mode = "pointer";
    this.manualGalaxy = false;
    this.gestureGalaxy = 0;
    this.audioReady = false;
    this.mouseDown = false;
    this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
    this._handWorld = { x: 0, y: 0, z: 0 };
    this._t = 0;
    this._statusTimer = 0;
    this.started = false;
    // 手势「树打开 / 收拢」锁定状态：张开手掌 → 打开（照片出现），握拳 → 收拢（回到纯圣诞树）
    this.gestureOpen = false;
    this.gestureSwitchAt = 0;
    this._lastPinchTapAt = 0;
    // 「我的照片」里点「替换」时，记住要替换哪一张
    this._replaceId = null;
    // 双击 index.html 打开（file://）时：没有服务器、也没有摄像头权限
    // 单文件版（内联了手势模型）在 file:// 下也能正常用手势，所以不算「受限的本地模式」
    this.isFileMode =
      location.protocol === "file:" && !window.__AURORA_MP_EMBEDDED__;
  }

  async init() {
    this.ui = new UI();
    this.rig = new SceneRig(this.canvas);
    this.rig.resize(); // 手机竖屏：确保按当前视口重算机位
    this.rig.onContextLost = () => this._onContextLost();
    this.tree = new ChristmasTree(this.rig);
    this.audio = new ChristmasAudio({ volume: this.settings.volume });

    this.cloud = new PolaroidCloud({
      rig: this.rig,
      container: document.getElementById("photoCloud"),
      onGrab: (card) => this._onGrab(card),
      onRelease: (card) => this._onRelease(card),
      onTap: (photo) => this._onTap(photo),
    });
    // 真正的 3D 金属相框层（PMREM 反射 / 拉丝 / 抛光内圈）
    this.frames = new FrameLayer(this.rig);

    this.tracker = new HandTracker({
      video: document.getElementById("webcam"),
      wasmBase: CONFIG.hand.wasmBase,
      model: CONFIG.hand.model,
      onStatus: (s) => this._onTrackerStatus(s),
    });

    this._wireUI();
    this.ui.applySettings(this.settings);
    this.rig.setMood(this.settings.mood, true);
    this.rig.setAutoRotate(this.settings.autoRotate);
    this.rig.setSnowDensity(this._snowFraction(this.settings.snow));
    this.cloud.setPhotoScale(this.settings.photoSize);
    this.ui.setMood(this.settings.mood);
    this._setStatus("pointer", "手势未开启");
    this.ui.setHint("拖动画面转一圈 · 按住画面整场绽放", "滚轮缩放 · 轻点照片放大 · 空格键散作星河");

    if (this.isFileMode) {
      this._setStatus("pointer", "本地文件 · 鼠标模式");
      this.ui.setHint("双击打开的本地页面：拖拽照片即可", "想用手势：用线上网址打开（摄像头需要 https）");
      document.body.classList.add("file-mode");
    }

    if (!this.settings.music) this.ui.setMusicPlaying(false);

    // 加载照片
    this.ui.setLoading(0.18, "正在取出照片…");
    await this._nextFrame();
    const count = await this.cloud.load();
    this.ui.applyEnvironment(
      this.cloud.uploadedCards().length,
      this.cloud.photos.filter((p) => p.slot).length
    );
    this.ui.setLoading(0.82, "正在挂上照片…");
    await this._nextFrame();

    // 手机/触屏提示
    const isTouch = matchMedia("(pointer: coarse)").matches;
    if (isTouch) {
      this.ui.setHint("轻点照片放大看 · 双指可缩放画面", "也可以点右下角「散作星河」");
    }

    // 校准照片尺寸
    this.cloud.update(1 / 60, 0);
    await this._nextFrame();
    this.ui.hideLoading();
    // 首屏稳定后，空闲时先把手势模型拉下来，点「开启手势魔法」就不用等
    this._warmupGestureModel();

    // 键盘 / 鼠标事件
    window.addEventListener("resize", () => this.rig.resize());
    // 交互：拖动旋转 / 按住绽放 / 滚轮与双指缩放
    this.drag = { active: false, sx: 0, sy: 0, lx: 0, ly: 0, moved: 0, hold: false, timer: 0 };
    this.pointers = new Map();
    this.pinchDist = 0;
    this.holdBloom = false;
    this.canvas.addEventListener("pointerdown", (e) => this._onCanvasPointerDown(e));
    window.addEventListener("pointermove", (e) => this._onPointerMove(e));
    window.addEventListener("pointerup", (e) => this._onPointerUp(e));
    window.addEventListener("pointercancel", (e) => this._onPointerUp(e));
    this.canvas.addEventListener("wheel", (e) => this._onWheel(e), { passive: false });

    // 调试钩子
    window.__xmas = this;
    if (params.get("debug") === "1") {
      console.info("[xmas] photos:", count, "mode:", this.mode);
    }

    this._loop();
    requestAnimationFrame(() => this.rig.resize());
    window.__xmasApp = this; // 页面已经可玩，调试/自动化钩子尽早可用

    // 单文件版加载稍慢：app 就绪前用户点的「开始」先记下来，就绪后自动进入
    if (window.__pendingStart) {
      const pendingKind = window.__pendingStart;
      window.__pendingStart = null;
      this.start(pendingKind).catch((err) => console.warn("[xmas] pending start 失败", err));
    }

    // 自动进入（不阻塞初始化：手势/音频慢的时候页面也要能正常显示）
    if (params.get("autostart") === "1") {
      const wantGesture = params.get("mode") === "gesture";
      this.start(wantGesture ? "gesture" : "pointer").catch((err) =>
        console.warn("[xmas] autostart 失败", err)
      );
    }
    if (params.get("mode") === "galaxy" || params.get("open") === "1") {
      this.manualGalaxy = true;
      this.ui.setGalaxy(true);
      this.rig.setGalaxy(1);
    }
    if (params.get("mood") !== null) {
      this._setMood(Number(params.get("mood")) || 0, true);
    }
    if (params.get("ui") === "0") this.ui.setUIHidden(true);
    if (params.get("photos") === "0") {
      document.getElementById("photoCloud").style.display = "none";
    }
  }

  _nextFrame() {
    return new Promise((resolve) => requestAnimationFrame(() => resolve()));
  }

  // ── UI 事件 ─────────────────────────────────
  _wireUI() {
    const ui = this.ui;

    ui.on("start", (kind) => this.start(kind));
    ui.on("toggleGalaxy", () => this.toggleGalaxy());
    ui.on("toggleMusic", () => this.toggleMusic());
    ui.on("cycleMood", () => this._setMood((this.settings.mood + 1) % MOODS.length));
    ui.on("setMood", (index) => this._setMood(index));
    ui.on("settings", (patch) => this._patchSettings(patch));
    ui.on("upload", (files) => this._onUpload(files));
    ui.on("resetPhotos", () => {
      this.cloud.resetPositions();
      ui.toast("照片都回到原来的位置了");
    });
    ui.on("restartCamera", () => this._restartCamera());

    // ── 公开版：空相框 / 我的照片 ──────────────
    ui.on("openMyPhotos", () => {
      this.ui.renderMyPhotos(this.cloud.listPhotos());
      this.ui.openMyPhotos();
    });
    ui.on("photoDelete", async ({ id }) => {
      const ok = await this.cloud.removePhoto(id);
      this.ui.renderMyPhotos(this.cloud.listPhotos());
      this.ui.toast(ok ? "照片已删除 · 相框空出来了" : "这张照片已经不在了");
    });
    ui.on("photoReplace", ({ id }) => {
      this._replaceId = id;
      const input = document.getElementById("fileInput");
      if (input) {
        input.value = "";
        input.click();
      }
    });
    ui.on("photoCaption", ({ id, caption }) => {
      this.cloud.setCaption(id, caption);
      this.ui.toast("说明已保存");
    });

    const camToggle = document.getElementById("camDockToggle");
    if (camToggle) {
      camToggle.addEventListener("click", () => {
        const collapsed = document.body.classList.toggle("cam-collapsed");
        camToggle.textContent = collapsed ? "+" : "–";
        camToggle.setAttribute("aria-label", collapsed ? "展开摄像头预览" : "收起摄像头预览");
      });
    }
  }

  // 右下角摄像头预览：镜像画面 + 21 个手部关节点 + 当前手势标签（手势模式）
  _updateCamDock() {
    const canvas = document.getElementById("camDockCanvas");
    if (!canvas) return;
    const now = performance.now();
    if (this._camDrawnAt && now - this._camDrawnAt < 80) return;
    this._camDrawnAt = now;

    const hs = this.handState;
    const statusEl = document.getElementById("camDockStatus");
    if (statusEl && this._statusText) {
      const label = this._gestureLabel(hs);
      // 状态文案本身已经写了手势时不再重复（例如「捏合中…」前的「捏合」）
      const text =
        label && !this._statusText.includes(label) ? `${label} · ${this._statusText}` : this._statusText;
      if (statusEl.textContent !== text) statusEl.textContent = text;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const v = this.tracker?.video;
    if (!v || v.readyState < 2 || !v.videoWidth) return;
    ctx.drawImage(v, 0, 0, W, H);

    // 整只手：21 个关键点 + 21 条骨架连线（捏合时拇指/食指高亮）
    const lm = this.tracker?.landmarks;
    if (!lm || !hs || (hs.present || 0) < 0.3) return;
    const px = (p) => p.x * W;
    const py = (p) => p.y * H;

    ctx.save();
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255, 214, 150, 0.7)";
    ctx.shadowColor = "rgba(255, 198, 110, 0.9)";
    ctx.shadowBlur = 3;
    for (const [a, b] of HAND_EDGES) {
      ctx.beginPath();
      ctx.moveTo(px(lm[a]), py(lm[a]));
      ctx.lineTo(px(lm[b]), py(lm[b]));
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    for (let i = 0; i < lm.length; i++) {
      const point = lm[i];
      const isTip = i === 4 || i === 8 || i === 12 || i === 16 || i === 20;
      const hot = !!hs.pinch && (i === 4 || i === 8);
      ctx.beginPath();
      ctx.arc(px(point), py(point), hot ? 3.6 : isTip ? 2.6 : 1.8, 0, Math.PI * 2);
      if (hot) {
        ctx.fillStyle = "rgba(255, 244, 214, 1)";
        ctx.shadowColor = "rgba(255, 226, 160, 1)";
        ctx.shadowBlur = 6;
      } else {
        ctx.fillStyle = isTip ? "rgba(255, 224, 164, 0.95)" : "rgba(186, 224, 255, 0.9)";
        ctx.shadowBlur = 0;
      }
      ctx.fill();
    }
    ctx.restore();
  }

  // 手势标签（给右下角预览和状态栏用）：捏住拖动 / 捏合 / 握拳 / 张开 / 追踪
  _gestureLabel(hs) {
    if (!hs || !hs.active || (hs.present || 0) < 0.3) return "";
    if (hs.pinch) return this.cloud?.grabbed ? "捏住拖动" : "捏合";
    if (hs.fist) return "握拳";
    if ((hs.openPalm || 0) > 0.6) return "张开";
    return "追踪";
  }

  _patchSettings(patch) {
    this.settings = { ...this.settings, ...patch };
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(this.settings));
    } catch {}

    if (patch.greeting !== undefined || patch.sub !== undefined) {
      this.settings.greeting = this.settings.greeting || DEFAULTS.greeting;
      this.ui.setGreeting(this.settings.greeting, this.settings.sub);
    }
    if (patch.volume !== undefined) {
      this.audio?.setVolume?.(this.settings.volume);
    }
    if (patch.music !== undefined) {
      this._applyMusic();
    }
    if (patch.preview !== undefined) {
      document.getElementById("previewBox")?.classList.toggle("on", p2bool(patch.preview));
    }
    if (patch.sensitivity !== undefined) {
      this.tracker?.setSensitivity?.(this.settings.sensitivity);
    }
    if (patch.photoSize !== undefined) {
      this.cloud?.setPhotoScale?.(this.settings.photoSize);
    }
    if (patch.snow !== undefined) {
      this.rig?.setSnowDensity?.(this._snowFraction(this.settings.snow));
    }
    if (patch.autoRotate !== undefined) {
      this.rig?.setAutoRotate?.(this.settings.autoRotate);
    }
    if (patch.mood !== undefined) this._setMood(patch.mood);
  }

  _snowFraction(level) {
    const v = Number(level);
    if (!Number.isFinite(v)) return 0.72;
    if (v <= 0.4) return 0.26;
    if (v >= 1.4) return 1;
    return 0.74;
  }

  _setMood(index, immediate = false) {
    const idx = clamp(Math.round(index), 0, MOODS.length - 1);
    this.settings.mood = idx;
    this.rig.setMood(idx, immediate);
    this.ui.setMood(idx);
    this.ui.setHint(null, MOODS[idx].hint);
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(this.settings));
    } catch {}
  }

  // ── 音频 ────────────────────────────────────
  _withTimeout(promise, ms) {
    // 音频初始化/解锁在个别浏览器（后台标签、无手势的自动播放）里会一直挂起；
    // 这里加超时，绝不让它拖住页面和手势。
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      Promise.resolve(promise).then(finish, finish);
      setTimeout(finish, ms);
    });
  }

  async _initAudio() {
    try {
      await this._withTimeout(this.audio.init(), 6000);
      this.audio.setVolume?.(this.settings.volume);
      this.audio.setSfxEnabled?.(true);
      this.audioReady = true;
    } catch (err) {
      console.warn("[audio] 初始化失败", err);
    }
  }

  async _applyMusic() {
    if (!this.audioReady) return;
    const want = !!this.settings.music;
    try {
      if (want) {
        await this._withTimeout(this.audio.unlock?.(), 2500);
        this.audio.setMusicEnabled?.(true);
        this.ui.setMusicPlaying(true);
      } else {
        this.audio.setMusicEnabled?.(false);
        this.ui.setMusicPlaying(false);
      }
    } catch (err) {
      console.warn("[audio] 播放失败", err);
    }
  }

  async toggleMusic() {
    if (!this.audioReady) await this._initAudio();
    this.settings.music = !this.settings.music;
    this.settings = { ...this.settings };
    this.ui.applySettings(this.settings);
    await this._applyMusic();
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(this.settings));
    } catch {}
    this.ui.toast(this.settings.music ? "音乐已开启 · 雪夜八音盒" : "音乐已暂停");
  }

  // ── 启动 ────────────────────────────────────
  async start(kind) {
    if (this.started) return;
    this.started = true;
    if (kind === "gesture" && this.isFileMode) {
      kind = "pointer";
      this.ui.toast("双击打开的本地页面调不到摄像头：已切到鼠标模式。想用手势请用线上网址打开。", 4600);
    }
    this.ui.hideStart();
    await this._initAudio();
    this.tree.burst(0.9);

    if (kind === "gesture") {
      this._setMode("gesture");
      // 模型可能已经预取好了；没好的话一边开摄像头一边显示进度
      this.ui.toast(
        mediaPipeReady()
          ? "手势已就绪 · 把手掌放到镜头前"
          : "手势模型还在下载 · 进度在右下角，先用鼠标也能玩",
        3600
      );
      this._applyMusic().catch(() => {});
      const ok = await this.tracker.start();
      if (!ok) {
        this._setMode("pointer");
        this.ui.toast("手势没启动成功，先用鼠标 / 触摸玩吧");
      }
    } else {
      this._setMode("pointer");
      this.ui.toast("轻点照片可以把它拾起来", 1800);
      await this._applyMusic();
    }
    this.ui.setLoading(1);
  }

  // 空闲时预取手势模型（首屏稳定后再开始，避免和照片解码抢带宽）
  _warmupGestureModel() {
    // 离线单文件已经把模型内联进来了，不需要再联网
    if (window.__AURORA_MP_EMBEDDED__) return;
    subscribeMediaPipeProgress((p) => this.ui.setModelStatus(p));
    const conn = navigator.connection || {};
    // effectiveType 在部分浏览器/移动网络下会误报成 3g，这里只信 saveData 与极低的 downlink
    if (conn.saveData) return;
    if (typeof conn.downlink === "number" && conn.downlink > 0 && conn.downlink < 0.4) return;
    setTimeout(() => {
      if (this.started || mediaPipeReady()) return;
      preloadMediaPipe().catch(() => {});
    }, 1200);
  }

  _setMode(mode) {
    this.mode = mode;
    document.body.classList.toggle("mode-gesture", mode === "gesture");
    if (mode === "gesture") {
      this.cloud.setSource("hand");
      // 摄像头先开、模型还在下载：先显示加载中，模型就绪后才是「待识别」
      this._setStatus("camera", "正在唤醒手势…");
      this.ui.setHint("张开手掌 · 圣诞树打开，照片飞出来", "握拳收拢 · 捏住照片拖动 · 捏一下放大");
    } else {
      this.cloud.setSource("mouse");
      this._setStatus("pointer", "鼠标 / 触摸");
      this.ui.setHint("拖动旋转 · 滚轮缩放 · 按住绽放", "轻点照片放大 · 空格键散作星河");
      this.ui.hideCursor();
    }
  }

  // 状态文字只在变化时写 DOM（每帧写会拖慢渲染，也会闪）
  _setStatus(state, text) {
    if (Date.now() < (this._statusLockUntil || 0)) return;
    if (this._statusState === state && this._statusText === text) return;
    this._statusState = state;
    this._statusText = text;
    this.ui.setStatus(state, text);
  }

  _onTrackerStatus(s) {
    if (s.state === "loading") {
      this._setStatus("camera", s.text || "正在唤醒手势…");
    } else if (s.state === "ready") {
      this._setStatus("camera", "手势待识别");
      this.ui.toast("手势就绪 · 把手掌放到摄像头前试试", 2600);
      this.tree.burst(0.6);
    } else if (s.state === "error") {
      this._setStatus("pointer", s.text || "手势不可用");
      this.ui.toast(s.text || "手势不可用，已切换到鼠标模式", 3200);
    }
  }

  async _restartCamera() {
    this.tracker.stop();
    this.cloud.releaseAll();
    this.ui.closeSettings();
    this._setMode("gesture");
    const ok = await this.tracker.start();
    if (!ok) this._setMode("pointer");
  }

  // ── 交互回调 ─────────────────────────────────
  toggleGalaxy() {
    this.manualGalaxy = !this.manualGalaxy;
    this.ui.setGalaxy(this.manualGalaxy);
    this.tree.burst(this.manualGalaxy ? 0.75 : 0.5);
    this.audio?.playWhoosh?.({ strength: this.manualGalaxy ? 1 : 0.6 });
    this.ui.ripple(this.rig.width / 2, this.rig.height / 2, "rgba(255,214,140,0.6)");
    if (this.manualGalaxy) {
      this.ui.toast("圣诞树散作星河了 · 再按一次让它回来", 1800);
    }
  }

  _onGrab(card) {
    this.audio?.playGrab?.();
    this.tree.burst(0.35);
    this.ui.ripple(card.sx + card.off.x, card.sy + card.off.y, "rgba(255,226,170,0.8)");
    const state = this.mode === "gesture" ? "camera" : "pointer";
    this._setStatus(state, `拾起了 · ${card.photo.place || "照片"}`);
    this._statusLockUntil = Date.now() + 1600;
  }

  _onRelease(card) {
    this.audio?.playRelease?.();
    this._statusLockUntil = 0;
    this._setStatus(this.mode === "gesture" ? "camera" : "pointer", this.mode === "gesture" ? "手势待识别" : "鼠标 / 触摸");
  }

  _onTap(photo) {
    // 空相框：点它就等于「把照片放进来」
    if (photo?.slot) {
      this.ui.toast("先挑一张照片，放进这只空相框", 2200);
      this._openPicker();
      return;
    }
    this.audio?.playChime?.();
    this.tree.burst(0.28);
    this.ui.openPhoto(photo);
  }

  _openPicker() {
    this._replaceId = null;
    const input = document.getElementById("fileInput");
    if (input) {
      input.value = "";
      input.click();
    }
  }

  // 手势「捏一下」：指尖落在哪张照片上，就把它放大到屏幕中央
  _onPinchTap(tap) {
    if (!tap) return;
    const x = tap.x * this.rig.width;
    const y = tap.y * this.rig.height;
    const card = this.cloud.pickAt(x, y);
    if (!card) return;
    if (card.photo?.slot) {
      this.ui.toast("捏住这张空相框，或用鼠标点它放进照片");
      return;
    }
    this.ui.ripple(x, y, "rgba(255, 226, 170, 0.9)");
    this.audio?.playChime?.();
    this.tree.burst(0.35);
    this.ui.openPhoto(card.photo);
  }

  // ── 画布交互：按住绽放 / 拖动旋转 / 滚轮与双指缩放 ──
  _onCanvasPointerDown(e) {
    if (e.target.closest?.(".photo-card")) return;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.mouseDown = true;

    // 双指：进入缩放，不做旋转/绽放
    if (this.pointers.size === 2) {
      clearTimeout(this.drag.timer);
      this._endHoldBloom();
      const [a, b] = [...this.pointers.values()];
      this.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      this.drag.active = false;
      return;
    }
    if (this.pointers.size > 2) return;

    const d = this.drag;
    d.active = true;
    d.sx = d.lx = e.clientX;
    d.sy = d.ly = e.clientY;
    d.moved = 0;
    d.hold = false;
    this.rig.beginOrbit();
    this.ui.ripple(e.clientX, e.clientY);
    this.audio?.playWhoosh?.({ strength: 0.22 });

    clearTimeout(d.timer);
    d.timer = setTimeout(() => {
      if (!d.active || d.moved > 9) return;
      d.hold = true;
      this._startHoldBloom();
    }, 240);
  }

  _onPointerMove(e) {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
    this.mouse.active = true;
    const nx = (e.clientX / this.rig.width) * 2 - 1;
    const ny = -((e.clientY / this.rig.height) * 2 - 1);
    this.rig.setPointer(nx, ny);

    if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // 双指缩放
    if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (this.pinchDist > 0) this.rig.addZoom((this.pinchDist - dist) * 0.0035);
      this.pinchDist = dist;
      return;
    }

    const d = this.drag;
    if (!d.active) return;
    const dx = e.clientX - d.lx;
    const dy = e.clientY - d.ly;
    d.lx = e.clientX;
    d.ly = e.clientY;
    d.moved += Math.abs(dx) + Math.abs(dy);

    if (d.moved > 9) {
      clearTimeout(d.timer);
      if (this.holdBloom) this._endHoldBloom();
      this.rig.beginOrbit();
      this.rig.setOrbitDelta(dx * 0.0042, -dy * 0.0024);
    }
  }

  _onPointerUp(e) {
    this.pointers.delete(e.pointerId);
    if (this.pointers.size > 0) return;
    this.mouseDown = false;
    const d = this.drag;
    clearTimeout(d.timer);

    if (d.active && d.moved <= 9 && !this.holdBloom) {
      // 只是点了一下：给一点光
      this.tree.burst(0.22);
      this.audio?.playClick?.();
    }
    if (this.holdBloom) this._endHoldBloom();
    if (d.active) this.rig.endOrbit();
    d.active = false;
    d.hold = false;
    this.pinchDist = 0;
  }

  _onWheel(e) {
    e.preventDefault();
    this.rig.addZoom(clamp(-e.deltaY * 0.0008, -0.1, 0.1));
  }

  _startHoldBloom() {
    if (this.holdBloom) return;
    this.holdBloom = true;
    this.rig.galaxySmooth = Math.max(this.rig.galaxySmooth, 0.22);
    this._focusIndex = ((this._focusIndex || 0) + 1) % 8;
    const featured = this.cloud.cards.filter((c) => c.photo.featured);
    this.cloud.setFocus(featured[this._focusIndex % Math.max(1, featured.length)] || null);
    this.tree.burst(1);
    this.audio?.playWhoosh?.({ strength: 0.9 });
    this.ui.ripple(this.drag.sx, this.drag.sy);
    this._setStatus(this.mode === "gesture" ? "camera" : "pointer", "拾起这片星河…");
    this._statusLockUntil = Date.now() + 3000;
  }

  _endHoldBloom() {
    if (!this.holdBloom) return;
    this.holdBloom = false;
    this.cloud.setFocus(null);
    this.tree.burst(0.55);
    this.audio?.playReform?.();
    this._statusLockUntil = 0;
    this._setStatus(this.mode === "gesture" ? "camera" : "pointer", this.mode === "gesture" ? "手势待识别" : "鼠标 / 触摸");
  }

  async _onUpload(files) {
    const replaceId = this._replaceId;
    this._replaceId = null;

    if (replaceId) {
      const file = files && files[0];
      if (!file) return;
      this.ui.toast("正在替换照片…", 1200);
      const ok = await this.cloud.replacePhoto(replaceId, file);
      this.ui.renderMyPhotos(this.cloud.listPhotos());
      this.ui.toast(ok ? "照片已替换" : "这张图读不了，换一张试试");
      return;
    }

    this.ui.toast("正在加入照片…", 1200);
    const n = await this.cloud.appendPhotos(files);
    if (n > 0) {
      const slotsLeft = this.cloud.cards.filter((c) => c.slot && !c.filled).length;
      this.ui.toast(
        slotsLeft > 0 ? `已放进 ${n} 张照片 · 还有 ${slotsLeft} 只空相框` : `已加入 ${n} 张照片 · 再按空格看看它们`
      );
      this.manualGalaxy = true;
      this.ui.setGalaxy(true);
      this.ui.renderMyPhotos(this.cloud.listPhotos());
    } else {
      this.ui.toast("这些文件没能读取，换几张试试？");
    }
  }

  // ── 手势 / 指针世界坐标 ───────────────────────
  _screenToWorld(x, y, dist, out) {
    const nx = (x / Math.max(1, this.rig.width)) * 2 - 1;
    const ny = -((y / Math.max(1, this.rig.height)) * 2 - 1);
    const h = 2 * dist * Math.tan((this.rig.camera.fov * Math.PI) / 360);
    const w = h * this.rig.camera.aspect;
    out.x = this.rig.camera.position.x + (nx * w) / 2;
    out.y = this.rig.camera.position.y + (ny * h) / 2;
    out.z = this.rig.camera.position.z - dist;
    return out;
  }

  // ── 主循环 ──────────────────────────────────
  _loop() {
    this._stop = rafLoop((dt) => {
      this._t += dt;
      const t = this._t;

      // 1. 手势 / 指针
      let handStrength = 0;
      let gestureGalaxy = 0;
      if (this.mode === "gesture" && this.tracker) {
        const hs = this.tracker.update(dt, this.rig.width, this.rig.height);
        this.handState = hs;
        const now = performance.now();
        if (hs.active) {
          const wp = this.tracker.getWorldPosition(this.rig, this._handWorld);
          const proximity = clamp(hs.proximity || 0);
          handStrength = clamp(hs.present * (0.55 + 0.45 * proximity) * (0.75 + hs.pinch * 0.85));
          this.tree.setHand(wp, handStrength);
          // 手势坐标是 0–1 归一化值，照片云用的是像素坐标
          this.cloud.setPointer(hs.x * this.rig.width, hs.y * this.rig.height, hs.pinch, true);
          this.ui.updateCursor(hs.x, hs.y, { visible: true, pinch: hs.pinch, grab: !!this.cloud.grabbed });

          // 张开手掌 → 圣诞树打开、照片出现；握拳 → 收拢，回到纯圣诞树
          if (hs.fist && this.gestureOpen && now - this.gestureSwitchAt > 650) {
            this.gestureOpen = false;
            this.gestureSwitchAt = now;
            this.tree.burst(0.45);
            this.ui.toast("握拳 · 收拢星河", 1600);
            this.audio?.playWhoosh?.({ strength: 0.6 });
          } else if ((hs.openPalm || 0) > 0.86 && !this.gestureOpen && now - this.gestureSwitchAt > 650) {
            this.gestureOpen = true;
            this.gestureSwitchAt = now;
            this.tree.burst(0.85);
            this.ui.toast("张开手掌 · 星河绽放", 1600);
            this.audio?.playWhoosh?.({ strength: 1 });
          }

          // 捏一下（快速捏合后松开）→ 指尖下那张照片放大
          if (hs.pinchTap && now - this._lastPinchTapAt > 550) {
            this._lastPinchTapAt = now;
            this._onPinchTap(hs.pinchTap);
          }

          gestureGalaxy = this.gestureOpen ? 1 : 0;
          if (hs.present > 0.5 && now > (this._statusLockUntil || 0)) {
            const label = hs.pinch
              ? this.cloud.grabbed
                ? "捏住照片 · 拖动摆好位置"
                : "捏合中 · 捏住照片可以拖动"
              : hs.fist
                ? "握拳 · 收拢星河"
                : (hs.openPalm || 0) > 0.5
                  ? "张开手掌 · 星河绽放"
                  : this.gestureOpen
                    ? "捏住照片拖动 · 轻捏一下放大"
                    : "张开手掌 · 让圣诞树打开";
            this._setStatus("camera", label);
          }
        } else {
          handStrength = 0;
          this.tree.setHand(null, 0);
          this.cloud.setPointer(-9999, -9999, false, false);
          this.ui.hideCursor();
          // 只有模型真正就绪后才改文案，否则会盖掉「正在加载手势模型…」
          if (!this.cloud.grabbed && this.tracker.running && this.tracker.landmarker) {
            this._setStatus(
              "camera",
              this.gestureOpen ? "星河已展开 · 握拳收拢" : "张开手掌 · 让圣诞树打开"
            );
          }
        }
        this.gestureGalaxy = gestureGalaxy;
      } else {
        // 鼠标模式：在光标处轻轻推开粒子
        if (this.mouse.active) {
          const strength = this.mouseDown ? 0.55 : 0.16;
          const wp = this._screenToWorld(this.mouse.x, this.mouse.y, 8.2, this._handWorld);
          this.tree.setHand(wp, strength);
          handStrength = strength;
        }
        this.gestureGalaxy = 0;
      }

      // 右下角摄像头预览（手势模式）
      if (this.mode === "gesture") this._updateCamDock();

      // 2. 银河目标
      const holdTarget = this.holdBloom ? 1 : 0;
      const target = this.mode === "gesture"
        ? Math.max(this.manualGalaxy ? 1 : 0, this.gestureGalaxy, holdTarget)
        : Math.max(this.manualGalaxy ? 1 : 0, holdTarget);
      this.rig.galaxy = target;

      // 3. 更新
      this.rig.update(dt, t);
      this.tree.update(dt, t);
      // 照片只在树「打开」后出现：合拢时是纯圣诞树，打开/散作星河时照片才飞出来
      this.cloud.setReveal(smoothstep(0.08, 0.55, this.rig.galaxySmooth));
      this.cloud.update(dt, t);
      // DOM 卡片只做命中层；真正显示的是 3D 金属相框
      this.frames.sync(this.cloud.cards, dt);

      // 4. 音乐频谱驱动树顶星与粒子亮度（参考作者提示词）
      const level = this._readAudioLevel(dt);
      this.tree.setMusicLevel(level);
      this.rig.setMusicLevel?.(level);

      // 5. 音乐随手势起伏
      if (this.audioReady) {
        this.audio.setGestureIntensity?.(clamp(handStrength * 0.8 + this.rig.galaxySmooth * 0.4));
      }

      // 6. 渲染
      this.rig.render();
      this.frames.render();
    });
  }

  // 读取音乐频谱能量（0..1），驱动树顶星与粒子呼吸
  _readAudioLevel(dt) {
    const analyser = this.audio?.getAnalyser?.();
    let target = 0;
    if (analyser && this.audio.musicEnabled) {
      if (!this._freqData || this._freqData.length !== analyser.frequencyBinCount) {
        this._freqData = new Uint8Array(analyser.frequencyBinCount);
      }
      analyser.getByteFrequencyData(this._freqData);
      const n = Math.min(56, this._freqData.length);
      let sum = 0;
      for (let i = 0; i < n; i++) sum += this._freqData[i];
      target = clamp((sum / Math.max(1, n) / 255) * 1.7, 0, 1);
    }
    this._audioLevel = damp(this._audioLevel || 0, target, 7, dt);
    return this._audioLevel;
  }

  _onContextLost() {
    // 显卡驱动重置 / 系统休眠后，WebGL 上下文会被回收；刷新一次即可完全恢复。
    try {
      const last = Number(sessionStorage.getItem("xmas-ctx-lost") || 0);
      const now = Date.now();
      sessionStorage.setItem("xmas-ctx-lost", String(now));
      if (now - last < 10000) {
        this.ui?.toast?.("画面没有恢复，请手动刷新本页（F5）");
        return;
      }
    } catch {}
    this.ui?.toast?.("画面被系统回收了，正在自动恢复…");
    setTimeout(() => location.reload(), 900);
  }

  dispose() {
    this._stop?.();
    this.tracker?.stop();
    this.audio?.dispose?.();
    this.rig?.dispose?.();
  }
}

function p2bool(v) {
  return v === true || v === "true" || v === 1;
}

async function bootstrap() {
  const app = new App();
  try {
    await app.init();
  } catch (err) {
    console.error("[xmas] 初始化失败", err);
    const msg = String(err?.message || err || "");
    const noWebGL = /webgl|context|gpu|THREE\.WebGLRenderer/i.test(msg);
    const tip = document.getElementById("loadingTip");
    if (tip) {
      tip.textContent = noWebGL
        ? "这个浏览器 / 显卡暂时不支持 WebGL2：请用最新版 Chrome 或 Edge 打开，或换一台设备。"
        : "出了一点小问题，刷新一次通常就好：" + msg;
    }
    const bar = document.getElementById("loadingBar");
    if (bar) bar.style.width = "100%";
    return;
  }
  window.__xmasApp = app;
}

bootstrap();

