/**
 * ChristmasAudio —— 纯 WebAudio 合成的新年 / 圣诞氛围音频引擎
 * ------------------------------------------------------------------
 * 不依赖任何音频文件、字体或第三方库，所有声音都由 WebAudio 实时合成：
 *
 *   音乐：《Jingle Bells》（1857，公有领域）C 大调音乐盒编曲
 *     · 100 BPM，4/4 拍，20 小节 = 80 拍 = 48 秒，首尾无缝循环
 *     · 乐器层：音乐盒主旋律 / 暖 pad 和弦 / 低频铺底 / 雪橇铃 / 手势 shimmer
 *     · 调度：setInterval(25ms) 提前 0.22s 预排，暂停与切歌都走增益淡入淡出
 *
 *   音效：whoosh 爆散 / reform 重聚 / grab 拨弦 / release 风铃 / click / chime
 *
 * 公共 API 见文件末尾的类定义；初始化必须在用户手势里调用 init()。
 * 浏览器自动播放限制下，init 之前所有方法都是安全 no-op，不会抛错。
 */

/* ============================================================
 * 常量 & 纯工具函数（与 AudioContext 无关，可安全在模块加载时求值）
 * ============================================================ */

const BPM = 100; // 温柔偏慢的速度
const BEAT = 60 / BPM; // 一拍 0.6s
const BAR_BEATS = 4; // 4/4 拍
const LOOP_BARS = 20; // 结构：2 小节前奏 + 16 小节主歌 + 2 小节尾奏
const LOOP_BEATS = LOOP_BARS * BAR_BEATS; // 80 拍
const LOOP_DUR = LOOP_BEATS * BEAT; // 48 秒

const LOOKAHEAD = 0.22; // 提前预排的时间（秒）
const TICK_MS = 25; // 调度器轮询间隔

const MUSIC_LEVEL = 0.9; // 音乐总线最大增益
const SFX_LEVEL = 0.85; // 音效总线最大增益

const clamp01 = (v) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0);
const clampNum = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const mtof = (midi) => 440 * Math.pow(2, (midi - 69) / 12); // MIDI 音高 → 频率
const rnd = (lo, hi) => lo + Math.random() * (hi - lo);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

// 和弦音色（MIDI 音高）。pad 用开放排列，bass 单独给低音根音。
const CHORDS = {
  C: { bass: 36, notes: [48, 55, 64] }, // C3 G3 E4
  G: { bass: 31, notes: [43, 50, 59] }, // G2 D3 B3
  F: { bass: 29, notes: [41, 48, 57] }, // F2 C3 A3
  Am: { bass: 33, notes: [45, 52, 60] }, // A2 E3 C4
};

// 每小节和弦：前奏 C G；A 段 C Am C G；B 段 F F C G；回到 A；B' 收束；尾奏 F G
const CHORD_BY_BAR = [
  'C', 'G',
  'C', 'Am', 'C', 'G',
  'F', 'F', 'C', 'G',
  'C', 'Am', 'C', 'G',
  'F', 'F', 'G', 'C',
  'F', 'G',
];

/* ============================================================
 * 乐谱数据：一次构建，之后按拍位循环调度
 * 事件单位：t = 拍（从循环头算起），dur = 拍
 * ============================================================ */

