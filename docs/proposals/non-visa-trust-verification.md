# Payment / Internet / Transport / Flights / Hotels 信任验证方案

> 专项 proposal，供 review。
>
> Doc role: proposal under review. This file is not source of truth until accepted decisions are folded into `docs/PRD.md` and any other affected core docs.

**Version:** 0.3  
**Date:** 2026-03-13  
**Status:** Draft for Review

---

## 1. 目标

为以下 5 个模块增加类似 visa 的信任验证功能：

- `Payment`
- `Internet`
- `Transport`
- `Flights`
- `Hotels`

这里的“类似 visa”指的是：关键 traveler-facing claim 必须具备可追溯、可验证、可维护的信任信息。

---

## 2. 信任验证定义

每个模块的关键结论都应具备：

- `Source attribution`
- `Last verified`
- `Verification scope clarity`

`Verification scope clarity` 需要明确区分：

- 官方政策
- 平台规则
- 人工维护的实践提示

不要求 5 个模块复用 visa 的同一数据结构，只要求达到同等级的信任透明度。

---

## 3. 模块范围

### Payment

核心验证对象：

- Alipay
- WeChat Pay
- cash
- foreign card acceptance
- exchange rate

### Internet

核心验证对象：

- blocked services
- working alternatives
- eSIM comparison
- top recommendation

### Transport

核心验证对象：

- 12306
- metro
- DiDi
- taxi
- domestic flights booking

### Flights

核心验证对象：

- 平台推荐依据
- 是否适合外国护照旅客

### Hotels

核心验证对象：

- foreign guests acceptance 相关警示
- 平台推荐依据

---

## 4. 展示规则

- 首页卡片继续保持轻量，不展示完整 source block
- detail pages 展示 `source + verified date + verification scope`
- 不使用笼统的“已验证”文案
- 不引入黑箱 trust score
- 不把人工维护结论伪装成官方政策

---

## 5. 验收口径

本功能完成，至少要满足：

- `Payment / Internet / Transport / Flights / Hotels` 都有明确的 trust verification 展示方式
- 用户可以区分官方政策、平台规则、人工维护提示
- 关键结论都有可追溯 source
- 关键结论都有 `lastVerified`
- 首页信息密度不被破坏

---

## 6. 确认后同步

本 proposal 确认后，再同步更新：

1. `docs/PRD.md`
2. 其他受影响的 source-of-truth docs

---

## 7. 待确认

请确认 3 点：

1. 这 5 个模块是否全部纳入 trust verification
2. trust verification 是否只在 detail pages 完整展示
3. `Source attribution + Last verified + Verification scope clarity` 是否就是本次功能的最小定义
