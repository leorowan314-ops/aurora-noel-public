// ============================================================
// 圣诞树：粒子树体 + 金色灯串 + 彩球 + 树顶星
// ============================================================
import * as THREE from "three";
import { CONFIG } from "./config.js";
import { TREE_VERT, TREE_FRAG, ORNAMENT_VERT, ORNAMENT_FRAG } from "./shaders.js";
import { hslToLinear, rand, randn, makeStarTexture, makeGlowTexture, clamp } from "./utils.js";

export const TREE_METRICS = {
  baseY: 0.3,
  topY: 4.72,
  radius: CONFIG.tree.radius,
  height: 4.42,
};

const TAU = Math.PI * 2;

export class ChristmasTree {
  constructor(rig) {
    this.rig = rig;
    this.group = new THREE.Group();
    this.rig.scene.add(this.group);

    this.burstValue = 0;
    this.galaxyRotation = 0;
    this.handStrength = 0;
    this.handPos = new THREE.Vector3(0, 1.9, 0);
    this.musicLevel = 0;

    this._buildBody();
    this._buildFoliage();
    this._buildTrunk();
    this._buildInnerGlow();
    this._buildOrnaments();
    this._buildStar();
  }

  // ── 树体：分层实心锥（挡住背景强光，让树有体积） ──
  _buildBody() {
    const { baseY, radius, height } = TREE_METRICS;
    const ROWS = 80;
    const SEG = 72;
    const TIERS = 8;
    const positions = [];
    const colors = [];
    const indices = [];

    const vertAt = (row, seg) => {
      const t = row / ROWS;
      const tier = (t * TIERS) % 1; // 0 = 层底
      const skirt = 1 + 0.115 * Math.pow(1 - tier, 2.4); // 每层下缘外扩
      const taper = Math.pow(1 - t, 1.04);
      let r = radius * taper * skirt;
      // 底部微微收成树裙
      if (t < 0.045) r *= 0.86 + 0.14 * (t / 0.045);
      const ang = (seg / SEG) * TAU;
      const wobble = 1 + 0.022 * Math.sin(ang * 5 + t * 18);
      const y = baseY + t * height;
      return [Math.cos(ang) * r * wobble, y, Math.sin(ang) * r * wobble, t, tier];
    };

    const pushVertex = (row, seg) => {
      const [x, y, z, t, tier] = vertAt(row, seg);
      positions.push(x, y, z);
      // 深绿渐变 + 层缘积雪
      const snowy = Math.pow(1 - tier, 26) * 0.85 + Math.pow(1 - tier, 5) * 0.06;
      const l = 0.085 + t * 0.055;
      const base = hslToLinear(0.335 + Math.random() * 0.045, 0.55 + Math.random() * 0.12, l);
      const snow = [0.72, 0.83, 0.8];
      const k = Math.random() * 0.25;
      colors.push(
        base[0] * (1 - snowy) + snow[0] * snowy * (0.35 + k),
        base[1] * (1 - snowy) + snow[1] * snowy * (0.35 + k),
        base[2] * (1 - snowy) + snow[2] * snowy * (0.35 + k)
      );
    };

    for (let row = 0; row <= ROWS; row++) {
      for (let seg = 0; seg < SEG; seg++) pushVertex(row, seg);
    }
    for (let row = 0; row < ROWS; row++) {
      for (let seg = 0; seg < SEG; seg++) {
        const a = row * SEG + seg;
        const b = row * SEG + ((seg + 1) % SEG);
        const c = (row + 1) * SEG + ((seg + 1) % SEG);
        const d = (row + 1) * SEG + seg;
        indices.push(a, b, c, a, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.88,
      metalness: 0.02,
      emissive: new THREE.Color(0x02120b),
      transparent: true,
      opacity: 1,
    });
    const body = new THREE.Mesh(geo, mat);
    body.position.set(0, 0, 0);
    body.renderOrder = 0;
    this.group.add(body);
    this.body = body;
  }

  // ── 树干 ────────────────────────────────────
  _buildTrunk() {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x2a1a12,
      roughness: 0.92,
      metalness: 0.0,
      emissive: new THREE.Color(0x160c06),
      transparent: true,
    });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 0.55, 10), mat);
    trunk.position.set(0, TREE_METRICS.baseY + 0.12, 0);
    this.group.add(trunk);
    this.trunk = trunk;
  }

  // ── 树心暖光 ─────────────────────────────────
  _buildInnerGlow() {
    const tex = makeGlowTexture(256, "rgba(255,206,120,");
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: tex,
        color: 0xffca7a,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    glow.position.set(0, TREE_METRICS.baseY + TREE_METRICS.height * 0.44, 0.2);
    glow.scale.set(3.4, 3.1, 1);
    this.group.add(glow);
    this.innerGlow = glow;
  }

  // ── 树体 + 灯串 ──────────────────────────────
  _buildFoliage() {
    const { baseY, topY, radius, height } = TREE_METRICS;
    const P = CONFIG.tree.particles;
    const G = CONFIG.tree.garland;
    const total = P + G;

    const posA = new Float32Array(total * 3);
    const posB = new Float32Array(total * 3);
    const colA = new Float32Array(total * 3);
    const colB = new Float32Array(total * 3);
    const aSize = new Float32Array(total);
    const aPhase = new Float32Array(total);
    const aSeed = new Float32Array(total);

    const galaxyColors = () => {
      const r = Math.random();
      if (r < 0.1) {
        // 暖金
        return hslToLinear(0.10 + Math.random() * 0.04, 0.85, 0.7).map((v) => v * (1.1 + Math.random() * 0.9));
      }
      if (r < 0.16) {
        // 粉紫
        return hslToLinear(0.9 + Math.random() * 0.05, 0.7, 0.66).map((v) => v * (1.0 + Math.random() * 0.6));
      }
      // 冰蓝 / 青 / 白
      const h = 0.5 + Math.random() * 0.13;
      const s = 0.42 + Math.random() * 0.58;
      const l = 0.45 + Math.random() * 0.4;
      return hslToLinear(h, s, l).map((v) => v * (0.75 + Math.random() * 0.85));
    };

    const galaxyPos = (out, i) => {
      const halo = Math.random() < 0.18;
      if (halo) {
        const ang = Math.random() * TAU;
        const el = Math.acos(rand(-1, 1));
        const rad = rand(2.6, 7.6);
        const x = Math.sin(el) * Math.cos(ang) * rad;
        const y = Math.cos(el) * rad * 0.55 + CONFIG.galaxy.centerY;
        const z = Math.sin(el) * Math.sin(ang) * rad * 0.5;
        out[i * 3] = x;
        out[i * 3 + 1] = y;
        out[i * 3 + 2] = z;
        return;
      }
      const arm = (Math.random() * 3) | 0;
      const gRad = 0.7 + Math.pow(Math.random(), 0.62) * 6.6;
      const ang = Math.random() * TAU + arm * (TAU / 3) + gRad * 0.52;
      const ellipse = 1.0 + randn() * 0.12;
      out[i * 3] = Math.cos(ang) * gRad * 1.18 * ellipse;
      out[i * 3 + 1] = CONFIG.galaxy.centerY + Math.sin(ang) * gRad * 0.5 * ellipse + randn() * 0.34;
      out[i * 3 + 2] = Math.sin(ang) * gRad * 0.22 + randn() * 0.9;
    };

    // ── 松枝粒子 ─────────────────────────────
    const SPOKES = 15;
    const TIERS = 7;
    for (let i = 0; i < P; i++) {
      const tierBranch = Math.random() < 0.62;
      let x, y, z;

      if (tierBranch) {
        // 沿“枝层”铺开：每一层像一个圆锥裙边，形成层层叠叠的轮廓
        const ti = Math.floor(Math.pow(Math.random(), 1.5) * TIERS);
        const tt = (ti + Math.random()) / TIERS;
        const yBase = baseY + tt * height;
        const rmax = radius * (1 - tt) * 1.02;
        const branchR = 0.12 + Math.pow(Math.random(), 0.62) * rmax;
        const spoke = Math.round(Math.random() * SPOKES);
        const ang = (spoke / SPOKES) * TAU + randn() * 0.075;
        const droop = Math.pow(branchR / Math.max(0.001, rmax), 2.0) * 0.16;
        x = Math.cos(ang) * branchR;
        z = Math.sin(ang) * branchR;
        y = yBase - droop + randn() * 0.03;

        const c = Math.random();
        let col;
        const atTip = branchR > rmax * 0.78;
        if (c < 0.045) {
          col = hslToLinear(0.11, 0.92, 0.74); // 金色点缀
        } else if (c < 0.2) {
          col = hslToLinear(0.53, 0.16, 0.93); // 雪白（枝头积雪）
        } else if (c < 0.235) {
          col = hslToLinear(0.03, 0.84, 0.6); // 红
        } else {
          const h = 0.315 + Math.random() * 0.1;
          const l = atTip ? 0.3 + Math.random() * 0.22 : 0.17 + Math.random() * 0.18;
          col = hslToLinear(h, 0.68 + Math.random() * 0.3, l);
        }
        const topDim = 1 - 0.5 * Math.pow(tt, 2.6);
        const boost = (0.85 + Math.random() * 0.8) * topDim;
        colA[i * 3] = col[0] * boost;
        colA[i * 3 + 1] = col[1] * boost;
        colA[i * 3 + 2] = col[2] * boost;
        aSize[i] = 0.018 + Math.pow(Math.random(), 1.8) * 0.034;
      } else {
        // 填充内部：让树看起来有体积，而不是空壳
        const u = Math.random();
        const t = 1 - Math.sqrt(1 - u);
        y = baseY + t * height;
        const tiers = 1.0 + 0.07 * Math.sin(t * Math.PI * 9.0 + 1.2);
        const shell = 0.42 + Math.pow(Math.random(), 0.7) * 0.6;
        const rr = radius * (1 - t) * tiers * shell;
        const ang = Math.random() * TAU;
        x = Math.cos(ang) * rr;
        z = Math.sin(ang) * rr;
        y = y - Math.pow(shell, 2) * 0.1 + randn() * 0.03;

        const h = 0.31 + Math.random() * 0.1;
        const col = hslToLinear(h, 0.72 + Math.random() * 0.24, 0.13 + Math.random() * 0.2);
        const boost = 0.7 + Math.random() * 0.7;
        colA[i * 3] = col[0] * boost;
        colA[i * 3 + 1] = col[1] * boost;
        colA[i * 3 + 2] = col[2] * boost;
        aSize[i] = 0.012 + Math.pow(Math.random(), 2.2) * 0.022;
      }

      posA[i * 3] = x;
      posA[i * 3 + 1] = y;
      posA[i * 3 + 2] = z;

      aPhase[i] = Math.random();
      aSeed[i] = Math.random();

      galaxyPos(posB, i);
      const gc = galaxyColors();
      colB[i * 3] = gc[0];
      colB[i * 3 + 1] = gc[1];
      colB[i * 3 + 2] = gc[2];
    }

    // ── 金色灯串（螺旋） ──────────────────────
    for (let k = 0; k < G; k++) {
      const i = P + k;
      const t = k / G;
      const y = baseY + t * height * 0.985 + Math.sin(t * TAU * 22) * 0.02;
      const tiers = 1.0 + 0.085 * Math.sin(t * Math.PI * 8.0 + 1.2);
      const rr = radius * (1 - t) * tiers * 1.035;
      const ang = t * TAU * 7.5 + Math.sin(t * 9.0) * 0.16;

      posA[i * 3] = Math.cos(ang) * rr;
      posA[i * 3 + 1] = y;
      posA[i * 3 + 2] = Math.sin(ang) * rr;

      const gold = hslToLinear(0.105 + Math.random() * 0.02, 0.92, 0.62 + Math.random() * 0.2);
      const boost = 0.85 + Math.random() * 0.75;
      colA[i * 3] = gold[0] * boost;
      colA[i * 3 + 1] = gold[1] * boost;
      colA[i * 3 + 2] = gold[2] * boost;

      aSize[i] = 0.016 + Math.random() * 0.03;
      aPhase[i] = Math.random();
      aSeed[i] = Math.random();

      galaxyPos(posB, i);
      const gc = Math.random() < 0.55 ? hslToLinear(0.11, 0.9, 0.7) : galaxyColors();
      colB[i * 3] = gc[0] * 1.2;
      colB[i * 3 + 1] = gc[1] * 1.2;
      colB[i * 3 + 2] = gc[2] * 1.2;
    }

    this.foliageCount = total;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(posA.slice(), 3));
    geo.setAttribute("aPosA", new THREE.BufferAttribute(posA, 3));
    geo.setAttribute("aPosB", new THREE.BufferAttribute(posB, 3));
    geo.setAttribute("aColorA", new THREE.BufferAttribute(colA, 3));
    geo.setAttribute("aColorB", new THREE.BufferAttribute(colB, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(aSize, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(aPhase, 1));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(aSeed, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2.0, 0), 9);

    this.foliageUniforms = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: { value: this.rig.dpr || 1 },
      uViewportScale: { value: 800 },
      uGalaxyRotation: { value: 0 },
      uBurst: { value: 0 },
      uSizeScale: { value: 1 },
      uHand: { value: new THREE.Vector3(0, 1.9, 0) },
      uHandStrength: { value: 0 },
      uHandRadius: { value: 1.35 },
    };

    this.foliage = new THREE.Points(
      geo,
      new THREE.ShaderMaterial({
        vertexShader: TREE_VERT,
        fragmentShader: TREE_FRAG,
        uniforms: this.foliageUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    this.foliage.frustumCulled = false;
    this.foliage.renderOrder = 2;
    this.group.add(this.foliage);
  }

  // ── 彩球 ────────────────────────────────────
  _buildOrnaments() {
    const { baseY, radius, height } = TREE_METRICS;
    const count = CONFIG.tree.ornaments;
    const posA = new Float32Array(count * 3);
    const posB = new Float32Array(count * 3);
    const colA = new Float32Array(count * 3);
    const colB = new Float32Array(count * 3);
    const aSize = new Float32Array(count);
    const aPhase = new Float32Array(count);
    const aSeed = new Float32Array(count);

    const palette = [
      hslToLinear(0.995, 0.85, 0.55),
      hslToLinear(0.12, 0.9, 0.62),
      hslToLinear(0.5, 0.55, 0.9),
      hslToLinear(0.78, 0.7, 0.62),
      hslToLinear(0.35, 0.6, 0.62),
    ];

    for (let i = 0; i < count; i++) {
      const t = Math.pow(Math.random(), 0.8);
      const y = baseY + 0.25 + t * (height - 0.45);
      const tiers = 1.0 + 0.085 * Math.sin(t * Math.PI * 8.0 + 1.2);
      const rr = radius * (1 - t) * tiers * (0.95 + Math.random() * 0.12);
      const ang = Math.random() * TAU;

      posA[i * 3] = Math.cos(ang) * rr;
      posA[i * 3 + 1] = y;
      posA[i * 3 + 2] = Math.sin(ang) * rr;

      const col = palette[i % palette.length];
      const boost = 1.1 + Math.random() * 0.9;
      colA[i * 3] = col[0] * boost;
      colA[i * 3 + 1] = col[1] * boost;
      colA[i * 3 + 2] = col[2] * boost;

      aSize[i] = 0.055 + Math.random() * 0.075;
      aPhase[i] = Math.random();
      aSeed[i] = Math.random();

      const gAng = Math.random() * TAU;
      const gRad = 1.0 + Math.random() * 6.2;
      posB[i * 3] = Math.cos(gAng) * gRad * 1.12;
      posB[i * 3 + 1] = CONFIG.galaxy.centerY + Math.sin(gAng) * gRad * 0.5 + randn() * 0.4;
      posB[i * 3 + 2] = Math.sin(gAng) * gRad * 0.3 + randn() * 0.8;

      const gc = Math.random() < 0.5 ? palette[(i + 2) % palette.length] : hslToLinear(0.55, 0.5, 0.85);
      colB[i * 3] = gc[0] * 1.8;
      colB[i * 3 + 1] = gc[1] * 1.8;
      colB[i * 3 + 2] = gc[2] * 1.8;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(posA.slice(), 3));
    geo.setAttribute("aPosA", new THREE.BufferAttribute(posA, 3));
    geo.setAttribute("aPosB", new THREE.BufferAttribute(posB, 3));
    geo.setAttribute("aColorA", new THREE.BufferAttribute(colA, 3));
    geo.setAttribute("aColorB", new THREE.BufferAttribute(colB, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(aSize, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(aPhase, 1));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(aSeed, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2.0, 0), 9);

    this.ornamentUniforms = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: { value: this.rig.dpr || 1 },
      uViewportScale: { value: 800 },
      uGalaxyRotation: { value: 0 },
      uBurst: { value: 0 },
      uHand: { value: new THREE.Vector3(0, 1.9, 0) },
      uHandStrength: { value: 0 },
      uHandRadius: { value: 1.25 },
    };

    this.ornaments = new THREE.Points(
      geo,
      new THREE.ShaderMaterial({
        vertexShader: ORNAMENT_VERT,
        fragmentShader: ORNAMENT_FRAG,
        uniforms: this.ornamentUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    this.ornaments.frustumCulled = false;
    this.ornaments.renderOrder = 3;
    this.group.add(this.ornaments);
  }

  _buildStar() {
    const tex = makeStarTexture(512);
    this.starMaterial = new THREE.SpriteMaterial({
      map: tex,
      color: 0xfff0c8,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.95,
    });
    this.star = new THREE.Sprite(this.starMaterial);
    this.star.position.set(0, CONFIG.tree.starY, 0.05);
    this.star.scale.setScalar(0.95);
    this.star.renderOrder = 4;
    this.group.add(this.star);

    // 星星外层柔光
    this.starHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: tex,
        color: 0xffd27a,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.22,
      })
    );
    this.starHalo.position.copy(this.star.position);
    this.starHalo.scale.setScalar(1.45);
    this.starHalo.renderOrder = 1;
    this.group.add(this.starHalo);
  }

  // ── 交互接口 ────────────────────────────────
  setHand(pos, strength) {
    if (pos) this.handPos.copy(pos);
    this.handStrength = clamp(strength);
  }

  burst(strength = 0.5) {
    this.burstValue = Math.max(this.burstValue, strength);
  }

  /** 音乐频谱能量（0..1）：树顶星亮度与粒子呼吸跟着音乐走 */
  setMusicLevel(v) {
    this.musicLevel = clamp(v || 0, 0, 1);
  }

  update(dt, elapsed) {
    const rig = this.rig;
    const progress = rig.galaxySmooth;
    this.burstValue = Math.max(0, this.burstValue - dt * 1.6);
    this.galaxyRotation += dt * (0.10 + 0.22 * progress);
    const ml = this.musicLevel || 0;

    const viewportScale =
      (rig.height / 2) / Math.tan((rig.camera.fov * Math.PI) / 360);

    const setUniforms = (u) => {
      u.uTime.value = elapsed;
      u.uProgress.value = progress;
      u.uPixelRatio.value = rig.dpr;
      u.uViewportScale.value = viewportScale;
      u.uGalaxyRotation.value = this.galaxyRotation;
      u.uBurst.value = this.burstValue;
      u.uHand.value.copy(this.handPos);
      u.uHandStrength.value = this.handStrength;
    };
    setUniforms(this.foliageUniforms);
    setUniforms(this.ornamentUniforms);

    this.foliageUniforms.uSizeScale.value =
      1 + progress * 0.18 + this.burstValue * 0.35 + ml * 0.22;

    // 星星脉动（音乐越强，星星越亮越跳）
    const pulse =
      1 + Math.sin(elapsed * 1.6) * 0.055 + Math.sin(elapsed * 4.3) * 0.02 + ml * 0.07;
    const starScale = (0.95 + progress * 0.3) * pulse;
    this.star.scale.setScalar(starScale);
    this.starHalo.scale.setScalar(starScale * 1.8);
    this.starMaterial.opacity = 0.85 + Math.sin(elapsed * 2.1) * 0.1 + ml * 0.15;
    this.star.position.y = CONFIG.tree.starY + Math.sin(elapsed * 0.8) * 0.02;

    // 树心暖光呼吸，散作星河时收敛
    if (this.innerGlow) {
      this.innerGlow.material.opacity =
        (0.1 + Math.sin(elapsed * 1.25) * 0.03 + ml * 0.05) * Math.max(0, 1 - progress * 1.6);
      this.innerGlow.visible = progress < 0.62;
    }
    // 树干随散作星河淡出
    if (this.trunk) this.trunk.material.opacity = 1 - progress;
    // 树体随散作星河淡出
    if (this.body) {
      this.body.material.opacity = Math.max(0, 1 - progress * 1.35);
      this.body.visible = progress < 0.985;
    }

    // 星河状态下星星淡出
    this.starMaterial.opacity *= 1 - progress * 0.55;
    this.starHalo.material.opacity = 0.22 * (1 - progress * 0.6);
  }
}
