# Phase 1 实现计划：首页首屏最小闭环 ✅ COMPLETED

> 目标：首页首屏可切国家、可变签证状态的最小闭环
> 技术栈：Next.js 16 + Tailwind CSS 4 + OpenNext + Cloudflare Workers
> 依赖文档：`docs/ui-design-system.md` v1.1 (Frozen) / `docs/wireframe-homepage.md` v1.1 (Frozen) / `docs/visa-schema.md` v1.1
> 完成时间：2026-03-07

---

## Step 0: 项目基础配置

- [ ] 安装依赖 (`npm install`)
- [ ] 替换字体：Geist → Inter (via `next/font/google`)
- [ ] 配置 `globals.css`：写入设计系统的 CSS 变量（颜色 tokens）
- [ ] 删除 dark mode 默认配置（本项目不做 dark mode）
- [ ] 更新 `layout.tsx`：metadata（title/description）、lang="en"、Inter 字体
- [ ] 清空 `page.tsx` 模板内容
- [ ] 验证：`npm run dev` 能跑起来，空白页面 + 正确字体 + 正确背景色

### CSS 变量清单（来自设计系统 v1.1）

```css
:root {
  --primary-600: #4F46E5;
  --primary-700: #4338CA;
  --primary-50: #EEF2FF;
  --primary-900: #312E81;
  --accent-500: #14B8A6;
  --accent-50: #F0FDFA;
  --status-green: #22C55E;
  --status-amber: #F59E0B;
  --status-red: #EF4444;
  --status-gray: #9CA3AF;
  --bg-page: #F8FAFC;
  --bg-card: #FFFFFF;
  --text-primary: #1E293B;
  --text-secondary: #64748B;
  --border: #E2E8F0;
}
```

---

## Step 1: UI Shell — 假数据渲染首屏 4 个 Block

按 wireframe 从上到下实现，每个 block 一个组件。

### 1.1 页面布局容器

- [ ] `src/app/page.tsx` — 首页容器
  - max-width: 768px, 居中
  - padding: 16px (mobile) / 24px (desktop)
  - background: `--bg-page`
  - 断点：640px

### 1.2 Block 1 — Headline

- [ ] 直接在 page.tsx 中渲染
  - 文案: "Your guide to visiting China, right now."
  - H1: 24px mobile / 32px desktop, 700, `--text-primary`
  - 无 subtitle，无 logo

### 1.3 Block 2 — Country Detector

- [ ] `src/components/CountryDetector.tsx`
  - 静态展示：显示 `🇺🇸 United States [Change]`
  - 样式：48px 高，白色背景，12px 圆角，1px border
  - 暂不实现 combobox 下拉和 IP 检测（Step 3 做）
  - 先用硬编码的假数据

### 1.4 Block 3 — Visa Summary Card (Primary Card)

- [ ] `src/components/VisaSummaryCard.tsx`
  - Props 接收：verdict, badge, badgeColor, method, supportingDetail, ctaHref
  - 左侧 4px 状态色边条
  - Row 1: Verdict + Badge (inline)
  - Row 2: "Best entry method" label + method 描述
  - Row 3: Supporting detail
  - Row 4: CTA link "View full guide →"
  - 先渲染 Easy 状态假数据

### 1.5 Block 4 — Readiness Cards

- [ ] `src/components/ReadinessCard.tsx`
  - Props: title, status, statusColor, conclusion, ctaText, ctaHref
  - 状态圆点 + 标题同行
  - 一行结论
  - CTA link
- [ ] 在 page.tsx 中渲染 Payment + Internet 两张卡
  - 默认双列布局，container query 或 min-width 控制 fallback 单列
  - 假数据：Payment "Foreign cards work on Alipay" / Internet "Roaming eSIM keeps your apps working"

### 1.6 验证

