---
name: review-requirements
description: Requirements and documentation review for the ChinaTravelStatus repo. Use when discussing whether the PRD, wireframe, UI design system, visa schema, or phased plan are reasonable, internally consistent, sufficiently specific, deterministic, and aligned with MVP scope. Use for requirement debates, doc audits, scope reviews, ambiguity reviews, or requests to judge whether the docs themselves should change. This skill reviews documents, not code implementation.
---

# Review China Travel Requirements

## Overview

Review the ChinaTravelStatus docs as product requirements, not as code. Identify contradictions, ambiguity, fake completeness, unverifiable rules, scope drift, and places where the docs would push implementation in the wrong direction.

Do not inspect git diffs or audit code unless the user explicitly asks to compare docs against implementation. This skill is for discussing and improving the requirements set itself.
Default to preserving the frozen docs. Recommend changes only when contradictions, ambiguity, or implementation risk remain.

## Load Order

Read these files in order before judging requirement quality:

1. `references/frozen-decisions.md`
2. `docs/PRD.md`
3. `docs/wireframe-homepage.md`
4. `docs/ui-design-system.md`
5. `docs/visa-schema.md`
6. `tasks/todo.md` only when reviewing phase order, delivery sequencing, or whether current implementation plans match the intended scope

Treat these roles separately:
- `references/frozen-decisions.md`: already accepted requirement and implementation decisions that should not be casually reopened
- `docs/PRD.md`: product scope, feature behavior, and MVP phase boundaries
- `docs/wireframe-homepage.md`: frozen homepage hierarchy and layout constraints
- `docs/ui-design-system.md`: frozen design direction and component rules
- `docs/visa-schema.md`: authoritative visa facts, rule boundaries, and validation expectations

## Review Workflow

1. Map each document to its role.
Separate product behavior, data schema, UI constraints, and implementation-review constraints before judging conflicts.

2. Look for requirement contradictions first.
Flag when two docs disagree on scope, hierarchy, data shape, routing, phase order, or design direction.

3. Then look for ambiguity and non-testable language.
Flag requirements that are vague, impossible to verify, missing acceptance criteria, or likely to produce inconsistent implementations.

4. Check MVP discipline.
Reject requirements that quietly force speculative architecture, fake completeness, or Phase 2/3 scope into Phase 1.

5. Check data and logic quality.
Look for missing source-of-truth boundaries, hidden coupling between facts and copy, non-deterministic rules, weak source attribution expectations, and fields that store derived logic as raw data.

6. Check whether the docs are implementable.
A good requirement set should be explicit enough that two competent engineers would build roughly the same thing. If a section is too fuzzy for that, call it out.

7. Discuss documents, not code.
Do not patch code. Do not drift into implementation review unless the user explicitly asks for a docs-vs-code comparison.

## What To Check

Check these issues aggressively:

- product direction drift:
  dashboard vs blog/CMS/comparison-engine confusion
- homepage hierarchy conflicts:
  whether PRD, wireframe, design system, and the frozen decision layer agree on the first screen
- phase discipline:
  whether Phase 1 is narrow enough and whether later-phase items are kept out
- determinism:
  whether visa logic and decision outputs can be derived consistently
- schema discipline:
  whether data, rules, attribution, and rendering responsibilities are separated cleanly
- requirement testability:
  whether the requirement can be checked as correct or incorrect after implementation
- stale or risky framing:
  whether dates, policy wording, or source assumptions are brittle or underspecified

Be especially suspicious of:

- documents that imply multiple incompatible truths
- broad aspirational wording without acceptance criteria
- requirements that would force hidden business logic into UI copy
- “real-time” or “all countries” claims that do not match the actual data architecture or phase scope
- demands for extensibility or abstraction without current need
- unresolved ownership for dynamic vs manual data

## Output Contract

Use this structure:

- `### Verdict`
- `### Executive Summary`
- `### Critical Requirement Issues`
- `### Non-Critical Requirement Issues`
- `### Contradictions Between Docs`
- `### Ambiguities / Missing Decisions`
- `### MVP Scope Risks`
- `### Suggested Revisions`
- `### Final Recommendation`

Verdict must be one of:
- `KEEP`
- `REVISE`
- `REWORK`

Final recommendation must be one of:
- `Docs are ready`
- `Revise specific sections before more implementation`
- `Rework the doc set before further planning`

For each finding, include:
- what is wrong
- why it matters
- exact doc section or file
- minimal revision direction

If there are no issues in a section, say so explicitly.

## Review Rules

- Review the docs as a system, not as isolated files.
- Do not defend vague requirements just because they sound good.
- Do not invent new features as “improvements” unless the current doc structure is broken.
- Prefer smaller, clearer, more testable requirements.
- Call out fake precision, missing ownership, and contradictory terminology directly.
- If a frozen constraint is wrong for product reasons, say so clearly and explain the tradeoff.
