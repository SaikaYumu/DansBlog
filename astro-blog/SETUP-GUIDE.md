# Astro完整版博客搭建指南

## 🚀 快速开始

### 方法1: 自动创建（推荐，需要网络）

```bash
# 在命令行中运行
cd D:/Project/claude-code
npm create astro@latest astro-blog

# 选择以下选项:
# - Template: Empty
# - TypeScript: Yes, strict
# - Install dependencies: Yes
# - Git: No

cd astro-blog
npm run dev
```

### 方法2: 手动创建（网络不好时）

我已经为你创建了基础的 `package.json` 和 `astro.config.mjs`。

```bash
cd D:/Project/claude-code/astro-blog
npm install
```

## 📁 完整项目结构

```
astro-blog/
├── public/
│   ├── fonts/              # 字体文件
│   ├── images/             # 静态图片
│   └── favicon.svg
├── src/
│   ├── components/         # 可复用组件
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── PostCard.astro
│   │   ├── TerminalQuote.astro
│   │   └── Columns.astro
│   ├── layouts/            # 页面布局
│   │   └── BaseLayout.astro
│   ├── pages/              # 路由页面
│   │   ├── index.astro     # 首页 /
│   │   ├── blog/
│   │   │   ├── index.astro  # 博客列表 /blog
│   │   │   └── [slug].astro # 文章页 /blog/my-post
│   │   ├── tags/
│   │   │   ├── index.astro  # 标签页 /tags
│   │   │   └── [tag].astro  # 单个标签 /tags/ai
│   │   ├── links.astro      # 友链 /links
│   │   └── about.astro      # 关于 /about
│   ├── content/            # 文章内容
│   │   ├── config.ts
│   │   └── blog/
│   │       ├── post-1.md
│   │       ├── post-2.md
│   │       └── ...
│   ├── styles/             # 全局样式
│   │   └── global.css
│   └── scripts/            # 客户端脚本
│       ├── cursor.ts
│       ├── meteors.ts
│       └── theme.ts
├── astro.config.mjs        # Astro配置
├── package.json
└── tsconfig.json
```

## 📝 核心文件创建

### 1. BaseLayout.astro

```astro
---
// src/layouts/BaseLayout.astro
interface Props {
  title: string;
  description?: string;
}

const { title, description = "Notes on engineering, systems, and long-form writing." } = Astro.props;
---

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <meta name="description" content={description}>
    
    <!-- 字体 -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Serif+SC:wght@400;600&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=optional" rel="stylesheet">
    
    <link rel="stylesheet" href="/styles/global.css">
</head>
<body>
    <slot />
    
    <script src="/scripts/cursor.js"></script>
    <script src="/scripts/theme.js"></script>
    <script src="/scripts/meteors.js"></script>
</body>
</html>
```

### 2. 首页 index.astro

```astro
---
// src/pages/index.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import { getCollection } from 'astro:content';

const allPosts = await getCollection('blog');
const latestPosts = allPosts
  .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
  .slice(0, 6);
---

<BaseLayout title="Your Blog - Research, Engineering & Notes">
    <!-- 希腊柱 -->
    <div class="parthenon-grp parthenon-grp-left" aria-hidden="true">
        <!-- SVG柱子 -->
    </div>
    
    <!-- 流星层 -->
    <div class="meteor-layer" aria-hidden="true">
        <canvas id="meteor-canvas"></canvas>
    </div>
    
    <!-- Header -->
    <header class="site-header">
        <nav class="page-shell">
            <div class="nav-left">
                <a href="/" class="brand-link">
                    <span class="brand-wordmark">Your Blog</span>
                </a>
                <div class="nav-links">
                    <a href="/" class="nav-item nav-item-active">Home</a>
                    <a href="/blog" class="nav-item">Blog</a>
                    <a href="/tags" class="nav-item">Tags</a>
                    <a href="/links" class="nav-item">Links</a>
                    <a href="/about" class="nav-item">About</a>
                </div>
            </div>
            <div class="nav-right">
                <button id="theme-toggle" class="icon-button">🌙</button>
            </div>
        </nav>
    </header>
    
    <!-- Main -->
    <main class="page-shell main-content">
        <!-- Hero Section -->
        <section class="hero-section">
            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200" alt="Hero">
        </section>
        
        <!-- 最新文章 -->
        <section class="posts-section">
            <h2>Latest Posts</h2>
            <div class="posts-grid">
                {latestPosts.map(post => (
                    <article class="post-card">
                        <a href={`/blog/${post.slug}`}>
                            <h3>{post.data.title}</h3>
                            <p>{post.data.description}</p>
                            <time>{post.data.pubDate.toLocaleDateString()}</time>
                        </a>
                    </article>
                ))}
            </div>
        </section>
    </main>
    
    <!-- 自定义光标 -->
    <div class="app-cursor"></div>
</BaseLayout>
```

