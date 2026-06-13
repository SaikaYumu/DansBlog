# 🚀 个人博客 - Astro版本

基于 [danarnoux.com](https://danarnoux.com/) 的1:1复刻版本。

## 📁 项目结构

```
astro-blog/               ← Astro完整版（推荐）
├── SETUP-GUIDE.md       ← 详细搭建指南
├── package.json
├── astro.config.mjs
├── start.bat            ← 一键启动脚本
└── src/
    ├── pages/           ← 页面路由
    ├── layouts/         ← 布局模板
    ├── components/      ← 可复用组件
    └── content/         ← Markdown文章

blog/                     ← 纯HTML原型（已完成）
├── index.html
├── styles.css
├── script.js
└── README.md
```

## ⚡ 快速开始

### 方式1: 使用启动脚本（推荐）

**Windows用户**：
```bash
# 双击运行
astro-blog/start.bat
```

**Mac/Linux用户**：
```bash
cd astro-blog
npm install
npm run dev
```

### 方式2: 手动启动

```bash
cd astro-blog
npm install
npm run dev
```

浏览器访问: http://localhost:4321

## 📖 两个版本对比

| 特性 | 纯HTML版本 | Astro版本 |
|------|-----------|----------|
| 页面 | ✅ 单页 | ✅ 多页面 |
| 文章系统 | ❌ 硬编码 | ✅ Markdown |
| 路由 | ❌ 无 | ✅ 自动路由 |
| 组件复用 | ❌ 复制粘贴 | ✅ 组件化 |
| 代码高亮 | ❌ 无 | ✅ 内置 |
| SEO | ⚠️ 手动 | ✅ 自动 |
| 构建优化 | ❌ 无 | ✅ 自动 |
| 开发体验 | ⚠️ 基础 | ✅ 热更新 |
| 维护性 | ⚠️ 困难 | ✅ 简单 |

## 🎯 当前进度

### ✅ 已完成 (纯HTML版本)

- [x] 暗色主题
- [x] 自定义光标
- [x] 流星雨动画
- [x] 希腊柱装饰
- [x] 波点装饰带
- [x] 终端引言窗口
- [x] 卡片聚光效果
- [x] 响应式设计
- [x] 平滑滚动

### 🚧 Astro版本待完成

- [ ] 基础项目搭建
- [ ] 页面布局组件
- [ ] 首页
- [ ] 博客列表页
- [ ] 文章详情页
- [ ] 标签页
- [ ] 友链页
- [ ] 关于页
- [ ] 评论系统集成

## 📚 文档

- **[SETUP-GUIDE.md](astro-blog/SETUP-GUIDE.md)** - Astro完整搭建指南
- **[IMPLEMENTATION.md](blog/IMPLEMENTATION.md)** - 原站源码分析

## 🎨 已下载的原站资源

```
danarnoux-full.html      # 原站完整HTML
danarnoux-styles.css     # 原站完整CSS
```

## 🛠️ 技术栈

### 纯HTML版本
- HTML5
- CSS3 (自定义属性)
- Vanilla JavaScript
- Canvas API

### Astro版本
- Astro 5.0
- TypeScript
- MDX (Markdown扩展)
- Sass/CSS

## 📦 下一步

1. **运行 `astro-blog/start.bat`** 启动Astro项目
2. 如果遇到问题，查看 `SETUP-GUIDE.md`
3. 告诉我你想先实现哪个功能

## 💡 实现建议

**如果你想快速看到效果**：
- 先使用纯HTML版本 (`blog/index.html`)
- 可以直接在浏览器打开

**如果你想要完整功能**：
- 使用Astro版本
- 需要安装依赖（需要网络）
- 可以轻松扩展功能

## 🤝 需要帮助？

告诉我你想要：
1. **完成Astro搭建** - 创建所有页面和组件
2. **优化HTML版本** - 添加更多页面和功能
3. **集成特定功能** - 评论、搜索、RSS等
4. **部署指南** - Vercel/Netlify/GitHub Pages

## 📝 许可

此项目仅供学习参考，设计灵感来自 [danarnoux.com](https://danarnoux.com/)
