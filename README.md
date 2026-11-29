# 生日代码 1.0

**定位**：两页式纯静态生日页——终端风格打字机 → Canvas 粒子光带。没有音乐，文案写死在 HTML 里。

## 这是起点

初版包含两件事：

- `index.html`：黑紫渐变背景 + 终端输出样式，逐字打字 17 秒后通过 `<meta refresh>` 跳到内页
- `html/birthday.html`：Canvas 粒子光带跟随鼠标 / 手指拖出彩色轨迹，标题逐字淡入

对应文案：

| 页面 | 文案 |
|---|---|
| 首页 | 请存档！/ “19周岁...” / 20周岁加载成功 / 将稳定运行！ |
| 粒子页 | 得偿所愿 平安囍樂 / 萬事如意！ |

## 页面流程

```
index.html （17 秒打字机）
      └──> html/birthday.html （粒子光带 + 逐字标题）
```

## 目录结构

```
├── index.html              入口：终端打字机 + 倒计时跳转
├── html/
│   └── birthday.html       主页面：粒子光带 + 逐字标题
├── css/
│   ├── index.css
│   └── birthday.css
├── js/
│   ├── index.js            打字机效果
│   ├── birthday.js         粒子动画主逻辑
│   └── vendor/stats.min.js 帧率显示组件（第三方）
└── README.md
```

## 怎么看

```powershell
# 本分支的仓库根目录，直接启动
python -m http.server 8000
# 打开 http://localhost:8000/index.html
```

双击 `index.html` 也能跑，这一版没有音频，直接打开不受自动播放策略影响。

## 已知问题

- 文案、年龄全部写死在 HTML 与 JS 里，换一年就要改代码
- 没有背景音乐（`<audio>` 标签留着但 source 被注释掉了）
- 页面依赖 17 秒定时跳转，想调整节奏得改 `index.html` 的 `meta refresh` 和文案长度

## 说明

本目录的样式与脚本已独立成文件、文件名按统一规则整理，页面逻辑与原版一致，未做功能改动。

## 修改入口

| 想改什么 | 改哪里 |
|---|---|
| 首页文案 / 停留时长 | `index.html` 的 `<p>` 段落与 `meta refresh` 的秒数 |
| 粒子页祝福语 | `html/birthday.html` 的两个 `<h1>` |
| 粒子数量 / 拖尾长度 | `js/birthday.js` 顶部的 `settings`（`trails`、`size`、`friction`、`tension`） |
| 配色 | `css/index.css`、`css/birthday.css` |