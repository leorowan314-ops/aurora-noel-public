// ============================================================
// HUD / 设置抽屉 / 倒计时 / 提示 / 光标 / 涟漪
// ============================================================
import { MOODS } from "./config.js";
import { formatNumber } from "./utils.js";

const $ = (id) => document.getElementById(id);

// 1–99 的中文数字，用来写「八张照片」这种文案
function cnNumber(n) {
  const d = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  if (!Number.isFinite(n) || n < 0) return String(n);
  if (n < 10) return d[n];
  if (n < 20) return "十" + (n % 10 ? d[n % 10] : "");
  if (n < 100) return d[Math.floor(n / 10)] + "十" + (n % 10 ? d[n % 10] : "");
  return String(n);
}

export class UI {
  constructor() {
    this.handlers = new Map();
    const host = location.hostname;
    this.isFile = location.protocol === "file:";
    this.isLocalServer =
      !this.isFile && (host === "localhost" || host === "127.0.0.1" || host === "[::1]");
    this.isPublic = !this.isFile && !this.isLocalServer;
    this.app = $("app");
    this.loadingScreen = $("loadingScreen");
    this.loadingBar = $("loadingBar");
    this.loadingTip = $("loadingTip");
    this.toastEl = $("toast");
    this.toastTimer = 0;
    this.settingsEl = $("settingsPanel");
    this.startOverlay = $("startOverlay");
    this.viewerEl = $("photoViewer");
    this.helpEl = $("helpPanel");
    this.myPhotosEl = $("myPhotosPanel");

    this.handCursor = $("handCursor");
    this.rippleLayer = $("rippleLayer");

    this.cd = {
      year: $("cdYear"),
      days: $("cdDays"),
      hours: $("cdHours"),
      mins: $("cdMins"),
      secs: $("cdSecs"),
    };

    this.statusEl = $("status");
    this.statusText = $("statusText");
    this.playerEl = $("player");
    this.playerSub = $("playerSub");
    this.greetingEl = $("greeting");
    this.greetingSubEl = $("greetingSub");
    this.modeText = $("modeText");
    this.modeIcon = $("modeIcon");

    this._bind();
    this.updateCountdown();
    this._countdownTimer = setInterval(() => this.updateCountdown(), 1000);
  }

  on(name, fn) {
    this.handlers.set(name, fn);
    return this;
  }

  emit(name, payload) {
    const fn = this.handlers.get(name);
    if (fn) fn(payload);
  }

