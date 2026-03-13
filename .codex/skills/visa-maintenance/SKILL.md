---
name: visa-maintenance
description: Main day-to-day maintenance workflow for ChinaTravelStatus visa and entry data. Use when asked to do routine visa upkeep, run a global or batch visa review, refresh sources, update lastVerified dates, maintain supported-country records, or verify whether current visa facts still hold. This skill combines source validation and data maintenance in one manual repo workflow.
---

# Maintain China Visa Data

Use this as the default maintenance skill for visa and entry work. It combines source checking and repo updates into one practical flow, with batch and global review as the default mode.

## When To Use

Use this skill for:

- doing a global or batch visa review across supported countries
- checking whether a country's visa policy is still current
- refreshing `sources` or `lastVerified`
- adding or updating a country in `src/data/countries.ts`
- updating visa-related readiness notes only when country support changes make current fallbacks unsafe
- doing periodic maintenance on supported countries

Do not wait for the user to name a country when the request is clearly a routine maintenance pass. Choose a reasonable review batch yourself and report the batch boundary up front.

## Load Order

Read these before editing:

1. `AGENTS.md`
2. `docs/visa-schema.md`
3. `references/visa-maintenance-runbook.md`
4. the current implementations in:
   - `src/data/countries.ts`
   - `src/data/readiness.ts`
   - `src/data/rules.ts`
   - `src/data/__tests__/rules.test.ts`
   - `src/data/__tests__/shell.test.ts`

## Core Source Set

Start from these recurring official sources before searching more widely:

1. China Consular Service visa-free FAQ for ordinary passports
   - `https://cs.mfa.gov.cn/wgrlh/lhqz/wd/`
   - best for current unilateral visa-free FAQ-style guidance
2. Chinese MFA press briefings and notices
   - `https://www.mfa.gov.cn/eng/`
   - best for newly announced unilateral visa-free expansions or country-group additions
3. China Consular Service mutual visa exemption list
   - `https://cs.mfa.gov.cn/zlbg/bgzl/lhqz/`
   - best for bilateral mutual visa-free coverage
4. National Immigration Administration 240-hour transit policy
   - `https://en.nia.gov.cn/`
   - best for transit eligibility, hours, regions, and ports
5. China Consular Service visa application guidance
   - `https://cs.mfa.gov.cn/wgrlh/lhqz/`
   - best for regular visa application facts
6. Chinese embassy or consulate sites for country-specific notices
   - examples: `sg.china-embassy.gov.cn`, `th.china-embassy.gov.cn`, `my.china-embassy.gov.cn`, `ae.china-embassy.gov.cn`
   - best for country-specific bilateral implementation notes or embassy-issued visa notices

Use the current source constants in `src/data/countries.ts` as starting examples of acceptable source shape, but re-check the live page before updating repo facts.

## Workflow

1. Define the review scope first.
   Pick one of these default batch shapes:
   - all supported countries
   - one policy group: unilateral, bilateral, transit-eligible, or visa-required
   - the stalest countries by `lastVerified`
   - a fixed-size review batch when a full pass is too large
2. Report the batch boundary before editing.
3. For each country in scope, run the source-validation logic first:
   - prefer the core source set above: Consular Service, MFA, NIA, then embassy or consulate pages
   - require an exact URL
   - reject weak, generic, stale, or partly matching sources
4. For each country, decide one maintenance action:
   - `no change` if the current repo fact is still supported
   - `source refresh only` if the fact is still right but the citation should improve
   - `data update` if the fact changed or the repo is wrong
   - `hold` if evidence is conflicting or too weak
5. If updating the repo:
   - edit `src/data/countries.ts` explicitly
   - update `sources` and `lastVerified` for every touched country
   - update `src/data/readiness.ts` only if support changes make existing readiness fallback unsafe
   - keep facts separate from derived recommendations
6. When one official source covers multiple countries, still make a per-country decision and record the result country by country.
7. Add or adjust regression coverage when a new edge case appears.
8. Run the smallest meaningful verification set:
   - `npm run lint`
   - `npm run test`
   - `npm run build` when country coverage or static routes changed

## Guardrails

- Do not update `lastVerified` unless the source was actually checked in this task.
- Do not add a new fact unless the source directly supports it.
- Do not convert uncertainty into a confident conclusion.
- Do not use secondary summaries as the final authority when a primary source exists.
- Do not batch many countries behind one assumption unless the official source explicitly covers the whole group.
- Even with a shared source, do not collapse multiple countries into one undifferentiated result.

## Output Contract

Return:

- review scope and why that batch was chosen
- per-country results with:
  - country
  - maintenance decision: `no change`, `source refresh only`, `data update`, or `hold`
  - accepted source URLs
  - rejected sources and why
  - exact fields changed, if any
- exact repo files changed, if any
- checks run
- unresolved risks
- recommended next batch
