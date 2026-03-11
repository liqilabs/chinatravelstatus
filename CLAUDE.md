# CLAUDE.md

> 为外国游客访华提供结构化旅行状态仪表板

> 写代码前先阅读 `AGENTS.md` 与其中列出的 source-of-truth docs；如果本文件与它们冲突，以 `AGENTS.md` 和相关 docs 为准，本文件仅作为当前实现的辅助导航。

## Reading Order

1. `AGENTS.md`
2. relevant source-of-truth docs (`docs/PRD.md`, `docs/wireframe-homepage.md`, `docs/ui-design-system.md`, `docs/visa-schema.md`)
3. `CLAUDE.md`

## Usage Boundaries

- Use this file for current code layout, common task entry points, and verification commands.
- Do not treat this file as the source of truth for product scope, frozen UI behavior, or visa decision rules.
- Prefer stable rules from `AGENTS.md` and the docs when this file becomes stale.

## 项目概述

**产品定位**：结构化数据驱动的旅行决策工具，而非传统博客
**核心价值**：打开网站 → 立即看到你的国家状态 → 知道该准备什么
**技术栈**：Next.js 16 + React 19 + Tailwind CSS 4 + Cloudflare Workers

## 当前状态

### 已完成功能

- ✅ **首页仪表板**：CF-IPCountry geo 检测 + localStorage 持久化；首页首屏遵循 4 Block（Headline, CountryDetector, VisaSummary, Payment/Internet），站内另包含 flights/hotels 相关页面与内容
- ✅ **多国签证数据**：覆盖 P1/P2/P3/P4 四种入境方式，每国有 sources + lastVerified
- ✅ **Detail Pages**：`/visa/[country]` (多国), `/payment`, `/internet`, `/flights`, `/hotels`
- ✅ **品牌 Logo**：Brandfetch CDN 集成，detail pages 品牌图标展示
- ✅ **SEO 基础设施**：sitemap.xml, robots.txt, FAQ JSON-LD, per-page metadata
- ✅ **测试覆盖**：包含 rules 层 + 全量国家回归测试

### 技术架构

```
src/
├── app/
│   ├── page.tsx                    # 首页（动态路由，读 CF-IPCountry header）
│   ├── visa/[country]/page.tsx     # 签证 detail page（静态生成，支持多国）
│   ├── payment/page.tsx            # 支付指南（静态）
│   ├── internet/page.tsx           # 网络指南（静态）
│   ├── flights/page.tsx            # 机票指南（静态）
│   ├── hotels/page.tsx             # 酒店指南（静态）
│   ├── sitemap.ts                  # 自动生成 sitemap
│   └── robots.ts                   # robots.txt
├── components/
│   ├── HomePage.tsx                # 首页主组件（localStorage > supported geo > neutral state）
│   ├── CountryDetector.tsx         # 国家选择器（searchable combobox）
│   ├── VisaSummaryCard.tsx         # 签证状态卡片
│   ├── ReadinessCard.tsx           # Payment/Internet/Flights/Hotels 卡片
│   ├── DetailPageLayout.tsx        # Detail page 共用布局
│   ├── BrandLogo.tsx               # 品牌 logo 组件（Brandfetch CDN）
│   ├── visa/                       # 8 个签证 section 组件
│   └── content/                    # 4 个共用内容组件
├── data/
│   ├── types.ts                    # 类型定义（CountryVisaData, VisaDetailData）
│   ├── countries.ts                # 国家数据（显式 country records）
│   ├── rules.ts                    # 业务逻辑（generateDashboard, generateVisaDetail）
│   ├── readiness.ts                # Payment/Internet 状态数据
│   ├── payment-content.ts          # 支付页面内容
│   ├── internet-content.ts         # 网络页面内容
│   ├── flights-content.ts          # 机票页面内容
│   └── hotels-content.ts           # 酒店页面内容
└── lib/
    └── jsonld.ts                   # FAQ JSON-LD 工具函数
```

### 数据层核心逻辑

**签证入境方式优先级**（Priority 1-4）：

