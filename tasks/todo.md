# Phase 1 实现计划：首页首屏最小闭环 ✅ COMPLETED

> 目标：首页首屏可切国家、可变签证状态的最小闭环
> 技术栈：Next.js 16 + Tailwind CSS 4 + OpenNext + Cloudflare Workers
> 依赖文档：`docs/ui-design-system.md` v1.1 (Frozen) / `docs/wireframe-homepage.md` v1.1 (Frozen) / `docs/visa-schema.md` v1.1
> 完成时间：2026-03-07

---

## Step 0: 项目基础配置 ✅

- [x] 安装依赖 (`npm install`)
- [x] 替换字体：Geist → Inter (via `next/font/google`)
- [x] 配置 `globals.css`：写入设计系统的 CSS 变量（颜色 tokens）
- [x] 删除 dark mode 默认配置（本项目不做 dark mode）
- [x] 更新 `layout.tsx`：metadata（title/description）、lang="en"、Inter 字体
- [x] 清空 `page.tsx` 模板内容
- [x] 验证：`npm run dev` 能跑起来，空白页面 + 正确字体 + 正确背景色

---

## Step 1: UI Shell — 假数据渲染首屏 4 个 Block ✅

- [x] `src/app/page.tsx` — 首页容器 (max-width 768px, 居中, 响应式 padding)
- [x] Block 1 — Headline: "Your guide to visiting China, right now."
- [x] `src/components/CountryDetector.tsx` — 静态展示
- [x] `src/components/VisaSummaryCard.tsx` — 左侧状态边条 + Verdict + Badge + Method + CTA
- [x] `src/components/ReadinessCard.tsx` — 状态圆点 + 结论 + CTA
- [x] Payment + Internet 双列布局
- [x] 验证：Mobile/Desktop 布局正确，三种状态可展示

---

## Step 2: Visa 数据层 + Rules Engine ✅

- [x] `src/data/types.ts` — CountryVisaData, EntryDifficulty, EntryMethod, VisaDashboard
- [x] `src/data/countries.ts` — US (Easy), Mexico (Medium), Nigeria (Hard) 三国数据
- [x] `src/data/rules.ts` — getEntryDifficulty, getBestEntryMethod, generateDashboard
- [x] 验证：3 国 generateDashboard 输出正确

---

## Step 3: Country Switching 联动 ✅

- [x] 升级 CountryDetector 为 searchable combobox（键盘导航 + 搜索过滤）
- [x] `src/components/HomePage.tsx` — useState 管理选中国家
- [x] 选中国家 → generateDashboard → Visa Summary Card 联动
- [x] 验证：US/MX/NG 切换，三态正确变化

---

## Step 4: Payment / Internet 动态文案 ✅

- [x] `src/data/readiness.ts` — 3 国 Payment/Internet 状态数据
- [x] Readiness cards 根据 selectedCountry 动态渲染
- [x] 验证：NG 的 Payment 变为 caution 状态

---

## Codex 代码审查 ✅

- [x] Critical #1: Visa 数据与 frozen 文档对齐 (policyEnd, regions, passportValidity, sources)
- [x] Critical #2: CTA 改为不可跳转（detail pages 不存在时）
- [x] Non-Critical #1: lint 脚本修复 (next lint → eslint src/)
- [x] Non-Critical #2: availableTypes 改为对象数组对齐 schema
- [x] Overengineering: 删除 methodLabel 死字段、统一 country code 小写、未知国家兜底

### 审查遗留项（Non-blocking，后续处理）

- [x] Country search 扩展支持 emoji + code 搜索（Phase 1 已实现 CountryDetector.tsx:32-38）
- [x] country code 规范化注释（小写 vs ISO alpha-2 大写）
- [x] sample-country validation 自动化测试（31 国 generateDashboard + generateVisaDetail 回归测试）

---

## 完成标准 ✅

1. ✅ 首页渲染 4 个 block，布局符合 wireframe
2. ✅ 3 个国家可切换，Visa Summary 正确展示 Easy / Medium / Hard
3. ✅ Payment / Internet 卡片跟随国家变化
4. ✅ Mobile (375px) 和 Desktop (768px+) 布局均正确
5. ✅ 所有颜色、字号、间距与设计系统 v1.1 一致
6. ✅ `npm run build` 通过，`npm run lint` 通过

---

## Git 记录

- `30ef3d4` feat(homepage): implement phase-1 dashboard shell and country switching
- `e565a7d` fix(visa): correct sample data, align types with frozen schema, disable broken CTAs

---

# Phase 2 实现计划：MVP 完整闭环 ✅ COMPLETED

> 目标：把 demo 变成"能上线拿流量的产品"
> 完成时间：2026-03-07

---

## Step 1: Visa Detail Page（3国跑通）✅

