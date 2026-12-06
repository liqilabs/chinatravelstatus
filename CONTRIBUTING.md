# Contributing to ChinaTravelStatus

Thank you for helping keep ChinaTravelStatus accurate and useful for travelers visiting China.

## What Contributions Help Most

1. **Visa policy updates** — Policy extensions, newly added visa-free countries, bilateral agreement changes, or transit port updates backed by official sources.
2. **Adding unsupported countries** — Expanding `src/data/countries.ts` and `src/data/readiness.ts` with verified passport-country records.
3. **Practical guide corrections** — Updates to payment setup, eSIM behavior, 12306 rail booking, metro payment gates, flights, or hotel registration rules.
4. **Bug fixes & accessibility improvements** — Mobile layout polish, keyboard navigation, and test coverage.

## Project Guardrails

Before making changes, review the source-of-truth documents in `docs/`:

- `AGENTS.md` — Product boundaries, frozen homepage constraints, and data/logic separation rules.
- `docs/visa-schema.md` — Required visa data fields, deterministic entry priority (`P1`–`P4`), and validation rules.
- `docs/PRD.md` — Feature behavior and non-visa trust verification rules.
- `docs/ui-design-system.md` & `docs/wireframe-homepage.md` — Visual tokens and layout hierarchy.

Key principles to preserve:

- **Facts vs. derived logic**: Store raw policy facts in `src/data/countries.ts`; never hardcode derived verdicts or recommendations as raw fields.
- **Official sources first**: Prefer Chinese Ministry of Foreign Affairs (`mfa.gov.cn`, `cs.mfa.gov.cn`), National Immigration Administration (`en.nia.gov.cn`), official embassy/consulate pages, and official platform documentation over secondary blogs or social posts.
- **No fabricated freshness**: Only update `lastVerified` after you have actually checked the live source URL.

## Adding or Updating a Country Visa Record

1. Edit `src/data/countries.ts`:
   - Use uppercase ISO alpha-2 for the country `code` (e.g. `"FR"`) and lowercase for the record key (e.g. `"fr"`).
   - Provide exact, claim-specific official `sources` URLs and update `lastVerified` (`YYYY-MM-DD`).
2. Add or update country-specific guidance in `src/data/readiness.ts` if the default fallback is not accurate for that country.
3. Add or update assertions in `src/data/__tests__/rules.test.ts` when a policy date or edge case changes.
4. Run full verification:
   ```bash
   npm run lint
   npm run test
   npm run build
   ```

> Tip for AI-assisted maintenance: this repository includes a visa maintenance runbook at `.codex/skills/visa-maintenance/SKILL.md`.

## Updating Non-Visa Guides

For `/payment`, `/internet`, `/transport`, `/flights`, and `/hotels`:

- Keep claim-level trust metadata accurate (`sources`, `lastVerified`, and `verificationScope`).
- Use `official_policy`, `platform_rule`, or `maintained_practical_guidance` honestly — never label practical traveler tips as official policy.
- Verify against `src/data/__tests__/non-visa-trust.test.ts`.

## Pull Request Checklist

- [ ] Changes are focused on a single topic
- [ ] Every policy/fact change includes an official source URL
- [ ] `npm run lint` passes with zero errors
- [ ] `npm run test` passes (all regression suites green)
- [ ] `npm run build` succeeds cleanly

## Commit Style

Use concise Conventional Commits in English:

- `feat(visa): add Ireland unilateral visa-free record`
- `fix(visa): update Japan visa-free policy end date`
- `fix(payment): update Alipay foreign card transaction limit`
- `docs: clarify transit port rules`