  _bind() {
    // ── 开始引导 ──────────────────────────────
    $("btnStartGesture")?.addEventListener("click", () => this.emit("start", "gesture"));
    $("btnStartPointer")?.addEventListener("click", () => this.emit("start", "pointer"));

    // ── 工具栏 ────────────────────────────────
    $("btnUpload")?.addEventListener("click", () => this._openUpload());
    $("fileInput")?.addEventListener("change", (e) => {
      // FileList 是实时的，清空 value 后会丢文件，先拷贝一份
      const files = Array.from(e.target.files || []);
      e.target.value = "";
      if (files.length) this.emit("upload", files);
    });
    $("btnMusic")?.addEventListener("click", () => this.emit("toggleMusic"));
    $("btnPlayer")?.addEventListener("click", () => this.emit("toggleMusic"));
    $("btnScene")?.addEventListener("click", () => this.emit("cycleMood"));
    $("btnFullscreen")?.addEventListener("click", () => this.toggleFullscreen());
    $("btnSettings")?.addEventListener("click", () => this.openSettings());
    $("btnCloseSettings")?.addEventListener("click", () => this.closeSettings());
    $("btnHelp")?.addEventListener("click", () => this.openHelp());
    $("btnCloseHelp")?.addEventListener("click", () => this.closeHelp());
    $("btnMyPhotos")?.addEventListener("click", () => this.emit("openMyPhotos"));
    $("btnCloseMyPhotos")?.addEventListener("click", () => this.closeMyPhotos());
    $("photoViewerBackdrop")?.addEventListener("click", () => this.closePhoto());
    $("btnCloseViewer")?.addEventListener("click", () => this.closePhoto());
    $("btnToggleGalaxy")?.addEventListener("click", () => this.emit("toggleGalaxy"));

    // ── 设置项 ────────────────────────────────
    const inputGreeting = $("inputGreeting");
    const inputSub = $("inputSub");
    let textTimer = 0;
    const scheduleText = () => {
      clearTimeout(textTimer);
      textTimer = setTimeout(() => {
        this.emit("settings", {
          greeting: inputGreeting.value.trim() || "圣诞快乐！",
          sub: inputSub.value.trim(),
        });
      }, 220);
    };
    inputGreeting?.addEventListener("input", scheduleText);
    inputSub?.addEventListener("input", scheduleText);

    $("checkMusic")?.addEventListener("change", (e) => this.emit("settings", { music: e.target.checked }));
    $("rangeVolume")?.addEventListener("input", (e) => this.emit("settings", { volume: Number(e.target.value) / 100 }));
    const rangeSens = $("rangeSensitivity");
    const outSens = $("outSensitivity");
    rangeSens?.addEventListener("input", (e) => {
      const v = Number(e.target.value) / 100;
      if (outSens) outSens.textContent = `${v.toFixed(2)}×`;
      this.emit("settings", { sensitivity: v });
    });
    $("checkPreview")?.addEventListener("change", (e) => {
      $("previewBox")?.classList.toggle("on", e.target.checked);
      this.emit("settings", { preview: e.target.checked });
    });
    const rangePhoto = $("rangePhotoSize");
    const outPhoto = $("outPhotoSize");
    rangePhoto?.addEventListener("input", (e) => {
      const v = Number(e.target.value) / 100;
      if (outPhoto) outPhoto.textContent = `${v.toFixed(2)}×`;
      this.emit("settings", { photoSize: v });
    });
    $("rangeSnow")?.addEventListener("input", (e) => {
      const level = Number(e.target.value);
      if ($("outSnow")) $("outSnow").textContent = ["无", "中", "密"][level] || "中";
      this.emit("settings", { snow: [0.25, 1, 1.55][level] ?? 1 });
    });
    $("checkAutoRotate")?.addEventListener("change", (e) => this.emit("settings", { autoRotate: e.target.checked }));
    $("moodRow")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".mood");
      if (btn) this.emit("setMood", Number(btn.dataset.mood));
    });
    $("btnResetPhotos")?.addEventListener("click", () => this.emit("resetPhotos"));
    $("btnRestartCamera")?.addEventListener("click", () => this.emit("restartCamera"));

    // 点击遮罩关闭
    document.addEventListener("pointerdown", (e) => {
      if (!this.settingsEl.classList.contains("open")) return;
      if (this.settingsEl.contains(e.target)) return;
      if (e.target.closest?.("#btnSettings")) return;
      this.closeSettings();
    });

    // ── 键盘 ──────────────────────────────────
    window.addEventListener("keydown", (e) => {
      const tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (e.code === "Space") {
        e.preventDefault();
        this.emit("toggleGalaxy");
      } else if (e.code === "KeyF") {
        this.toggleFullscreen();
      } else if (e.code === "KeyM") {
        this.emit("toggleMusic");
      } else if (e.code === "KeyS") {
        this.settingsEl.classList.contains("open") ? this.closeSettings() : this.openSettings();
      } else if (e.code === "KeyU") {
        this._openUpload();
      } else if (e.code === "Escape") {
        if (this.isPhotoOpen()) this.closePhoto();
        else if (this.myPhotosEl?.classList.contains("open")) this.closeMyPhotos();
        else if (this.helpEl?.classList.contains("open")) this.closeHelp();
        else this.closeSettings();
      }
    });

    document.addEventListener("fullscreenchange", () => {
      $("btnFullscreen")?.classList.toggle("active", !!document.fullscreenElement);
    });
  }

  // ── 加载 ────────────────────────────────────
  setLoading(progress, tip) {
    if (this.loadingBar) this.loadingBar.style.width = `${Math.round(Math.max(0, Math.min(1, progress)) * 100)}%`;
    if (tip && this.loadingTip) this.loadingTip.textContent = tip;
  }

  hideLoading() {
    this.setLoading(1);
    setTimeout(() => this.loadingScreen?.classList.add("hidden"), 320);
  }

  // ── 开始引导 ────────────────────────────────
  hideStart() {
    this.startOverlay?.classList.add("hidden");
  }

  showStart() {
    this.startOverlay?.classList.remove("hidden");
  }

  // ── 提示条 ──────────────────────────────────
  toast(message, duration = 2400) {
    if (!this.toastEl) return;
    this.toastEl.textContent = message;
    this.toastEl.classList.add("show");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastEl.classList.remove("show"), duration);
  }

  setStatus(state, text) {
    if (this.statusEl) this.statusEl.dataset.state = state;
    if (this.statusText && text) this.statusText.textContent = text;
  }

  // 开始页上的手势模型下载进度（只有真正需要时才显示）
  setModelStatus(info) {
    const el = $("modelStatus");
    if (!el) return;
    if (!info) {
      el.hidden = true;
      return;
    }
    clearTimeout(this._modelHideTimer);
    el.hidden = false;
    if (info.error) {
      el.dataset.state = "error";
      el.textContent = "手势模型下载失败 · 网络好了再点一次「开启手势魔法」，鼠标照样能玩";
      this._modelHideTimer = setTimeout(() => {
        el.hidden = true;
      }, 8000);
      return;
    }
    if (info.done) {
      el.dataset.state = "done";
      el.textContent = "手势模型已就绪 ✓ 点「开启手势魔法」就能用了";
      this._modelHideTimer = setTimeout(() => {
        el.hidden = true;
      }, 4000);
      return;
    }
    el.dataset.state = "loading";
    el.textContent = `手势模型下载中 ${info.percent}% · 约 22MB，只需一次`;
  }

  setHint(text, sub) {
    const t = $("hintText");
    const s = $("hintSub");
    if (t && text) t.textContent = text;
    if (s && sub) s.textContent = sub;
  }

  setGreeting(text, sub) {
    if (this.greetingEl) this.greetingEl.textContent = text;
    if (this.greetingSubEl) this.greetingSubEl.textContent = sub || "";
    if (this.greetingSubEl) this.greetingSubEl.style.display = sub ? "" : "none";
  }

  // ── 公开版：开始页容量文案 ────────────────
  applyEnvironment(count = 0, slots = 0) {
    const cn = cnNumber(count);
    const countEl = $("startPhotoCount");
    if (countEl) {
      if (count > 0) countEl.textContent = `${cn}张照片`;
      else if (slots > 0) countEl.textContent = `${cnNumber(slots)}只空相框`;
    }
    const footer = $("startFooter");
    if (footer && !footer.textContent.trim()) {
      footer.textContent = "Aurora Noel · 2026 冬";
    }
    const note = $("settingsNote");
    if (note) {
      note.innerHTML =
        "照片只保存在你自己的浏览器里（IndexedDB），不会上传到任何服务器。<br />想换照片：点右上角「添加照片」，或在「我的照片」里替换、删除、改说明。";
    }
  }

  _openUpload() {
    $("fileInput")?.click();
  }

  // ── 我的照片面板 ────────────────────────────
  openMyPhotos() {
    this.myPhotosEl?.classList.add("open");
    this.myPhotosEl?.setAttribute("aria-hidden", "false");
  }

  closeMyPhotos() {
    this.myPhotosEl?.classList.remove("open");
    this.myPhotosEl?.setAttribute("aria-hidden", "true");
  }

  renderMyPhotos(photos = []) {
    const list = $("myPhotosList");
    const empty = $("myPhotosEmpty");
    const count = $("myPhotosCount");
    if (!list) return;
    if (count) count.textContent = String(photos.length);
    const has = photos.length > 0;
    if (empty) empty.hidden = has;
    list.hidden = !has;
    list.innerHTML = "";
    if (!has) return;

    for (const p of photos) {
      const row = document.createElement("div");
      row.className = "ph-item";
      row.dataset.id = p.id;

      const img = document.createElement("img");
      img.src = p.src || p.thumb || "";
      img.alt = p.caption || "照片";
      img.loading = "lazy";

      const main = document.createElement("div");
      main.className = "ph-main";
      const name = document.createElement("span");
      name.className = "ph-name";
      name.textContent = p.name || "照片";
      const cap = document.createElement("input");
      cap.className = "ph-cap";
      cap.type = "text";
      cap.maxLength = 28;
      cap.placeholder = "写一句说明…";
      cap.value = p.caption || "";
      cap.addEventListener("change", () => this.emit("photoCaption", { id: p.id, caption: cap.value.trim() }));
      cap.addEventListener("keydown", (e) => {
        if (e.key === "Enter") cap.blur();
      });
      main.append(name, cap);

      const acts = document.createElement("div");
      acts.className = "ph-actions";
      const rep = document.createElement("button");
      rep.className = "ph-btn";
      rep.type = "button";
      rep.textContent = "替换";
      rep.addEventListener("click", () => this.emit("photoReplace", { id: p.id }));
      const del = document.createElement("button");
      del.className = "ph-btn danger";
      del.type = "button";
      del.textContent = "删除";
      del.addEventListener("click", () => this.emit("photoDelete", { id: p.id }));
      acts.append(rep, del);

      row.append(img, main, acts);
      list.appendChild(row);
    }
  }

  // ── 照片查看 ────────────────────────────────
  openPhoto(photo, sourceEl) {
    const viewer = this.viewerEl;
    if (!viewer || !photo) return;
    const img = $("photoViewerImg");
    const title = $("photoViewerTitle");
    const sub = $("photoViewerSub");
    const src = photo.src || photo.thumb || "";
    if (img) {
      img.src = src;
      img.alt = photo.caption || "照片";
    }
    if (title) title.textContent = photo.caption || photo.place || "这一刻";
    if (sub) sub.textContent = [photo.place, photo.date].filter(Boolean).join(" · ");
    viewer.classList.add("open");
    viewer.setAttribute("aria-hidden", "false");
    this.photoOpen = true;
    this._viewerSrc = sourceEl;
  }

  closePhoto() {
    if (!this.viewerEl) return;
    this.viewerEl.classList.remove("open");
    this.viewerEl.setAttribute("aria-hidden", "true");
    this.photoOpen = false;
  }

  isPhotoOpen() {
    return !!this.photoOpen;
  }

  // ── 操作指南 ────────────────────────────────
  openHelp() {
    this.helpEl?.classList.add("open");
    this.helpEl?.setAttribute("aria-hidden", "false");
  }

  closeHelp() {
    this.helpEl?.classList.remove("open");
    this.helpEl?.setAttribute("aria-hidden", "true");
  }

  // ── 音乐 ────────────────────────────────────
  setMusicPlaying(playing) {
    this.playerEl?.classList.toggle("playing", playing);
    $("btnMusic")?.classList.toggle("active", playing);
    if (this.playerSub) this.playerSub.textContent = playing ? "正在播放 · 雪夜八音盒" : "轻点开启音乐";
  }

  // ── 星河模式 ────────────────────────────────
  setGalaxy(active) {
    if (this.modeText) this.modeText.textContent = active ? "让树回来" : "散作星河";
    if (this.modeIcon) this.modeIcon.textContent = active ? "✧" : "✦";
    $("btnToggleGalaxy")?.classList.toggle("active", active);
    if (this.hintSub) {
      // 文案在 main 里按状态统一设置
    }
  }

  // ── 倒计时 ──────────────────────────────────
  updateCountdown() {
    const now = new Date();
    let year = now.getFullYear();
    let target = new Date(year, 11, 25, 0, 0, 0);
    if (now.getTime() >= target.getTime()) {
      year += 1;
      target = new Date(year, 11, 25, 0, 0, 0);
    }
    const diff = Math.max(0, target.getTime() - now.getTime());
    const total = Math.floor(diff / 1000);
    const days = Math.floor(total / 86400);
    const hours = Math.floor((total % 86400) / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    if (this.cd.year) this.cd.year.textContent = String(year);
    if (this.cd.days) this.cd.days.textContent = String(days);
    if (this.cd.hours) this.cd.hours.textContent = formatNumber(hours);
    if (this.cd.mins) this.cd.mins.textContent = formatNumber(mins);
    if (this.cd.secs) this.cd.secs.textContent = formatNumber(secs);
  }

  // ── 设置抽屉 ────────────────────────────────
  openSettings() {
    this.settingsEl?.classList.add("open");
  }
  closeSettings() {
    this.settingsEl?.classList.remove("open");
  }
  toggleSettings() {
    this.settingsEl?.classList.contains("open") ? this.closeSettings() : this.openSettings();
  }

  applySettings(s) {
    const g = $("inputGreeting");
    const sub = $("inputSub");
    if (g && document.activeElement !== g) g.value = s.greeting || "";
    if (sub && document.activeElement !== sub) sub.value = s.sub || "";
    const music = $("checkMusic");
    if (music) music.checked = !!s.music;
    const vol = $("rangeVolume");
    if (vol) vol.value = String(Math.round((s.volume ?? 0.7) * 100));
    const sens = $("rangeSensitivity");
    if (sens) sens.value = String(Math.round((s.sensitivity ?? 1) * 100));
    const out = $("outSensitivity");
    if (out) out.textContent = `${(s.sensitivity ?? 1).toFixed(2)}×`;
    const photoRange = $("rangePhotoSize");
    if (photoRange) photoRange.value = String(Math.round((s.photoSize ?? 1) * 100));
    const photoOut = $("outPhotoSize");
    if (photoOut) photoOut.textContent = `${(s.photoSize ?? 1).toFixed(2)}×`;
    const snowRange = $("rangeSnow");
    if (snowRange) {
      const level = (s.snow ?? 1) > 1.3 ? 2 : (s.snow ?? 1) < 0.6 ? 0 : 1;
      snowRange.value = String(level);
      if ($("outSnow")) $("outSnow").textContent = ["无", "中", "密"][level];
    }
    const auto = $("checkAutoRotate");
    if (auto) auto.checked = !!s.autoRotate;
    const prev = $("checkPreview");
    if (prev) prev.checked = !!s.preview;
    $("previewBox")?.classList.toggle("on", !!s.preview);
    this.setMood(s.mood ?? 0);
    this.setGreeting(s.greeting, s.sub);
    this.setMusicPlaying(false);
  }

  setMood(index) {
    document.querySelectorAll("#moodRow .mood").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.mood) === index);
    });
    const m = MOODS[index];
    if (m) document.documentElement.style.setProperty("--mood-glow", m.aurora[0]);
  }

  // ── 全屏 ────────────────────────────────────
  async toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      this.toast("这个浏览器不支持全屏，按 F11 也可以");
    }
  }

  // ── 手势光标 ────────────────────────────────
  updateCursor(x, y, { visible = true, pinch = false, grab = false } = {}) {
    const el = this.handCursor;
    if (!el) return;
    el.hidden = false;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    el.classList.toggle("show", visible);
    el.classList.toggle("pinching", pinch && !grab);
    el.classList.toggle("grab", grab);
  }

  hideCursor() {
    this.handCursor?.classList.remove("show", "pinching", "grab");
  }

  ripple(x, y, color = "rgba(160,235,255,0.75)") {
    if (!this.rippleLayer) return;
    const el = document.createElement("span");
    el.className = "ripple";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.borderColor = color;
    this.rippleLayer.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  setUIHidden(hidden) {
    this.app?.classList.toggle("ui-hidden", hidden);
  }
}