function buildScore() {
  const events = [];
  const mel = (bar, beat, midi, dur = 1, vel = 1) => {
    events.push({ t: (bar - 1) * BAR_BEATS + beat, type: 'mel', midi, dur, vel });
  };

  // --- 每小节：暖 pad 和弦 + 低频铺底 ---
  CHORD_BY_BAR.forEach((name, i) => {
    events.push({ t: i * BAR_BEATS, type: 'pad', chord: name });
    events.push({ t: i * BAR_BEATS, type: 'bass', midi: CHORDS[name].bass });
  });

  // --- 雪橇铃：八分音符网格上轻轻摇晃（前两小节更收敛） ---
  const accents = [0.95, 0.3, 0.6, 0.28, 0.85, 0.3, 0.55, 0.28];
  for (let bar = 0; bar < LOOP_BARS; bar++) {
    const introScale = bar < 2 ? 0.65 : 1;
    for (let i = 0; i < 8; i++) {
      events.push({
        t: bar * BAR_BEATS + i * 0.5 + rnd(-0.012, 0.012),
        type: 'bell',
        vel: accents[i] * introScale,
      });
    }
  }

  // --- 前奏（第 1~2 小节）：音乐盒琶音，C → G ---
  mel(1, 0, 72, 1, 0.42);
  mel(1, 1, 76, 1, 0.4);
  mel(1, 2, 79, 1, 0.4);
  mel(1, 3, 84, 1.5, 0.38);
  mel(2, 0, 71, 1, 0.36);
  mel(2, 1, 74, 1, 0.36);
  mel(2, 2, 79, 1, 0.36);
  mel(2, 3, 83, 1.5, 0.34);

  // --- 主歌 A（第 3~6 小节）：Jingle bells, jingle bells, jingle all the way ---
  mel(3, 0, 64, 1, 0.9);
  mel(3, 1, 64, 1, 0.85);
  mel(3, 2, 64, 2, 0.9);
  mel(4, 0, 64, 1, 0.85);
  mel(4, 1, 64, 1, 0.85);
  mel(4, 2, 64, 2, 0.88);
  mel(5, 0, 64, 1, 0.92);
  mel(5, 1, 67, 1, 0.95);
  mel(5, 2, 72, 1, 1.0);
  mel(5, 3, 74, 1, 1.0);
  mel(6, 0, 76, 2.5, 0.95);

  // --- 主歌 B（第 7~10 小节）：Oh what fun it is to ride... ---
  mel(7, 0, 65, 1, 0.9);
  mel(7, 1, 65, 0.5, 0.85);
  mel(7, 1.5, 65, 0.5, 0.85);
  mel(7, 2, 65, 1, 0.9);
  mel(7, 3, 65, 1, 0.9);
  mel(8, 0, 64, 1, 0.9);
  mel(8, 1, 64, 1, 0.85);
  mel(8, 2, 64, 1, 0.88);
  mel(8, 3, 64, 1, 0.88);
  mel(9, 0, 62, 1, 0.9);
  mel(9, 1, 62, 1, 0.85);
  mel(9, 2, 64, 1, 0.9);
  mel(9, 3, 62, 1, 0.9);
  mel(10, 0, 67, 2, 0.95);

  // --- 主歌 A 再现（第 11~14 小节） ---
  mel(11, 0, 64, 1, 0.9);
  mel(11, 1, 64, 1, 0.85);
  mel(11, 2, 64, 2, 0.9);
  mel(12, 0, 64, 1, 0.85);
  mel(12, 1, 64, 1, 0.85);
  mel(12, 2, 64, 2, 0.88);
  mel(13, 0, 64, 1, 0.92);
  mel(13, 1, 67, 1, 0.95);
  mel(13, 2, 72, 1, 1.0);
  mel(13, 3, 74, 1, 1.0);
  mel(14, 0, 76, 2.5, 0.95);

  // --- 主歌 B'（第 15~18 小节）：收束句 + “hey!” 小跑句 ---
  mel(15, 0, 65, 1, 0.9);
  mel(15, 1, 65, 0.5, 0.85);
  mel(15, 1.5, 65, 0.5, 0.85);
  mel(15, 2, 65, 1, 0.9);
  mel(15, 3, 65, 1, 0.9);
  mel(16, 0, 64, 1, 0.9);
  mel(16, 1, 64, 1, 0.85);
  mel(16, 2, 64, 1, 0.88);
  mel(16, 3, 64, 1, 0.88);
  mel(17, 0, 67, 1, 0.95);
  mel(17, 1, 67, 1, 0.9);
  mel(17, 2, 65, 1, 0.9);
  mel(17, 3, 62, 1, 0.9);
  mel(18, 0, 72, 2, 0.9);
  mel(18, 2.5, 76, 0.25, 0.75);
  mel(18, 2.75, 79, 0.25, 0.75);
  mel(18, 3, 84, 0.75, 0.8);

  // --- 尾奏（第 19~20 小节）：稀疏琶音，最后由属和弦滑回循环开头的 C ---
  mel(19, 0, 72, 1, 0.36);
  mel(19, 1, 69, 1, 0.34);
  mel(19, 2, 72, 1, 0.34);
  mel(19, 3, 77, 1.5, 0.32);
  mel(20, 0, 71, 1, 0.34);
  mel(20, 1, 74, 1, 0.34);
  mel(20, 2, 79, 1, 0.32);
  mel(20, 3, 74, 1.5, 0.3);

  events.sort((a, b) => a.t - b.t);
  return events;
}

/* ============================================================
 * 主类
 * ============================================================ */

