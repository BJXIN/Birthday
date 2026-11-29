# 生日代码 2.0

**定位**：在 1.0 上加入背景音乐——用 `<frameset>` 把窗口切成左右两栏，左侧常驻音乐，右侧走内容流程，切页时歌声不断。

## 相对 1.0 的更新

| 类型 | 内容 |
|---|---|
| 新增 | 背景音乐栏 `html/music.html`：网易云音乐 `outchain` 外链播放器，两个歌单 iframe |
| 新增 | 入口改为 `<frameset>` 容器：左 26.5% 音乐栏、右侧内容区 |
| 新增 | 站点图标 `assets/favicon.ico` |
| 调整 | 页面数从 2 个变 4 个：`index`（frameset）+ `music` + `loading` + `birthday` |
| 调整 | 加载页文案：19/20 周岁 → 21/22 周岁，语气改为“请进行存档” |
| 调整 | 粒子页文案：得偿所愿 平安囍樂 → 愿生活 / 三分惊喜 七分尽兴 |
| 调整 | 文件命名：`lz.*` → `birthday.*`，`srjz.*` → `loading.*` |
| 沿用 | 打字机逻辑、粒子光带动画、标题逐字淡入、17 秒跳转节奏 |
| 移除 | 无 |

## 为什么这么改

1.0 只有一个内容页，一旦切页音乐就断。2.0 的思路是**把音乐和内容拆到两个框架里**：音乐只存在于左栏，右栏自己换页，左侧播放器不受影响。这样既不用写 JS 去接管音频，也不用担心跳转丢歌。

## 页面流程

```
index.html（frameset 分栏）
├── 左栏 html/music.html    网易云播放器（常驻）
└── 右栏 html/loading.html  终端打字机，17 秒后
        └──> html/birthday.html  粒子光带 + 逐字标题
```

## 目录结构

```
├── index.html              frameset 容器
├── html/
│   ├── music.html          音乐栏（网易云外链）
│   ├── loading.html        加载页
│   └── birthday.html       粒子页
├── css/
│   ├── loading.css
│   └── birthday.css
├── js/
│   ├── loading.js
│   ├── birthday.js
│   └── vendor/stats.min.js
└── assets/
    └── favicon.ico
```

## 怎么看

```powershell
# 本分支的仓库根目录，直接启动
python -m http.server 8000
# 打开 http://localhost:8000/index.html
```

必须走 http 服务器。直接用 `file://` 双击时，音乐栏那两个 iframe 会被解析成 `file://music.163.com/...`，浏览器会提示“此内容可能已被移动、编辑或删除”。本版已把 `//` 改成 `https://` 绝对地址，双击也能发出请求，但仍建议用服务器预览。

## 已知问题

- 音乐依赖网易云外链：断网、歌单下架或接口变更都会静音，播放器还可能受第三方 Cookie 限制
- `<frameset>` 是废弃标签，移动端分栏基本不可用；现代浏览器只是兼容显示
- `auto=1` 的自动播放仍会被浏览器策略拦截，需要用户点一下播放器

## 说明

样式与脚本已独立成文件、文件名按统一规则整理（含把页面里原来的内联 `<style>` 与内联 `<script>` 拆出来），页面逻辑与原版一致。

## 修改入口

| 想改什么 | 改哪里 |
|---|---|
| 音乐歌单 | `html/music.html` 两个 iframe 的 `id=` 参数 |
| 左栏宽度 | `index.html` 的 `<frameset cols="26.5%,100%">` |
| 加载页文案 | `html/loading.html` 的 `<p>` 段落 |
| 祝福语 | `html/birthday.html` 的两个 `<h1>` |
| 粒子参数 | `js/birthday.js` 顶部的 `settings` |