---
title: "SVG 压缩与优化"
description: "在浏览器本地清理压缩 SVG 源码、移除冗余注释与脚本属性、调节坐标小数精度并实时预览体积缩减。"
url: "https://xingzuoshe.cn/images/svg-optimizer/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# SVG 压缩与优化

> 在浏览器本地清理压缩 SVG 源码、移除冗余注释与脚本属性、调节坐标小数精度并实时预览体积缩减。

- **在线使用**: https://xingzuoshe.cn/images/svg-optimizer/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 上传 .svg 文件、直接粘贴原始 SVG 代码或点击「填入示例」。
2. 拖动「小数精度」滑块实时查看压缩前后体积对比与透明/浅色/深色背景预览。
3. 切换源码对比或一键点击「复制 SVG」「下载 SVG」。

## 下载与限制

零外部依赖，完全在浏览器内存清理与压缩；会自动剥离 script 标签与事件属性以保障安全。

## SVG 优化 vs PNG 导出

| 输出 | 特点 | 用途 |
| --- | --- | --- |
| 优化 SVG | 矢量无损、体积更小、移除脚本属性 | 图标与界面组件 |
| Favicon 包 ZIP | .ico + 多尺寸 PNG + webmanifest | 网站部署与 PWA |

## 常见问题

### 清理过程会删掉图形路径吗？

不会，仅移除注释、XML 声明、metadata、脚本与事件属性，并按指定精度四舍五入坐标。

### 生成的 favicon.ico 支持多分辨率吗？

是的，内嵌 16×16、32×32、48×48 三种 PNG 尺寸。

### SVG 文件会上传吗？

不会，解析与 ZIP 打包均在浏览器本地完成。

## 相关工具

- [Favicon 图标包生成器](https://xingzuoshe.cn/images/favicon-generator.md): 在浏览器本地将 PNG、JPG、WebP 或 SVG 一键生成多尺寸 favicon.ico、Apple Touch Icon、PWA PNG 与 site.webmanifest。
- [图片格式转换](https://xingzuoshe.cn/images/image-format-converter.md): JPG、PNG、WebP、GIF、AVIF、HEIC、HEIF、TIFF 转 JPG / PNG / WebP。
- [CSS 渐变、阴影与毛玻璃生成器](https://xingzuoshe.cn/development/css-generator.md): 零依赖可视化生成线性/径向渐变、box-shadow 与毛玻璃 backdrop-filter 效果，实时预览并一键复制 CSS。
