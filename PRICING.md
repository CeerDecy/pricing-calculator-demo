# Novita Sandbox 定价（本地数据源）

> 来源：[飞书 Wiki · Pricing](https://ppio-cloud.feishu.cn/wiki/XifzwFhxui3GwmkQDhUcwOdRnqh)（原始出处 [novita.ai/docs/guides/sandbox-pricing](https://novita.ai/docs/guides/sandbox-pricing)）
> 同步日期：2026-08-17 · 货币：USD

## 计费概述

Sandbox **运行**时按秒计费 CPU 与内存；**暂停**后 CPU 与内存停止计费，磁盘数据转为持久存储，仅超出免费额度的部分计费。

## 计费项

| 计费项 | 说明 |
|---|---|
| CPU | 按 vCPU 核数 × 使用时长计费，精确到秒；Sandbox 停止后停止计费 |
| RAM（内存） | 按分配内存容量 × 使用时长计费，精确到秒；Sandbox 停止后停止计费 |
| 临时存储（Ephemeral Storage） | 每个 Sandbox 运行时含 20 GB，免费；暂停后数据转为持久存储 |
| 模板（Templates） | 当前免费 |

## 费率

### CPU

单价：**$0.0000098 / 核·秒**，1–8 核线性定价。

| vCPU（核） | 单价 |
|---|---|
| 1 | $0.0000098/s |
| 2 | $0.0000196/s |
| 3 | $0.0000294/s |
| 4 | $0.0000392/s |
| 5 | $0.000049/s |
| 6 | $0.0000588/s |
| 7 | $0.0000686/s |
| 8 | $0.0000784/s |

### RAM（内存）

单价：**$0.0000032 / GiB·秒**。有效取值：512 MiB–8192 MiB，须为 512 MiB 的倍数。

| 内存 | 单价 |
|---|---|
| 512 MiB | $0.0000016/s |
| 1 GiB | $0.0000032/s |
| 2 GiB | $0.0000064/s |

### 存储

| 存储状态 | 单价 |
|---|---|
| 运行中 Sandbox 的临时存储 | 免费（每 Sandbox 含 20 GB） |
| 暂停 Sandbox 的持久存储 | **每账户 60 GB 免费**，超出部分 **$0.00009 / GB·时** |

## 免费用量

- 新用户完成账户设置问卷可获 **$100** 促销代金券（无需信用卡），优先抵扣 Sandbox 的 CPU、内存及计费存储用量
- 代金券不改变上述单价；余额与代金券状态见 [Payments 页面](https://novita.ai/en/billing)

## 账单与欠费

- 账单查看/导出：Billing → Billing Details → Usage-based Billing → Novita Sandbox，支持按时间范围和分组筛选，可导出 .xlsx
- 欠费影响：无法启动新 Sandbox；运行中的 Sandbox 将被终止并丢失数据。建议设置[余额告警](https://novita.ai/billing/balance-warning)
