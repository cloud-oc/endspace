<div>
    <a href="./README.md"><img src="https://img.shields.io/badge/中文-373A40?style=flat-square" alt="Chinese"></a>
    <a href="./README.en.md"><img src="https://img.shields.io/badge/English-gray?style=flat-square" alt="English"></a>
    <a href="./README.ja.md"><img src="https://img.shields.io/badge/日本語-gray?style=flat-square" alt="Japanese"></a>
</div>

---

# Endspace Theme For NotionNext

[![Awesome Arknights Endfield](https://github.com/palmcivet/awesome-arknights-endfield/blob/main/assets/badge.svg?raw=true)](https://github.com/palmcivet/awesome-arknights-endfield)

> 受《明日方舟：终末地》视觉美学启发的 NotionNext 主题。

**Endspace** 是一款风格强烈的 NotionNext 主题，致力于为您的个人博客赋予未来主义与工业科幻的独特气质。其 UI 设计深度致敬了[《明日方舟：终末地》官方网站](https://endfield.hypergryph.com/)的视觉风格。

## ✨ 特性

- **工业科幻设计**：采用严谨的布局、等宽字体及科技感装饰元素。
- **沉浸式加载体验**：包含系统初始化步骤与扫描动效的自定义加载序列。
- **集成媒体播放**：内置音乐播放器组件。
- **响应式布局**：针对桌面端与移动端阅读体验进行了深度优化。

## 🚀 安装与使用

本主题源代码位于 `theme` 分支。

**交互音效**随主题一起安装。请保留 `themes/endspace/interface.wav`，重新构建站点后即可使用，无需向 `public` 复制文件。点击、展开、收起和菜单切换音效默认开启，访客可通过右下角的扬声器按钮静音。要为全站关闭音效，请在主题的 `config.js` 中设置 `ENDSPACE_INTERACTION_SOUNDS: false`。此设置不影响音乐播放器。

1.  **下载主题**：请下载本仓库 `theme` 分支的所有文件。
2.  **安装**：将下载的文件放置于 NotionNext 项目的 `themes` 文件夹下，并重命名为 `endspace`（即路径应为 `themes/endspace`）。
3.  **安装依赖**：Endspace 主题依赖 `@tabler/icons-react` 和 `remixicon-react` 图标库。请确保在您的 NotionNext 项目根目录的 `package.json` 中包含以下依赖：
   ```json
   "@tabler/icons-react": "^3.36.1",
   "remixicon-react": "^1.0.0"
   ```
   然后运行 `npm install` 或 `yarn install` 来安装依赖。
4.  **启用**：修改 NotionNext 的环境变量或配置文件，将 `THEME` 设置为 `endspace` 即可生效。

## 💡 常见问题 (Q&A)

### NotionNext 是什么？

NotionNext 是一个基于 Notion API 的静态博客生成器，允许用户直接通过 Notion 数据库创建和管理博客内容。

👉 [NotionNext 官方文档](https://notionnext.tangly1024.com/)

### 如何配置主题？

关于如何配置和自定义您的主题，请参考官方文档：

👉 [自定义主题指南](https://docs.tangly1024.com/article/your-own-theme)

## 💖 支持与赞赏

如果你喜欢 Endspace，欢迎支持与赞赏！你的鼓励就是我前进的动力。(╹▽╹)

- [爱发电](https://afdian.com/a/cloud09)
- [Patreon](https://www.patreon.com/cloud09_official)
