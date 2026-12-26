---
title: "在 debian 12 安装微信"
description: "Debian 12 安装原生 Linux 微信 deb 包实操记录：解决缺少 libatomic.so.1 导致点击图标闪退，以及 4K 屏幕下 KDE 缩放窗口过小的环境变量设置方法。"
url: "https://xingzuoshe.cn/install-wechat-on-debian-12.html"
lang: "zh-CN"
date: "2024-08-29"
author: "Martin"
category: "Linux"
tags: ["debian", "wechat"]
---

# 在 debian 12 安装微信

- **原文链接**: https://xingzuoshe.cn/install-wechat-on-debian-12.html
- **发布日期**: 2024-08-29 | **分类**: Linux

之前在 linux 上用微信只能用 deepin 打包的基于 wine 的微信，经常会异常退出，使用起来也不流畅，但是现在微信在linux 上有原生版本了

[https://github.com/lovechoudoufu/wechat_for_linux](https://github.com/lovechoudoufu/wechat_for_linux)

下载最新版，直接安装 deb 包，但是安装之后，点击图标之后闪退，没打开登陆窗口。

这时候可以直接在命令行输入`wechat`，看看有什么报错信息，我的情况提示下面的错误

```
error while loading shared libraries: libatomic.so.1: cannot open shared object file: No such file or directory
```

马上安装对应的包

```
sudo apt-get install libatomic1
```

然后就可以登陆，但是窗口有点小，因为我的屏幕是4K屏幕，KDE Plasma 桌面缩放设置成了 200% ，这个微信使用 QT 开发的，所以需要设置一下环境变量，让微信的也显示成 200%

![weichat desktop](https://xingzuoshe.cn/images/wechat_desktop.png)

如果用命令行启动的话，在命令行 `export QT_SCALE_FACTOR=2`

这样使用起来就比较完美了，支持通讯录，搜一搜，视频号，小程序

![weichat demo](https://xingzuoshe.cn/images/wechat_demo.png)

看来这个包看起来是给 kylin 开发的，所以打的包里有 `/etc/lsb-release`

```
DISTRIB_ID=Kylin
DISTRIB_RELEASE=V10
DISTRIB_CODENAME=kylin
DISTRIB_DESCRIPTION="Kylin V10 SP1"
DISTRIB_KYLIN_RELEASE=V10
DISTRIB_VERSION_TYPE=enterprise
DISTRIB_VERSION_MODE=normal
```

还有一些其他配置信息，伪装成国产操作系统，更多信息可以查看下面的连接

1. [https://www.52pojie.cn/thread-1896902-1-1.html](https://www.52pojie.cn/thread-1896902-1-1.html)
2. [https://github.com/7Ji-PKGBUILDs/wechat-universal-bwrap](https://github.com/7Ji-PKGBUILDs/wechat-universal-bwrap)
3. [https://aur.archlinux.org/packages/wechat-universal-bwrap](https://aur.archlinux.org/packages/wechat-universal-bwrap)

2024-11-20 更新 微信官方出了 linux 包

[https://linux.weixin.qq.com/](https://linux.weixin.qq.com/)

直接安装就行，非常完美，支持朋友圈，视频号，如果显示太小，可以参考上面的设置 `QT_SCALE_FACTOR=2`
