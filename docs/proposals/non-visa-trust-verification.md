# Payment / Internet / Transport / Flights / Hotels 信任验证方案

> 专项 proposal，已完成 review 并同步到核心文档。
>
> Doc role: proposal archive. Source-of-truth decisions have been folded into `docs/PRD.md` and `docs/ui-design-system.md`.
>
> Historical note: the current MVP pages use selective visible trust blocks for chosen high-value claims rather than exhaustive per-claim UI coverage.

**Version:** 1.2  
**Date:** 2026-03-13  
**Status:** Accepted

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

已接受的最小契约分成两类：

### 维护型 claim

每个关键维护型结论都应具备：

- `sources`，支持 `1..n`
- `lastVerified`
- `verificationScope`

`sources` 只允许两种展示类型：

- `url-backed source`：有公开 URL，渲染为可点击链接，且必须直达当前 claim 对应的 supporting page / notice / help page / route page / product page / endpoint
- `record-backed source`：没有公开 URL，渲染为非链接文本或明确的内部记录引用；不得伪装成外部链接，也不能 fallback 到 homepage / root URL

`verificationScope` 已收敛为 closed enum，仅允许：

- `official_policy`
- `platform_rule`
- `maintained_practical_guidance`

### 动态 live quote

动态 quote 不使用 `lastVerified`。它应具备：

- `sources`
- `updatedAt`

不要求 5 个模块复用 visa 的同一数据结构，只要求达到同等级的信任透明度。最终规范以 `docs/PRD.md` 为准。

---

## 3. 模块范围

### Payment

核心验证对象：

- Alipay
- WeChat Pay
- cash
- foreign card acceptance
- exchange-rate basis claim
- live exchange-rate quote metadata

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
- detail pages 中，维护型 claim 展示 `sources + lastVerified + verificationScope`
- dynamic live quote 展示 `sources + updatedAt`
- source attribution 支持 `1..n` sources，不接受只在页脚放一个总 source list
- claim-level mapping 不等于每个 claim 都要渲染一个独立 boxed block；重复列表、平台行、比较行默认应使用更轻的 compact trust row 或 inset evidence pattern
- 只有在单个主 claim、一个紧密相关的小 claim 组、或 live quote widget 需要单独隔离时，才使用完整 boxed trust block
- `url-backed source` 必须能追到当前 claim 背后的具体页面、公告、帮助页、route page、product page 或 endpoint
- `record-backed source` 必须以非链接文本或明确的内部记录引用展示；不能伪造外链，更不能 fallback 到 homepage / 根目录链接
- 不使用笼统的“已验证”文案
- 不引入黑箱 trust score
- 不把人工维护结论伪装成官方政策
- 不把多个无关 claim 合并成一个泛化 trust block

---

## 5. 验收口径

本功能完成，至少要满足：

- `Payment / Internet / Transport / Flights / Hotels` 都有明确的 trust verification 展示方式
- 用户可以区分 `Official policy`、`Platform rule`、`Maintained practical guidance`
- 维护型 claim 都有可追溯 `sources`
- source attribution 必须落到 claim-specific supporting page / endpoint / identifiable maintenance record，不能只给站点根路径
- 维护型 claim 都有 `lastVerified`
- dynamic live quote 都有 `updatedAt`
- 多 source claim 支持 `1..n` sources
- 页面不应因为逐条 claim 都使用完整 boxed block 而破坏阅读节奏；compact-first 是默认模式
- 首页信息密度不被破坏

---

## 6. 已同步文档

本 proposal 已折叠进以下文档：

1. `docs/PRD.md`
2. `docs/ui-design-system.md`

---

## 7. 已确认决策

1. `Payment / Internet / Transport / Flights / Hotels` 全部纳入 trust verification
2. trust verification 在 detail pages 完整展示；首页卡片保持轻量，不展示完整 source block
3. 最小定义已区分为两类：
   - 维护型 claim：`sources + lastVerified + verificationScope`
   - dynamic live quote：`sources + updatedAt`
4. `verificationScope` 使用 closed enum：`official_policy`、`platform_rule`、`maintained_practical_guidance`
5. 多 source 是正式契约的一部分，支持 `1..n` sources
6. claim-level trust metadata 采用 compact-first 展示，不要求每条 claim 都是完整 boxed block
7. source attribution 必须可追到具体 supporting page、endpoint 或可识别维护记录，不能用泛化根链接代替
