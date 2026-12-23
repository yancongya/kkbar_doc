# 安装

![首页](/assets/images/install.png)

## 系统要求

:::warning ⚠️ 系统要求

- Adobe After Effects CC 2020+
- Windows 10+ / macOS 10.15+

以上为旧版安装要求，不代表所有版本与系统组合均实测。双宿主候选在 Windows AE 2025 与 PS 2024（25.7）已验收，尚未发布；macOS 正式安装/升级与其他 PS 版本仍待验证。详见 [双宿主候选版](./05-hosts.md)。
:::

## 安装方式

:::warning 品牌迁移说明
OCK 是 Kkbar 新品牌。当前公开下载仍是原兼容版；只有 OCK 正式发行包才应使用 `com.OCK.cep` 安装。不同 ID 不能与旧扩展并行使用同一数据目录。Windows 本机迁移已测试，macOS 正式升级流程仍待验收。
:::

从[官方下载页](https://ock.itycon.cn/#download)获取安装包。也可以直接下载[完整安装包（ZIP）](https://ock.itycon.cn/release/kkbar-full.zip)，其中包含签名安装包和手动部署包。

:::code-group

```bash
1. 下载并解压完整安装包
2. 使用 ZXP Installer 打开其中的 `com.Kkbar.cep.zxp`
3. 完成安装后重启 Adobe After Effects
4. 在菜单栏选择 窗口 > 扩展 > Kkbar
```

```bash
1. 下载 [CEP 手动部署包](https://ock.itycon.cn/release/latest.zip)
2. 将压缩包内容解压到名为 `com.Kkbar.cep` 的文件夹
3. 将该文件夹复制到 CEP 扩展目录（见下方说明）
4. 重启 Adobe After Effects
5. 在菜单栏选择 窗口 > 扩展 > Kkbar
```

:::

:::details 📁 CEP 扩展目录路径

- **Windows 用户级**：`%APPDATA%\Adobe\CEP\extensions\`
- **Windows 系统级**：`C:\Program Files (x86)\Common Files\Adobe\CEP\extensions\`
- **macOS**：`~/Library/Application Support/Adobe/CEP/extensions/`
  :::

## 首次启动

旧版 Kkbar 首次启动时会创建 `KkbarDB`；OCK 正式新装默认使用 `OCKDB`，旧库可按迁移说明保留和迁入。双宿主候选使用 AE main.json、PS ps.json 和共享 icons/；实际路径由目标 CEP 宿主和当前系统用户决定，可在 **设置 > 数据库** 查看或更改。

初始状态下没有任何按钮和分类，需要手动创建。

:::tip 💡 建议
首次使用建议在 **设置 > 数据库** 中自定义数据库目录，便于后续管理数据文件。
:::

