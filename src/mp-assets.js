// ============================================================
// 手势模型的资源加载
// - 国内镜像优先（npmmirror 的 wasm、jsDelivr 的模型文件），本地文件兜底
// - 带百分比进度、超时与自动换源
// - 成功后写入 CacheStorage，第二次打开瞬间就绪
// ============================================================

const MP_VERSION = "1.2.3";
const REPO = "leorowan314-ops/aurora-noel-public";
// 固定到某个提交，保证镜像上的资源永远不变（可以吃满 CDN 缓存）
const REF = "f8e2e7b";

const LOCAL_WASM = "assets/mediapipe/wasm";
const LOCAL_MODEL = "assets/mediapipe/hand_landmarker.task";

const SOURCES = {
  loader: {
    mime: "text/javascript",
    expect: 336624,
    urls: [
      `https://registry.npmmirror.com/@mediapipe/tasks-vision/${MP_VERSION}/files/wasm/vision_wasm_internal.js`,
      `https://cdn.jsdmirror.com/gh/${REPO}@${REF}/assets/mediapipe/wasm/vision_wasm_internal.js`,
      `${LOCAL_WASM}/vision_wasm_internal.js`,
    ],
  },
  wasm: {
    mime: "application/wasm",
    expect: 14665716,
    urls: [
      `https://registry.npmmirror.com/@mediapipe/tasks-vision/${MP_VERSION}/files/wasm/vision_wasm_internal.wasm`,
      `https://cdn.jsdmirror.com/gh/${REPO}@${REF}/assets/mediapipe/wasm/vision_wasm_internal.wasm`,
      `${LOCAL_WASM}/vision_wasm_internal.wasm`,
    ],
  },
  task: {
    mime: "application/octet-stream",
    expect: 7819105,
    urls: [
      // jsdmirror 支持 gzip：7.8MB 实际只传 5.8MB，国内实测最快
      `https://cdn.jsdmirror.com/gh/${REPO}@${REF}/assets/mediapipe/hand_landmarker.task`,
      `https://testingcf.jsdelivr.net/gh/${REPO}@${REF}/assets/mediapipe/hand_landmarker.task`,
      `https://gh-proxy.com/https://raw.githubusercontent.com/${REPO}/${REF}/assets/mediapipe/hand_landmarker.task`,
      LOCAL_MODEL,
    ],
  },
};

const TOTAL = Object.values(SOURCES).reduce((sum, a) => sum + a.expect, 0);
const CACHE_NAME = "aurora-noel-public-mp-v1";

const state = {
  promise: null,
  urls: null,
  progress: { loader: 0, wasm: 0, task: 0 },
  listeners: new Set(),
};

function percent() {
  const loaded = state.progress.loader + state.progress.wasm + state.progress.task;
  return Math.max(0, Math.min(100, Math.round((loaded / TOTAL) * 100)));
}

function emit(extra = {}) {
  const info = { percent: percent(), total: TOTAL, ...extra };
  for (const fn of state.listeners) {
    try {
      fn(info);
    } catch {
      /* 忽略 UI 回调里的错误 */
    }
  }
}

export function subscribeMediaPipeProgress(fn) {
  state.listeners.add(fn);
  return () => state.listeners.delete(fn);
}

export function mediaPipeReady() {
  return !!state.urls;
}

// 提前把资源下下来（进度通过 subscribeMediaPipeProgress 订阅）
export function preloadMediaPipe() {
  return ensureLoaded();
}

// 给 HandTracker 用：返回三个可以直接交给 MediaPipe 的 blob URL
export async function getMediaPipeAssets() {
  return ensureLoaded();
}

function ensureLoaded() {
  if (state.urls) return Promise.resolve(state.urls);
  if (state.promise) return state.promise;
  emit();
  state.promise = (async () => {
    try {
      const [loader, wasm, task] = await Promise.all([
        loadOne("loader"),
        loadOne("wasm"),
        loadOne("task"),
      ]);
      state.urls = {
        loaderUrl: toBlobUrl(loader, SOURCES.loader.mime),
        wasmUrl: toBlobUrl(wasm, SOURCES.wasm.mime),
        taskUrl: toBlobUrl(task, SOURCES.task.mime),
      };
      emit({ done: true, percent: 100 });
      return state.urls;
    } catch (err) {
      state.promise = null; // 允许重试
      for (const k of Object.keys(state.progress)) state.progress[k] = 0;
      emit({ error: err });
      throw err;
    }
  })();
  return state.promise;
}