- [x] `src/data/types.ts` — +VisaDetailData, +VisaOptionRow 类型
- [x] `src/data/rules.ts` — +generateVisaDetail() 函数 + generateFaq() helper
- [x] `src/app/visa/[country]/page.tsx` — Server component, generateStaticParams, generateMetadata
- [x] `src/components/DetailPageLayout.tsx` — 共用 detail page 容器
- [x] 8 个 visa section 组件:
  - EntrySection, BestMethodSection, AllOptionsTable, RequirementsSection
  - EntryPortsSection, ApplicationGuideSection, FaqSection, SourceAttribution
- [x] 条件渲染正确: US 显示 EntryPorts 不显示 ApplicationGuide; NG 相反
- [x] 测试: 7 个新测试覆盖 generateVisaDetail
- [x] 验证: build 输出 /visa/us, /visa/mx, /visa/ng

## Step 2: 扩展到 8 个高流量国家 ✅

- [x] 新增 5 国: GB, JP, SG (bilateral), TH (bilateral, no transit), AU
- [x] readiness.ts 新增对应条目
- [x] 测试: SG=P2, TH=P2+no transit, bilateral Permanent
- [x] 验证: build 输出 8 个 /visa/[country] 页面

## Step 3: Payment + Internet Detail Pages ✅

- [x] 4 个共用内容组件: SectionCard, StepList, StatusGrid, ComparisonTable
- [x] `src/data/payment-content.ts` — Alipay, WeChat Pay, cash, card acceptance, tips, FAQ
- [x] `src/data/internet-content.ts` — blocked services, eSIM, apps, offline prep, FAQ
- [x] `src/app/payment/page.tsx` — 6 section 完整内容页
- [x] `src/app/internet/page.tsx` — 5 section 完整内容页
- [x] 验证: build 输出 /payment, /internet

## Step 4: Flights + Hotels Panels + Detail Pages ✅

- [x] 首页 Block 5: Flights (ready) + Hotels (caution) 卡片
- [x] `src/data/flights-content.ts` — 平台, 订票 tips, 机场, FAQ
- [x] `src/data/hotels-content.ts` — 外宾警告, 平台, 酒店类型, 入住指南, FAQ
- [x] `src/app/flights/page.tsx` + `src/app/hotels/page.tsx`
- [x] 验证: build 输出 /flights, /hotels

## Step 5: 扩展到 Top 30 国家 ✅

- [x] 新增 22 国 + AT = 23 国 (总计 31 国)
- [x] 使用 makeUnilateralP1 helper 减少 boilerplate
- [x] 分类: 18 unilateral P1, 3 bilateral P2, 3 medium (transit only), 4 hard (visa required)
- [x] 每国有 sources[].url + lastVerified
- [x] readiness.ts 新增所有条目 (RU/ID/PH/IN/NG/ZA 标记 caution)
- [x] 验证: build 输出 31 个 /visa/[country] 页面

## Step 6: SEO 基础设施 ✅

- [x] `src/app/sitemap.ts` — 自动生成, 含首页 + 4 detail pages + 31 国家页
- [x] `src/app/robots.ts` — 允许全站抓取
- [x] `src/lib/jsonld.ts` — faqPageJsonLd() 工具函数
- [x] JSON-LD 注入: visa detail, payment, internet, flights, hotels
- [x] Per-page metadata: 所有页面导出正确的 title/description
- [x] 验证: /sitemap.xml 和 /robots.txt 正确生成

## Step 7: 恢复所有 CTA ✅

- [x] VisaSummaryCard CTA → `/visa/${selectedCountryCode}` (动态)
- [x] Payment card CTA → `/payment`
- [x] Internet card CTA → `/internet`
- [x] Flights card CTA → `/flights` (Step 4 已接)
- [x] Hotels card CTA → `/hotels` (Step 4 已接)
- [x] Visa detail pages 底部交叉链接: payment, internet, flights, hotels
- [x] 验证: 所有 CTA 可点击, 无 404

## 验证汇总

- ✅ `npm run test` — 30 tests pass (0 fail)
- ✅ `npm run build` — 40 pages generated (首页为动态路由 ƒ，其余 39 页静态)
- ✅ `npm run lint` — 0 errors
- ✅ 路由: / (dynamic), /payment, /internet, /flights, /hotels, /sitemap.xml, /robots.txt, /visa/[31国]

## 已知 Spec Gap（未阻断 Phase 2 交付，但未满足 PRD）

- [x] **Country Detector geo 检测**：已实现 CF-IPCountry header 检测 + localStorage 持久化，优先级 localStorage > geo > fallback "us"。未支持国家不会进入首页状态。
- [x] **Source URL 精确度**：14 国 source URL 已替换为具体 travel-advice / entry-requirements 页面，高优先国家已精确化。部分国家仍保留 embassy landing page（无更好的官方替代页面）。
