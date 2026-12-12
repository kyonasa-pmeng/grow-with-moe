# 单词雨 · WordFall（独立网页版）

一个独立的网页版单词打字小游戏。中英文句子从屏幕上方坠落，打出空格处的英文单词，在卡片落地前把它击落。

## 本地运行

```bash
# 在仓库根目录
python3 -m http.server 7331 --directory wordfall/standalone
# 打开 http://127.0.0.1:7331/
```

也可以直接双击 `index.html`。

## 功能

- A1 热身 + KET（A2）+ PET（B1）+ FCE（B2），共 168 个词
- 中文翻译 / 英文填空 / 双语三种模式（中文句子完整显示并高亮目标词；等级对应 KET/PET/FCE 高频词）
- 动态难度：根据连击、答题速度和失误自动调节节奏，可关闭
- 3 条生命、连击、速度加分、最高分保存在浏览器
- 暂停、静音、首字母提示、输错抖动与明确提示、响应式布局

## 文件

- `index.html` — 页面入口
- `host.css` — 落地页与主题
- `host.js` — 将游戏客户端挂到独立页面
- `game.js` — 游戏本体（与 `../client.js` 同源）
- `vendor/` — React 18 UMD 构建（MIT，见 `THIRD_PARTY_NOTICES.md`）

## 词表说明

- **KET（A2）**：从 Cambridge [A2 Key vocabulary list](https://www.cambridgeenglish.org/Images/506886-a2-key-2020-vocabulary-list.pdf) 中选出 50 个适合出题的高频内容词。
- **PET（B1）**：从 Cambridge [B1 Preliminary vocabulary list](https://www.cambridgeenglish.org/Images/506887-b1-preliminary-vocabulary-list.pdf) 中选出 50 个高频内容词。
- **FCE（B2）**：Cambridge 不公开发布 B2 First 词汇表，按 B2 First 常见高频词整理了 50 个。
- **A1 热身**：保留 18 个基础生活词，作为进入 KET 前的热身。

目前每个等级 50 词（A1 为 18 词），共 168 词；不是完整词表，而是适合做例句和填空练习的精选题。后续可以按 travel / work / school / environment 等主题继续扩充。

## DSH 插件

`wordfall/` 同时是一个 DeepSeek Harness 插件，安装方式见仓库根 README。
