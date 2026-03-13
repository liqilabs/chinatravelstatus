# ChinaTravelStatus Google SEO 优化方案

> 面向代码与信息架构的实施方案，供团队 review。
>
> Doc role: proposal under review. This file is not source of truth until accepted decisions are folded into `docs/PRD.md` and other core docs.
> Implementation snapshot and assumptions in this doc are scoped to 2026-03-13 and should be re-verified before execution.

**Version:** 0.1  
**Date:** 2026-03-13  
**Status:** Draft for Review

---

## 1. 背景

以下现状判断基于 2026-03-13 的 implementation snapshot，用于说明 why now，不应视为长期稳定事实。

ChinaTravelStatus 当前已经具备基础 SEO 能力：

- 独立 detail pages
- `sitemap.xml`
- `robots.txt`
- per-page metadata
- FAQ JSON-LD
- `/about`、`/data-sources`、`/contact` 信任页

但从 Google SEO 角度看，当前仍停留在“可收录”而非“易理解、易发现、易分发”的阶段。

当前最大问题不在于页面数量，而在于：

- `visa` 主集群的 crawlable HTML 内链不足
- 首页对搜索引擎的静态主题表达偏弱
- canonical / schema / freshness signal 还不完整
- 更新页的 freshness 没有有效反哺 `visa` 主集群

---

## 2. 目标

本方案的目标是提升以下 4 个维度：

1. **Discoverability**  
   让 Google 更容易发现和持续抓取 `visa` 国家页与核心功能页。

2. **Topic Clarity**  
   让 Google 更明确理解本站的核心主题是：
   foreigners visiting China → visa / entry / payment / internet / transport。

3. **Canonical Consistency**  
   让 URL 规范、canonical、metadata、sitemap 和结构化数据形成一致信号。

4. **Authority Flow**  
   让首页、updates、trust pages、detail pages 的内部链接更有效地把权重传导到 `visa` 主集群。

---

## 3. 非目标

以下方向不在本轮方案范围内：

- 不把产品改成 travel blog
- 不新增大规模文章生产体系
- 不改变首页首屏 frozen 结构
- 不引入 speculative CMS 抽象
- 不把业务逻辑藏进营销文案

SEO 优化必须继续遵守现有产品约束：

- 站点是 structured dashboard，不是 blog
- `visa` 仍是最高优先级信息集群
- 首页首屏保持：headline / country detector / visa summary / payment / internet
- SEO 应主要由 detail pages 和结构化导航承接

---

## 4. 当前问题摘要

### 4.1 高优先级问题

- 国家签证页主要靠 sitemap 暴露，缺少稳定的 crawlable HTML 入口
- 首页在无 geo / 无 JS / 无 localStorage 场景下容易退化为中性占位页
- 全站缺少完整 canonical 体系

### 4.2 中优先级问题

- `updates` 页的 freshness 没有导向 `visa` 主集群
- schema.org 覆盖过窄，目前几乎只有 FAQ
- sitemap 的 `lastModified` 不反映真实内容更新时间
- 国家页彼此之间缺少 cluster 级互链

### 4.3 低到中优先级问题

- 部分 detail page 的 section heading 更偏 UI 文案，弱于 query-oriented 表达
- trust pages 对主业务集群的导流偏弱
- 当前支持国家数量仍是 SEO 覆盖上限

---

## 5. 方案原则

### 5.1 优先优化结构，不优先加内容体量

当前问题首先是“抓取与理解”，不是“字数不够”。

### 5.2 优先强化 `visa` 主集群

从产品定位和搜索需求看，`visa` 是最有价值、也最有差异化的核心集群。

### 5.3 保持 dashboard 产品形态

优化方式应是：

- hub pages
- structured sections
- crawlable index pages
- clear metadata
- deterministic internal linking

而不是长篇博客化。

### 5.4 所有 freshness signal 必须真实

不要用“每次构建都更新全部页面”的方式制造伪 freshness。

---

## 6. Workstream A：建立可抓取的 Visa Hub 与国家页链接图

### 6.1 目标

把 `visa` 从“靠动态选择器 + sitemap 发现”改为“有明确 HTML 导航入口的主集群”。

### 6.2 方案

新增一个静态 `visa` hub 页：

- `/visa`

信息架构说明：

- 当前 PRD 已定义 `/visa/:country-slug`，但未定义 `visa` hub route
- 本方案将 `/visa` 定义为 canonical visa hub route
- 若本方案获批，`/visa` 应视为新增 SEO information-architecture route
- 实施前需同步更新 PRD 中的 detail-page / SEO route 列表

