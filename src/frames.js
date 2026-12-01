import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { damp, loadImage, makeGlowTexture } from "./utils.js";

/**
 * 3D 金属相框层（精修版）
 *
 * 工艺拆解：
 *  · 外框：微拉丝黄铜，roughnessMap 做细纹，环境反射 + 两盏跟随镜头的点光
 *  · 内唇：抛光金边（MeshPhysicalMaterial + clearcoat），照片四周一道亮线
 *  · 衬边：深色卡纸，把照片和金属隔开，层次更像真相框
 *  · 玻璃：极淡的斜向反光（additive），只在悬停 / 捏住时亮起来
 *  · 光晕：背后柔光，和场景的 bloom 呼应
 *
 * 这一层不参与命中：DOM 卡片仍然是看不见的命中 / 拖拽层，
 * 每帧把位置、尺寸、角度、透明度同步过来。
 */
const FRAME_RATIO = 0.086; // 边框宽度（相对整框宽度）
const FRAME_DEPTH = 0.08;
const GLOW_PAD = 0.55;

function roundedRect(shapeOrPath, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  const o = shapeOrPath;
  o.moveTo(x + rr, y);
  o.lineTo(x + w - rr, y);
  o.quadraticCurveTo(x + w, y, x + w, y + rr);
  o.lineTo(x + w, y + h - rr);
  o.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  o.lineTo(x + rr, y + h);
  o.quadraticCurveTo(x, y + h, x, y + h - rr);
  o.lineTo(x, y + rr);
  o.quadraticCurveTo(x, y, x + rr, y);
  return o;
}

export class FrameLayer {
  constructor(rig) {
    this.rig = rig;
    // 独立场景：相框在 bloom 之后单独叠加渲染，照片不会被泛光冲灰
    this.frameScene = new THREE.Scene();
    this.camera = rig.camera;
    this.items = new Map();
    this._geo = new Map();
    this._lipGeo = new Map();
    this._ray = new THREE.Raycaster();
    this._ndc = new THREE.Vector2();
    this._pos = new THREE.Vector3();
    this._t = 0;

    const pmrem = new THREE.PMREMGenerator(rig.renderer);
    this.envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.maxAniso = rig.renderer.capabilities.getMaxAnisotropy();
    this.glowTexture = makeGlowTexture(128, "rgba(255,214,150,");
    this.brushedTexture = this._makeBrushedTexture();
    this.sheenTexture = this._makeSheenTexture();

    // 三盏跟着镜头走的小灯：金属要有「会流动」的高光才像金属
    this.keyLight = new THREE.PointLight(0xffe9c6, 22, 24, 2);
    this.rimLight = new THREE.PointLight(0x9fdcff, 8, 24, 2);
    this.fillLight = new THREE.PointLight(0xffb877, 6, 20, 2);
    this.frameScene.add(this.keyLight, this.rimLight, this.fillLight);
    this.frameScene.add(new THREE.AmbientLight(0x33405a, 0.5));
  }

