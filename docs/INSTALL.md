# LG 电视图文安装指南

[返回项目首页](../README.md) · [下载最新版](https://github.com/jmxin7g/bilibili-for-webos/releases/latest)

准备一台 LG webOS 电视、一台装有 [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop/releases/latest) 的电脑，以及用于登录 Developer Mode 的 [LG Developer 账号](https://webostv.developer.lge.com/develop/getting-started/developer-mode-app)。开始前，把电脑和电视连到**同一个局域网**。

## 先下载 IPK

打开 [最新发布页](https://github.com/jmxin7g/bilibili-for-webos/releases/latest)，在 **Assets** 下载文件名以 `com.bilibiliwebos.app_` 开头的 `.ipk`。这是标准版。要沿用旧 Homebrew 应用 ID `io.github.jmxin7g.bilibili`，请下载 [Homebrew 版 v1.2.1](https://github.com/jmxin7g/bilibili-for-webos/releases/tag/homebrew-v1.2.1) 的 IPK。标准版和 Homebrew 版分别保存本地数据。

## 1. 在电视开启 Developer Mode

![电视端操作示意图，标出 Dev Mode Status、Key Server、IP Address 和 Passphrase](screenshots/install/01-developer-mode.png)

1. 在 LG 电视的应用商店搜索并安装 **Developer Mode**，打开后用 LG Developer 账号登录。
2. 把 **Dev Mode Status** 切到 **ON**，按提示重启电视。
3. 重启后再次打开 **Developer Mode**，确认 **Dev Mode Status** 仍然开启。打开 **Key Server**，记下电视 IP 和 **Passphrase**。

[查看 LG 官方电视界面截图和配对说明](https://webostv.developer.lge.com/develop/getting-started/developer-mode-app)

## 2. 在电脑上配对电视

1. 打开 **webOS Dev Manager**，进入左下角 **Settings → Devices → Add new device…**。选择 **Use Developer Mode**，点击 **Next**。

<details>
<summary>查看实际的 Connection Mode 界面</summary>

![Connection Mode 向导，选中 Use Developer Mode，右下角是 Next](https://github.com/user-attachments/assets/aac75088-c86e-439f-85cc-155ed3a85a49)

</details>

2. 到 **Setup Device** 页面后，在 **Address** 填写你自己电视的 IP，在 **Dev Mode passphrase** 填写电视上显示的口令，注意大小写。用户名 **prisoner** 和端口 **9922** 保持默认。
3. 点击右下角 **Finish**。配对成功后，可以在 Dev Manager 的设备菜单里选到这台电视。

![Setup Device 的实际空白配对表单，包含 Address、Dev Mode passphrase 和 Finish](https://github.com/user-attachments/assets/e870575d-7659-4156-a9c7-f2f106ad6794)

## 3. 安装 IPK 并启动

1. 在 Dev Manager 选择电视，进入左侧 **Apps**，切到 **Installed**。
2. 点右上角 **Install**，在文件选择窗口选中已下载的 `.ipk`，点击 **打开**。
3. 等应用出现在 **Installed** 列表里，再到电视主页打开 **bilibili**。截图展示的是旧版安装界面。

![Dev Manager 的实际应用页，左侧是 Apps，上方是 Installed，右上角是 Install](https://github.com/user-attachments/assets/4f18a295-39cc-48d3-be2a-8d0751f6d0b2)

## 4. 第一次使用

打开右上角头像菜单，进入 **设置 → 扫码登录**，用手机哔哩哔哩 App 扫描电视上的二维码，并在手机上确认。

**从 v1.0.3 升级。** 旧标准版和旧 Homebrew 版的应用 ID 都与 v1.0.4 不同。请安装新包并重新扫码，旧版本机保存的续播记录和偏好不会自动迁移。

**删除旧版。** 从 v1.0.3 升级时，旧版仍会保留，电视主页可能同时出现两个 bilibili 图标。确认新版能正常播放后，在 Dev Manager 的 **Apps → Installed** 里找到应用 ID 为 `com.jinmx.independent.playback`（旧标准版）或 `io.github.jmxin7g.bilibili`（旧 Homebrew 版）的那一项并删除。删除会一并清除旧版在电视上的登录状态和续播记录。

要延长 Developer Mode，请在 **Remain Session** 归零前打开 Developer Mode 并点击 **EXTEND**。

## 配对不上时

- 在电视上打开 **Developer Mode**，确认 **Dev Mode Status** 和 **Key Server** 已开启，再按屏幕显示的 IP 和区分大小写的 **Passphrase** 重新配对。
- 确认电脑和电视所在的网络允许设备互相访问。访客 Wi-Fi 有时会隔离设备。

## 命令行安装

<details>
<summary>展开 webOS CLI 配对和安装命令</summary>

在电脑安装 LG 的 webOS CLI。运行 `ares-setup-device` 添加电视。以下以设备名 `my-tv` 为例，端口为 `9922`，SSH 用户为 `prisoner`。

在电视的 **Developer Mode** 里打开 **Key Server**。然后在电脑终端获取配对密钥，按提示输入电视显示的 Passphrase。

```sh
ares-novacom --device my-tv --getkey
```

进入存放 IPK 的目录。请用实际设备名和安装包文件名。

```sh
ares-install -d my-tv com.bilibiliwebos.app_1.2.1_all.ipk
ares-launch -d my-tv com.bilibiliwebos.app
```

</details>
