# 字体下载和安装指南

## 问题
原网站使用了自托管的 **Alibaba PuHuiTi**（阿里巴巴普惠体），你的项目缺少这个字体文件。

## 解决方案

### 方法 1: 下载字体文件（推荐）

1. **下载 Alibaba PuHuiTi 字体**
   - 访问：https://www.alibabafonts.com/#/font
   - 下载 AlibabaSans（即 PuHuiTi）
   - 或者从 GitHub：https://github.com/alibaba/AlibabaSans

2. **放置字体文件**
   ```bash
   mkdir -p astro-blog/public/fonts
   # 将以下文件放入该目录：
   # - AlibabaPuHuiTi-3-55-RegularL3.woff2
   # - AlibabaPuHuiTi-3-75-SemiBold.woff2
   ```

3. **在 BaseLayout.astro 中添加字体声明**
   已经在你的 `BaseLayout.astro` 中了，但需要确保路径正确

### 方法 2: 使用 Google Fonts 替代（临时方案）

如果无法获取 Alibaba PuHuiTi，可以用相似的字体：

```html
<!-- 在 BaseLayout.astro 的 <head> 中添加 -->
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600&display=swap" rel="stylesheet">
```

然后修改 CSS：
```css
--font-sans: 'Noto Sans SC', 'Inter', sans-serif;
```

## 我的建议

**告诉我你想：**
- A. 我帮你找到 Alibaba PuHuiTi 的下载链接
- B. 使用 Noto Sans SC 作为替代
- C. 你自己有字体文件，需要我帮你配置
