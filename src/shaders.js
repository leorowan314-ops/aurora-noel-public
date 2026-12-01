// ============================================================
// GLSL 着色器：极光夜空 / 粒子圣诞树 / 彩球光点
// ============================================================

export const BACKGROUND_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const BACKGROUND_FRAG = /* glsl */ `
precision highp float;

uniform vec2  uResolution;
uniform float uTime;
uniform vec2  uPointer;
uniform float uMood;    // 0 极光 / 1 雪夜 / 2 暖星
uniform float uGalaxy;  // 0..1 爆散程度
varying vec2  vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

vec3 auroraA() {
  if (uMood < 0.5) return vec3(0.13, 0.98, 0.82);
  if (uMood < 1.5) return vec3(0.62, 0.46, 1.00);
  return vec3(1.00, 0.80, 0.42);
}
vec3 auroraB() {
  if (uMood < 0.5) return vec3(0.14, 0.42, 1.00);
  if (uMood < 1.5) return vec3(1.00, 0.30, 0.58);
  return vec3(1.00, 0.54, 0.22);
}

// 一条极光飘带
float auroraBand(float x, float y, float seed, float speed, float freq, out float curtain) {
  float center = 0.585
    + 0.105 * sin(x * freq * 3.0 + seed + uTime * speed * 0.55)
    + 0.058 * sin(x * freq * 7.3 - uTime * speed * 0.85 + seed * 2.3)
    + 0.024 * sin(x * freq * 17.0 + uTime * speed * 1.25 + seed * 4.1);
  float d = y - center;
  float body = exp(-d * d * 110.0);
  float core = exp(-d * d * 900.0);
  curtain = fbm(vec2(x * 7.0 + seed * 3.0 - uTime * 0.10, y * 2.6 - uTime * 0.04));
  float streak = smoothstep(0.22, 0.78, curtain);
  // 大尺度明暗：让飘带时断时续，而不是一整条均匀亮带
  float region = smoothstep(0.05, 0.74, fbm(vec2(x * 2.1 + seed * 5.0, seed * 3.7 + uTime * 0.03)));
  float vertical = 0.62 + 0.52 * vnoise(vec2(x * 130.0 + seed, y * 6.0 + uTime * 0.15));
  float mask = smoothstep(0.30, 0.50, y) * smoothstep(1.02, 0.72, y);
  return (body * 0.52 + core * 1.05) * (0.26 + 1.15 * streak) * vertical * region * mask;
}

// 雪山山脊（尖峰）
float ridge(float x, float seed) {
  float h = 0.0;
  h += 0.10 * pow(abs(sin(x * 2.35 + seed * 1.7)), 1.5);
  h += 0.062 * pow(abs(sin(x * 4.95 + seed * 3.1)), 1.7);
  h += 0.030 * pow(abs(sin(x * 10.3 + seed * 5.7)), 1.9);
  h += 0.040 * (vnoise(vec2(x * 4.2 + seed * 2.0, seed * 3.0)) - 0.5);
  h += 0.022 * (vnoise(vec2(x * 13.0 + seed, seed * 7.0)) - 0.5);
  return h - 0.09;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 col = vec3(0.0);

  // 视差
  float px = uPointer.x * 0.012;
  float py = uPointer.y * 0.008;
  vec2 p = vec2(uv.x + px, uv.y + py);

  // ── 夜空底色 ────────────────────────────────
  vec3 skyTop = uMood < 0.5 ? vec3(0.004, 0.010, 0.030)
             : uMood < 1.5 ? vec3(0.012, 0.006, 0.034)
             : vec3(0.016, 0.010, 0.022);
  vec3 skyHor = uMood < 0.5 ? vec3(0.028, 0.072, 0.145)
             : uMood < 1.5 ? vec3(0.105, 0.055, 0.175)
             : vec3(0.155, 0.090, 0.048);
  col = mix(skyHor, skyTop, smoothstep(0.10, 0.92, uv.y));

  // 地平线余光
  float haze = exp(-pow((uv.y - 0.30) * 4.6, 2.0));
  col += mix(auroraA(), auroraB(), 0.42) * haze * 0.03;
  col += vec3(0.06, 0.14, 0.24) * haze * 0.07;

  // ── 极光 ──────────────────────────────────
  float curtainA, curtainB, curtainC;
  float a1 = auroraBand(p.x, p.y - 0.105, 1.0, 0.55, 1.0, curtainA);
  float a2 = auroraBand(p.x * 0.92 + 0.22, p.y - 0.015, 4.7, 0.34, 1.45, curtainB);
  float a3 = auroraBand(p.x * 1.15 - 0.10, p.y - 0.175, 9.3, 0.22, 0.72, curtainC);

  vec3 cA = mix(auroraA(), auroraB(), smoothstep(0.15, 0.95, curtainA));
  vec3 cB = mix(auroraB(), auroraA(), smoothstep(0.10, 0.90, curtainB));
  vec3 cC = mix(auroraA(), auroraB(), smoothstep(0.30, 0.85, curtainC));

  col += cA * a1 * (0.95 + 0.14 * uGalaxy);
  col += cB * a2 * 0.62;
  col += cC * a3 * 0.34;
  // 柔和极光雾气
  col += mix(cA, cB, 0.5) * exp(-pow((uv.y - 0.60) * 3.2, 2.0)) * 0.03;

  // ── 星空 ──────────────────────────────────
  vec2 starUv = uv * vec2(uResolution.x / uResolution.y, 1.0) * 190.0;
  vec2 cell = floor(starUv);
  vec2 f = fract(starUv) - 0.5;
  float rnd = hash21(cell);
  float star = smoothstep(0.075, 0.0, length(f)) * step(0.982, rnd);
  float twinkle = 0.30 + 0.70 * pow(0.5 + 0.5 * sin(uTime * 1.6 + rnd * 62.0), 3.0);
  star *= twinkle * smoothstep(0.26, 0.42, uv.y);
  col += vec3(0.70, 0.84, 1.00) * star * 1.5;

  // 亮星（带光晕）
  vec2 bigUv = uv * vec2(uResolution.x / uResolution.y, 1.0) * 26.0;
  vec2 bigCell = floor(bigUv);
  vec2 bigF = fract(bigUv) - 0.5;
  float bigRnd = hash21(bigCell + 17.0);
  float big = smoothstep(0.16, 0.0, length(bigF)) * step(0.90, bigRnd);
  big *= (0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * 1.1 + bigRnd * 40.0), 2.0)) * smoothstep(0.30, 0.55, uv.y);
  col += vec3(0.82, 0.90, 1.00) * big * 1.1;

  // ── 雪山（远景 → 近景） ─────────────────────
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float parallax = px * (0.5 + fi * 0.55);
    float base = 0.315 - fi * 0.055;
    float h = ridge(uv.x * 1.05 + fi * 11.0 + parallax, 3.0 + fi * 7.0) * 1.35;
    float mh = base + h - (0.055 * (1.0 - fi * 0.25));
    float mask = smoothstep(mh + 0.0025, mh - 0.0025, uv.y);

    vec3 mcol = mix(vec3(0.050, 0.088, 0.160), vec3(0.020, 0.038, 0.078), fi * 0.5);
    mcol = mix(mcol, vec3(0.085, 0.070, 0.100), uMood * 0.22);
    col = mix(col, mcol, mask);

    // 山脊积雪
    float rim = smoothstep(mh - 0.014, mh, uv.y) * mask;
    col += vec3(0.40, 0.60, 0.86) * rim * (0.46 - fi * 0.09);

    // 山体雪面噪声
    float snowPatch = smoothstep(0.55, 0.78, vnoise(vec2(uv.x * 26.0 + fi * 7.0, uv.y * 40.0))) * mask * 0.06;
    col += vec3(0.35, 0.55, 0.75) * snowPatch;
  }

  // ── 雪地与光池 ──────────────────────────────
  float gy = smoothstep(0.175, 0.085, uv.y);
  vec3 gcol = mix(vec3(0.020, 0.040, 0.072), vec3(0.095, 0.150, 0.235), smoothstep(0.0, 0.17, uv.y));
  float pool = exp(-pow((uv.x - 0.5) * 4.2, 2.0)) * exp(-pow((uv.y - 0.035) * 10.0, 2.0));
  gcol += auroraA() * pool * 0.34;
  gcol += vec3(0.10, 0.22, 0.32) * smoothstep(0.02, 0.16, uv.y) * 0.2;
  col = mix(col, gcol, gy * 0.94);

  // 雪地碎光
  vec2 glintUv = uv * vec2(uResolution.x / uResolution.y, 1.0) * 130.0;
  vec2 gc = floor(glintUv);
  vec2 gf = fract(glintUv) - 0.5;
  float grnd = hash21(gc + 5.0);
  float glint = smoothstep(0.09, 0.0, length(gf)) * step(0.975, grnd) * gy;
  glint *= 0.4 + 0.6 * pow(0.5 + 0.5 * sin(uTime * 2.0 + grnd * 70.0), 2.0);
  col += vec3(0.55, 0.78, 0.95) * glint * 1.1;

  // ── 星河状态：背景整体微微发亮 ────────────────
  col += vec3(0.06, 0.12, 0.24) * uGalaxy * 0.045 * smoothstep(0.78, 0.10, abs(uv.y - 0.52));

  // ── 暗角 / 颗粒 ────────────────────────────
  vec2 q = (uv - 0.5) * vec2(1.18, 1.02);
  col *= mix(0.46, 1.0, smoothstep(0.85, 0.28, length(q)));
  col += (hash21(gl_FragCoord.xy + fract(uTime) * 37.0) - 0.5) * 0.016;

  gl_FragColor = vec4(col, 1.0);
}
`;

