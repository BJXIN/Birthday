# 生日代码 3.0

**定位**：把前两版"改代码才能换内容"的做法改成"改输入就行"——一套目录分层、页面参数化的纯静态生日页，带本地音乐、星空、烟花。

## 分支

| 分支 | 版本 | 说明 |
|---|---|---|
| `master` | 3.0 | 默认分支，当前最新版 |
| `2.0` | 2.0 | `frameset` 分栏 + 网易云音乐 |
| `1.0` | 1.0 | 最初的两页粒子版 |

每个分支是一套完整可运行的代码，切分支即可查看对应版本。

## 相对 2.0 的更新

| 类型 | 内容 |
|---|---|
| 新增 | 首页表单：填写姓名、年龄、祝愿，存进 `localStorage`（`userName` / `userAge` / `userWish` / `currentYear`） |
| 新增 | 音乐控制页 `html/start.html`：暂停 / 播放按钮、音量滑条 |
| 新增 | 祝愿页 Canvas 烟花 + 随机飘落的礼物 emoji + 星空背景 |
| 新增 | 本地音频 `assets/birthday.mp3`，不再依赖第三方播放器 |
| 调整 | 入口从 `frameset` 分栏改为**表单驱动的三步流程**：`index` → `start` → `loading` → `wish` |
| 调整 | 音乐方案：网易云外链 → 本地 mp3；`frameset` → `iframe` 承载后续页面保持播放 |
| 调整 | 加载页文案参数化：年份、年龄、`root` 用户名由脚本用正则替换，不再写死 |
| 调整 | 节奏：不再用 17 秒 `meta refresh`，改为打字机打完后 1 秒跳转 |
| 调整 | 祝福语：愿生活 / 三分惊喜 七分尽兴 → 千山可翻越 万事顺心意 |
| 调整 | 目录：扁平结构 → `css` / `js` / `html` / `assets` 分层，一页一套同名文件 |
| 移除 | `frameset` 分栏、网易云外链播放器、页面内联样式与 `onclick` 属性 |

## 为什么这么改

三个痛点各对应一处改动：

1. **每年都要改代码** → 姓名、年龄、祝愿改成表单输入，存 `localStorage`，以后只改输入不改文件
2. **外链音乐不可靠** → 换成仓库内的 mp3，配暂停与音量，完全可控
3. **`frameset` 已废弃、移动端不可用** → 改用 3.0 的 `start.html` 里一个 `<iframe>` 承载后续页面，内层换页不销毁外层 `<audio>`，音乐依然连续

另外把视觉从"粒子光带"升级成"星空 + 烟花 + 礼物"，更贴合生日场景。

## 页面流程

```
index.html（星空 + 表单：姓名 / 年龄 / 祝愿）
   └─ 点击 🎁 ─> html/start.html（音乐控制条 + iframe）
                     └── iframe 内 html/loading.html（终端打字机，替换文案后 1 秒跳转）
                              └──> html/wish.html（烟花 + 飘落礼物 + 逐字祝福）
```

## 目录结构

```
├── index.html              首页：星空 + 表单
├── html/
│   ├── start.html          开始页：音乐控制 + iframe 承载后续流程
│   ├── loading.html        加载页：终端打字机，动态替换文案
│   └── wish.html           祝愿页：烟花 + 飘落礼物 + 逐字标题
├── css/
│   ├── index.css
│   ├── start.css
│   ├── loading.css
│   ├── wish.css            祝愿页主样式
│   └── wish-custom.css     祝愿页补充样式
├── js/
│   ├── index.js
│   ├── start.js
│   ├── loading.js
│   └── wish.js
├── assets/
│   ├── favicon.ico
│   └── birthday.mp3
└── README.md
```

## 怎么看

```powershell
# 本分支的仓库根目录，直接启动
python -m http.server 8000
# 打开 http://localhost:8000/index.html
```

表单留空会用默认值 `BJ_Xin` / `24`。建议用服务器预览：音频自动播放、`iframe` 内嵌页面在 `file://` 下容易被浏览器安全策略拦住。

## 已知问题

- `index.html` 里的 `<audio id="bgMusic">` 没挂 `source`，真正出声在 `start.html`，首页点按钮那一下其实是空播
- 移动端浏览器要求用户手势后才允许播放，代码里用一次性 `click` 兜底
- 后续页面在 `iframe` 里跳转，地址栏不会变，刷新会回到首页

## 说明

页面不含内联 `<style>`、内联 `<script>`，也不使用 `onclick` 一类的内联事件属性；样式、脚本、事件绑定都在 `css/`、`js/` 里。

## 修改入口

| 想改什么 | 改哪里 |
|---|---|
| 首页默认姓名 / 年龄 | `index.html` 输入框的 `placeholder` |
| 祝福语 | `html/wish.html` 的两个 `<h1>` |
| 加载页终端台词 | `html/loading.html` 的 `<p>` 段落 |
| 背景音乐 | 替换 `assets/birthday.mp3`，保持文件名 |
| 主色 / 星空密度 | `css/index.css`、`css/wish.css` |
| 烟花、礼物参数 | `js/wish.js` 中 `giftEmojis` 列表、`createParticles` 的粒子数量、`launchFirework` 的发射间隔 |