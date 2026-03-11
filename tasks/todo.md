# Implementation Milestone 1：首页首屏最小闭环 ✅

> 完成时间：2026-03-07

- [x] 项目基础配置（Inter 字体、CSS 变量、layout metadata）
- [x] 首屏 4 Block UI：Headline → CountryDetector → VisaSummaryCard → ReadinessCard×2
- [x] Visa 数据层 + Rules Engine（3 国：US/MX/NG）
- [x] Country Switching 联动（searchable combobox + 键盘导航）
- [x] Payment / Internet 动态文案

---

# Implementation Milestone 2：MVP 完整闭环 ✅

> 完成时间：2026-03-11

- [x] `/visa/[country]` Detail Page — 8 个 section 组件，条件渲染（EntryPorts 仅 transit eligible，ApplicationGuide 仅 hard）
- [x] 扩展到 8 国（+GB, JP, SG, TH, AU），覆盖 bilateral P2 类别
- [x] `/payment` + `/internet` 静态内容页（共用组件：SectionCard, StepList, StatusGrid, ComparisonTable）
- [x] `/flights` + `/hotels` Detail Pages + 首页 Block 5 卡片
- [x] `/transport` Detail Page + 首页 Transport Block
- [x] Live Updates feed + `/updates` archive
- [x] 扩展到 31 国（makeUnilateralP1 helper，每国有 sources + lastVerified）
- [x] SEO：sitemap.xml, robots.txt, FAQ JSON-LD, per-page metadata
- [x] 所有 CTA 链接恢复 + detail pages 交叉导航

---

# Post-Milestone Fixes ✅

> 完成时间：2026-03-07

- [x] FAQ passport validity bug — medium 国家改为取 transitVisaFree.passportValidity
- [x] Regular visa maxStay — 去掉伪造的 "30–90 days"，改为 "Varies by visa type"
- [x] Geo detection — CF-IPCountry header + localStorage 持久化（优先级 localStorage > supported geo > neutral choose-country state）
- [x] Unsupported country 防护 — 服务端 + 客户端双层验证，resolvedCode 统一驱动所有渲染和 CTA
- [x] Source URL 精确化 — 14 国替换为具体 travel-advice / entry-requirements 页面
- [x] Country code 规范化注释 + 31 国回归测试

---

# Next Stage：PRD Phase 2 收尾（待开始）

> 安排时间：2026-03-11
> 说明：当前文档里的“Implementation Milestone 2：MVP 完整闭环”是实现里程碑，不等于 `docs/PRD.md` 中的 `Phase 2 — Expansion` 已完成。下一阶段先补齐 PRD 尚未落地的 Expansion 范围，再进入 Growth。

## 阶段目标

- 补齐现有 P0/P1 缺口，避免首页和 detail pages 继续建立在半静态数据之上
- 将签证支持范围从 31 国推进到 PRD 的“all countries visa data”
- 把 affiliate、tracking、source maintenance 变成可执行闭环
- 不改首页首屏 frozen 结构；优先做数据层、详情页、埋点和运维能力

## Workstream A：补齐现有 PRD 缺口

- [x] Exchange rate API：`/payment` 接入实时汇率与更新时间；失败时回退到本地参考值，避免构建和页面中断
- [ ] eSIM affiliate 整理：把 `Airalo / Holafly / Nomad` 链接收口为可配置数据，支持 affiliate 参数与披露文案
- [ ] Analytics 基础埋点：页面浏览、国家切换、detail CTA 点击、affiliate 点击

## Workstream B：签证数据扩展到全量国家

- [ ] 批次 1：补齐剩余 unilateral 30-day visa-free 国家
- [ ] 批次 2：补齐 bilateral mutual visa-free 国家
- [ ] 批次 3：补齐全部 240-hour transit eligible 国家
- [ ] 批次 4：补齐 remaining visa-required 国家，至少有官方 source + `lastVerified`
- [ ] 为新增支持国家补齐 `readiness` 数据，避免继续依赖默认结论
- [ ] 扩展回归测试：所有国家都必须通过 `generateDashboard` / `generateVisaDetail`，且具备可追溯 source attribution

## Workstream C：PRD Phase 2 变现扩展

- [ ] Activities affiliate：在相关 detail pages 或季节性推荐区接入 `GetYourGuide` / `Viator`
- [ ] Travel insurance affiliate：在 country detector 结果区和 visa detail 页接入 `World Nomads`
- [ ] Affiliate link localization：按检测国家输出对应货币或地区落地页
- [ ] 合规标识：所有联盟链接补 sponsored / affiliate disclosure

## 本阶段验收

- [ ] PRD `Phase 2 — Expansion` 中的未完成项全部有实现或明确降级说明
- [ ] 支持国家达到“all countries visa data”目标，且 detail pages 可静态生成
- [ ] `npm run test`
- [ ] `npm run build`
- [ ] `npm run lint`

## 后续 Backlog（PRD Phase 3）

- [ ] Community feedback system: `"Is this still accurate?"`
- [ ] Email newsletter for policy updates
- [ ] Multi-language support
- [ ] City-specific guides
- [ ] Trip planning checklist generator
- [ ] `/china-travel-guide` SEO aggregation page

---

## 当前状态

- `npm run test` — 24 tests pass
- `npm run build` — 42 routes（首页 `ƒ` dynamic，`/visa/[country]` 为 SSG，其余静态）
- `npm run lint` — 0 errors
- 路由：`/` (dynamic), `/payment`, `/internet`, `/flights`, `/hotels`, `/transport`, `/updates`, `/sitemap.xml`, `/robots.txt`, `/visa/[31国]`

## Git 记录

- `cfe9213` feat: 初始化项目结构
- `30ef3d4` feat(homepage): implement phase-1 dashboard shell and country switching
- `e565a7d` fix(visa): correct sample data, align types with frozen schema, disable broken CTAs
- `fad20f9` chore: add sample validation tests, normalize country codes, extend search
- `55869a6` feat: implement Phase 2 MVP — detail pages, 31 countries, SEO, CTA wiring
- `fecbe92` fix: geo detection validates against supported countries, improve source URLs
