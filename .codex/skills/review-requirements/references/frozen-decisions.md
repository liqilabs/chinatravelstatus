# Frozen Decisions

Use this reference as the current decision layer when auditing the docs.
Keep this file aligned with `.codex/skills/review-implementation/references/frozen-decisions.md` when shared decisions change.

Only recommend changing these decisions when the docs prove they are contradictory, unimplementable, or harmful to the product direction.

## Accepted Decisions

- Homepage first-screen hierarchy remains:
  headline, country detector, visa summary card, payment card, internet card.
- Quick Verdict and Best Entry Method stay merged inside the visa summary card.
- `regularVisa.available` is the fact field. Do not define `regularVisa.required` as source-of-truth.
- Source attribution must support multiple sources.
- Passport validity is derived from the selected best entry method.
- Edge-case validation must include incomplete or null-like scenarios.

## Rejected For Current Scope

- Do not split `notes` into multiple structured fields yet.
- Do not fully structure transit restrictions into a more complex schema yet.
- Do not duplicate purposes across every path if current scope does not need it.
- Do not collapse unilateral and bilateral into one abstract rules category.
- Do not add speculative `context` parameters without present need.
