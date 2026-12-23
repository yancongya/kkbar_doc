# OCK · 官方网站

[正式官网](https://kkbar.itycon.cn/) · [GitHub Pages 文档镜像](https://yancongya.github.io/kkbar_doc/)

One Click is OK。基于 VitePress、Vue 3、GSAP 和 Tailwind CSS 的统一网站，采用同一品牌配置管理落地页、用户文档和下载页。OCK 是 Kkbar 的新品牌，目前正式下载仍为旧版兼容包，待新版本完成公开发行。

## 结构

| 路径 | 用途 |
| --- | --- |
| `docs/.vitepress/theme/LandingPage.vue` | 正式网站首页与功能演示 |
| `docs/guides/`、`features/`、`icons/`、`settings/`、`troubleshooting/`、`legal/` | 文档页面 |
| `docs/public/assets/` | 网站静态素材 |
| `docs/public/release/` | 已授权公开的版本文件、校验清单与兼容下载 |
| `index.html`、`css/`、`landing/` | 历史静态样例与未完成的 Astro 试验，不参与正式构建 |

## 开发与部署

```sh
yarn install --frozen-lockfile
yarn dev
yarn build
yarn preview
```

- Vercel 正式域名根路径：`yarn docs:build:vercel`。
- GitHub Pages 兼容镜像：工作流从站点仓库 master 构建，按实际仓库名确定 base；本地可用 `SITE_BASE=/kkbar_doc/` 或 `/ock_doc/` 验证子路径。
- 产品私有仓库以 `website/` 子模块固定此独立仓库版本，网站只有这一份源码。
- 老 Kkbar 完整安装包保留原始 LFS 文件和旧下载路径，Vercel 使用校验过的历史文件重定向，Pages 构建取得实际 LFS 对象；旧版手动部署 ZIP 不改。新 OCK 发版使用独立公开文件名和清单，不覆盖历史下载。

只有经过授权的公开版本可以同步并触发部署。Orbit 授权后端保持原有产品身份。