# OCK 网站（独立仓库）

本仓库维护 OCK（原 Kkbar）面向用户的官网与文档，产品源码在独立私有仓库。本仓库不包含 CEP 产品源代码、授权凭据或用户数据。

- 正式站点由 VitePress 构建：`docs/.vitepress/theme/Layout.vue` 将首页交给 `LandingPage.vue`，其他路由使用文档布局。
- `docs/` 包含用户指南、功能、图标、设置、排错、下载与法律文档。修改时核对实际产品行为及导航链接；不要为未公开版本承诺已发布功能。
- 根目录旧静态样例和未完成的 Astro 试验已从当前树移除，历史 Git 提交仍可恢复。
- `yarn install --frozen-lockfile`、`yarn dev`、`yarn build`；Vercel 使用 `yarn docs:build:vercel`。GitHub Pages 仅部署 `scripts/build-legacy-pages.cjs` 生成的迁移跳转及原始旧 ZIP。正式站唯一为 https://ock.itycon.cn/。
- 产品工作区通过 `website/` Git 子模块固定此仓库的一个提交；此仓库独立提交和推送。产品构建不直接写入网站；本仓库只接收受控且已授权的公开发行文件。
- 原 Kkbar 下载路径和 LFS 原包必须保留。未验证 OCK 正式发行清单前，下载页只展示旧版兼容入口。不得将私有源码、凭据、个人数据库或未经批准的候选发行物同步到本仓库。