  // 拉丝纹理：给 roughnessMap 用，横向细纹让高光拉长成一条
  _makeBrushedTexture() {
    const size = 256;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#b6b6b6";
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1500; i++) {
      const y = Math.random() * size;
      const w = 30 + Math.random() * 240;
      const x = Math.random() * size;
      const v = 110 + Math.floor(Math.random() * 130);
      ctx.strokeStyle = `rgba(${v},${v},${v},${0.08 + Math.random() * 0.16})`;
      ctx.lineWidth = Math.random() < 0.78 ? 0.6 : 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.4, 2.4);
    tex.anisotropy = this.maxAniso;
    return tex;
  }

  // 玻璃反光：一条斜向的柔光带
  _makeSheenTexture() {
    const size = 256;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, size, size, 0);
    g.addColorStop(0.0, "rgba(255,255,255,0)");
    g.addColorStop(0.36, "rgba(255,255,255,0)");
    g.addColorStop(0.46, "rgba(255,250,235,0.42)");
    g.addColorStop(0.52, "rgba(255,255,255,0.78)");
    g.addColorStop(0.58, "rgba(255,248,230,0.36)");
    g.addColorStop(0.7, "rgba(255,255,255,0)");
    g.addColorStop(1.0, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // 每种画幅一张几何：外框 1 × aspect，中间挖出照片窗
  _geometry(aspect) {
    const key = Math.round(aspect * 1000);
    if (this._geo.has(key)) return this._geo.get(key);
    // photo.aspect = 宽/高，所以外框高度是 1/aspect
    const a = 1000 / key;
    const t = FRAME_RATIO;
    const shape = new THREE.Shape();
    roundedRect(shape, -0.5, -a / 2, 1, a, 0.03);
    const hole = new THREE.Path();
    roundedRect(hole, -0.5 + t, -a / 2 + t, 1 - t * 2, a - t * 2, 0.014);
    hole.clockwise = true;
    shape.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: FRAME_DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.014,
      bevelSegments: 3,
      curveSegments: 6,
    });
    geo.translate(0, 0, -FRAME_DEPTH / 2);
    geo.computeVertexNormals();
    this._geo.set(key, geo);
    return geo;
  }

  // 照片窗边缘一圈凸起的抛光金唇：多一层高光，相框看起来更贵
  _lipGeometry(aspect) {
    const key = Math.round(aspect * 1000);
    if (this._lipGeo.has(key)) return this._lipGeo.get(key);
    const a = 1000 / key;
    const t = FRAME_RATIO;
    const d = 0.05; // 外扩
    const e = 0.004; // 压住照片一点点
    const ow = 0.5 - t + d;
    const oh = a / 2 - t + d;
    const iw = 0.5 - t - e;
    const ih = a / 2 - t - e;

    const shape = new THREE.Shape();
    roundedRect(shape, -ow, -oh, ow * 2, oh * 2, 0.02);
    const hole = new THREE.Path();
    roundedRect(hole, -iw, -ih, iw * 2, ih * 2, 0.012);
    hole.clockwise = true;
    shape.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.004,
      bevelSegments: 2,
      curveSegments: 6,
    });
    geo.translate(0, 0, FRAME_DEPTH / 2 - 0.012);
    geo.computeVertexNormals();
    this._lipGeo.set(key, geo);
    return geo;
  }

  _create(photo) {
    if (!photo) return null;
    const aspect = photo.aspect || 0.75;
    const A = 1 / aspect; // 外框高（宽为 1）
    const geo = this._geometry(aspect);
    const lipGeo = this._lipGeometry(aspect);
    const t = FRAME_RATIO;

    const group = new THREE.Group();
    group.matrixAutoUpdate = true;

    // 拉丝黄铜外框：roughnessMap 拉出细纹，反射里带一点暖金
    const metal = new THREE.MeshStandardMaterial({
      color: 0xb07a2a,
      metalness: 1.0,
      roughness: 0.22,
      roughnessMap: this.brushedTexture,
      envMap: this.envMap,
      envMapIntensity: 2.2,
      emissive: 0x1c1002,
      emissiveIntensity: 0.06,
      fog: false,
    });
    // 侧面一圈的抛光金边（多材质共用一张几何）
    const polish = new THREE.MeshPhysicalMaterial({
      color: 0xfff1d2,
      metalness: 1.0,
      roughness: 0.1,
      envMap: this.envMap,
      envMapIntensity: 1.9,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      emissive: 0x2a1a06,
      emissiveIntensity: 0.05,
      fog: false,
    });
    const frameMesh = new THREE.Mesh(geo, [metal, polish]);
    group.add(frameMesh);

    // 照片窗的抛光内唇
    const lipMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff3d8,
      metalness: 1.0,
      roughness: 0.06,
      envMap: this.envMap,
      envMapIntensity: 2.2,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      emissive: 0x33200a,
      emissiveIntensity: 0.08,
      fog: false,
    });
    const lip = new THREE.Mesh(lipGeo, lipMat);
    group.add(lip);

    // 照片：SRGB + 最大各向异性，不吃雾、不加任何反光层
    const photoMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      toneMapped: false,
      fog: false,
      transparent: false,
    });
    // 相框内圈：深色衬边（视频里照片与金属框之间那道暗边）
    const linerMat = new THREE.MeshBasicMaterial({ color: 0x0b0f17, fog: false });
    const liner = new THREE.Mesh(
      new THREE.PlaneGeometry(1 - t * 2 + 0.006, A - t * 2 + 0.006),
      linerMat
    );
    liner.position.z = 0.004;
    group.add(liner);

    const photoGeo = new THREE.PlaneGeometry(1 - t * 2 - 0.026, A - t * 2 - 0.026);
    const photoMesh = new THREE.Mesh(photoGeo, photoMat);
    photoMesh.position.z = 0.012;
    group.add(photoMesh);

    // 玻璃反光：一条很淡的斜向光带，悬停 / 捏住时会更亮
    const sheenMat = new THREE.MeshBasicMaterial({
      map: this.sheenTexture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      fog: false,
    });
    const sheen = new THREE.Mesh(
      new THREE.PlaneGeometry(1 - t * 2 - 0.018, A - t * 2 - 0.018),
      sheenMat
    );
    sheen.position.z = 0.016;
    group.add(sheen);

    // 深色衬底，避免照片边缘透出后面的场景
    const backMat = new THREE.MeshBasicMaterial({ color: 0x0a0e16, fog: false });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(1 - t * 1.4, A - t * 1.4), backMat);
    back.position.z = -0.02;
    group.add(back);

    // 柔光晕：背景发光，模拟视频里相框边缘的光
    const glowMat = new THREE.MeshBasicMaterial({
      map: this.glowTexture,
      color: 0xffd9a0,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(1 + GLOW_PAD, A + GLOW_PAD), glowMat);
    glow.position.z = -0.045;
    group.add(glow);

    const item = {
      group,
      materials: [metal, polish, lipMat, linerMat, backMat],
      metal,
      polish,
      photoMat,
      glowMat,
      sheenMat,
      sheen,
      opacity: 1,
      hot: 0,
      photoMesh,
      ready: false,
    };
    this.frameScene.add(group);

    const src = photo.src;
    item.sig = src;
    if (src) {
      loadImage(src)
        .then((img) => {
          // file:// 双击打开时，本地图片对 WebGL 算 cross-origin，
          // 直接传 <img> 会报 texSubImage2D SecurityError；先画到 canvas 变成同源纹理
          let tex;
          if (location.protocol === "file:") {
            const c = document.createElement("canvas");
            c.width = img.naturalWidth || img.width;
            c.height = img.naturalHeight || img.height;
            c.getContext("2d").drawImage(img, 0, 0);
            tex = new THREE.CanvasTexture(c);
          } else {
            tex = new THREE.Texture(img);
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = this.maxAniso;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = true;
          tex.needsUpdate = true;
          photoMat.map = tex;
          photoMat.needsUpdate = true;
          item.ready = true;
        })
        .catch(() => {});
    }
    return item;
  }

  _setOpacity(item, op) {
    if (Math.abs(item.opacity - op) < 0.004) return;
    item.opacity = op;
    const o = Math.max(0, Math.min(1, op));
    for (const m of item.materials) {
      m.transparent = o < 0.995;
      m.opacity = o;
      m.needsUpdate = true;
    }
    item.photoMat.transparent = o < 0.995;
    item.photoMat.opacity = o;
  }

  // 悬停 / 捏住：金属镀一层暖光、光晕和玻璃反光一起亮
  _setHot(item, hot, dt) {
    item.hot = damp(item.hot, hot, 9, dt);
    const h = item.hot;
    const op = item.opacity;
    item.metal.emissiveIntensity = 0.05 + h * 0.22;
    item.polish.emissiveIntensity = 0.05 + h * 0.42;
    item.glowMat.opacity = (0.3 + h * 0.55) * op;
    item.sheenMat.opacity = (0.1 + h * 0.3) * op;
  }

  /** 每帧由 DOM 卡片状态同步 3D 相框 */
  sync(cards, dt = 1 / 60) {
    if (!cards || !cards.length) return;
    const rig = this.rig;
    const cam = this.camera;
    const W = rig.width;
    const H = rig.height;
    const vScale = H / 2 / Math.tan((cam.fov * Math.PI) / 360);

    // 灯光跟着镜头：金属高光会随画面转动/倾斜
    const m = cam.matrixWorld;
    this.keyLight.position.set(0.85, 1.05, -3.4).applyMatrix4(m);
    this.rimLight.position.set(-1.5, -0.7, -3.0).applyMatrix4(m);
    this.fillLight.position.set(0.1, -1.3, -2.6).applyMatrix4(m);

    const now = performance.now();
    const alive = new Set();
    for (const card of cards) {
      const s = card.sync;
      if (!s) continue;
      const id = card.photo.id;
      let item = this.items.get(id);
      // 相框里的照片被替换 / 空相框被填入 / 退回空相框：纹理要跟着换
      if (item && item.sig !== card.photo.src) {
        this._disposeItem(item);
        this.items.delete(id);
        item = null;
      }
      if (!item) {
        item = this._create(card.photo);
        if (!item) continue;
        this.items.set(id, item);
      }
      alive.add(id);

      const visible = s.op > 0.02;
      item.group.visible = visible;
      if (!visible) continue;

      // 屏幕坐标 + 深度 → 世界坐标（与 DOM 卡片严格对齐）
      this._ndc.set((s.sx / W) * 2 - 1, -((s.sy / H) * 2 - 1));
      this._ray.setFromCamera(this._ndc, cam);
      this._ray.ray.at(s.dist, item.group.position);

      // 屏幕宽度 → 世界宽度
      const worldW = (s.w * s.dist) / vScale;
      item.group.scale.set(worldW, worldW, worldW);

      // 面向镜头，再叠上 DOM 卡片的透视角度（相框侧边因此露出金属厚度）
      item.group.quaternion.copy(cam.quaternion);
      item.group.rotateY(THREE.MathUtils.degToRad(s.tiltY || 0));
      item.group.rotateX(THREE.MathUtils.degToRad(s.tiltX || 0));
      item.group.rotateZ(THREE.MathUtils.degToRad(s.rot || 0));

      this._setOpacity(item, s.op);
      this._setHot(item, s.hot || 0, dt);
      // 玻璃反光轻轻滑过：相框有细微的“活”感
      item.sheen.position.x = Math.sin(now * 0.0006 + (s.rot || 0) * 0.12) * 0.018;
    }

    for (const [id, item] of this.items) {
      if (!alive.has(id)) item.group.visible = false;
    }
  }

  /** 在 bloom 合成之后叠加渲染（照片保持清晰、相框不被冲白） */
  render() {
    const r = this.rig.renderer;
    const prev = r.autoClear;
    r.autoClear = false;
    r.clearDepth();
    r.render(this.frameScene, this.camera);
    r.autoClear = prev;
  }

  /** 单体销毁（照片被替换时重建纹理用） */
  _disposeItem(item) {
    this.frameScene.remove(item.group);
    item.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose?.();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((mat) => {
          if (mat.map && mat.map !== this.glowTexture) mat.map.dispose?.();
          mat.dispose?.();
        });
      }
    });
  }

  dispose() {
    for (const item of this.items.values()) {
      this.frameScene.remove(item.group);
      item.group.traverse((o) => {
        if (o.geometry) o.geometry.dispose?.();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((mat) => mat.dispose?.());
        }
      });
    }
    this.items.clear();
    for (const g of this._geo.values()) g.dispose();
    this._geo.clear();
    for (const g of this._lipGeo.values()) g.dispose();
    this._lipGeo.clear();
    this.envMap.dispose();
    this.glowTexture.dispose();
    this.brushedTexture.dispose();
    this.sheenTexture.dispose();
  }
}