该页面建议包含：

- H1：清晰说明页面是 China visa / entry guide hub
- 简短静态介绍：说明本站按护照国家提供入境判断
- Top country guides：优先展示当前流量潜力最高国家
- All supported countries：按字母或 canonical policy type 列出全部支持国家
- Policy clusters：可选，按 `unilateral visa-free / bilateral visa-free / transit-only / visa-required` 分组

说明：

- `unilateral` 与 `bilateral` 必须保持为 distinct canonical policy types
- 如果未来需要更宽的 browse-only grouping，不能替代 canonical policy taxonomy

### 6.3 内链改造

需要新增或强化以下入口：

- Header 增加 `Visa` 或 `Entry` 导航入口仅作为可选方案
- Footer 增加到 `visa` hub 的入口
- `/updates` 增加到 `visa` hub 的入口
- 每个 `/visa/[country]` 页面增加 related country guides

Header 约束说明：

- 当前 source-of-truth docs 已冻结第一版 header 为 5 个 primary task links
- 因此 header 加入 `Visa` / `Entry` 不能作为默认实施要求
- 若采用该方案，必须先修改 PRD / wireframe，或明确替换现有哪个 header link

Related guides 规则：

- 关系生成必须 deterministic，不采用手工编辑推荐
- 具体排序与回退规则以 `13. Deterministic Rules And Testability` 为准

### 6.4 预期收益

- 提升国家页 crawl depth
- 提升国家页 PageRank 传导
- 强化 Google 对 `visa` 主集群的主题理解
- 降低国家页仅依赖 sitemap 的风险

### 6.5 验收标准

- 从首页、footer、updates、country pages 至少都能通过普通 HTML 链接访问 `/visa`
- `/visa` 页面可通过普通 HTML 链接访问全部已支持国家页
- 任一国家页从首页点击不超过 3 步可达

---

## 7. Workstream B：增强首页对 Google 的静态主题表达

### 7.1 目标

让首页在没有用户交互、没有 geo 命中时，仍然是一个主题明确的入口页，而不是仅靠选择器驱动的占位页。

### 7.2 方案

保持首屏 frozen，不动 headline / detector / visa summary / payment / internet 的结构。

在首屏以下补充一段静态、可抓取的内容块，建议包含：

- China entry overview for foreign travelers
- 本站覆盖的 6 个核心任务：entry / payment / internet / flights / hotels / transport
- 一组静态国家入口链接
- 一组核心功能页入口链接

### 7.3 内容要求

- 保持结构化摘要，不写成长博客
- 明确使用 query-bearing 短语
- 强调 “for foreign visitors / foreign passport holders”
- 不和国家选择器重复业务逻辑

信息架构说明：

- 该模块属于新增 homepage below-the-fold information-architecture block
- 若本方案获批，实施前需同步更新 PRD 中的 below-the-fold 模块列表与放置规则

模块定义：

- 首页只允许新增 1 个 SEO-oriented 静态导航模块
- 该模块同时承接国家入口链接与核心功能页入口链接，不得拆成两个相邻模块
- 内容预算上限：
  - 1 个 H2
  - 1 段不超过 2 句的支持性说明
  - 6-10 个重点国家链接
  - 5-6 个核心功能页链接
- 该模块不得演变为 mini sitemap、长段落 SEO 文案或政策说明堆叠

放置规则：

- 该模块位于 homepage below-the-fold 区域
- 默认放在文档定义的 `Live Updates Feed` 之后、footer 之前
- 如后续产品文档决定放在其他 below-the-fold 面板之后，应同步更新 PRD

### 7.4 预期收益

- 强化首页对头部词的主题信号
- 避免 bot 看到的首页内容过度中性
- 增强首页对 detail pages 的导流能力

### 7.5 验收标准

- 关闭 JS 后，首页仍可读出站点主题和主要入口
- 首页 HTML 中存在静态 `visa` 相关链接
- 首页对核心主题的表述不依赖 geo 或 localStorage

---

## 8. Workstream C：补齐 Canonical 与 Metadata 体系

### 8.1 目标

让所有页面向 Google 发送一致且明确的 URL 规范信号。

### 8.2 方案

在 `layout` 层增加：

- `metadataBase`

在所有 indexable 页面增加：

- `alternates.canonical`

在动态国家页中基于 `country` 生成 canonical，例如：

- `/visa/us`
- `/visa/gb`

URL contract：