### 3. Content配置

```typescript
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    tags: z.array(z.string()).default([]),
    heroImage: z.string().optional(),
  }),
});

export const collections = { blog };
```

### 4. 示例文章

```markdown
---
# src/content/blog/getting-started.md
title: 'Getting Started with AI Research'
description: 'A comprehensive guide to starting your journey in AI'
pubDate: 2026-06-13
tags: ['AI', 'Research', 'Tutorial']
---

# Getting Started with AI Research

This is your first blog post...

## Introduction

Lorem ipsum dolor sit amet...
```

### 5. 博客列表页

```astro
---
// src/pages/blog/index.astro
import BaseLayout from '../../layouts/BaseLayout.astro';
import { getCollection } from 'astro:content';

const allPosts = await getCollection('blog');
const sortedPosts = allPosts.sort((a, b) => 
  b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
);
---

<BaseLayout title="Blog - All Posts">
    <main class="page-shell">
        <h1>Blog</h1>
        <p>Research notes, engineering logs, and technical essays.</p>
        
        <div class="posts-list">
            {sortedPosts.map(post => (
                <article class="post-card">
                    <a href={`/blog/${post.slug}`}>
                        <div class="post-tags">
                            {post.data.tags.map(tag => (
                                <span class="tag">{tag}</span>
                            ))}
                        </div>
                        <h2>{post.data.title}</h2>
                        <p>{post.data.description}</p>
                        <time>{post.data.pubDate.toLocaleDateString()}</time>
                    </a>
                </article>
            ))}
        </div>
    </main>
</BaseLayout>
```

### 6. 文章详情页

```astro
---
// src/pages/blog/[slug].astro
import { getCollection } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map(post => ({
    params: { slug: post.slug },
    props: { post },
  }));
}

const { post } = Astro.props;
const { Content } = await post.render();
---

<BaseLayout title={post.data.title} description={post.data.description}>
    <article class="page-shell article-content">
        <header>
            <h1>{post.data.title}</h1>
            <time>{post.data.pubDate.toLocaleDateString()}</time>
            <div class="tags">
                {post.data.tags.map(tag => (
                    <a href={`/tags/${tag}`} class="tag">{tag}</a>
                ))}
            </div>
        </header>
        
        <Content />
    </article>
</BaseLayout>
```

## 🎨 复用现有样式

把我们之前创建的 `blog/styles.css` 复制到 `astro-blog/src/styles/global.css`

## 🎯 关键优势

### 相比纯HTML版本：

1. **自动路由** - 创建文件就是创建页面
2. **Markdown支持** - 直接写MD，自动转HTML
3. **组件复用** - Header/Footer写一次用到处
4. **类型安全** - TypeScript支持
5. **自动优化** - 图片、CSS、JS自动优化
6. **SSG** - 构建成纯静态HTML，速度快
7. **热更新** - 开发时修改即刷新

## 📦 安装和运行

```bash
cd D:/Project/claude-code/astro-blog
npm install
npm run dev
```

访问: http://localhost:4321

## 🚀 部署

### Vercel (推荐)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# 上传 dist/ 文件夹
```

### GitHub Pages
```bash
npm run build
# 推送 dist/ 到 gh-pages 分支
```

## 💡 下一步

安装成功后，我可以帮你：

1. ✅ 创建完整的组件 (Header, Footer, PostCard等)
2. ✅ 迁移所有CSS和JavaScript
3. ✅ 创建示例文章
4. ✅ 实现标签系统
5. ✅ 添加搜索功能
6. ✅ 集成评论系统 (Giscus)
7. ✅ SEO优化
8. ✅ RSS Feed

## 🤔 需要帮助？

如果你在安装过程中遇到问题，或者想让我：
- 创建完整的组件代码
- 迁移现有功能
- 添加新功能
- 优化性能

随时告诉我！
