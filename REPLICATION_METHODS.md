# 安装说明

## 方法 1: 浏览器提取样式（最简单）

1. 打开原网站：https://danarnoux.com/
2. 按 F12 打开开发者工具
3. 切换到 Console 标签
4. 粘贴 `extract-styles.js` 的内容并回车
5. 样式会自动复制到剪贴板，发给我

## 方法 2: Playwright 截图对比

### 安装 Playwright
```bash
cd D:\Project\claude-code
npm init -y
npm install -D playwright @playwright/test
npx playwright install chromium
```

### 运行对比
```bash
node compare-websites.js
```

会生成：
- `screenshots/original-*.png` - 原网站截图
- `screenshots/replica-*.png` - 你的网站截图
- `screenshots/diff-*.png` - 差异对比

## 方法 3: 手动逐元素复刻（最精确）

### 使用浏览器开发者工具

1. **打开两个浏览器窗口**
   - 左边：https://danarnoux.com/
   - 右边：http://localhost:4321

2. **选择元素对比**
   - 在原网站右键点击元素 → 检查
   - 查看 Computed 标签页的所有样式
   - 逐一复制到你的 CSS

3. **关键属性清单**
   ```
   ✅ font-family
   ✅ font-size
   ✅ font-weight
   ✅ line-height
   ✅ letter-spacing
   ✅ color
   ✅ background
   ✅ padding
   ✅ margin
   ✅ border
   ✅ border-radius
   ✅ box-shadow
   ✅ transform
   ✅ transition
   ✅ animation
   ```

## 方法 4: 下载原网站资源

### 下载完整网站
```bash
cd D:\Project\claude-code
wget --mirror --convert-links --adjust-extension --page-requisites --no-parent https://danarnoux.com/
```

或使用 Chrome 扩展：
- **Web Scraper** - 批量下载
- **SingleFile** - 保存完整页面
- **Copy All CSS** - 复制所有 CSS

## 方法 5: 使用设计规范工具

### 安装 VisBug (Chrome 扩展)
https://chrome.google.com/webstore/detail/visbug/

功能：
- 测量元素间距
- 复制颜色值
- 查看字体信息
- 导出样式

### 或使用 WhatFont
https://chrome.google.com/webstore/detail/whatfont/

快速识别字体。

## 方法 6: AI 视觉对比（推荐）

### 截图给我分析

1. **截取原网站的关键区域**
   - 首页 Hero
   - 导航栏
   - 卡片列表
   - Footer
   - About 页面

2. **截取你的网站相同区域**

3. **并排对比发给我**，我会告诉你：
   - 字体大小差异
   - 间距差异
   - 颜色差异
   - 动画差异

## 最快的方法 🚀

**组合使用**：

1. 运行 `extract-styles.js` 获取精确的 CSS 变量
2. 截图发给我进行视觉对比
3. 我会告诉你具体差异并修复

---

## 你想用哪个方法？

告诉我你的选择，我来帮你执行！

或者直接：
1. 截图发给我（最快）
2. 把 extract-styles.js 的输出发给我（最精确）
