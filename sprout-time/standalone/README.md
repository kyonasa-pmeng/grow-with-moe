# 时光小芽 · Sprout Time（独立网页版）

不需要 DSH，直接用静态服务器打开这个文件夹即可玩。

```bash
# 在仓库根目录
python3 -m http.server 7332 --directory sprout-time/standalone
# 打开 http://127.0.0.1:7332/
```

也可以直接双击 `index.html`；推荐用本地服务器，浏览器对 `file://` 的存储限制更少。

## 文件

- `index.html` — 落地页
- `host.css` — 落地页样式
- `host.js` — 把游戏客户端挂到独立页面的最小适配层（模拟 `slots` + `locale`）
- `game.js` — 游戏本体，与 `../client.js` 同源（发版时同步复制）
- `vendor/` — React 18 UMD 构建（MIT，见 `THIRD_PARTY_NOTICES.md`）

## 玩法

1. 创建角色（名字 + 性别）。
2. 在「今日日常」里给每件事设定开始/结束时间（**截止时间默认 21:30，可在家长专区修改**），按「开始」→ 在计划结束前按「完成」。
3. 全部准时完成 → 获得 1 件新装扮；全部完成后回到首页。
4. 换装、集套装、拿奖牌和兑换券；连续 30 天有金色 ¥10 兑换券。
5. 家长专区「成就套装」需要家长密码，也可以在那里修改每日打卡截止时间。

进度保存在当前浏览器的 `localStorage` 中（`sprouttime.save.v1`），不会上传到任何服务器。
