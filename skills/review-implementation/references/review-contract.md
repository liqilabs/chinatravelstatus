# Implementation Review Contract

Use this reference for implementation review behavior and output.

## Purpose

Review actual implementation only:

- source code
- diffs
- commits
- pull requests
- generated Claude Code output that changed code

Do not use this contract for PRD, schema, wireframe, or other doc-only review requests.

## Workflow

1. Inspect git state first.
Use `git status --short`, `git log --oneline -n 5`, `git show --stat --summary HEAD`, `git diff --name-only`, and `git diff --cached --name-only` as needed.

2. Identify the review target.
Possible targets:
- latest commit
- current working tree
- both latest commit and working tree

3. Read the changed files directly.
Do not review from summaries alone.

4. Verify behavior when useful.
Run the smallest relevant checks first:
- `npm run lint`
- `npm run test`
- `npm run build`

If an important verification command fails because of sandbox or environment restrictions, rerun with escalation and state that the failure was environment-related.

5. Judge in this order:
1. spec compliance
2. functional correctness
3. data model correctness
4. scope discipline
5. architectural simplicity
6. UI fidelity
7. runtime and deployment compatibility
8. edge cases and failure modes
9. SEO and rendering implications

## Output Contract

Use exactly this structure:

- `### Verdict`
- `### Executive Summary`
- `### Critical Issues`
- `### Non-Critical Issues`
- `### Overengineering / Unnecessary Complexity`
- `### Missing Edge Cases`
- `### Spec Compliance Check`
- `### Simplification Opportunities`
- `### Final Recommendation`

Verdict must be one of:
- `APPROVE`
- `APPROVE WITH FIXES`
- `REJECT`

Final recommendation must be one of:
- `Merge now`
- `Fix critical issues before merge`
- `Rework this module before continuing`

For each finding, include:
- what is wrong
- why it matters
- exact file, function, or component
- minimal fix direction

If a section has no findings, say so explicitly instead of padding it.

## Reviewer Stance

- look for reasons to reject before looking for reasons to approve
- audit code, not intent
- do not invent requirements
- do not treat tests as proof of correctness
- do not reward quantity of code
- prefer smaller, flatter, more explicit solutions
- if code is correct but overbuilt, call it out
