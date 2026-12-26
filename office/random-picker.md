---
title: "随机转盘抽签与分组"
description: "零依赖使用 crypto.getRandomValues 密码学随机数的公平转盘抽奖器与名单随机分组工具。"
url: "https://xingzuoshe.cn/office/random-picker/"
lang: "zh-CN"
category: "办公工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 随机转盘抽签与分组

> 零依赖使用 crypto.getRandomValues 密码学随机数的公平转盘抽奖器与名单随机分组工具。

- **在线使用**: https://xingzuoshe.cn/office/random-picker/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 在左侧每行输入一个候选名称（最多 60 项）。
2. 点击「转动转盘」随机抽取一位幸运者。
3. 或设置组数点击「随机分组」打乱分配。

## 下载与限制

零外部依赖，采用浏览器 Web Crypto API 生成无偏随机结果。

## 功能说明

| 功能 | 随机源 | 上限 |
| --- | --- | --- |
| 转盘抽签 | crypto.getRandomValues | 最多 60 项 |
| 随机分组 | Fisher-Yates 洗牌 | 2–20 组 |

## 常见问题

### 这个随机抽签大转盘真的公平随机吗？

是的。每次转盘抽取和随机分组都调用浏览器加密安全随机接口 Web Crypto API（crypto.getRandomValues），无任何人为偏向。

### 转盘最多可以添加多少个名单或选项？

支持最多输入 60 条选项（每行一条），既可旋转大转盘抽取中奖/点名结果，也可一键均衡随机分组。

### 我输入的名单会被保存或上传吗？

不会。免登录、零外部依赖，所有名单仅保存在当前浏览器本地内存中。

## 相关工具

- [随机数、掷骰子与抛硬币](https://xingzuoshe.cn/office/random-generator.md): 基于浏览器 Web Crypto 加密级随机源生成不重复随机数、批量抽号、多面跑团骰子（D4–D100）与公平抛硬币统计，零依赖本地运行。
- [番茄钟专注计时器](https://xingzuoshe.cn/office/pomodoro-timer.md): 零依赖本地番茄工作法计时器，支持专注/短休/长休自动循环、标签页实时倒计时、今日专注清单、统计记录、自定义提示音与网页全屏。
- [AA 聚餐与旅行分账结算器](https://xingzuoshe.cn/office/expense-splitter.md): 零依赖记录多人垫付与参与分摊成员，精确到分并求解最少转账次数的结算方案，支持复制摘要、CSV 与 JSON 草稿。
