# Phase 1：首页首屏最小闭环 ✅

> 完成时间：2026-03-07

- [x] 项目基础配置（Inter 字体、CSS 变量、layout metadata）
- [x] 首屏 4 Block UI：Headline → CountryDetector → VisaSummaryCard → ReadinessCard×2
- [x] Visa 数据层 + Rules Engine（3 国：US/MX/NG）
- [x] Country Switching 联动（searchable combobox + 键盘导航）
- [x] Payment / Internet 动态文案

---

# Phase 2：MVP 完整闭环 ✅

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

# Post-Phase 2 修复 ✅

> 完成时间：2026-03-07

- [x] FAQ passport validity bug — medium 国家改为取 transitVisaFree.passportValidity
- [x] Regular visa maxStay — 去掉伪造的 "30–90 days"，改为 "Varies by visa type"
- [x] Geo detection — CF-IPCountry header + localStorage 持久化（优先级 localStorage > geo > "us"）
- [x] Unsupported country 防护 — 服务端 + 客户端双层验证，resolvedCode 统一驱动所有渲染和 CTA
- [x] Source URL 精确化 — 14 国替换为具体 travel-advice / entry-requirements 页面
- [x] Country code 规范化注释 + 31 国回归测试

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