// ============================================================
// 粒子树 / 星河
// ============================================================

export const TREE_VERT = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uProgress;
uniform float uPixelRatio;
uniform float uViewportScale;
uniform float uGalaxyRotation;
uniform float uBurst;
uniform float uSizeScale;
uniform vec3  uHand;
uniform float uHandStrength;
uniform float uHandRadius;

attribute vec3  aPosA;
attribute vec3  aPosB;
attribute vec3  aColorA;
attribute vec3  aColorB;
attribute float aSize;
attribute float aPhase;
attribute float aSeed;

varying vec3  vColor;
varying float vAlpha;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  float p = clamp(uProgress, -0.15, 1.18);
  float ease = smoothstep(0.0, 1.0, clamp(p, 0.0, 1.0));

  // ── 树的静止呼吸 ──────────────────────────────
  vec3 treePos = aPosA;
  treePos.xz = rot2(sin(uTime * 0.16 + aPhase * 0.22) * 0.018) * treePos.xz;
  treePos += vec3(
    sin(uTime * 0.70 + aPhase * 1.0) * 0.012,
    sin(uTime * 0.55 + aPhase * 1.7) * 0.016,
    cos(uTime * 0.80 + aPhase * 1.1) * 0.012
  );

  // ── 星河中的位置 ──────────────────────────────
  vec3 galPos = aPosB;
  float radius = length(galPos.xz);
  float swirl = uGalaxyRotation * (0.50 + radius * 0.11);
  galPos.xz = rot2(swirl) * galPos.xz;
  galPos.y += sin(uTime * 0.45 + aPhase * 2.0) * 0.14;

  vec3 pos = mix(treePos, galPos, ease);

  // ── 手部推开 & 绕流 ───────────────────────────
  vec3 d = pos - uHand;
  float dist = length(d);
  float infl = exp(-dist * dist / (2.0 * uHandRadius * uHandRadius)) * uHandStrength * (0.22 + 0.78 * ease);
  vec3 dir = normalize(d + vec3(0.0001));
  pos += dir * infl * 1.55;
  vec3 tangent = normalize(cross(dir, vec3(0.0, 1.0, 0.0)) + vec3(0.0001));
  pos += tangent * infl * 1.15 * (0.35 + 0.65 * sin(uTime * 2.2 + aPhase * 6.283));

  // ── 爆散脉冲 ─────────────────────────────────
  vec3 center = vec3(0.0, 1.9, 0.0);
  pos += normalize(pos - center + vec3(0.0001)) * uBurst * (0.30 + aSeed * 1.0);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float size = aSize * uSizeScale * (1.0 + ease * 0.28 + infl * 0.45);
  gl_PointSize = size * uPixelRatio * (uViewportScale / max(1.0, -mv.z));
  gl_PointSize = clamp(gl_PointSize, 1.0, 64.0);

  float twinkle = 0.70 + 0.30 * sin(uTime * (1.1 + aSeed * 2.3) + aPhase * 6.283);
  vec3 col = mix(aColorA, aColorB, ease) * mix(1.0, 0.82, ease);
  col *= 0.78 + 0.62 * twinkle + infl * 0.9;

  vColor = col;
  vAlpha = (0.50 + 0.50 * twinkle) * (0.85 + 0.15 * ease);
}
`;

export const TREE_FRAG = /* glsl */ `
precision highp float;
varying vec3  vColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float halo = smoothstep(0.5, 0.0, r);
  float core = smoothstep(0.16, 0.0, r);
  float a = pow(halo, 1.7);
  vec3 col = vColor * (0.55 + 1.45 * core);
  gl_FragColor = vec4(col * vAlpha, a * vAlpha);
}
`;

export const ORNAMENT_VERT = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uProgress;
uniform float uPixelRatio;
uniform float uViewportScale;
uniform float uGalaxyRotation;
uniform float uBurst;
uniform vec3  uHand;
uniform float uHandStrength;
uniform float uHandRadius;

attribute vec3  aPosA;
attribute vec3  aPosB;
attribute vec3  aColorA;
attribute vec3  aColorB;
attribute float aSize;
attribute float aPhase;
attribute float aSeed;

varying vec3  vColor;
varying float vAlpha;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  float p = clamp(uProgress, -0.15, 1.18);
  float ease = smoothstep(0.0, 1.0, clamp(p, 0.0, 1.0));

  vec3 treePos = aPosA;
  treePos.y += sin(uTime * 0.6 + aPhase * 6.283) * 0.02;

  vec3 galPos = aPosB;
  float radius = length(galPos.xz);
  galPos.xz = rot2(uGalaxyRotation * (0.50 + radius * 0.11)) * galPos.xz;
  galPos.y += sin(uTime * 0.4 + aPhase * 3.0) * 0.16;

  vec3 pos = mix(treePos, galPos, ease);

  vec3 d = pos - uHand;
  float dist = length(d);
  float infl = exp(-dist * dist / (2.0 * uHandRadius * uHandRadius)) * uHandStrength * (0.22 + 0.78 * ease);
  pos += normalize(d + vec3(0.0001)) * infl * 1.7;
  pos += normalize(pos - vec3(0.0, 1.9, 0.0) + vec3(0.0001)) * uBurst * (0.35 + aSeed * 1.1);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float pulse = 0.85 + 0.15 * sin(uTime * 1.4 + aPhase * 6.283);
  float size = aSize * (1.0 + ease * 0.22) * pulse * uPixelRatio;
  gl_PointSize = size * (1.0 + 0.4 * infl) * (uViewportScale / max(1.0, -mv.z));
  gl_PointSize = clamp(gl_PointSize, 1.0, 96.0);

  vColor = mix(aColorA, aColorB, ease) * (0.95 + infl * 1.0);
  vAlpha = 0.95;
}
`;

export const ORNAMENT_FRAG = /* glsl */ `
precision highp float;
varying vec3  vColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  if (r > 1.0) discard;
  float core = smoothstep(0.34, 0.0, r);
  float halo = smoothstep(1.0, 0.0, r);
  vec3 col = vColor * (core * 1.7 + halo * 0.30);
  gl_FragColor = vec4(col, (core + halo * 0.42) * vAlpha);
}
`;
