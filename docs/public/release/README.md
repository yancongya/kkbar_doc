# 发布文件与兼容下载

- legacy：`latest.zip` 与 `kkbar-full.zip` 保留原 Kkbar (1.0.0) 的历史签名安装包和手动部署包，不能覆盖。完整包由 LFS 保存；Vercel 通过固定提交上的 media URL 重定向，GitHub Pages 构建须实际下载 LFS 内容。
- OCK 新版：`OCK_<version>.zxp`、`ock-full.zip`、`ock-latest.zip`、`ock-release-manifest.json`、`ock-SHA256SUMS`，仅在正式发行授权后从产品验证过的 staging 同步。版本化 ZXP 不允许同版本覆盖。
- 当前迁移候选不是公开版本，没有有效 OCK 发行清单时页面仍显示原兼容下载。产品本地构建不会改写此目录。