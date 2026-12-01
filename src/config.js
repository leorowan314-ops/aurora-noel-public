// ============================================================
// 全局配置
// ============================================================
export const CONFIG = {
  camera: {
    fov: 42,
    near: 0.1,
    far: 120,
    position: [0, 2.15, 10.6],
    target: [0, 1.95, 0],
  },
  tree: {
    height: 4.7,
    radius: 2.05,
    particles: 92000,
    garland: 7000,
    ornaments: 240,
    starY: 4.98,
  },
  galaxy: {
    radius: 7.0,
    centerY: 1.95,
  },
  photos: {
    // 环绕圣诞树时展示的证件数量（其余照片只在星河模式下出现）
    featuredCount: 8,
  },
  greeting: {
    text: "圣诞快乐！",
    sub: "一片会回应你手势的极光星夜",
  },
  // 注意：公开版与私人版如果不巧部署在同一个域名（*.github.io）下，
  // localStorage 是「按域名共享」的，必须用独立的 key，否则会读到私人版保存的祝福语。
  storageKey: "aurora-noel-public-settings-v1",
  hand: {
    wasmBase: "assets/mediapipe/wasm",
    model: "assets/mediapipe/hand_landmarker.task",
  },
};

export const MOODS = [
  {
    id: 0,
    name: "极光",
    aurora: ["#39f6e0", "#2a5cff"],
    hint: "青蓝极光 · 雪夜森林",
  },
  {
    id: 1,
    name: "雪夜",
    aurora: ["#9b7bff", "#ff5fa2"],
    hint: "紫粉极光 · 安静落雪",
  },
  {
    id: 2,
    name: "暖星",
    aurora: ["#ffd98a", "#ff9d5c"],
    hint: "金色星屑 · 壁炉微光",
  },
];
