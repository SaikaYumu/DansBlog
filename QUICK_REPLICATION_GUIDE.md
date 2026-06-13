# 🎯 1:1 复刻快速指南

## 📸 方法 1: 截图对比（最快 - 推荐）

### 你需要做的：

1. **打开两个网页**
   - 原网站：https://danarnoux.com/
   - 你的网站：启动 `cd astro-blog && npm run dev` 然后打开 http://localhost:4321

2. **截图这些区域并发给我**：
   - [ ] 首页整体
   - [ ] 导航栏
   - [ ] Hero 区域
   - [ ] 标题和描述部分
   - [ ] Terminal Quote 组件
   - [ ] 卡片列表
   - [ ] About 页面

3. **最好并排截图**，这样我能直接看出差异

**我会告诉你**：
- 具体哪个字体大小不对（比如：原网站是 54px，你的是 48px）
- 颜色差异（比如：背景应该是 #09090b，你的是 #000）
- 间距问题（比如：padding 应该是 2rem，你的是 1.5rem）
- 动画时序差异

---

## 🤖 方法 2: 自动对比脚本（最精确）

### 安装依赖

```bash
cd D:\Project\claude-code
npm install
```

### 启动你的本地服务器

```bash
cd astro-blog
npm run dev
```

### 运行对比脚本

```bash
cd D:\Project\claude-code
npm run compare
```

### 结果

会生成：
- `screenshots/original-*.png` - 原网站截图
- `screenshots/replica-*.png` - 你的网站截图  
- `extracted-styles.json` - 提取的精确 CSS 值

**然后把 `extracted-styles.json` 发给我**，我会：
1. 对比所有 CSS 变量
2. 告诉你哪些颜色、字体、间距需要修改
3. 生成修复代码

---

## 🔍 方法 3: 手动提取（浏览器控制台）

### 步骤

1. 打开 https://danarnoux.com/
2. 按 `F12` 打开开发者工具
3. 切换到 **Console** 标签
4. 复制粘贴 `extract-styles.js` 的全部内容
5. 按回车运行
6. 样式会自动复制到剪贴板
7. 粘贴发给我

---

## 💡 为什么不是 1:1？

常见差异：

### 1. **CSS 变量值不同**
```css
/* 原网站可能是 */
--color-bg: #09090b;
--color-text: #fafafa;

/* 你的可能是 */
--color-bg: #000;
--color-text: #fff;
```

### 2. **字体加载方式不同**
原网站使用自托管的 Alibaba PuHuiTi，你可能没有这个字体

### 3. **动画参数不同**
```css
/* 原网站 */
animation: fadeIn 180ms cubic-bezier(0.76, 0, 0.24, 1);

/* 你的 */
animation: fadeIn 300ms ease-out;
```

### 4. **间距微调**
原网站经过精细调整的 padding/margin

### 5. **元素层级和结构**
HTML 结构可能略有不同

---

## ⚡ 最快路径

**组合使用**：

1. **先截图** → 发给我 → 我告诉你大方向差异
2. **运行脚本** → 发 JSON 给我 → 我给精确修复代码
3. **逐元素对比** → 对剩余细节进行手动调整

---

## 你现在想：

- [ ] A. 直接截图发给我（5分钟）
- [ ] B. 运行自动脚本（10分钟，需要 npm install）
- [ ] C. 手动提取样式（3分钟，复制粘贴）
- [ ] D. 我自己慢慢对比（1小时+）

**告诉我你选哪个，我来指导你！** 🚀