async function loadOne(kind) {
  const spec = SOURCES[kind];
  const key = `mp/${kind}`;
  const cached = await cacheGet(key);
  if (cached) {
    state.progress[kind] = cached.byteLength;
    emit();
    return cached;
  }
  // 模型文件最大、镜像冷缓存时可能很慢：让两个镜像同时跑，谁先下完用谁
  if (kind === "task") return loadRaced(kind, spec, key);
  let lastError = null;
  for (const url of spec.urls) {
    try {
      const bytes = await download(url, kind);
      if (!bytes || bytes.byteLength < 1024) throw new Error("文件为空");
      state.progress[kind] = bytes.byteLength;
      emit();
      await cachePut(key, bytes, spec.mime);
      return bytes;
    } catch (err) {
      lastError = err;
      // 换下一个源之前，把这个资源的进度归零，避免进度条虚高
      state.progress[kind] = 0;
      emit();
    }
  }
  throw lastError || new Error(`手势资源加载失败：${kind}`);
}

async function loadRaced(kind, spec, key) {
  const [first, second, ...rest] = spec.urls;
  try {
    const bytes = await raceTwo(kind, first, second);
    await cachePut(key, bytes, spec.mime);
    return bytes;
  } catch (err) {
    let lastError = err;
    for (const url of rest) {
      try {
        const bytes = await download(url, kind);
        if (!bytes || bytes.byteLength < 1024) throw new Error("文件为空");
        state.progress[kind] = bytes.byteLength;
        emit();
        await cachePut(key, bytes, spec.mime);
        return bytes;
      } catch (e) {
        lastError = e;
        state.progress[kind] = 0;
        emit();
      }
    }
    throw lastError || new Error(`手势资源加载失败：${kind}`);
  }
}

// 两个源同时下载，先完成者胜出；落败的那条立即中断
async function raceTwo(kind, urlA, urlB) {
  const expect = SOURCES[kind].expect;
  const loads = [0, 0];
  const ctrls = [new AbortController(), new AbortController()];
  const timers = ctrls.map((c) =>
    setTimeout(() => {
      try {
        c.abort();
      } catch {}
    }, 30000)
  );
  const tasks = [urlA, urlB].map(async (url, i) => {
    const res = await fetch(url, { signal: ctrls[i].signal, cache: "force-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status} · ${url}`);
    if (!res.body || !res.body.getReader) {
      const buf = new Uint8Array(await res.arrayBuffer());
      loads[i] = buf.byteLength;
      return buf;
    }
    const reader = res.body.getReader();
    const chunks = [];
    let received = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.byteLength;
      loads[i] = received;
      state.progress[kind] = Math.min(expect, Math.max(loads[0], loads[1]));
      emit();
    }
    const out = new Uint8Array(received);
    let offset = 0;
    for (const c of chunks) {
      out.set(c, offset);
      offset += c.byteLength;
    }
    return out;
  });
  try {
    const bytes = await Promise.any(tasks);
    ctrls.forEach((c) => {
      try {
        c.abort();
      } catch {}
    });
    return bytes;
  } finally {
    timers.forEach(clearTimeout);
  }
}

async function download(url, kind) {
  const isRemote = /^https?:/i.test(url);
  const timeout = isRemote ? 30000 : 120000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { signal: controller.signal, cache: "force-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status} · ${url}`);
    const len = Number(res.headers.get("content-length")) || 0;
    const expect = SOURCES[kind].expect;
    // gzip 传输时 content-length 是压缩后的大小，进度统一按解压后的已知总量折算
    const chunkTarget = expect || len;
    if (!res.body || !res.body.getReader) {
      const buf = new Uint8Array(await res.arrayBuffer());
      state.progress[kind] = buf.byteLength;
      emit();
      return buf;
    }
    const reader = res.body.getReader();
    const chunks = [];
    let received = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.byteLength;
      // 进度按「已知总量」折算，避免不同源 content-length 不一致时跳变
      state.progress[kind] = Math.min(chunkTarget, received);
      emit();
    }
    const out = new Uint8Array(received);
    let offset = 0;
    for (const c of chunks) {
      out.set(c, offset);
      offset += c.byteLength;
    }
    state.progress[kind] = out.byteLength;
    emit();
    return out;
  } finally {
    clearTimeout(timer);
  }
}

function toBlobUrl(bytes, mime) {
  return URL.createObjectURL(new Blob([bytes], { type: mime }));
}

async function cacheGet(key) {
  try {
    if (!("caches" in window)) return null;
    const cache = await caches.open(CACHE_NAME);
    const res = await cache.match(key);
    if (!res) return null;
    return new Uint8Array(await res.arrayBuffer());
  } catch {
    return null;
  }
}

async function cachePut(key, bytes, mime) {
  try {
    if (!("caches" in window)) return;
    const cache = await caches.open(CACHE_NAME);
    await cache.put(key, new Response(bytes, { headers: { "content-type": mime } }));
  } catch {
    /* 隐私模式等场景写入失败不影响使用 */
  }
}
