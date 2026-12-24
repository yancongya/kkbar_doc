# 按钮功能

OCK 在 AE 支持 9 种动作类型，Photoshop 候选版支持其中 5 种；每个按钮可通过修饰键触发不同动作。具体支持范围见 [双宿主候选指南](/guides/05-hosts)。
![首页](/assets/images/buttons.png)

## 布局操作

右键按钮可编辑动作、复制、换分类、调整尺寸或微调位置。同尺寸相邻按钮会交换格子，其余按钮不移动；较大按钮碰撞时优先利用原空位。若旧布局已有散乱空格，在面板空白处右键选择「紧凑排列」即可按当前视觉顺序整理，保留按钮尺寸。不会在普通浏览时自动整理。

## 动作类型总览

| 类型 | 说明 | 适用场景 |
|------|------|---------|
| 📜 **[jsx / jsxbin](./03-actions-jsx)** | 执行 .jsx .jsxbin 脚本文件 | 运行自定义 ExtendScript 脚本 |
| 🎬 **[preset](./04-actions-preset)** | 应用 .ffx 动画预设 | 批量添加预设动画效果 |
| ✨ **[effect](./05-actions-effect)** | 应用 AE 内置效果 | 为选中图层添加效果 |
| 🔗 **[expression](./06-actions-expression)** | 添加表达式代码 | 驱动属性动态变化 |
| 💻 **[scriptlet](./07-actions-scriptlet)** | 执行内联代码片段 | 快速运行小段代码 |
| 📦 **[panel](./08-actions-panel)** | 打开其他 CEP 面板 | 切换到其他扩展面板 |
| 📋 **[menuItem](./09-actions-menuitem)** | 调用宿主菜单命令（AE ID/名称，PS String ID） | 执行标准菜单操作 |
| 📎 **[clipboard](./10-actions-clipboard)** | 解析剪贴板指令或复制文本 | 复制文本到剪切板、导入文件 |
| 💻 **[shellCommand](./11-actions-shell)** | 执行系统命令 | 运行外部程序或脚本 |

