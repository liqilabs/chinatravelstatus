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

- [ ] Country search 扩展支持 emoji + code 搜索
- [ ] country code 规范化注释（小写 vs ISO alpha-2 大写）
- [ ] sample-country validation 自动化测试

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
