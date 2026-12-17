# Bilibili for WebOS 源码

这是 Bilibili for WebOS **v1.2.1** 的源码。标准版的应用 ID 为 `com.bilibiliwebos.app`。[Homebrew 版的源码和安装包](https://github.com/jmxin7g/bilibili-for-webos/releases/tag/homebrew-v1.2.1)沿用早期 Homebrew ID `io.github.jmxin7g.bilibili`。

| 位置 | 内容 |
| --- | --- |
| [`app/`](app/) | 电视界面、遥控器导航、登录和播放器 |
| [`service/`](service/) | 电视端 Luna 服务入口及调用校验 |
| [`server.mjs`](server.mjs) 和同级模块 | Bilibili 接口、登录会话、媒体代理和播放逻辑 |
| [`tools/`](tools/) | webOS IPK 打包和模拟器工具 |
| [`tests/`](tests/) | 单元测试、模拟器和真机测试入口 |
| [`vendor/`](vendor/) | 随源码提供的第三方组件及其许可 |

在当前目录执行 `npm ci` 安装依赖。环境要求、测试和打包步骤见[构建指南](https://github.com/jmxin7g/bilibili-for-webos/blob/main/docs/BUILD.md)。