export class ChristmasAudio {
  /**
   * @param {{ volume?: number }} [options] volume 0..1
   */
  constructor({ volume = 0.65 } = {}) {
    this._volume = clamp01(volume);
    this._intensity = 0;

    this._ready = false;
    this._ctx = null;
    this._initPromise = null;

    this._musicWanted = false; // 用户希望的开关状态（init 前也可记录）
    this._musicOn = false; // 调度器当前是否真的在跑
    this._sfxWanted = true;

    // 乐谱是纯数据，构造时即可生成，不需要 AudioContext
    this._events = buildScore();
    this._loopDur = LOOP_DUR;

    // 调度器状态
    this._schedTimer = null;
    this._stopTimer = null;
    this._loopAnchor = 0;
    this._loopCount = 0;
    this._evtIndex = 0;
    this._lastTick = 0;
    this._sparkleAt = 0;

    // Audio 节点引用（init 后填充）
    this._ctx = null;
    this._analyser = null;
    this._noiseBuf = null;
    this._persistentOscs = [];

    this._master = null;
    this._limiter = null;
    this._dryBus = null;
    this._musicBus = null;
    this._musicFilter = null;
    this._musicFade = null;
    this._musicSend = null;
    this._sfxBus = null;
    this._sfxFade = null;
    this._sfxSend = null;
    this._reverb = null;
    this._reverbReturn = null;
    this._shimmerLevel = null;
  }

  /* ---------------- 只读状态 ---------------- */

  /** 音频图是否已创建（init 成功后为 true，与 AudioContext.state 无关） */
  get ready() {
    return this._ready;
  }

  /** 音乐开关的“期望状态”（init 前也可读） */
  get musicEnabled() {
    return this._musicWanted;
  }

  /** 音效开关 */
  get sfxEnabled() {
    return this._sfxWanted;
  }

  get volume() {
    return this._volume;
  }

  /** 调试用：拿到底层 AudioContext（未初始化返回 null） */
  get context() {
    return this._ctx;
  }

  /** 调试 / 可视化用：返回已接到最终输出的 AnalyserNode（未初始化返回 null） */
  getAnalyser() {
    return this._analyser;
  }

  /* ---------------- 生命周期 ---------------- */

  /**
   * 创建 AudioContext 与整条母带链路。
   * 必须在用户手势（click / touchstart）里调用，否则浏览器会把上下文挂起。
   * 重复调用安全。
   */
  async init() {
    if (this._ready) return;
    if (this._initPromise) return this._initPromise;

    this._initPromise = this._createGraph();
    try {
      await this._initPromise;
    } finally {
      this._initPromise = null;
    }
  }

  async _createGraph() {
    const AC =
      typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;

    if (!AC) {
      console.warn('[ChristmasAudio] 当前环境不支持 WebAudio，音频已跳过。');
      return;
    }

    try {
      const ctx = new AC({ latencyHint: 'interactive' });
      this._ctx = ctx;
      this._buildGraph(ctx);
      this._ready = true;

      // 在用户手势里创建时通常已是 running；若在别处调用则留待 unlock()
      try {
        if (ctx.state === 'suspended') await ctx.resume();
      } catch (err) {
        // 自动播放策略拦截：保持 ready，等待用户手势后 unlock()
        console.info('[ChristmasAudio] AudioContext 仍处于挂起状态，等待用户手势 unlock()。', err);
      }

      if (this._musicWanted) this._startMusic();
    } catch (err) {
      console.warn('[ChristmasAudio] 初始化音频失败：', err);
      this._teardownGraph();
      try {
        if (this._ctx && this._ctx.state !== 'closed') this._ctx.close();
      } catch (closeErr) {
        /* ignore */
      }
      this._ctx = null;
    }
  }

  /** 组母带链路：各总线 → 干声 → master → 限幅 → analyser → 输出，另有混响 send */
  _buildGraph(ctx) {
    // --- 噪声素材（雪橇铃 / whoosh / 风铃共用） ---
    const noiseLen = Math.floor(ctx.sampleRate * 2);
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) nd[i] = Math.random() * 2 - 1;
    this._noiseBuf = noiseBuf;

    // --- 母带：master 音量 → 压缩限幅 → analyser → 扬声器 ---
    this._master = ctx.createGain();
    this._master.gain.value = this._volumeToGain(this._volume);

    this._limiter = ctx.createDynamicsCompressor();
    this._limiter.threshold.value = -8;
    this._limiter.knee.value = 6;
    this._limiter.ratio.value = 12;
    this._limiter.attack.value = 0.003;
    this._limiter.release.value = 0.25;

    this._analyser = ctx.createAnalyser();
    this._analyser.fftSize = 2048;
    this._analyser.smoothingTimeConstant = 0.55;

    this._dryBus = ctx.createGain();
    this._dryBus.gain.value = 1;
    this._dryBus.connect(this._master);
    this._master.connect(this._limiter);
    this._limiter.connect(this._analyser);
    this._analyser.connect(ctx.destination);

