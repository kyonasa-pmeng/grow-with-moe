# 单词雨 · WordFall（DSH 插件）

一个中英双语单词打字游戏：句子从屏幕上方坠落，在卡片落地前打出空格处的英文单词。

- A1 热身 + KET（A2）+ PET（B1）+ FCE（B2），共 168 个词
- 中文翻译 / 英文填空 / 双语三种模式
- 动态难度、3 条生命、连击与速度加分、最高分保存在浏览器
- 暂停、静音、首字母提示、输错抖动、响应式布局

## 装进 DSH

在 DSH Web UI 的 Plugin Manager 里把本文件夹作为本地 bundle 安装（或让 Agent 调用
`plugin_manager install_bundle`，目标指向本目录）。

安装后侧栏底部会出现「单词雨」入口，全屏浮层运行，不需要单独开服务器。

## 独立网页版

`standalone/` 里是一个不依赖 DSH 的静态版本（React 18 UMD 已内置）：

```bash
python3 -m http.server 7331 --directory wordfall/standalone
# http://127.0.0.1:7331/
```

## 文件

- `client.js` — 游戏本体（也可直接用于 `standalone/game.js`）
- `index.js` / `cordis.patch.yml` — DSH bundle 的 Host 空实现与安装补丁
- `locale/` — 插件标题与描述
- `icon.svg` — 插件图标
- `standalone/` — 独立网页版