- PRD 中的 `/visa/:country-slug` 在当前实现中具体落地为 lowercase ISO alpha-2 code
- canonical country URL format 应明确为 `/visa/{iso-alpha-2-lowercase}`
- sitemap、internal links、metadata canonical 必须全部使用这一格式
- 如果未来存在其他 country URL 变体，必须 301 到 canonical URL

可选补充：

- Open Graph metadata
- Twitter metadata

### 8.3 环境策略

非生产环境建议默认 noindex，避免：

- preview URL
- branch deployment URL
- staging 域名

被 Google 抓取后形成重复内容。

### 8.4 预期收益

- 降低 URL 变体归并歧义
- 降低预览域与正式域重复索引风险
- 提高站点信号一致性

### 8.5 验收标准

- 所有 indexable 页面都输出 canonical
- canonical 均指向正式生产域
- 非生产环境默认 noindex

---

## 9. Workstream D：扩展结构化数据

### 9.1 目标

让 Google 更容易理解站点实体、页面类型与层级关系。

### 9.2 方案

在 layout 级别增加：

- `WebSite`
- `Organization`

在 detail pages 增加：

- `BreadcrumbList`

在 `visa` hub 增加：

- `ItemList`

保留当前：

- `FAQPage`

### 9.3 预期收益

- 增强站点层级理解
- 提高 rich result 的基础适配度
- 强化 detail pages 和 hub pages 的结构化关系

### 9.4 验收标准

- 所有主入口页都有明确 schema 类型
- `visa` hub 和 `/visa/[country]` 存在清晰 breadcrumb 关系
- FAQ schema 与页面可见内容保持一致

---

## 10. Workstream E：修正 Sitemap 与 Freshness Signal

### 10.1 目标

让 sitemap 的更新时间反映真实维护状态，而不是构建时间。

### 10.2 方案

将 `lastModified` 改为真实来源。

字段 owner 约束：

- 每类页面的 freshness 字段必须来自该页面现有的 canonical content data source
- 如果某类页面当前没有稳定维护的内容元数据来源，不为 SEO 单独发明一套并行 schema
- 因此，只有在页面对应数据源已经稳定暴露维护字段时，才启用该页面的特化 `lastModified` 逻辑

当前来源策略：

- `/visa/[country]`：使用该国家的 `lastVerified`
- `/updates`：使用最近一条 update 的日期
- 静态功能页：仅在对应 canonical content data source 已有维护字段时，使用该字段
- 首页：在存在单一、可验证的数据源前，不单独声明特制 freshness 逻辑；默认沿用站点级维护时间或省略首页特化规则

如后续确需补充内容维护字段，应先在对应 canonical content data source 中定义，再由 sitemap 消费：

- `updatedAt`
- `publishedAt`

### 10.3 预期收益

- 提高 freshness signal 的可信度
- 让 Google 更准确判断哪些页面值得重抓

### 10.4 验收标准

- sitemap 中不同页面的 `lastModified` 不再全部相同
- 国家页更新时间与数据层 `lastVerified` 一致
- 更新页更新时间与 archive 中最新条目一致
- 静态功能页只有在已有 canonical content metadata 时才输出特化 `lastModified`

---

## 11. Workstream F：把 Updates 变成主集群的内链发动机

### 11.1 目标

让 `updates` 页面不只是信息归档，而是持续向核心业务页传递 freshness 与相关性。

### 11.2 方案

调整 update item 的 `relatedHref` 策略：

- Visa 类更新优先指向 canonical visa hub route (`/visa`) 或具体国家页
- Payment 类更新指向 `/payment`
- Internet 类更新指向 `/internet`
- Transport 类更新指向 `/transport` 或相关功能页

同时在 `/updates` 页加上：

- Visa hub link（指向 canonical visa hub route `/visa`）
- Homepage entry overview link（文案可使用 `Entry overview`，但 route 仍指向 `/`）

### 11.3 预期收益

- 提升 `visa` 主集群与最新更新之间的 topical connection
- 让更新页抓取价值回流到核心业务页

### 11.4 验收标准

- 新增的 Visa 类 update 不再默认回链首页
- `/updates` 页面存在指向 canonical visa hub route (`/visa`) 的稳定链接

---

## 12. Workstream G：优化标题与语义覆盖

### 12.1 目标

在不引入博客化的前提下，增强 detail pages 对搜索词的语义匹配。

### 12.2 方案

优先优化 section heading，而不是盲目扩展正文长度。

示例方向：