1. **P1 Unilateral visa-free** — 单方面免签（如 US, GB, JP, AU 等）
2. **P2 Bilateral visa-free** — 双边互免（如 SG, TH, MY）
3. **P3 Transit visa-free** — 240 小时过境免签（如 MX, ID, ZA）
4. **P4 Regular visa** — 需要签证（如 NG, PH, IN）

**Entry Difficulty**：

- `easy` — visaFree.eligible = true
- `medium` — transitVisaFree.eligible = true（但 visaFree = false）
- `hard` — 两者都 false

**Country Resolution**（首页状态解析）：

1. localStorage 中的选择（最高优先级）
2. CF-IPCountry header 检测（仅传 supported country）
3. 否则进入 neutral choose-country state

## 关键约束

### 强约束文档（默认冻结）

以下文档默认视为 frozen / strong constraints，除非用户明确要求修订或 requirements review 认定需要调整：

- `docs/ui-design-system.md` — 颜色、字体、间距规范
- `docs/wireframe-homepage.md` — 首页布局规范
- `docs/visa-schema.md` — 签证数据 schema

### 代码规范

- **Country code**：canonical = 大写 ISO alpha-2（如 "US"），lookup key = 小写（如 "us"）
- **Source attribution**：每国必须有 `sources[].url` + `lastVerified`
- **测试要求**：新增国家必须通过 generateDashboard + generateVisaDetail 回归测试
- **CTA 安全**：所有 CTA 必须指向已存在的路由，使用 `resolvedCode` 而非 raw input
- **品牌 Logo**：使用 Brandfetch Logo API（`cdn.brandfetch.io`），Client ID 在 `BrandLogo.tsx` 中
  - URL 格式：`https://cdn.brandfetch.io/{domain}/fallback/404/{type}?c={CLIENT_ID}`
  - 默认 `type=icon`，个别品牌可用 `logo` 或 `symbol`（如高德用 `logo`）
  - 数据层通过 `domain` 字段指定品牌域名，组件自动拼接 CDN URL
  - 加载失败时 graceful 隐藏（`onError` → 不显示）

## 常见任务

### 新增国家

1. 在 `src/data/countries.ts` 中添加或更新明确的国家数据记录，先保证事实正确和差异清晰，再考虑是否复用现有模式
2. 在 `src/data/readiness.ts` 中添加 payment/internet 状态
3. 运行 `npm run test` 确保回归测试通过（自动覆盖所有国家）
4. 运行 `npm run build` 验证静态页面生成

### 修改签证逻辑

- 核心函数在 `src/data/rules.ts`：
  - `getEntryDifficulty()` — 判断 easy/medium/hard
  - `getBestEntryMethod()` — 返回 P1-P4 优先级
  - `generateDashboard()` — 生成首页卡片数据
  - `generateVisaDetail()` — 生成 detail page 完整数据

### 调试首页状态

- 服务端：`src/app/page.tsx` 读取 CF-IPCountry header
- 客户端：`src/components/HomePage.tsx` 管理 localStorage + state
- 关键变量：`detectedCountry` (server) → `selectedCountryCode` (client state) → `resolvedCode` (guaranteed valid)

## 验证命令

```bash
npm run test    # 运行测试套件
npm run build   # 构建生产版本（首页 dynamic，detail pages 静态）
npm run lint    # ESLint 检查
npm run dev     # 本地开发服务器
```

## 已知限制

- **国家覆盖**：当前支持部分国家；未支持国家应进入 neutral choose-country / unsupported state，而不是借用其他国家结果
- **Source URL**：部分国家仍使用 embassy landing page（无更好的官方替代）
- **测试覆盖**：缺少 HomePage 组件级测试（localStorage/geo resolution 逻辑）

## 参考文档

- **PRD**：`docs/PRD.md` — 产品需求和功能规格
- **Visa Schema**：`docs/visa-schema.md` — 签证数据结构定义
- **UI Design System**：`docs/ui-design-system.md` — 设计规范
- **Wireframe**：`docs/wireframe-homepage.md` — 首页布局规范
- **完成记录**：`tasks/todo.md` — 实现清单和 git 历史

## Stale-Risk Notes

- “当前状态” 和 “已完成功能” 属于实现快照，可能先于代码变旧。
- 本文件描述现状，不单独批准新的产品行为、页面结构或数据抽象。
