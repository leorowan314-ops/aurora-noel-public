# Aurora Noel · 极光圣诞树

一棵会回应你手势的极光圣诞树。冬天、雪地、极光、礼物，还有八只等你放照片的空相框。

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-6fe8ff?style=flat-square&logo=githubpages)](https://leorowan314-ops.github.io/aurora-noel-public/)
[![License: MIT](https://img.shields.io/badge/License-MIT-6fe8ff?style=flat-square)](LICENSE)
[![Three.js](https://img.shields.io/badge/Three.js-r187-000000?style=flat-square&logo=three.js)](https://threejs.org/)
[![No backend](https://img.shields.io/badge/backend-none-45f2c3?style=flat-square)](#隐私)
[![Photos local](https://img.shields.io/badge/photos-local_only-ffc46b?style=flat-square)](#隐私)

**在线体验**：<https://leorowan314-ops.github.io/aurora-noel-public/>

不需要注册、不需要上传、不需要后端。打开网页就能玩，照片只留在你自己的浏览器里。

<p align="center">
  <img src="docs/preview/hero.webp" alt="圣诞树打开后的星河视图：八只金色金属相框漂在星尘里，其中六只放着照片，两只还是空相框" width="100%">
</p>
<p align="center"><sub>01 / 树打开的时候 —— 整棵树散成星河，八只金色相框浮在里面</sub></p>

## 效果

| 开始页 · 四条手势教程 | 「我的照片」· 改说明 / 替换 / 删除 |
| --- | --- |
| <img src="docs/preview/start.webp" alt="开始页：Merry Christmas、四条手势教程与两个开始按钮" width="100%"> | <img src="docs/preview/myphotos.webp" alt="我的照片面板：列表里每张照片都可以改说明、替换或删除" width="100%"> |

| 点开一张 · 放大细看 | 手机 · 一样能玩 |
| --- | --- |
| <img src="docs/preview/viewer.webp" alt="照片查看器：一张雪山照片被放大到画面中央，下面写着说明" width="100%"> | <img src="docs/preview/mobile.webp" alt="手机上的树打开状态：竖屏里八只相框排成一片" width="300"> |

> 截图里的风景照只是演示用的示例图片（来自 [Unsplash](https://unsplash.com)），不随页面发布。你自己添加的照片只存在你的浏览器里，不会出现在这个仓库或任何服务器上。

---

## 这是什么

- 纯静态网页：首屏核心约 1 MB，没有后端、没有数据库、没有账号，Static hosting 就能跑
- Three.js 渲染的粒子圣诞树 + 极光夜空 + 雪地；手势模型约 22 MB，首屏稳定后自动在后台准备（开始页会显示下载进度），下过一次就缓存住；只用鼠标 / 触摸也可以什么都不下载
- 八只空的金属相框悬浮在星河里，等你自己挑照片放进去
- 摄像头手势：张开手掌让树打开、握拳让它收拢、捏住相框拖着摆位置、捏一下放大看
- 没有摄像头也能玩：鼠标 / 触摸一样可以旋转、缩放、拖照片、点开看大图

照片**不会**上传到任何服务器。你选的照片只写进浏览器本地存储（IndexedDB），换设备、换浏览器、清缓存后都只属于那台设备。也就是说：这是一棵「每个人自己布置」的树。

## 怎么玩

### 1. 浏览场景

| 操作 | 效果 |
| --- | --- |
| 拖动 | 旋转视角 |
| 滚轮 / 双指捏合 | 拉近拉远 |
| 按住画面 / 空格 | 让整棵树散成星河，或收回来 |
| 轻点照片 | 放大到眼前看细节 |
| 右下角「散作星河」 | 手动打开 / 收起 |

一开始画面里只有一棵干净的树，照片藏在里面；树「打开」时，八只空相框才会浮出来。

### 2. 手势模式（点开始页的「开启手势魔法」）

| 手势 | 效果 |
| --- | --- |
| 🖐 张开手掌（停留约 0.2 秒） | 圣诞树打开，空相框浮出来 |
| ✊ 握拳 | 树收拢，变回一棵安静的树 |
| 🤏 捏住（拇指 + 食指） | 拎起一只相框，跟着手拖到喜欢的位置 |
| 👆 捏一下（快速轻捏） | 把这张照片放大到眼前 |
| 手离开画面 | 保持当前状态，不会乱动 |

右下角的小窗会显示摄像头画面，并把整只手的 **21 个关节点和骨架** 画出来，旁边标着当前识别到的手势。手势需要摄像头权限，画面只在你的机器上实时处理（MediaPipe），不会上传。

> 摄像头只在 HTTPS 页面或 `localhost` 可用。手机上如果是在微信里打开，请点右上角「在浏览器打开」再用摄像头；不想开摄像头，直接用「仅用鼠标 / 触摸」即可。

### 3. 放自己的照片

1. 点右上角「添加照片」（或点一只空相框）
2. 选一张图，它会自动压到最长边 1200px、填进第一只空相框
3. 点右上角「我的照片」可以：改说明、替换照片、删除照片
4. 八只相框放满后，再添加的照片会作为普通照片飘在星河里（最多 40 张）

照片说明默认取文件名，可以改成你想写的话（最多 28 个字）。

## 隐私

- 没有账号、没有服务端、没有统计脚本
- 照片与说明只存在浏览器的 IndexedDB（`aurora-noel-photos`）里，大小受浏览器配额限制
- 清除站点数据 / 换浏览器 / 无痕模式关闭后，照片会消失——这是设计如此
- 照片、音乐、字体都在本地打包；唯一会联网的是手势模型：首次从公共镜像（npmmirror / jsDelivr）下载，之后走浏览器缓存，失败会回退到本站自己托管的同一份文件

## 本地运行

```bash
# 需要 Node 20+
npm install            # 或 pnpm install
npm run build          # 源码 → dist/app.js
npm run serve          # http://127.0.0.1:8080
```

也可以直接双击 `启动.bat`（Windows）。

改照片相框的内容：编辑 `assets/photos/manifest.json`，然后 `node tools/make-manifest-js.mjs && node tools/build.mjs`。

## 部署到自己的 GitHub Pages

1. Fork 或新建仓库，把本项目推到 `main` 分支
2. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`、目录 `/`
3. 等一两分钟，访问 `https://<你的用户名>.github.io/<仓库名>/`

`.nojekyll` 已经放好，不需要额外配置。也可以直接丢到 Netlify / Vercel / Cloudflare Pages，纯静态即可。

## 技术栈

- [Three.js](https://threejs.org/)：粒子树、极光、雪、礼盒、3D 金属相框（ExtrudeGeometry + 拉丝贴图 + 环境反射 + 点光）
- 自写 shader：极光带、星空、粒子闪烁
- [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker)：21 点手势识别（wasm 14.6 MB + 模型 7.8 MB；优先用 npmmirror 与 jsDelivr 的公共镜像加速，失败自动回退到 `assets/mediapipe/` 里打包的同一份文件）
- 原生 ES Module + esbuild 打包，无框架
- Web Audio 八音盒（默认静音，点播放器才响）

## 目录

```
index.html            页面骨架（HUD、开始页、面板、教程）
styles.css            全部样式
src/main.js           主循环、输入、手势状态机、面板事件
src/polaroids.js      照片卡片、空相框、IndexedDB 存取
src/frames.js         3D 金属相框层
src/tree.js           粒子圣诞树
src/scene.js          场景、相机、后期（Bloom）
src/hands.js          摄像头 + 手势识别
src/ui.js             HUD、面板、提示
src/audio.js          八音盒 / 音效
src/config.js         文案与参数
assets/photos/        空相框占位图 + manifest
assets/mediapipe/     手势模型与 wasm（离线）
assets/fonts/         衬线字体
docs/preview/         README 里的效果图（WebP）
tools/                构建 / 本地服务 / manifest 生成
```

## 说明与致谢

界面与视觉参考并改造自 [wdaaaa/aurora-noel](https://github.com/wdaaaa/aurora-noel)（MIT）。公开版去掉了所有私人照片与个人文案，改成「空相框 + 访客自己放照片」的通用版本，并新增了手势教程、我的照片面板、空相框回填、照片持久化与 3D 金属相框等改动。

以 MIT 协议开源，见 [LICENSE](LICENSE)。

---

愿这片极光，替每个人记得一点冬天的好。
