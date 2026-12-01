// ============================================================
// 场景骨架：渲染器 / 后期泛光 / 极光背景 / 落雪 / 灯光 / 地台
// ============================================================
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

import { CONFIG, MOODS } from "./config.js";
import { BACKGROUND_VERT, BACKGROUND_FRAG } from "./shaders.js";
import { clamp, damp, lerp, makeSoftDotTexture, makeGlowTexture, hexToLinear, mixLinear } from "./utils.js";

const BG_DISTANCE = 40;
const LITE = new URLSearchParams(location.search).has("lite");

export class SceneRig {
  constructor(canvas) {
    this.canvas = canvas;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    // 作者规格：DPR 上限 1.45；?lite 低配模式再降到 1
    this.dpr = Math.min(window.devicePixelRatio || 1, LITE ? 1 : 1.45);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
      stencil: false,
    });
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(this.width, this.height, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    // 显卡/系统回收 WebGL 上下文时给应用一次恢复的机会（否则画面会静默卡死）
    canvas.addEventListener(
      "webglcontextlost",
      (e) => {
        e.preventDefault();
        this.onContextLost?.();
      },
      false
    );

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x02040a);

    // ── 相机 ──────────────────────────────────
    const c = CONFIG.camera;
    this.camera = new THREE.PerspectiveCamera(c.fov, this.width / this.height, c.near, c.far);
    this.camera.position.set(...c.position);
    this.baseZ = c.position[2];
    this.lookTarget = new THREE.Vector3(...c.target);
    this.camera.lookAt(this.lookTarget);
    this.scene.add(this.camera);

    // 视差 / 手势
    this.pointer = new THREE.Vector2(0, 0);
    this.pointerSmooth = new THREE.Vector2(0, 0);
    this.mood = 0;
    this.moodSmooth = 0;
this.galaxy = 0; // 目标值：0 树 / 1 星河
this.galaxySmooth = 0; // 平滑后的值
this.burst = 0; // 爆散脉冲衰减
    this.time = 0;

    // 相机轨道（拖动旋转 / 滚轮缩放 / 松手惯性）
    this.orbit = { az: 0, pol: 0, azT: 0, polT: 0, vAz: 0, vPol: 0, dragging: false };
    this.zoom = 1;
    this.zoomT = 1;
    this.autoRotate = false;
    this.camHeight = CONFIG.camera.position[1] - CONFIG.camera.target[1];

    // ── 后期 ──────────────────────────────────
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(this.width, this.height),
      0.34,   // strength
      0.45,   // radius
      0.86    // threshold（调高：让 3D 相框里的照片不被泛光冲灰）
    );
    this.composer.addPass(this.bloomPass);
    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    // ── 极光背景（贴在相机前的全屏平面） ──────────
    this._auroraA = MOODS[0].aurora.map((h) => hexToLinear(h));
    this._auroraB = [this._auroraA[1], this._auroraA[0]];
    this.bgMaterial = new THREE.ShaderMaterial({
      vertexShader: BACKGROUND_VERT,
      fragmentShader: BACKGROUND_FRAG,
      uniforms: {
        uResolution: { value: new THREE.Vector2(this.width * this.dpr, this.height * this.dpr) },
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uMood: { value: 0 },
        uGalaxy: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.bgMaterial);
    this.bgMesh.position.z = -BG_DISTANCE;
    this.bgMesh.renderOrder = -1000;
    this.bgMesh.frustumCulled = false;
    this.camera.add(this.bgMesh);

    this._layoutBackground();
    this._buildMoon();
    this._buildLights();
    this._buildGround();
    this._buildSnow();

    this.update(0, 0);
  }

  _buildMoon() {
    const moon = new THREE.Mesh(
      new THREE.CircleGeometry(0.3, 48),
      new THREE.MeshBasicMaterial({ color: 0xf3eeda, transparent: true, opacity: 0.68, depthWrite: false, depthTest: false })
    );
    moon.position.set(9.6, 7.0, -BG_DISTANCE + 1.4);
    moon.renderOrder = -999;
    this.camera.add(moon);

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeGlowTexture(128, "rgba(206,226,255,"),
        transparent: true,
        opacity: 0.11,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      })
    );
    halo.scale.set(1.5, 1.5, 1);
    moon.add(halo);