    // --- 混响：程序生成的衰减噪声脉冲，作为 send 效果 ---
    this._reverb = ctx.createConvolver();
    this._reverb.buffer = this._makeImpulse(ctx, 2.8);
    this._reverbReturn = ctx.createGain();
    this._reverbReturn.gain.value = 0.55;
    this._reverb.connect(this._reverbReturn);
    this._reverbReturn.connect(this._dryBus);

    // --- 音乐总线：乐器 → musicBus → 低通（手势亮度）→ 淡入淡出 → 干声 + 混响 ---
    this._musicBus = ctx.createGain();
    this._musicFilter = ctx.createBiquadFilter();
    this._musicFilter.type = 'lowpass';
    this._musicFilter.frequency.value = 3200 + 2200 * this._intensity;
    this._musicFilter.Q.value = 0.35;

    this._musicFade = ctx.createGain();
    this._musicFade.gain.value = 0;

    this._musicSend = ctx.createGain();
    this._musicSend.gain.value = 0.26;

    this._musicBus.connect(this._musicFilter);
    this._musicFilter.connect(this._musicFade);
    this._musicFade.connect(this._dryBus);
    this._musicFade.connect(this._musicSend);
    this._musicSend.connect(this._reverb);

    // --- 音效总线：独立开关，共享同一个混响 ---
    this._sfxBus = ctx.createGain();
    this._sfxFade = ctx.createGain();
    this._sfxFade.gain.value = this._sfxWanted ? SFX_LEVEL : 0;
    this._sfxSend = ctx.createGain();
    this._sfxSend.gain.value = 0.3;

    this._sfxBus.connect(this._sfxFade);
    this._sfxFade.connect(this._dryBus);
    this._sfxFade.connect(this._sfxSend);
    this._sfxSend.connect(this._reverb);

    // --- 手势 shimmer 床：两枚高音正弦 + 缓慢颤音，强度为 0 时完全静音 ---
    this._shimmerLevel = ctx.createGain();
    this._shimmerLevel.gain.value = 0.014 * this._intensity;

    const trem = ctx.createGain();
    trem.gain.value = 0.82;

    const shimmerFilter = ctx.createBiquadFilter();
    shimmerFilter.type = 'lowpass';
    shimmerFilter.frequency.value = 5200;

    this._shimmerLevel.connect(trem);
    trem.connect(shimmerFilter);
    shimmerFilter.connect(this._musicBus);

    for (const [freq, type] of [
      [1046.5, 'sine'], // C6
      [1568.0, 'sine'], // G6
    ]) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = 0.42;
      osc.connect(g);
      g.connect(this._shimmerLevel);
      osc.start();
      this._persistentOscs.push(osc);