- `Quick answer` → `How to pay in China as a foreign tourist`
- `Essential Apps` → `Best apps to use in China as a visitor`
- `Where to Book` → `Where foreigners can book flights to China`
- `Exchange Rate Tips` → `USD to CNY planning tips for travelers`

### 12.3 原则

- 保持结构化
- 保持短而准
- 标题对用户友好，同时带有明确 query intent

### 12.4 验收标准

- H1 保持唯一且明确
- H2 更接近真实搜索意图
- 不新增无差别堆词段落

---

## 13. Deterministic Rules And Testability

### 13.1 Related Country Guides

- related country guides 的生成必须 deterministic
- 默认排序规则：
  - 先筛选同 canonical policy type 的国家
  - 排除当前国家
  - 若结果不足，可补充同 best entry method priority 的国家
  - 最终按 canonical country URL key 升序输出，即 lowercase ISO alpha-2 code
- 如未来需要人工维护的重点国家白名单，只能作为明确的数据输入参与排序，不能由 UI 手工写死推荐结果

### 13.2 Sitemap `lastModified` Field Priority

- `/visa/[country]`
  - 优先使用 `lastVerified`
  - 若缺失，则阻止该记录进入 sitemap，不能伪造构建时间
- `/updates`
  - 优先使用最新一条 update 的发布日期
  - 若 archive 为空，则省略该页面的特化 freshness 值，回退到站点级维护时间或不输出 `lastModified`
- 静态功能页
  - 仅在对应 canonical content data source 已有维护字段时启用特化 freshness
  - 优先使用对应内容数据的 `updatedAt`
  - 若无 `updatedAt`，则使用 `publishedAt`
  - 若两者都不存在，则省略该页面的特化 freshness 值，不能回退到本次构建时间
- 首页
  - 不定义独立于数据源之外的特制 freshness 逻辑
  - 若没有单一、可验证的数据来源，则沿用站点级维护时间或省略 `lastModified`

### 13.3 Regression Test Expectations

- 必须有回归测试覆盖 canonical country URL format：`/visa/{iso-alpha-2-lowercase}`
- 必须有回归测试覆盖 related country guides 的 deterministic 输出与排序
- 必须有回归测试覆盖 sitemap `lastModified` 的字段来源与缺失字段回退规则
- 新增规则不得只靠人工检查 HTML 或 sitemap 文件验证

---

## 14. 建议实施顺序

### SEO Batch 1：索引与发现

- Workstream A：Visa Hub 与链接图
- Workstream B：首页静态主题表达
- Workstream C：canonical 与 noindex 策略

### SEO Batch 2：Google 理解与 freshness

- Workstream D：结构化数据
- Workstream E：sitemap 时间修正
- Workstream F：updates 内链策略

### SEO Batch 3：语义深化与覆盖扩展

- Workstream G：heading 语义优化
- 扩展更多国家支持
- 增强同类国家互链

---

## 15. 验证方式

### 15.1 技术验证

- `npm run build`
- 检查生成页面的 canonical
- 检查 `robots.txt` 与 `sitemap.xml`
- 检查 JSON-LD 输出是否合法
- 检查首页和 `/visa` hub 在无交互时的 HTML 输出

### 15.2 Search Console 验证

上线后重点观察：

- indexed pages 数量
- discovered / crawled 未索引 URL
- canonical 选择是否被 Google 接受
- `visa` 相关 query 的 impressions / clicks
- 国家页的抓取频率与索引稳定性

### 15.3 业务验证

- 首页到国家页点击率
- `/visa` hub 到国家页点击率
- `/updates` 到核心业务页点击率

---

## 16. Review 重点问题

本方案在评审时建议重点讨论以下问题：

1. Header 是否应新增 `Visa` 导航，还是通过首页与 footer 入口承接
2. 首页 below-the-fold 的静态 SEO 模块，是否固定放在 `Live Updates Feed` 之后
3. `visa` hub 是按字母排序，还是按 canonical policy type 分组
4. preview / staging 的 noindex 策略采用 metadata 还是响应头
5. 国家页之间是否需要重点国家白名单；若需要，应如何作为显式数据输入参与 deterministic 排序

---

## 17. 推荐首批落地范围

如果本轮只做第一批高收益改动，建议范围限定为：

- 新增 `/visa` hub
- 首页新增静态国家入口模块
- 全站补 canonical
- sitemap 改为真实 `lastModified`
- `/updates` 增加 `visa` 导流

这是当前投入产出比最高、且最符合产品边界的一批改动。
