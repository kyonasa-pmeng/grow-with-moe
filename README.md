# Grow with Moe

两个给 Moe 的小游戏：一个练英语单词的打字游戏，一个像素风的时间管理养成游戏。

<img src="sprout-time/icon.svg" width="72" height="72" alt="时光小芽图标" />
<img src="wordfall/icon.svg" width="72" height="72" alt="单词雨图标" />

## 两个游戏

| 游戏 | 类型 | 一句话 |
| --- | --- | --- |
| **时光小芽 · Sprout Time**<br>`sprout-time/` | 像素养成 + 时间管理 | 规划每天的 To-do，在计划时间内完成，给小芽赢装扮；5 个主题 × 10 个部位 = 50 件，集齐套装拿奖牌和 ¥5 券，家长专区可配置打卡任务和截止时间（默认 21:30），连续 30 天拿金色 ¥10 券。 |
| **单词雨 · WordFall**<br>`wordfall/` | 英语单词 / 打字 | 中英双语提示，单词卡片从上方坠落；打出英文单词把卡片击落，练 KET/PET/FCE 高频词。 |

两个游戏都带家长友好的设定：数据只存在本机浏览器，不需要账号，也没有服务器。

## 直接玩（在线 / 本地）

**在线玩（GitHub Pages）**：<https://kyonasa-pmeng.github.io/grow-with-moe/>

- 时光小芽：<https://kyonasa-pmeng.github.io/grow-with-moe/sprout-time/standalone/>
- 单词雨：<https://kyonasa-pmeng.github.io/grow-with-moe/wordfall/standalone/>

仓库根目录和两个 `standalone/` 都是纯静态页面，不需要构建。

```bash
# 在仓库根目录
python3 -m http.server 7331
# 打开 http://127.0.0.1:7331/
```

- 首页：`index.html`，两张游戏卡片
- 时光小芽：<http://127.0.0.1:7331/sprout-time/standalone/>
- 单词雨：<http://127.0.0.1:7331/wordfall/standalone/>

Pages 已经配置为 `main` 分支根目录；推送后通常一两分钟生效。

## 装进 DSH

两个游戏同时是 DeepSeek Harness 的 Web UI 插件：

1. 打开 DSH 的 Plugin Manager；
2. 选择安装本地 bundle，分别指向 `sprout-time/` 或 `wordfall/`；
   也可以让 Agent 调用 `plugin_manager install_bundle`，目标传这两个目录的绝对路径。
3. 安装后侧栏底部会出现「时光小芽」和「单词雨」，点开即可玩。

## 目录

```
grow-with-moe/
├── index.html                  # 静态首页（GitHub Pages / 本地服务器）
├── sprout-time/
│   ├── client.js               # 游戏本体（构建产物）
│   ├── src/                    # 分片源码（构建脚本见 README）
│   ├── locale/  icon.svg       # 插件元数据
│   └── standalone/             # 独立网页版（React UMD 内置）
├── wordfall/
│   ├── client.js               # 游戏本体
│   ├── locale/  icon.svg
│   └── standalone/             # 独立网页版（React UMD 内置）
├── LICENSE
└── README.md
```

## 数据与隐私

- 时光小芽：`localStorage` 键 `sprouttime.save.v1`，含角色、进度、装扮、奖牌、兑换券；
  家长上传的成就图片只在本地压缩后保存。
- 单词雨：`localStorage` 保存设置、最高分和最近练习的词。
- 没有网络同步；换浏览器或清空站点数据会从零开始。
- 时光小芽的「新建角色」会清空该角色的装扮/奖牌/券，家长密码保留。

## 开发

时光小芽的客户端是从 `sprout-time/src/` 拼成单文件的：

```bash
cd sprout-time
cat src/00-head.js src/10-data.js src/20-art.js src/30-ui.js src/40-screens.js src/50-root.js > client.js
node --check client.js
```

独立网页版的 `game.js` 是 `client.js` 的副本，发版时同步复制。

单词雨的客户端就是单文件 `client.js`，独立版 `standalone/game.js` 与它同源。

## 许可

MIT（见 [LICENSE](LICENSE)）。

独立网页版内置的 React / ReactDOM 18.3.1 同样是 MIT，版权声明见各 `standalone/THIRD_PARTY_NOTICES.md`。
WordFall 的 KET/PET/FCE 选词来源见 `wordfall/standalone/README.md`。