- [ ] Mobile 视口 (375px)：4 块在一屏内，垂直间距 16px
- [ ] Desktop 视口 (768px+)：居中，间距 24px，Readiness cards 并排
- [ ] 切换 Visa Summary 的 props → 能展示 Easy / Medium / Hard 三种状态
- [ ] 所有颜色、字号、间距与设计系统一致

---

## Step 2: Visa 数据层 + Rules Engine

### 2.1 TypeScript 类型定义

- [ ] `src/data/types.ts`
  - 从 `docs/visa-schema.md` 搬入 `CountryVisaData` 等核心类型
  - 导出 `EntryDifficulty`, `EntryMethod`, `VisaDashboard` 等类型

### 2.2 国家签证数据

- [ ] `src/data/countries.ts`
  - 先写 3 个代表国家的完整数据：
    - US (Easy — unilateral visa-free 30d)
    - Mexico (Medium — 240h transit visa-free only)
    - Nigeria (Hard — regular visa required)
  - 数据来源标注 authority + url + lastVerified

### 2.3 Decision Rules Engine

- [ ] `src/data/rules.ts`
  - `getEntryDifficulty(country)` → Easy / Medium / Hard
  - `getBestEntryMethod(country)` → { priority, method, description }
  - `generateDashboard(country)` → VisaDashboard (verdict + badge + method + supportingDetail)
  - 纯函数，不依赖 React

### 2.4 验证

- [ ] 单元验证：手动调用 3 个国家的 generateDashboard，确认输出正确
  - US → Easy, visa-free 30d
  - Mexico → Medium, 240h transit
  - Nigeria → Hard, L visa required

---

## Step 3: Country Switching 联动

### 3.1 Country Selector 实现

- [ ] 升级 `CountryDetector.tsx`
  - 实现 searchable combobox（可用 headless UI 或手写）
  - 支持 emoji + country name + keyboard search
  - 国家列表来自 `countries.ts`
  - 选中后触发 callback

### 3.2 首页状态联动

- [ ] `page.tsx` 引入 state management
  - 用 `useState` 管理 selectedCountry
  - 选中国家 → 调用 `generateDashboard(country)` → 更新 Visa Summary Card
  - 默认选中 US

### 3.3 验证

- [ ] 切换 US → Mexico → Nigeria
  - Visa Summary Card 正确切换三种状态（颜色 + badge + 文案）
  - 左侧边条颜色跟随变化
  - 无页面刷新，即时切换

---

## Step 4: Payment / Internet 动态文案

### 4.1 数据结构

- [ ] `src/data/readiness.ts`
  - 为 3 个国家定义 Payment / Internet 的状态和结论文案
  - 最简结构：`{ status: 'ready' | 'caution' | 'unavailable', conclusion: string }`

### 4.2 联动

- [ ] Readiness cards 根据 selectedCountry 动态渲染
  - 颜色和文案跟随国家切换

### 4.3 验证

- [ ] 切换国家后 Payment / Internet 卡片状态和文案正确变化
- [ ] 所有 3 个国家的首屏完整闭环可演示

---

## 完成标准

首屏最小闭环跑通 = 以下全部通过：

1. 首页渲染 4 个 block，布局符合 wireframe
2. 3 个国家可切换，Visa Summary 正确展示 Easy / Medium / Hard
3. Payment / Internet 卡片跟随国家变化
4. Mobile (375px) 和 Desktop (768px+) 布局均正确
5. 所有颜色、字号、间距与设计系统 v1.1 一致
6. `npm run dev` 无报错，`npm run build` 通过

---

## 不做的事（Phase 1 明确排除）

- ❌ IP 自动检测（后续用 Cloudflare CF-IPCountry header）
- ❌ Detail pages（/visa/[country]、/payment、/internet）
- ❌ SEO 页面生成
- ❌ Below the fold 内容
- ❌ Nav bar / Footer
- ❌ 全部 200+ 国家数据（先做 3 个）
- ❌ Affiliate 链接
- ❌ Dark mode
- ❌ 动画 / 过渡效果（除 hover 150ms）