// 月面淡影，避免死…?
const shade = new THREE.Mesh(
      new THREE.CircleGeometry(0.29, 48),
      new THREE.MeshBasicMaterial({ color: 0xd9d3bd, transparent: true, opacity: 0.2, depthWrite: false, depthTest: false })
    );
    shade.position.z = 0.002;
    moon.add(shade);
    this.moon = moon;
  }

  _layoutBackground() {
    const d = BG_DISTANCE;
    const h = 2 * d * Math.tan((CONFIG.camera.fov * Math.PI) / 360);
    const w = h * (this.width / this.height);
    this.bgMesh.scale.set(w, h, 1);
  }

  _buildLights() {
    const ambient = new THREE.AmbientLight(0x2a4360, 1.5);
    this.scene.add(ambient);

    const key = new THREE.DirectionalLight(0x9fd8ff, 1.35);
    key.position.set(-4, 7, 6);
    this.scene.add(key);

    const warm = new THREE.PointLight(0xffc27a, 26, 12, 2);
    warm.position.set(0.4, 1.4, 2.2);
    this.scene.add(warm);
    this.warmLight = warm;

    const warm2 = new THREE.PointLight(0xffd8a8, 14, 9, 2);
    warm2.position.set(0, 3.1, 1.6);
    this.scene.add(warm2);
    this.warmLight2 = warm2;

    const starLight = new THREE.PointLight(0xfff0c0, 26, 10, 2);
    starLight.position.set(0, CONFIG.tree.starY, 0.2);
    this.scene.add(starLight);
    this.starLight = starLight;
  }

  _buildGround() {
    // 雪地光池
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(11, 11),
      new THREE.MeshBasicMaterial({
        map: makeGlowTexture(256, "rgba(110,240,225,"),
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(0, 0.015, 0.4);
    this.scene.add(glow);
    this.groundGlow = glow;

    // 雪地（让礼物有落点）
    const snowPatch = new THREE.Mesh(
      new THREE.CircleGeometry(9, 72),
      new THREE.MeshBasicMaterial({
        map: makeGlowTexture(256, "rgba(30,56,88,"),
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      })
    );
    snowPatch.rotation.x = -Math.PI / 2;
    snowPatch.position.set(0, -0.01, 0.2);
    this.scene.add(snowPatch);
    this.snowPatch = snowPatch;

    // 树底雪台
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(2.55, 64),
      new THREE.MeshStandardMaterial({
        color: 0x9dc2de,
        roughness: 0.6,
        metalness: 0.04,
        transparent: true,
        opacity: 0.42,
      })
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(0, 0.02, 0);
    this.scene.add(disc);
    this.disc = disc;

    const rim = new THREE.Mesh(
      new THREE.RingGeometry(2.45, 2.72, 72),
      new THREE.MeshBasicMaterial({
        color: 0x7cf0e0,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    rim.rotation.x = -Math.PI / 2;
    rim.position.set(0, 0.035, 0);
    this.scene.add(rim);
    this.rim = rim;

    // 礼物
    this.gifts = new THREE.Group();
    const palette = [0xd8323c, 0x2f7d5c, 0xe7b44a, 0xf3f0e6, 0xb5472f, 0x3f77c4, 0xd77fb0];
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xf6dfa5, roughness: 0.35, metalness: 0.4 });

    // 雪台上的一圈 + 台边零星几个
    const placements = [];
    const inner = 14;
    for (let i = 0; i < inner; i++) {
      const a = (i / inner) * Math.PI * 2 + 0.22;
      placements.push({ a, r: 1.12 + Math.random() * 1.16, s: 0.19 + Math.random() * 0.2, onDisc: true });
    }
    const outer = 3;
    for (let i = 0; i < outer; i++) {
      const a = (i / outer) * Math.PI * 2 + 0.9;
      placements.push({ a, r: 2.42 + Math.random() * 0.18, s: 0.13 + Math.random() * 0.05, onDisc: true });
    }

    placements.forEach((p, i) => {
      const { a, r, s } = p;
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: palette[i % palette.length],
        roughness: 0.42,
        metalness: 0.18,
        emissive: new THREE.Color(palette[i % palette.length]).multiplyScalar(0.2),
      });
      const box = new THREE.Mesh(boxGeo, mat);
      box.scale.set(s, s * (0.6 + Math.random() * 0.42), s);
      g.add(box);

      // 丝带
      const rib1 = new THREE.Mesh(boxGeo, ribbonMat);
      rib1.scale.set(s * 1.02, s * 0.92, s * 0.16);
      g.add(rib1);
      const rib2 = new THREE.Mesh(boxGeo, ribbonMat);
      rib2.scale.set(s * 0.16, s * 0.92, s * 1.02);
      g.add(rib2);

      g.position.set(Math.cos(a) * r, s * 0.52 + (p.onDisc ? 0.03 : 0.0), Math.sin(a) * r);
      g.rotation.y = Math.random() * Math.PI;
      g.userData.base = g.position.clone();
      g.userData.phase = Math.random() * Math.PI * 2;
      g.userData.rot = g.rotation.y;
      this.gifts.add(g);
    });
    this.scene.add(this.gifts);

    // 前景大礼盒：贴着镜头下方，给画面一个「近处」参照（参考站的景深感）
    const fg = [
      { x: 2.95, z: 4.2, s: 0.4, c: 2 },
      { x: -3.95, z: 4.9, s: 0.42, c: 1 },
      { x: 1.05, z: 4.9, s: 0.28, c: 3 },
    ];
    fg.forEach((f) => {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: palette[f.c],
        roughness: 0.42,
        metalness: 0.18,
        emissive: new THREE.Color(palette[f.c]).multiplyScalar(0.22),
      });
      const box = new THREE.Mesh(boxGeo, mat);
      box.scale.set(f.s, f.s * 0.78, f.s);
      g.add(box);
      const rib1 = new THREE.Mesh(boxGeo, ribbonMat);
      rib1.scale.set(f.s * 1.02, f.s * 0.8, f.s * 0.14);
      g.add(rib1);
      const rib2 = new THREE.Mesh(boxGeo, ribbonMat);
      rib2.scale.set(f.s * 0.14, f.s * 0.8, f.s * 1.02);
      g.add(rib2);
      g.position.set(f.x, f.s * 0.39, f.z);
      g.rotation.y = Math.random() * Math.PI;
      g.userData.base = g.position.clone();
      g.userData.phase = Math.random() * Math.PI * 2;
      g.userData.rot = g.rotation.y;
      g.userData.fg = true;
      this.gifts.add(g);
    });
  }

  _makeSnowLayer(count, opts) {
    const { size, opacity, spreadX, topY, zNear, zFar, additive, textureSize } = opts;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spreadX;
      pos[i * 3 + 1] = Math.random() * topY;
      pos[i * 3 + 2] = zNear + Math.random() * (zFar - zNear);
      seed[i] = Math.random();
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));

    const mat = new THREE.PointsMaterial({
      size,
      map: makeSoftDotTexture(textureSize),
      transparent: true,
      opacity,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      color: additive ? 0xdbeeff : 0xf2f8ff,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    return { points, seeds: seed, baseOpacity: opacity, speed: opts.speed, sway: opts.sway, topY, spreadX, zNear, zFar };
  }

  _buildSnow() {
    // 远层细雪：小而密，慢速飘落（约 1100 + 近层 300 ≈ 作者规格的 1400 片）
    this.snowLayerFar = this._makeSnowLayer(LITE ? 520 : 1100, {
      size: 0.04, opacity: 0.52, spreadX: 24, topY: 13, zNear: -6, zFar: 8,
      additive: true, textureSize: 64, speed: 0.85, sway: 0.16,
    });
    // 近层大雪花：少而大，带柔边和视差，是「下雪」最直观的一层
    this.snowLayerNear = this._makeSnowLayer(300, {
      size: 0.125, opacity: 0.5, spreadX: 17, topY: 11, zNear: 1.6, zFar: 7.6,
      additive: false, textureSize: 128, speed: 1.35, sway: 0.36,
    });
    this.snow = this.snowLayerFar.points; // 兼容旧引用
    this.snowSeeds = this.snowLayerFar.seeds;
    this.snowNear = this.snowLayerNear.points;
  }

  // ── 状态设置 ──────────────────────────────────
  setMood(index, immediate = false) {
    this.mood = clamp(index, 0, MOODS.length - 1);
    const m = MOODS[Math.round(this.mood)];
    this._auroraA = m.aurora.map((h) => hexToLinear(h));
    this._auroraB = [this._auroraA[1], this._auroraA[0]];
    if (immediate) {
      this.moodSmooth = this.mood;
      this.bgMaterial.uniforms.uMood.value = this.mood;
    }
  }

  setPointer(nx, ny) {
    this.pointer.set(clamp(nx, -1, 1), clamp(ny, -1, 1));
  }

  setGalaxy(value) {
    this.galaxy = clamp(value);
  }

  /** 音乐频谱能量（0..1）：泛光与树顶光跟着音乐呼吸 */
  setMusicLevel(v) {
    this.musicLevel = clamp(v || 0, 0, 1);
  }

  triggerBurst(strength = 0.45) {
    this.burst = Math.max(this.burst, strength);
  }

  // ── 相机轨道控制 ─────────────────────────────
  setOrbitDelta(dAz, dPol) {
    this.orbit.azT = clamp(this.orbit.azT + dAz, -0.55, 0.55);
    this.orbit.polT = clamp(this.orbit.polT + dPol, -0.24, 0.3);
    this.orbit.vAz = dAz * 4.5;
    this.orbit.vPol = dPol * 3.5;
  }

  beginOrbit() {
    this.orbit.dragging = true;
    this.orbit.vAz = 0;
    this.orbit.vPol = 0;
  }

  endOrbit() {
    this.orbit.dragging = false;
    this.orbit.vAz *= 6;
    this.orbit.vPol *= 4;
  }

  addZoom(delta) {
    this.zoomT = clamp(this.zoomT + delta, 0.78, 1.35);
  }

  setAutoRotate(on) {
    this.autoRotate = !!on;
  }

  resetView() {
    this.orbit.azT = 0;
    this.orbit.polT = 0;
    this.orbit.vAz = 0;
    this.orbit.vPol = 0;
    this.zoomT = 1;
  }

  setSnowDensity(v) {
    const k = clamp(v, 0, 1);
    for (const layer of [this.snowLayerFar, this.snowLayerNear]) {
      if (!layer) continue;
      const n = layer.points.geometry.attributes.position.count;
      layer.points.geometry.setDrawRange(0, Math.round(n * k));
      layer.points.visible = k > 0.02;
    }
  }

  project(vec3) {
    const v = this._pv || (this._pv = new THREE.Vector3());
    v.copy(vec3).project(this.camera);
    return {
      x: (v.x * 0.5 + 0.5) * this.width,
      y: (-v.y * 0.5 + 0.5) * this.height,
      z: v.z,
      visible: v.z > -1 && v.z < 1,
    };
  }

  // ── 每帧 ─────────────────────────────────────
  update(dt, elapsed) {
    this.time = elapsed;
    this.pointerSmooth.x = damp(this.pointerSmooth.x, this.pointer.x, 2.2, dt);
    this.pointerSmooth.y = damp(this.pointerSmooth.y, this.pointer.y, 2.2, dt);

    this.moodSmooth = damp(this.moodSmooth, this.mood, 3.2, dt);
    this.galaxySmooth = damp(this.galaxySmooth, this.galaxy, 14.0, dt);

    const ml = this.musicLevel || 0;
    if (this.bloomPass) this.bloomPass.strength = 0.38 + ml * 0.14;
    if (this.starLight) this.starLight.intensity = 26 + ml * 12;

    this.burst = Math.max(0, this.burst - dt * 1.9);

    const u = this.bgMaterial.uniforms;
    u.uTime.value = elapsed;
    u.uPointer.value.set(this.pointerSmooth.x, this.pointerSmooth.y);
    u.uMood.value = this.moodSmooth;
    u.uGalaxy.value = this.galaxySmooth;

    // 相机轨道：拖动旋转 / 松手惯性 / 滚轮缩放 / 轻微漂浮视差
    const t = elapsed;
    const o = this.orbit;
    if (!o.dragging) {
      o.azT = clamp(o.azT + o.vAz * dt, -0.55, 0.55);
      o.polT = clamp(o.polT + o.vPol * dt, -0.24, 0.3);
      o.vAz = damp(o.vAz, 0, 3.2, dt);
      o.vPol = damp(o.vPol, 0, 3.4, dt);
    }
    if (this.autoRotate) o.azT += dt * 0.05;
    o.az = damp(o.az, o.azT, 5.5, dt);
    o.pol = damp(o.pol, o.polT, 5.5, dt);
    this.zoom = damp(this.zoom, this.zoomT, 5.0, dt);

    const dist = this.baseZ * this.zoom - this.galaxySmooth * 0.55;
    const az = o.az + this.pointerSmooth.x * 0.055 + Math.sin(t * 0.18) * 0.008;
    const pol = o.pol + this.pointerSmooth.y * 0.03 + Math.sin(t * 0.24 + 1.3) * 0.006;
    const cosP = Math.cos(pol);
    const target = this.lookTarget;
    this.camera.position.set(
      target.x + Math.sin(az) * dist * cosP,
      target.y + this.camHeight + Math.sin(pol) * dist,
      target.z + Math.cos(az) * dist * cosP
    );
    this.camera.lookAt(target);

    // 雪花随指针视差
    if (this.snow) this.snow.position.x = this.pointerSmooth.x * 0.22;
    if (this.snowNear) {
      this.snowNear.position.x = this.pointerSmooth.x * 0.5;
      this.snowNear.position.y = -this.pointerSmooth.y * 0.16;
    }

    // 灯光呼吸
    if (this.warmLight) this.warmLight.intensity = 24 + Math.sin(t * 1.7) * 4 + this.galaxySmooth * 6;
    if (this.warmLight2) this.warmLight2.intensity = 12 + Math.sin(t * 2.1 + 1.1) * 3;
    if (this.starLight) this.starLight.intensity = 24 + Math.sin(t * 1.1 + 2.0) * 6;

    if (this.groundGlow) {
      this.groundGlow.material.opacity =
        (0.42 + Math.sin(t * 0.9) * 0.08) * Math.max(0, 1 - this.galaxySmooth * 1.5);
      this.groundGlow.visible = this.galaxySmooth < 0.66;
    }
    // 地面在散作星河时隐去
    if (this.snowPatch) this.snowPatch.material.opacity = 0.9 * (1 - this.galaxySmooth * 0.92);
    if (this.disc) this.disc.material.opacity = 0.42 * (1 - this.galaxySmooth * 0.95);
    if (this.rim) this.rim.material.opacity = 0.22 * (1 - this.galaxySmooth);

    // 礼物盒随星河升起、缓慢打转
    if (this.gifts) {
      const gs = this.galaxySmooth;
      for (const g of this.gifts.children) {
        const d = g.userData;
        if (d.fg) {
          // 前景大礼盒在星河时退场，避免被放大后顶到镜头前
          g.visible = gs < 0.32;
          continue;
        }
        g.position.set(
          d.base.x * (1 + gs * 0.22),
          d.base.y + gs * (1.25 + 0.5 * Math.sin(t * 0.62 + d.phase)),
          d.base.z * (1 + gs * 0.22)
        );
        g.rotation.y = d.rot + gs * (t * 0.35 + d.phase);
        g.rotation.x = gs * Math.sin(t * 0.4 + d.phase) * 0.4;
      }
    }

    // 落雪（远层细雪 + 近层大雪花，两层视差）
    const animSnow = (layer, parallax) => {
      if (!layer) return;
      const pts = layer.points;
      const arr = pts.geometry.attributes.position.array;
      const seeds = layer.seeds;
      const n = arr.length / 3;
      for (let i = 0; i < n; i++) {
        const s = seeds[i];
        arr[i * 3 + 1] -= (0.16 + s * 0.5) * layer.speed * dt;
        arr[i * 3] += Math.sin(t * 0.55 + s * 9.0) * dt * layer.sway;
        if (arr[i * 3 + 1] < -0.2) {
          arr[i * 3 + 1] = layer.topY;
          arr[i * 3] = (Math.random() - 0.5) * layer.spreadX;
          arr[i * 3 + 2] = layer.zNear + Math.random() * (layer.zFar - layer.zNear);
        }
      }
      pts.geometry.attributes.position.needsUpdate = true;
      pts.material.opacity = layer.baseOpacity * (1 - this.galaxySmooth * parallax);
    };
    animSnow(this.snowLayerFar, 0.2);
    animSnow(this.snowLayerNear, 0.35);
  }

  render() {
    this.composer.render();
  }

  resize(width = window.innerWidth, height = window.innerHeight) {
    this.width = width;
    this.height = height;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(width, height, false);
    this.composer.setPixelRatio(this.dpr);
    this.composer.setSize(width, height);
    const aspect = width / height;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    // 竖屏（手机）相机后退让树完整入画；超宽屏稍微靠近，避免树在巨大留白里显小
    const portraitK = aspect < 1 ? 1 + (1 - aspect) * 0.64 : 1;
    const wideK = aspect > 1.95 ? 1 - Math.min(0.16, (aspect - 1.95) * 0.28) : 1;
    this.baseZ = CONFIG.camera.position[2] * portraitK * wideK;
    if (this.moon) {
      // 月亮固定在天空右上（竖屏时收进画面）
      this.moon.position.set(aspect < 1 ? 3.4 : 9.6, aspect < 1 ? 6.6 : 7.0, -BG_DISTANCE + 1.4);
    }
    this.bgMaterial.uniforms.uResolution.value.set(width * this.dpr, height * this.dpr);
    this._layoutBackground();
  }

  dispose() {
    this.composer.dispose?.();
    this.renderer.dispose();
  }
}
