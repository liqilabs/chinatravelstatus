# Visa Maintenance Runbook

## Default Daily Sequence

1. Define the batch.
2. Check the strongest source for each country in that batch.
3. Decide country by country whether the current repo value is still valid.
4. Update only the fields the source supports.
5. Refresh `lastVerified` only after real review.
6. Run lint and tests, then run a build when coverage or route generation changed.

## Core Sources To Check First

Use these recurring source classes before broader search:

1. `cs.mfa.gov.cn/wgrlh/lhqz/wd/`
   - current visa-free FAQ and ordinary-passport guidance
2. `www.mfa.gov.cn/eng/`
   - newly announced unilateral visa-free changes and official briefings
3. `cs.mfa.gov.cn/zlbg/bgzl/lhqz/`
   - mutual visa exemption agreements list
4. `en.nia.gov.cn/`
   - 240-hour transit policy, ports, regions, and implementation notices
5. `cs.mfa.gov.cn/wgrlh/lhqz/`
   - regular visa application guidance
6. `*.china-embassy.gov.cn`
   - country-specific embassy or consulate notices when the central source is too generic

When a claim touches a specific country and both a central source and an embassy source exist, prefer:

1. central source for core policy facts
2. embassy source for country-specific implementation or clarifications

## Default Batch Selection

Choose the smallest batch that still makes maintenance progress:

1. user-requested scope, if explicit
2. oldest `lastVerified` countries
3. one policy group
4. full supported-country pass

When no scope is given, prefer `oldest lastVerified` or one policy group over a full pass.

## Typical Safe Outcomes

### No change

Use when:

- the current fact is still supported
- the source is still acceptable
- you reviewed the source but the repo does not need edits

### Source refresh only

Use when:

- the fact is still correct
- the repo citation is weaker than a newly found stronger official URL

Typical edits:

- replace one or more `sources`
- update `lastVerified`

### Data update

Use when:

- policy dates changed
- visa-free eligibility changed
- bilateral or transit rules changed
- the repo fact is outdated or wrong

Typical edits:

- update the country record
- update `sources`
- update `lastVerified`
- update readiness data if support status expanded
- add or adjust tests

### Hold

Use when:

- primary sources conflict
- the visible date or policy scope is unclear
- only weak or generic evidence is available

In this case, do not silently change fact fields.

## Batch Report Shape

Every maintenance pass should end with:

- scope summary
- countries reviewed
- per-country outcome
- files changed
- checks run
- next recommended batch

## Verification Baseline

Default verification after repo edits:

- `npm run lint`
- `npm run test`
- `npm run build` when supported-country coverage or static route generation changed

## Files Usually In Scope

- `src/data/countries.ts`
- `src/data/readiness.ts`
- `src/data/rules.ts` only if product logic truly changed
- `src/data/__tests__/rules.test.ts`
- other country-regression tests as needed
