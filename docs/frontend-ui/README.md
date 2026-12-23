# 前端 UI 开发总览

本目录用于记录 OCK 前端面板的 UI、交互、状态管理和样式系统。

双宿主候选共用前端组件，按当前宿主过滤动作；PS 独立设置窗口与工具栏缩放已在 Windows PS 2024 验收。见 [宿主兼容性](/guides/05-hosts)。

## 1. 阅读顺序

先阅读 [快速上手](/guides/03-quickstart)、[按钮与分类](/features/01-buttons)、[动作系统](/features/02-actions)、[主题与外观](/settings/01-themes)，再参照本文后续章节。

## 2. 这一部分讲什么

- 面板布局如何组织
- 工具栏、分类、按钮区如何协作
- 主题切换与局部样式如何落地
- 不同窗口尺寸和布局模式下如何自适应
- 交互模式如何影响状态、提示和执行逻辑

## 3. 关键文件

- `src/js/main/main.vue`：主面板入口和执行逻辑
- `src/js/main/components/`：设置、对话框、日志、动作选择等组件
- `src/js/main/store/kbar.ts`：核心状态与持久化
- `src/js/main/main.ts`：主题变量与启动初始化

## 4. 维护建议

- UI 改动先看 `main.vue`，再看对应组件和 store
- 任何影响布局的改动，都要同步检查响应式章节
- 任何影响执行提示或交互提示的改动，都要同步检查交互模式章节
- 任何影响主题变量的改动，都要同步检查样式与动画章节

## 5. 推荐关注点

- `showActionAlerts` 是否仍符合当前交互预期
- `showToolbar`、`showButtons` 等开关是否影响默认可见性
- `layoutMode`、`listColumns` 是否与文档保持一致
- 主题变量是否覆盖到暗色和亮色两套视觉

