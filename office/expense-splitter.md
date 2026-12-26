---
title: "AA 聚餐与旅行分账结算器"
description: "零依赖记录多人垫付与参与分摊成员，精确到分并求解最少转账次数的结算方案，支持复制摘要、CSV 与 JSON 草稿。"
url: "https://xingzuoshe.cn/office/expense-splitter/"
lang: "zh-CN"
category: "办公工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# AA 聚餐与旅行分账结算器

> 零依赖记录多人垫付与参与分摊成员，精确到分并求解最少转账次数的结算方案，支持复制摘要、CSV 与 JSON 草稿。

- **在线使用**: https://xingzuoshe.cn/office/expense-splitter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择币种并添加/删减参与成员。
2. 填写消费项目、垫付人、金额及参与分摊的人并添加记录。
3. 查看个人收支汇总与最少转账结算方案，可复制文本、导出 CSV 或保存 JSON 草稿。

## 下载与限制

零外部依赖，内部按整数分精确计算并确定性分配尾差，保证所有人净额总和为 0。

## 结算算法特点

| 特性 | 说明 | 效果 |
| --- | --- | --- |
| 整数分精确计算 | 避免浮点 0.01 误差 | 净额总和恒为 0 |
| 贪心最少转账 | 优先大额欠款对冲大额应收 | 大幅减少转账次数 |

## 常见问题

### 某笔消费不是所有人都参加怎么办？

添加消费时取消勾选未参与的成员即可只按实际参与人分摊。

### 账单会保存到服务器吗？

不会，可点击「保存草稿 JSON」存到本地，下次再导入继续记账。

### 支持外币吗？

支持 ¥、$、€、£、R$ 切换。

## 相关工具

- [发票与报价单生成器](https://xingzuoshe.cn/office/invoice-generator.md): 零依赖制作发票/收据/报价单，自动算小计折扣税额，支持 JSON 草稿导出导入与干净打印 PDF。
- [房贷计算器](https://xingzuoshe.cn/office/loan-interest.md): 零依赖计算等额本息与等额本金月供、总利息差额对比、本息占比环图、年度还款柱状图与完整还款计划 CSV 导出。
- [随机转盘抽签与分组](https://xingzuoshe.cn/office/random-picker.md): 零依赖使用 crypto.getRandomValues 密码学随机数的公平转盘抽奖器与名单随机分组工具。
