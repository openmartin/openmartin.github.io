---
title: "条形码生成器"
description: "批量生成 Code128、EAN-13、UPC-A、Code39、ITF-14 等条形码，支持单条 SVG/PNG 与批量 ZIP 下载。"
url: "https://xingzuoshe.cn/images/barcode-generator/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 条形码生成器

> 批量生成 Code128、EAN-13、UPC-A、Code39、ITF-14 等条形码，支持单条 SVG/PNG 与批量 ZIP 下载。

- **在线使用**: https://xingzuoshe.cn/images/barcode-generator/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 每行输入一条条码内容（单次最多 100 条），选择对应码制。
2. 调整条宽、高度、颜色与是否显示底部文字，点击「生成条形码」。
3. 单条可下载 SVG/PNG，或点击「批量下载 ZIP」打包所有 PNG。

## 下载与限制

EAN-13、EAN-8、UPC-A、ITF-14 需满足对应数字位数与校验位规则。首次使用需加载 jsbarcode 与 fflate。

## 常见码制区别

| 码制 | 字符支持 | 常见用途 |
| --- | --- | --- |
| CODE128 | 数字、字母与符号 | 物流单号与内部资产 |
| EAN-13 / UPC-A | 固定长度纯数字+校验位 | 零售商品包装 |

## 常见问题

### 为什么 EAN-13 提示无法编码？

EAN-13 需要 12 位（自动算校验位）或 13 位且校验位正确的纯数字。

### 一次最多批量生成多少条？

单次最多 100 条，可打包为 ZIP 下载 2x 分辨率 PNG。

### 支持矢量打印吗？

支持，每张卡片都可单独下载无损 SVG。

## 相关工具

- [二维码生成器](https://xingzuoshe.cn/images/qr-code.md): 在浏览器本地实时生成文本、网址、Wi-Fi、邮件与联系人名片二维码，支持自定义配色、中心 Logo 与 PNG/SVG 导出。
- [二维码扫码识别](https://xingzuoshe.cn/images/qr-scanner.md): 在浏览器本地上传图片、粘贴截图或开启摄像头实时扫描识别二维码内容，支持一键复制与打开链接。
- [发票与报价单生成器](https://xingzuoshe.cn/office/invoice-generator.md): 零依赖制作发票/收据/报价单，自动算小计折扣税额，支持 JSON 草稿导出导入与干净打印 PDF。
