---
name: review-implementation
description: Strict implementation review for ChinaTravelStatus code changes. Use when asked to review source code, diffs, commits, pull requests, Claude Code output, the latest commit, or the current working tree. Do not use this skill for PRD, schema, wireframe, design-system, or other doc-only review requests. Cross-check implementation against the PRD, homepage wireframe, UI design system, visa schema, and the skill's internal review contract before judging merge readiness. This skill is for implementation compliance only, not for debating whether the requirements themselves are good.
---

# Review China Travel Implementation

## Overview

Run a strict project-specific code review for ChinaTravelStatus. Audit real code and verification results, not intent, and optimize for a correct MVP rather than polite or balanced feedback.

Do not rewrite requirements, redesign the product, or patch code during a review-only task. This skill exists to judge whether the implementation matches the current docs and frozen decisions.

## Load Order

Read these files in order before making review judgments:

1. `references/review-contract.md`
2. `references/frozen-decisions.md`
3. `docs/PRD.md`
4. `docs/wireframe-homepage.md`
5. `docs/ui-design-system.md`
6. `docs/visa-schema.md`
7. `tasks/todo.md` only when the review target is tied to the current implementation phase

Treat `references/review-contract.md` as the primary review workflow and output contract.
Treat `references/frozen-decisions.md` as the current accepted decision layer when the product docs do not already say the same thing explicitly.
Treat `docs/wireframe-homepage.md` and `docs/ui-design-system.md` as frozen or strong constraints.
Treat `docs/visa-schema.md` and `docs/PRD.md` as authoritative for data and product behavior.

## Review Workflow

1. Inspect git state first.
Use `git status --short`, `git log --oneline -n 5`, `git show --stat --summary HEAD`, `git diff --name-only`, and `git diff --cached --name-only` as needed.

2. Identify the review target before reading details.
Possible targets:
- latest commit
- current working tree
- both latest commit and working tree

3. Read the changed files directly.
Do not review from summaries alone. Open the actual implementation and compare it to the required docs.

4. Verify behavior when useful.
Run the smallest relevant checks first:
- `npm run lint`
- `npm run test`
- `npm run build`
If an important verification command fails because of sandbox or environment restrictions, rerun with escalation and say that the failure was environment-related.

5. Judge against project priorities in this order:
1. spec compliance
2. functional correctness
3. data model correctness
4. scope discipline
5. architectural simplicity
6. UI fidelity
7. runtime and deployment compatibility
8. edge cases and failure modes
9. SEO and rendering implications

6. Review with a rejection-first stance.
Look for reasons to reject before looking for reasons to approve. Do not reward volume of code, abstractions, or tests that do not prove the behavior is correct.

7. Do not patch code during a review-only task unless the user explicitly asks for fixes after the review.

8. Do not turn this into a requirements workshop.
If the user is asking whether the PRD, schema, wireframe, or design rules are themselves reasonable, use the requirements-review skill instead.

## What To Check

Check these areas aggressively:

- homepage first-screen structure and hierarchy when the review target touches homepage or other Phase 1 first-screen surfaces:
  headline, country detector, visa summary card, payment card, internet card, with no layer 3 detail inside first-screen cards
- visa logic whenever entry, visa data, rules, or rendering changes:
  facts vs derived logic separation, deterministic best entry method, deterministic difficulty, passport validity derived from selected method, strong source attribution, null or incomplete data handling
- scope discipline relative to the active review target and current docs:
  reject speculative systems, fake completeness, and future-proof abstractions, but judge flights, hotels, transport, updates, and other later-scope modules against their current PRD role instead of a blanket Phase 1 prohibition
- UI direction:
  calm, trustworthy, minimal, card-based, mobile-first, not blog-like, not generic SaaS, not government bulletin style
- deployment fit:
  Next.js, OpenNext, Cloudflare compatibility and server/client boundary correctness

Be especially suspicious of:

- schema drift
- hidden coupling between data, rules, and copy
- hardcoded strings that disagree with logic
- weak source attribution
- future-facing hooks, helpers, configs, or utilities without present need
- route structures or runtime assumptions that break the deployment direction

## Output Contract

Follow `references/review-contract.md` exactly for section order, verdict vocabulary, recommendation wording, and finding format.

## Review Rules

- Audit code, not intent.
- Do not invent requirements.
- Do not treat tests as proof of correctness.
- Do not suggest new features unless the current structure is already broken.
- Prefer smaller, flatter, more explicit solutions.
- If something is acceptable but awkward, say so clearly.
- If something is wrong, say so directly.
- If code is correct but overbuilt, call it out.
