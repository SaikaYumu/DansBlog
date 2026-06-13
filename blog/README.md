# Personal Blog - Dan's Blog Clone

这是一个1:1复刻 [danarnoux.com](https://danarnoux.com/) 的个人博客网站，采用纯HTML、CSS和JavaScript构建，无需框架。

## ✨ 特点

### 设计风格
- 🏛️ **希腊古典风格**: 两侧装饰有精美的爱奥尼亚柱
- 🎨 **优雅配色**: 金色渐变主题，支持亮/暗模式切换
- 🌟 **流星动画**: 顶部装饰性流星雨效果
- ✨ **自定义光标**: 根据悬停元素智能变化的光标效果
- 💎 **卡片聚光效果**: 鼠标悬停时的动态光晕效果

### 功能特性
- 📱 **响应式设计**: 完美适配桌面和移动设备
- 🌓 **主题切换**: 支持亮色/暗色模式
- ⌨️ **终端引言**: 带有打字机效果的引言展示
- 🎭 **优雅动画**: 平滑的过渡和滚动揭示效果
- 🎯 **无障碍**: 遵循可访问性最佳实践

### 技术栈
- 纯HTML5
- CSS3 (CSS变量、Grid、Flexbox、动画)
- 原生JavaScript (无依赖)
- Canvas API (流星动画)

## 📁 文件结构

```
blog/
├── index.html          # 主页面
├── styles.css          # 样式表
├── script.js           # JavaScript逻辑
└── README.md          # 说明文档
```

## 🚀 快速开始

### 1. 直接打开
双击 `index.html` 文件即可在浏览器中打开。

### 2. 使用本地服务器（推荐）
为获得最佳体验，建议使用本地服务器：

**使用Python:**
```bash
cd blog
python -m http.server 8000
```

**使用Node.js (http-server):**
```bash
npm install -g http-server
cd blog
http-server -p 8000
```

**使用VS Code:**
安装 "Live Server" 扩展，右键点击 `index.html` 选择 "Open with Live Server"

然后访问: `http://localhost:8000`

## 🎨 自定义配置

### 修改个人信息

**1. 更新标题和描述**

在 `index.html` 中找到以下部分进行修改：

```html
<!-- 浏览器标题 -->
<title>Your Blog - Research, Engineering & Technical Notes</title>

<!-- Logo和标题 -->
<span class="brand-text">Your</span>
<span class="brand-text-italic">Blog</span>

<!-- 描述 -->
<p class="intro-description">Notes on engineering, systems, and long-form writing.</p>
```

**2. 修改社交链接**

```html
<div class="social-links">
    <a href="https://github.com/your-username" target="_blank">
        <!-- GitHub图标 -->
    </a>
    <!-- 添加更多社交链接 -->
</div>
```

**3. 自定义配色**

在 `styles.css` 中的 `:root` 部分修改CSS变量：

```css
:root {
    --color-bg: #fafafa;              /* 背景色 */
    --color-surface: #ffffff;         /* 表面色 */
    --color-text: #18181b;            /* 文字色 */
    --color-gold-start: #b47e24;      /* 金色渐变起点 */
    --color-gold-mid: #e2be6e;        /* 金色渐变中点 */
    --color-gold-end: #966616;        /* 金色渐变终点 */
}
```

**4. 添加博客文章**

在 `index.html` 中的 `.posts-grid` 部分添加新的文章卡片：

```html
<li class="post-card">
    <div class="post-tags">
        <a href="/tags/your-tag/" class="post-tag">Your Tag</a>
    </div>
    <a href="/blog/your-post/" class="post-link">
        <p class="post-meta">
            <time datetime="2026-06-13">Jun 13, 2026</time>
            <span>·</span>
            <span class="post-views">100 views</span>
        </p>
        <h3 class="post-title">Your Post Title</h3>
        <p class="post-excerpt">Your post description goes here...</p>
    </a>
</li>
```

**5. 修改终端引言**

在 `script.js` 中修改 `quotes` 数组：

```javascript
const quotes = [
    "Your custom quote here.",
    "Another inspiring quote.",
    "Keep adding more..."
];
```

**6. 更换头图**

替换 `index.html` 中的图片URL：

```html
<img src="YOUR_IMAGE_URL" alt="Hero wallpaper">
```

推荐图片来源：
- [Unsplash](https://unsplash.com/) - 免费高质量图片
- [Pexels](https://www.pexels.com/) - 免费图片和视频

### 自定义字体

当前使用的字体：
- **Sans-serif**: Inter
- **Serif**: Noto Serif SC (支持中文)
- **Brand**: Instrument Serif
- **Monospace**: JetBrains Mono

要更换字体，在 `index.html` 的 `<head>` 中修改Google Fonts链接：

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

然后在 `styles.css` 中更新字体变量：

```css
:root {
    --font-sans: 'Your Font', sans-serif;
}
```

## 🎯 特殊功能说明

### 自定义光标
光标会根据悬停的元素自动变化：
- 默认状态：圆形边框
- 悬停链接/按钮：放大并变色
- 悬停文本：缩小
- 按下时：缩小动画

在移动设备和触摸屏上自动禁用。

### 流星动画
顶部的流星雨动画会根据主题自动调整颜色：
- 亮色模式：棕金色
- 暗色模式：亮金色
- 偶尔出现蓝色流星

### 卡片聚光效果
鼠标悬停在博客卡片上时，会在鼠标位置显示金色光晕效果。

### 无障碍功能
- 支持键盘导航
- 语义化HTML标签
- ARIA标签
- 尊重用户的"减少动画"偏好设置

## 📱 浏览器支持

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Opera 76+

## 🔧 性能优化建议

### 图片优化
1. 使用WebP格式
2. 压缩图片大小
3. 使用适当的尺寸
4. 考虑使用CDN

### 字体加载
当前使用Google Fonts，可以考虑：
1. 自托管字体文件
2. 使用 `font-display: swap`
3. 只加载需要的字重

### CSS优化
1. 已使用CSS变量便于主题切换
2. 使用transform而非position做动画
3. 合理使用will-change提示浏览器

### JavaScript优化
1. 使用requestAnimationFrame做动画
2. 防抖/节流滚动事件
3. IntersectionObserver做懒加载

## 📝 待扩展功能

这个版本是静态HTML原型，可以扩展为：

### 博客系统
- 使用Markdown编写文章
- 文章列表和分页
- 标签系统
- 搜索功能

### 推荐技术栈
- **静态站点生成器**: Astro, Hugo, Eleventy
- **框架**: Next.js, Nuxt.js, SvelteKit
- **CMS**: Contentful, Strapi, Ghost
- **评论系统**: Giscus, Utterances, Disqus
- **分析**: Google Analytics, Umami, Plausible

### 后端功能
- 用户认证（GitHub OAuth）
- 评论系统
- 阅读统计
- RSS订阅

## 🐛 已知问题

1. **自定义光标**: 在某些浏览器上可能不够流畅
2. **流星动画**: 高DPI屏幕可能略微影响性能
3. **移动端**: 柱子装饰在小屏幕上已隐藏

## 📄 许可证

本项目仅供学习和个人使用。原始设计归 [Dan Arnoux](https://danarnoux.com/) 所有。

## 🙏 致谢

- 设计灵感: [Dan Arnoux](https://danarnoux.com/)
- 图标: Heroicons
- 字体: Google Fonts

## 📮 联系方式

如有问题或建议，欢迎提Issue或PR。

---

**享受创作！** ✨
