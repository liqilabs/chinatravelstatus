# Docs README

This folder is intentionally split by document role so source-of-truth files stay small and stable.

## Source Of Truth

These docs define current product behavior, frozen UI constraints, and data rules:

- `PRD.md`
- `wireframe-homepage.md`
- `ui-design-system.md`
- `visa-schema.md`

Rules:

- If a proposal or implementation brief conflicts with these docs, these docs win.
- New product behavior should be folded back into these docs before implementation becomes the default expectation.

## Supporting Docs

These docs help execution, but they are not source of truth:

- `implementation/` for active implementation briefs that support a current workstream
- `proposals/` for scoped plans under review
- `archive/` for stale or superseded planning notes kept only for historical reference

## Current Structure

- No active docs currently live under `implementation/`
- `proposals/non-visa-trust-verification.md`
- `archive/global-shell-v1.md`
- `archive/google-seo-optimization-plan.md`
- `archive/ui-optimization-v1.md`

## Maintenance Rule

If a supporting doc becomes accepted and durable, merge its decisions into the source-of-truth docs and then simplify, archive, or delete the supporting doc.

Archived docs are historical reference only. They must not be used as input for new implementation, and active docs should not depend on archived docs.
