# 旅行足迹 · 手机试用版

打开站点即可试用，无需注册。支持地球足迹、照片、换装、评价、集章与手帐导出。新设备从空白旅册开始。

## 手机打开

- 电脑访问已发布的网站，点击「手机扫码打开」。二维码仅包含站点网址。
- iPhone 用 Safari 打开网页，轻点共享，选择「添加到主屏幕」。如出现「作为网页 App 打开」，请开启。[Apple 使用说明](https://support.apple.com/zh-cn/guide/iphone/iphea86e5236/27/ios/27)
- 安卓用 Chrome 打开，点右上角菜单，选择安装或添加到主屏幕。[Chrome 使用说明](https://support.google.com/chrome/answer/9658361?hl=zh-Hans&co=GENIE.Platform%3DAndroid)
- 建议先从主屏幕图标重新打开，再导入私人备份。可到「我的 → 备份与恢复」查看离线资源状态。首次加载需要网络。浏览器如果不提供安装入口，直接在网页中试用即可。

## 数据与隐私

记录保存在当前设备和当前浏览器的本地存储中。本站没有同步服务器。系统分享仅在你主动操作时调用。浏览器和独立网页应用的存储可能不同，换浏览器、换网址或清理数据前请下载完整备份。

点击首页「导入备份」或「我的 → 备份与恢复 → 选择 JSON 备份」。核对数量后再确认，恢复会替换当前旅册。请勿把个人版 HTML、备份、照片或手帐上传到此仓库。请仅在你信任的站点上导入个人资料，避免与不受信任的网页共用域名。

## 发布

本项目已经构建好，直接使用静态文件。请把 index.html、manifest.webmanifest、sw.js、三张图标和本说明一起放在仓库根目录。启用 GitHub Pages 的分支发布，选择主分支与根目录。[GitHub Pages 设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

离线缓存仅保存站点文件。更新时请一起上传配套的 index.html 和 sw.js，再联网重开。建议保持仓库名称和访问路径不变。

网站二维码在设备上生成。使用 QRCode for JavaScript（Kazuhiko Arase，来自 qrcode-terminal），许可说明随 index.html 提供。
