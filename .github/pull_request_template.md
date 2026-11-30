## What changed

<!-- One or two sentences. -->

## Issue

Closes #

<!-- One task issue per pull request. The issue carries scope, dependencies and acceptance. -->

## Branch

- [ ] The branch uses one of `feature/`, `bugfix/`, `hotfix/`, `release/`, `chore/`, `docs/` or
  `refactor/`, as defined in [CONTRIBUTING.md](CONTRIBUTING.md#branch-and-merge-policy).

## Motion contract review

Answer these for every action row you add or change, before writing source:

- **Host:** which part and DOM anchor carries the written property?
- **Owner:** which execution instance owns it (`local`, `inherited`, `composed`, `native`)?
- **Relationship:** is that local or cross-instance, and does the contract say so?

`node scripts/motion-probe.mjs --id <id>` prints the plan the gates will derive; a `(no plan)` on a
non-native binding means the host is unresolved. See
[docs/motion/evidence-recipes.md](docs/motion/evidence-recipes.md) when a record will not join.

## Verification

- [ ] `pnpm check` (== `pnpm verify`) run **once**, after the change was complete: typecheck + lint of the
  shipped source, one Chromium smoke pass (~17 s).
- [ ] Any re-run after a fix is stated below; no assertion was deleted or weakened to hide a failure.
- [ ] A new primitive got one line in `tests/smoke/interactions.test.tsx`; a composed component got none.
- [ ] Animated change: full/reduced/none was observed on the docs page and is described in words here.
- [ ] Distribution untouched, or `pnpm registry:build && pnpm check:static` was run and the payload diff is
  named in this description.

## Notes for review

<!-- Tradeoffs, known gaps, and work deliberately left out. Do not describe planned work as shipped. -->
