# 已安装的 Claude Code Skills

## 前端设计相关 Skills

已成功安装以下前端复刻和设计优化的 skills：

### 1. **frontend-design** (官方 Anthropic)
**位置**: `~/.claude/skills/frontend-design/`  
**大小**: 4.2 KB  
**来源**: [anthropics/claude-code](https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md)

**功能**:
- 创建独特的、生产级前端界面
- 避免通用的 AI 生成美学（Inter字体、紫色渐变等）
- 强调设计思维和美学方向
- 专注于排版、色彩、动效、空间构图、背景细节

**使用方法**:
```bash
/frontend-design
```

**适用场景**:
- 构建 web 组件、页面或应用
- 需要视觉冲击力和记忆点的界面
- 避免 cookie-cutter 设计

---

### 2. **distinctive-frontend** (社区)
**位置**: `~/.claude/skills/distinctive-frontend/`  
**大小**: 14 KB  
**来源**: [Koomook/claude-frontend-skills](https://github.com/Koomook/claude-frontend-skills)

**功能**:
- 四维设计方法：排版、色彩/主题、动效、背景
- 预配置的主题模板（Cyberpunk、Brutalist、Vaporwave、Nordic）
- 极端字重对比（100-200 vs 800-900）
- 编排的页面加载动画
- 分层渐变、纹理和氛围深度

**使用方法**:
```bash
/distinctive-frontend
```

**适用场景**:
- 着陆页、营销网站、作品集
- 仪表板和需要强视觉识别的应用
- 需要避免通用界面的项目

---

## Skills 特点对比

| 特性 | frontend-design | distinctive-frontend |
|------|----------------|----------------------|
| 官方支持 | ✅ Anthropic官方 | ❌ 社区 |
| 设计理念 | 大胆的美学方向 | 四维系统化方法 |
| 主题模板 | ❌ 需自定义 | ✅ 4+预设主题 |
| 动画指导 | 通用建议 | 具体模式和代码 |
| 字体策略 | 独特选择 | 极端字重对比 |
| 文件大小 | 4.2 KB | 14 KB |

---

## 使用建议

### 对于你的网站复刻项目 (danarnoux.com)

建议使用 **frontend-design**，因为：
1. 你的网站有独特的设计语言（装饰柱、meteor动画、终端组件）
2. 需要定制化而非预设主题
3. 官方 skill 更灵活，可以根据现有设计进行精确复刻

### 使用示例

启动一个前端设计会话：
```bash
/frontend-design 请帮我复刻 danarnoux.com 网站的设计细节
```

或针对特定组件：
```bash
/frontend-design 优化首页的装饰柱子动画效果，使其更加流畅和视觉突出
```

---

## 其他推荐资源

根据搜索结果，还有其他有用的资源：

- **[awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills)** - Skills、资源和工具的精选列表
- **[claude-code-skill-factory](https://github.com/alirezarezvani/claude-code-skill-factory)** - 构建自定义 skills 的工具包
- **[playwright-skill](https://github.com/lackeyjb/playwright-skill)** - 浏览器自动化 skill

---

## 验证安装

运行以下命令验证 skills 已正确安装：

```bash
ls -la ~/.claude/skills/
```

应该看到：
- `frontend-design/`
- `distinctive-frontend/`

---

## 下一步

现在你可以：
1. ✅ 使用 `/frontend-design` 开始优化网站设计
2. ✅ 对比原网站和当前实现，列出需要改进的细节
3. ✅ 使用 skill 指导进行精确的动画、排版、色彩调整

如需更多帮助，随时告诉我！