      // 轻微的音高颤动，避免长时间纯音发僵
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = rnd(0.12, 0.2);
      const lfoDepth = ctx.createGain();
      lfoDepth.gain.value = 2.2; // ±2.2 音分
      lfo.connect(lfoDepth);
      lfoDepth.connect(osc.detune);
      lfo.start();
      this._persistentOscs.push(lfo);
    }

    // shimmer 的音量缓颤
    const ampLfo = ctx.createOscillator();
    ampLfo.type = 'sine';
    ampLfo.frequency.value = 0.09;
    const ampDepth = ctx.createGain();
    ampDepth.gain.value = 0.18;
    ampLfo.connect(ampDepth);
    ampDepth.connect(trem.gain);
    ampLfo.start();
    this._persistentOscs.push(ampLfo);
  }

  /** 程序生成混响脉冲响应（指数衰减噪声，双声道） */
  _makeImpulse(ctx, seconds) {
    const rate = ctx.sampleRate;
    const len = Math.max(1, Math.floor(rate * seconds));
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const p = i / len;
        const fadeIn = p < 0.01 ? p / 0.01 : 1; // 起音淡入，避免脉冲开头爆音
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - p, 2.6) * fadeIn;
      }
    }
    return buf;
  }

  /** resume AudioContext（自动播放策略下需要用户手势） */
  async unlock() {
    if (!this._ctx) return;
    try {
      await this._ctx.resume();
    } catch (err) {
      console.info('[ChristmasAudio] unlock 失败（可能缺少用户手势）：', err);
      return;
    }
    if (this._musicWanted && !this._musicOn) this._startMusic();
  }

  /** 释放全部资源；之后可以再次 init() */
  dispose() {
    this._stopScheduler();
    clearTimeout(this._stopTimer);
    this._stopTimer = null;
    this._ready = false;
    this._musicOn = false;

    for (const osc of this._persistentOscs) {
      try {
        osc.stop();
      } catch (err) {
        /* 已经停止 */
      }
      try {
        osc.disconnect();
      } catch (err) {
        /* ignore */
      }
    }
    this._persistentOscs = [];

    this._teardownGraph();

    const ctx = this._ctx;
    this._ctx = null;
    if (ctx && ctx.state !== 'closed') {
      try {
        const p = ctx.close();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (err) {
        /* ignore */
      }
    }
  }

  _teardownGraph() {
    const nodes = [
      this._shimmerLevel,
      this._sfxSend,
      this._sfxFade,
      this._sfxBus,
      this._musicSend,
      this._musicFade,
      this._musicFilter,
      this._musicBus,
      this._reverbReturn,
      this._reverb,
      this._analyser,
      this._limiter,
      this._master,
      this._dryBus,
    ];
    for (const node of nodes) {
      if (!node) continue;
      try {
        node.disconnect();
      } catch (err) {
        /* ignore */
      }
    }
    this._master = null;
    this._limiter = null;
    this._analyser = null;
    this._dryBus = null;
    this._musicBus = null;
    this._musicFilter = null;
    this._musicFade = null;
    this._musicSend = null;
    this._sfxBus = null;
    this._sfxFade = null;
    this._sfxSend = null;
    this._reverb = null;
    this._reverbReturn = null;
    this._shimmerLevel = null;
    this._noiseBuf = null;
  }

  /* ---------------- 开关 / 参数 ---------------- */

  /** 开关背景音乐：true 淡入并开始循环，false 淡出后停掉调度器 */
  setMusicEnabled(on) {
    this._musicWanted = !!on;
    if (!this._ready) return;
    if (this._musicWanted) this._startMusic();
    else this._stopMusic();
  }

  /** 开关全部音效（whoosh / reform / grab / release / click / chime） */
  setSfxEnabled(on) {
    this._sfxWanted = !!on;
    if (!this._ready || !this._sfxFade) return;
    const now = this._ctx.currentTime;
    this._sfxFade.gain.setTargetAtTime(this._sfxWanted ? SFX_LEVEL : 0, now, 0.12);
  }

  /** 主音量 0..1（平滑过渡，不会爆音） */
  setVolume(v) {
    this._volume = clamp01(v);
    if (!this._ready || !this._master) return;
    const now = this._ctx.currentTime;
    this._master.gain.setTargetAtTime(this._volumeToGain(this._volume), now, 0.08);
  }

  /**
   * 每帧可调的手势强度 0..1。
   * 轻微提亮音乐（低通截止频率）+ 推起一层高音 shimmer，带来“星光变亮”的感觉。
   * 内部做了平滑与去抖，不会爆音。
   */
  setGestureIntensity(v) {
    const x = clamp01(v);
    if (Math.abs(x - this._intensity) < 0.01) return;
    this._intensity = x;
    if (!this._ready) return;

    const now = this._ctx.currentTime;
    this._musicFilter.frequency.setTargetAtTime(3200 + 2200 * x, now, 0.25);
    this._shimmerLevel.gain.setTargetAtTime(0.014 * x, now, 0.3);
  }

  _volumeToGain(v) {
    return 0.85 * Math.pow(v, 1.35);
  }

  /* ---------------- 调度器 ---------------- */

  _startMusic() {
    if (!this._ctx || this._musicOn) return;
    if (this._stopTimer) {
      clearTimeout(this._stopTimer);
      this._stopTimer = null;
    }

    const ctx = this._ctx;
    this._musicOn = true;

    // 快速“关→开”时清掉残留的淡出定时器与旧调度器，避免重复调度
    this._stopScheduler();

    // 从循环头开始，留一点点提前量
    this._loopAnchor = ctx.currentTime + 0.15;
    this._loopCount = 0;
    this._evtIndex = 0;
    this._lastTick = ctx.currentTime;
    this._sparkleAt = ctx.currentTime + 2;

    this._tick();
    this._schedTimer = setInterval(() => this._tick(), TICK_MS);

    // 淡入（从当前值平滑推上去，避免重复开关时出现台阶）
    const now = ctx.currentTime;
    const g = this._musicFade.gain;
    this._holdParam(g, now);
    g.linearRampToValueAtTime(MUSIC_LEVEL, now + 1.4);
  }

  _stopMusic() {
    if (!this._ctx || !this._musicOn) return;
    this._musicOn = false;

    const now = this._ctx.currentTime;
    const g = this._musicFade.gain;
    this._holdParam(g, now);
    g.linearRampToValueAtTime(0, now + 1.1);

    // 等尾音自然衰减后再停调度器
    if (this._stopTimer) clearTimeout(this._stopTimer);
    this._stopTimer = setTimeout(() => {
      this._stopTimer = null;
      this._stopScheduler();
    }, 1200);
  }

  _stopScheduler() {
    if (this._schedTimer) {
      clearInterval(this._schedTimer);
      this._schedTimer = null;
    }
  }

  /** 把参数钉在“此刻的当前值”，再叠加新的 ramp，防止跳变 */
  _holdParam(param, now) {
    if (typeof param.cancelAndHoldAtTime === 'function') {
      param.cancelAndHoldAtTime(now);
    } else {
      const v = param.value;
      param.cancelScheduledValues(now);
      param.setValueAtTime(v, now);
    }
  }

  /** 调度器心跳：把未来 LOOKAHEAD 内的乐谱事件预排到 AudioContext 时间轴上 */
  _tick() {
    if (!this._musicOn || !this._ctx) return;
    const ctx = this._ctx;
    const now = ctx.currentTime;

    // 页面被切走/挂起后恢复：重新对齐循环进度，避免一次性补排大量过期音符
    if (now - this._lastTick > 0.5) this._resync(now);
    this._lastTick = now;

    const horizon = now + LOOKAHEAD;
    const events = this._events;
    let guard = 0;

    while (guard++ < 600) {
      if (this._evtIndex >= events.length) {
        this._evtIndex = 0;
        this._loopCount++;
      }
      const ev = events[this._evtIndex];
      const when = this._loopAnchor + this._loopCount * this._loopDur + ev.t * BEAT;
      if (when > horizon) break;

      this._evtIndex++;
      if (when < now - 0.05) continue; // 已错过的事件直接丢弃，避免堆积成噪音
      this._renderEvent(ev, when);
    }

    // 手势强度高时，偶尔点缀一声高音“星光”
    if (this._intensity > 0.45 && now >= this._sparkleAt) {
      this._sparkleAt = now + rnd(1.4, 3.4) / (0.6 + this._intensity);
      const pool = [84, 86, 88, 91, 93, 96];
      this._musicBox(now + 0.05, pick(pool), 0.14 + this._intensity * 0.12, { decayScale: 0.6 });
    }
  }

  _resync(now) {
    const elapsed = now - this._loopAnchor;
    if (elapsed < 0) return;
    const loopCount = Math.floor(elapsed / this._loopDur);
    const phase = elapsed - loopCount * this._loopDur;
    this._loopCount = loopCount;
    let idx = this._events.findIndex((e) => e.t * BEAT > phase + 0.01);
    if (idx < 0) idx = this._events.length;
    this._evtIndex = idx;
  }

  _renderEvent(ev, when) {
    switch (ev.type) {
      case 'mel':
        this._musicBox(when, ev.midi, ev.vel, { decayScale: clampNum(ev.dur * 0.55 + 0.5, 0.75, 1.25) });
        break;
      case 'pad':
        this._pad(when, ev.chord);
        break;
      case 'bass':
        this._bass(when, ev.midi);
        break;
      case 'bell':
        this._sleighBell(when, ev.vel);
        break;
      default:
        break;
    }
  }

  /* ---------------- 乐器音色 ---------------- */

  /**
   * 音乐盒 / 钟琴音色：三角波 + 高八度正弦泛音 + 指数衰减。
   * opts: { decayScale, bus, send, pan }
   */
  _musicBox(when, midi, vel = 1, opts = {}) {
    const ctx = this._ctx;
    if (!ctx) return;

    const {
      decayScale = 1,
      bus = this._musicBus,
      send = this._musicSend,
      pan = rnd(-0.28, 0.28),
    } = opts;

    const freq = mtof(midi);
    const peak = 0.16 * clamp01(vel);
    const decay = clampNum(1.7 - (midi - 60) * 0.018, 0.5, 1.8) * decayScale;

    // 包络（一次性节点，自然衰减后自生自灭）
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(Math.max(0.0002, peak), when + 0.006);
    amp.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.22), when + decay * 0.45);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + decay);

    // 高频略微收一点，钟琴永远不刺耳
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = clampNum(freq * 9 + 1500, 1500, 9000);
    filter.Q.value = 0.3;

    const panner = ctx.createStereoPanner();
    panner.pan.value = pan;

    amp.connect(filter);
    filter.connect(panner);
    panner.connect(bus);
    panner.connect(send);

    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.value = freq;

    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = Math.min(freq * 2.01, 14000); // 轻微失谐的金属泛音
    const g2 = ctx.createGain();
    g2.gain.value = 0.16;
    o2.connect(g2);
    g2.connect(amp);

    o1.connect(amp);
    o1.start(when);
    o2.start(when);

    const end = when + decay + 0.08;
    o1.stop(end);
    o2.stop(end);
  }

  /** 暖 pad：每个音两条微失谐三角波，慢起慢落，铺在旋律下面 */
  _pad(when, chordName) {
    const ctx = this._ctx;
    const chord = CHORDS[chordName];
    if (!ctx || !chord) return;

    const dur = BAR_BEATS * BEAT;

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(0.06, when + 0.55);
    amp.gain.setValueAtTime(0.06, when + dur - 0.5);
    amp.gain.linearRampToValueAtTime(0.0001, when + dur + 0.9);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1400;
    filter.Q.value = 0.3;

    amp.connect(filter);
    filter.connect(this._musicBus);
    filter.connect(this._musicSend);

    const end = when + dur + 1.0;
    for (const midi of chord.notes) {
      const freq = mtof(midi);
      for (const detune of [-5, 5]) {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = detune;
        const g = ctx.createGain();
        g.gain.value = 0.5;
        osc.connect(g);
        g.connect(amp);
        osc.start(when);
        osc.stop(end);
      }
    }
  }

  /** 低频铺底：正弦基音 + 少量二次谐波，小音量托住整段音乐 */
  _bass(when, midi) {
    const ctx = this._ctx;
    if (!ctx) return;

    const dur = BAR_BEATS * BEAT;
    const freq = mtof(midi);

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(0.1, when + 0.35);
    amp.gain.setValueAtTime(0.1, when + dur - 0.5);
    amp.gain.linearRampToValueAtTime(0.0001, when + dur + 0.9);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 320;
    filter.Q.value = 0.5;

    amp.connect(filter);
    filter.connect(this._musicBus);

    const o1 = ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = freq;

    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = freq * 2;
    const g2 = ctx.createGain();
    g2.gain.value = 0.14;
    o2.connect(g2);
    g2.connect(amp);
    o1.connect(amp);

    const end = when + dur + 1.0;
    o1.start(when);
    o2.start(when);
    o1.stop(end);
    o2.stop(end);
  }

  /** 雪橇铃：滤波噪声短脉冲，带随机音色与声像，音量很轻 */
  _sleighBell(when, vel) {
    const ctx = this._ctx;
    if (!ctx || !this._noiseBuf) return;

    const src = ctx.createBufferSource();
    src.buffer = this._noiseBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = rnd(5200, 8200);
    bp.Q.value = rnd(0.7, 1.4);

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 2200;

    const amp = ctx.createGain();
    const peak = 0.028 * clamp01(vel);
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(Math.max(0.0002, peak), when + 0.004);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + rnd(0.07, 0.13));

    const panner = ctx.createStereoPanner();
    panner.pan.value = rnd(-0.45, 0.45);

    src.connect(bp);
    bp.connect(hp);
    hp.connect(amp);
    amp.connect(panner);
    panner.connect(this._musicBus);
    panner.connect(this._musicSend);

    const t = when + rnd(-0.005, 0.005);
    src.start(t, rnd(0, 1.6));
    src.stop(t + 0.2);
  }

  /* ---------------- 音效 ---------------- */

  _canSfx() {
    return this._ready && this._sfxWanted && !!this._ctx;
  }

  _noiseSource() {
    const src = this._ctx.createBufferSource();
    src.buffer = this._noiseBuf;
    return src;
  }

  /** 圣诞树爆散成星河：上升的滤波噪声扫频 + 低频“砰” */
  playWhoosh() {
    if (!this._canSfx()) return;
    const ctx = this._ctx;
    const t = ctx.currentTime + 0.02;

    // 噪声扫频：低 → 高 → 略回落，像粒子被炸开
    const src = this._noiseSource();
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(260, t);
    bp.frequency.exponentialRampToValueAtTime(5200, t + 0.7);
    bp.frequency.exponentialRampToValueAtTime(700, t + 1.25);

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.linearRampToValueAtTime(0.42, t + 0.18);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);

    src.connect(bp);
    bp.connect(amp);
    amp.connect(this._sfxBus);
    amp.connect(this._sfxSend);

    // 低频“砰”：120Hz 快速滑到 38Hz
    const boom = ctx.createOscillator();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(120, t);
    boom.frequency.exponentialRampToValueAtTime(38, t + 0.7);

    const boomAmp = ctx.createGain();
    boomAmp.gain.setValueAtTime(0.0001, t);
    boomAmp.gain.linearRampToValueAtTime(0.34, t + 0.02);
    boomAmp.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);

    boom.connect(boomAmp);
    boomAmp.connect(this._sfxBus);

    src.start(t, rnd(0, 0.5));
    src.stop(t + 1.35);
    boom.start(t);
    boom.stop(t + 1.0);
  }

  /** 星河重聚成树：反向 shimmer（先涨后收）+ 上行钟声 glissando + 落地低音 */
  playReform() {
    if (!this._canSfx()) return;
    const ctx = this._ctx;
    const t = ctx.currentTime + 0.02;

    // 反向 shimmer：缓慢涨起、瞬间收住，像粒子被吸回去
    const src = this._noiseSource();
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 2400;

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.linearRampToValueAtTime(0.26, t + 0.58);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.74);

    src.connect(hp);
    hp.connect(amp);
    amp.connect(this._sfxBus);
    amp.connect(this._sfxSend);

    // 上行钟声 glissando（五声音阶，清脆但不亮）
    const notes = [72, 76, 79, 84, 88, 91];
    notes.forEach((midi, i) => {
      this._musicBox(t + i * 0.055, midi, 0.42, {
        decayScale: 0.55,
        bus: this._sfxBus,
        send: this._sfxSend,
        pan: rnd(-0.2, 0.2),
      });
    });

    // 粒子归位的轻轻“落地”
    const thud = ctx.createOscillator();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(90, t + 0.55);
    thud.frequency.exponentialRampToValueAtTime(42, t + 1.05);

    const thudAmp = ctx.createGain();
    thudAmp.gain.setValueAtTime(0.0001, t + 0.55);
    thudAmp.gain.linearRampToValueAtTime(0.2, t + 0.58);
    thudAmp.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);

    thud.connect(thudAmp);
    thudAmp.connect(this._sfxBus);

    src.start(t, rnd(0, 0.8));
    src.stop(t + 0.85);
    thud.start(t + 0.55);
    thud.stop(t + 1.25);
  }

  /** 捏住照片：柔和拨弦（D4 + G4 的轻拨） */
  playGrab() {
    if (!this._canSfx()) return;
    const t = this._ctx.currentTime + 0.02;
    this._musicBox(t, 62, 0.5, {
      decayScale: 0.5,
      bus: this._sfxBus,
      send: this._sfxSend,
      pan: -0.08,
    });
    this._musicBox(t + 0.012, 67, 0.3, {
      decayScale: 0.45,
      bus: this._sfxBus,
      send: this._sfxSend,
      pan: 0.12,
    });
  }

  /** 松开照片：细碎风铃（随机高音五声音阶，快速衰减） */
  playRelease() {
    if (!this._canSfx()) return;
    const ctx = this._ctx;
    const t = ctx.currentTime + 0.02;
    const pool = [84, 86, 88, 91, 93, 96, 98];
    const count = 4 + ((Math.random() * 3) | 0); // 4~6 声
    let at = t;
    for (let i = 0; i < count; i++) {
      this._musicBox(at, pick(pool), 0.22 + Math.random() * 0.12, {
        decayScale: 0.35,
        bus: this._sfxBus,
        send: this._sfxSend,
        pan: rnd(-0.55, 0.55),
      });
      at += rnd(0.035, 0.075);
    }
  }

  /** UI 点击：短促轻巧的双音“嗒” */
  playClick() {
    if (!this._canSfx()) return;
    const ctx = this._ctx;
    const t = ctx.currentTime + 0.01;

    for (const [freq, peak, decay] of [
      [1000, 0.1, 0.055],
      [1500, 0.035, 0.04],
    ]) {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = freq;

      const amp = ctx.createGain();
      amp.gain.setValueAtTime(0.0001, t);
      amp.gain.linearRampToValueAtTime(peak, t + 0.004);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + decay);

      osc.connect(amp);
      amp.connect(this._sfxBus);
      osc.start(t);
      osc.stop(t + decay + 0.02);
    }
  }

  /** 星光提示音：两声高音钟琴 */
  playChime() {
    if (!this._canSfx()) return;
    const ctx = this._ctx;
    const t = ctx.currentTime + 0.02;
    this._musicBox(t, 88, 0.38, {
      decayScale: 0.8,
      bus: this._sfxBus,
      send: this._sfxSend,
      pan: -0.15,
    });
    this._musicBox(t + 0.07, 91, 0.3, {
      decayScale: 0.8,
      bus: this._sfxBus,
      send: this._sfxSend,
      pan: 0.15,
    });
  }
}

export default ChristmasAudio;
