# Bilibili for WebOS

面向 **LG webOS 电视**的第三方哔哩哔哩客户端。用遥控器浏览推荐、搜索视频、选集和播放。安装完成后，播放器和服务都在电视上运行，日常观看可以关掉电脑。

[**下载最新版**](https://github.com/jmxin7g/bilibili-for-webos/releases/latest) · [**图文安装指南**](docs/INSTALL.md) · [问题反馈](https://github.com/jmxin7g/bilibili-for-webos/issues/new/choose)

![LG 电视上的哔哩哔哩播放器，展示进度条、画质、倍速和弹幕控制](docs/screenshots/player.jpg)

## 安装到电视

1. 打开 [最新版发布页](https://github.com/jmxin7g/bilibili-for-webos/releases/latest)，在 **Assets** 下载以 `com.bilibiliwebos.app_` 开头的 **.ipk**。
2. 在 LG 电视上开启 **Developer Mode**。电脑和电视连上同一局域网，再用 [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop/releases/latest) 配对。
3. 在 Dev Manager 选择电视，进入 **Apps → Installed → Install**，选中下载的 IPK。安装后，在电视主页打开 **bilibili**。

**从 v1.0.3 升级**时，标准版和旧 Homebrew 版用户都需要另装新版并重新扫码。旧版的本地续播记录和偏好不会自动迁移。确认新版能正常使用后，可以在 Dev Manager 的 **Apps → Installed** 里删除旧版，避免电视主页出现两个 bilibili 图标。[查看配对和安装的详细步骤](docs/INSTALL.md)

**Homebrew 安装**请使用 [独立的 Homebrew 版 v1.2.1](https://github.com/jmxin7g/bilibili-for-webos/releases/tag/homebrew-v1.2.1)。它沿用早期 Homebrew ID `io.github.jmxin7g.bilibili`，可与标准版并存。[查看社区目录进度](https://github.com/webosbrew/apps-repo/issues/385)

## 可以做什么

- **浏览和搜索。** 看推荐、热门、分区和 UP 主投稿。用屏幕键盘输入关键词、BV 号、剧集链接或 `ss` / `ep` 编号。
- **选集和续播。** 在详情页选择普通多 P 视频或剧集的分集，在首页「继续观看」接着播放。
- **控制播放。** 按遥控器确认键打开控制栏，切换画质、倍速、弹幕和可用字幕。控制栏收起时，左右键可快退或快进 10 秒。
- **扫码登录。** 打开右上角头像菜单，进入 **设置 → 扫码登录**，用手机哔哩哔哩 App 扫码并确认，即可访问关注更新、历史、收藏和稍后再看。

<details>
<summary>查看搜索和视频详情截图</summary>

<table>
  <tr>
    <td width="50%" align="center"><img src="docs/screenshots/search.jpg" alt="电视上的搜索结果和屏幕键盘"><br><strong>遥控器搜索</strong></td>
    <td width="50%" align="center"><img src="docs/screenshots/video-detail.jpg" alt="视频详情、播放入口与相关推荐"><br><strong>视频详情</strong></td>
  </tr>
</table>

</details>

## 兼容性与反馈

开发目标为 **LG webOS TV 26**。v1.2.1 已在 LG G6 上验证覆盖安装，并在 webOS TV 26 模拟器上验证主要页面布局和基础播放。其他机型及画质的表现取决于片源、账号和电视的解码能力。

遇到问题时，请附上电视型号、webOS 版本、应用版本和复现步骤。[提交问题反馈](https://github.com/jmxin7g/bilibili-for-webos/issues/new/choose)

## 隐私与账号

- **登录信息只留在电视上。** 扫码后，登录 Cookie 由应用自带的服务保存在电视本机，不会上传到本项目或其他第三方服务器。
- **只连接哔哩哔哩。** 应用直接访问哔哩哔哩的接口和视频 CDN，不经过中转服务器。
- **观看进度存在本机。** 首页「继续观看」使用电视本地记录。登录后的观看历史、收藏等来自你的哔哩哔哩账号。
- **随时退出。** 打开右上角头像菜单，在 **设置** 中选择 **退出当前账号**，会删除这台电视上保存的该账号登录信息。

## 源码与构建

[浏览源码](source/) · [构建命令和发布版源码](docs/BUILD.md) · [自动测试](https://github.com/jmxin7g/bilibili-for-webos/actions/workflows/test.yml)

本项目由独立开发者维护，以 [MIT 许可证](LICENSE)开源。Bilibili 和 LG 的名称与标识归各自权利人所有，不在该许可范围内。
