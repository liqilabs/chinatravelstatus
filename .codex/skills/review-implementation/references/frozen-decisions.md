# Frozen Decisions

Use this reference for accepted implementation decisions that should not be casually reopened during code review.
Keep this file aligned with `.codex/skills/review-requirements/references/frozen-decisions.md` when shared decisions change.

## Current Decisions

- `normalizeCountryCode()` is the boundary helper for lookup normalization.
- Visa sample validation tests are required protection against data drift.
- `regularVisa.available` is the fact field. Do not reintroduce `regularVisa.required` as source-of-truth data.
- Source attribution must support multiple sources, not a single weak string.
- Passport validity must be derived from the selected best entry method.
- Edge-case validation must include incomplete or null-like scenarios.

## Rejected For Current Scope

- Do not split `notes` into multiple structured fields yet.
- Do not fully structure transit restrictions into a more complex schema yet.
- Do not duplicate purposes across every path if current scope does not need it.
- Do not collapse unilateral and bilateral into one abstract rules category.
- Do not add speculative `context` parameters to functions without present need.
