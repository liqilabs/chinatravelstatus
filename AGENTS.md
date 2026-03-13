# AGENTS.md

## Project Identity

ChinaTravelStatus is a structured travel information dashboard for foreigners visiting China.

It is not:

- a travel blog
- a generic CMS site
- a booking engine
- a heavy SaaS dashboard
- a government bulletin site

The product should help users answer:

- Can I enter China?
- How should I enter?
- Can I pay?
- Can I stay connected?
- How do I book flights and hotels?
- How do I move around?

## Product Priorities

Optimize for:

- clarity
- trust
- speed
- mobile-first presentation
- structured cards
- decision support instead of long-form reading

Implementation style should stay:

- MVP-first
- explicit over clever
- data-first and rules-driven
- simple over extensible
- non-speculative

## Source Of Truth Docs

Use these docs as the primary project references:

- `docs/PRD.md`
- `docs/wireframe-homepage.md`
- `docs/ui-design-system.md`
- `docs/visa-schema.md`
- `tasks/todo.md` when current implementation phase matters

Interpret them like this:

- `docs/PRD.md`: product scope, feature behavior, routes, MVP phases
- `docs/wireframe-homepage.md`: homepage first-screen structure and layout rules
- `docs/ui-design-system.md`: visual direction, card rules, typography, color system
- `docs/visa-schema.md`: visa data shape, decision rules, validation expectations

## File Roles And Reading Order

When writing code, read context in this order:

1. `AGENTS.md`
2. the relevant source-of-truth docs above
3. `CLAUDE.md` only as secondary implementation context

Treat file roles like this:

- `AGENTS.md`: stable product boundaries, frozen constraints, and implementation guardrails
- source-of-truth docs: authoritative product, UI, and data requirements
- `CLAUDE.md`: current code map, task entry points, and operational notes

If `CLAUDE.md` conflicts with this file or the docs above, follow this file and the source-of-truth docs.

## Frozen Product Constraints

Unless the docs themselves change, preserve these constraints:

- The product is a structured dashboard, not a blog or generic comparison site.
- Visa and entry status are the highest-priority logic and rendering area.
- Homepage first-screen structure is:
  headline, country detector, visa summary card, payment card, internet card.
- Quick Verdict and Best Entry Method stay together inside the visa summary card.
- First-screen cards should only surface verdicts and key conditions, not long guides or detailed reference content.
- UI direction stays calm, trustworthy, minimal, and mobile-first.
- Deployment direction stays Next.js + OpenNext + Cloudflare unless there is a concrete technical reason to change it.

## Current Codebase Conventions

Preserve these codebase conventions unless the docs change:

- visa summary is the primary card
- homepage first-screen constraints remain governed by the wireframe and design system, even as below-the-fold and detail-page scope expands
- canonical country data `code` is uppercase ISO alpha-2
- internal record keys may remain lowercase
- `normalizeCountryCode()` is the lookup normalization boundary helper
- visa sample validation tests protect against schema and rules drift

## Data And Logic Boundaries

Keep these boundaries clear:

- facts and derived logic should stay separate
- visa source data should not store derived recommendations as raw facts
- best entry method should remain deterministic
- entry difficulty should remain deterministic
- source attribution should stay traceable
- copy should follow the rules output instead of hiding business logic in UI text

## Working Expectations

When changing the project:

- read the relevant docs before editing
- update the relevant docs first before starting development work when the task introduces new behavior, new requirements, or changes to existing behavior
- do not proactively implement feature work before the user explicitly confirms the relevant doc additions or modifications in the current thread
- treat the newly added or modified doc content as the implementation contract for the development work that follows
- prefer small, local, explicit changes
- avoid speculative abstractions and future-proofing
- preserve unrelated user changes
- do not silently change product behavior that is frozen in the docs

## Feature Planning Workflow

When proposing or implementing a new feature, use this doc workflow:

- Update the relevant docs first so the intended additions and modifications are explicitly documented
- Do not start feature implementation until the user has explicitly confirmed those doc updates in the current thread
- Implement against the newly added or modified doc instructions, not unstated assumptions
- Use `docs/proposals/` for exploratory or under-review changes, and add or update the relevant wireframe when page structure or visible UX flow changes
- Update the source-of-truth docs once decisions are accepted:
  `docs/PRD.md` for product behavior, routes, scope, and phase changes;
  `docs/wireframe-homepage.md` for accepted homepage first-screen changes;
  `docs/ui-design-system.md` for reusable visual or component-rule changes;
  `docs/visa-schema.md` for visa data shape or decision rule changes
- Use `tasks/todo.md` or `docs/implementation/` for implementation-only changes that do not alter product behavior, information architecture, UI rules, or data rules
- Once a feature becomes accepted default behavior, fold durable decisions back into the source-of-truth docs and then simplify, archive, or delete the supporting proposal

## Skills

Use repo-local skills in `.codex/skills/` when the task matches one of these maintenance workflows:

- `visa-maintenance`: default day-to-day workflow for batch or global visa maintenance, source refresh, lastVerified upkeep, and supported-country record updates

For routine visa upkeep, prefer `visa-maintenance` as the main maintenance entry point.
