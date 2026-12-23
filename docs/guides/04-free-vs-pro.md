# 免费版与付费支持

OCK 的基础动作、按钮与分类、主题、图标库和本地导入导出均可使用。付费支持后可向开发者获取 Orbit 授权码；联网验证通过后，当前安装可跳过关于页启动封面并使用云备份。授权码不是在应用内购买，价格和授权政策以开发者提供的信息为准。

![首页](/assets/images/vs.png)

## 功能对比

| 功能 | 未解锁 | 已解锁 |
|------|--------|--------|
| 动作、按钮与分类、主题、图标库、本地导入导出 | 可用 | 可用 |
| 启动封面 | 未保存授权码，或 Orbit 明确拒绝授权时，启动会显示封面 | 联网复核通过后不弹封面；手动打开关于页可直接查看内容 |
| 首页“关于”固定按钮 | 显示，并占用一个固定按钮位置 | 隐藏，释放该固定位置 |
| 云备份 | 受授权限制 | 授权验证通过后可用；还需登录 GitHub |

未解锁时，设置中的“云备份”标签会显示锁标记；点击会提示先联网验证 Orbit 授权码，并导航到关于页。标签中的关于信息图标仍可用于打开关于页。已有授权码时，临时断网或服务不可用不会使封面弹出，也不会当作授权验证通过。

## 如何获取并激活授权码

![关于页](/assets/images/unlock.webp)

### 1. 打开关于页

可从 AE 扩展标题旁的 **≡ → 关于 OCK…** 打开；也可点设置页「云备份」标签旁的信息图标。未解锁时，首页固定的「关于」按钮仍可用；若先显示封面，点击封面即可进入内容。

### 2. 选择支持方式

关于页“支持”区域提供以下方式：

<div style="display: flex; gap: 24px; align-items: flex-start; flex-wrap: wrap; margin: 16px 0;">
  <div style="text-align: center;">
    <p><strong>💰 支付宝</strong></p>
    <img src="/assets/images/author-alipay-qrcode.jpg" alt="支付宝收款码" style="max-width: 180px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);" />
  </div>
  <div style="text-align: center;">
    <p><strong>💬 微信</strong></p>
    <img src="/assets/images/author-wechat-qrcode.jpg" alt="微信收款码" style="max-width: 180px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);" />
  </div>
</div>

**⚡ 爱发电**：[点击跳转到爱发电页面](https://ifdian.net/item/996fc7123f2c11f1982e5254001e7c00){target="_blank"}

完成支持后，通过相应渠道联系开发者获取 Orbit 授权码。原有支付方式和产品政策以开发者公布的信息为准。

### 3. 在线验证授权码

1. 在关于页“支持”区域点击“解锁高级功能”。
2. 输入 Orbit 授权码并点击“验证”。
3. OCK 会联网请求 Orbit 授权服务；验证成功后，当前安装解锁云备份并跳过关于页封面。

旧版授权码可能保存在面板缓存。双宿主候选版使用同一系统用户受保护的授权凭证（Windows DPAPI / macOS Keychain），与 GitHub 登录分开；启动和手动打开关于页时向 Orbit 复核。候选真实在线授权尚未端到端验收。授权与当前安装标识关联；更换设备或重装后如无法验证，请联系开发者处理授权迁移，不要假设授权可自动转移。

### 重置或解绑

解锁输入框中的“重置”会请求 Orbit 解绑当前安装。解绑成功后才清除本地授权码并恢复未解锁状态；若请求失败，页面会提示解绑失败，本地状态不会按成功处理。操作需要网络连接。

## 云备份还需要 GitHub 登录

Orbit 授权只解锁 OCK 的云备份入口，不代替 GitHub 登录。用户仍需在 OCK 中使用 Orbit OAuth 获取 Token，或粘贴自己的 GitHub Token；OCK 直接与 GitHub Gist 交互。详见[云备份指南](/settings/03-cloud-backup)。
