# Testing convention — rapid iteration mode

Status: **in force**, 2026-11-30. This page is the verification convention, decided by
[ADR-030](adr.md#adr-030--tests-are-a-browser-smoke-lane-and-the-contract-suite-is-deleted). It replaces
the verification requirements elsewhere in [AGENTS.md](../AGENTS.md). The measurements behind it are in
[testing-feasibility.md](testing-feasibility.md).

## The premise

The library is in rapid iteration. A component has to exist, render, and do its primary interaction. It
does **not** have to hold a stable appearance, a per-property motion contract, a performance budget or an
installed-payload identity. **Migration cost is not a constraint**: tests that no longer serve the current
component are deleted, not ported, and there is no deprecation window. Git history is the archive.

## One pass, and that is the whole rule

```bash
pnpm check        # == pnpm verify == typecheck:src + lint + test:smoke
```

Types and lints the shipped source (`registry/**`, `components/**`, `app/**`, `lib/**`) plus the smoke
lane, then runs one Chromium pass over `tests/smoke/**`. Measured at **~17 s** on the reference host, of
which the browser pass is ~3 s.

- Run it **once**, when the change is complete. Fix what it names, then stop.
- A re-run after a fix is the second pass and is allowed. A loop of runs to nurse a flaky assertion is
  not — delete the assertion or fix the component.
- CI runs exactly this command in one job. There is no second opinion.

## What the smoke lane asserts

| File                        | Assertion                                                                                                                                        |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `registry-imports.test.tsx` | every `registry/cadence/*/index.tsx` resolves through Vite and exports at least one component (63 ids, one case each).                           |
| `interactions.test.tsx`     | six primitives that own the shared plumbing render and perform their primary action in Chromium: button, input, switch, tabs, accordion, dialog. |

It does not assert motion, frames, modes, budgets, payloads, docs, a11y rules or SSR.

A new component needs, at most, one line in `interactions.test.tsx` if it is a primitive others build on,
and nothing at all if it composes primitives that are already covered. Do not add a file per component.

## Why browser mode

jsdom needed stubs for `ResizeObserver`, `IntersectionObserver`, `matchMedia`, `PointerEvent`,
`scrollIntoView`, `elementFromPoint`, `getComputedStyle`, `offsetWidth` and `getBoundingClientRect`. Every
stub was a place where a component could agree with the test and disagree with a browser. Browser mode has
none of them.

It also needs the real stylesheet: a switch's box comes from `w-8 h-4`, so without `app/globals.css` the
element has no box and is not clickable. `tests/smoke/smoke.css` imports it. That is the strongest argument
for this lane — the geometry in the test is the geometry the consumer gets.

Versions matter: `vitest` 3.2.7 needs `@vitest/browser` 3.2.7 and `vitest-browser-react` **1.x**.
`vitest-browser-react` 2.x imports `vitest/browser`, which only exists from vitest 4.

## What was deleted (2026-11-30)

`tests/components/`, `tests/e2e/`, `tests/runtime/`, `tests/lib/`, `tests/site/`, `tests/fixtures/`, the
jsdom setup and the execution-instrumentation plugin, `vitest.config.ts`, `playwright.config.ts`,
`docs/testing-quarantine.md` and the `affected-e2e-specs` CI helper: 438 files, ~90 000 lines, 1 494 cases.
The `@testing-library/*`, `jsdom`, `@playwright/test` and `@axe-core/playwright` dependencies went with
them.

`scripts/check-registry.mjs` no longer requires `tests/components/<id>.test.tsx`, and `new-item.mjs` no
longer scaffolds one. Other `scripts/*.mjs` audits are dormant and may reference paths that no longer
exist; they are run by hand, never by the gate.

## What a green `pnpm check` does not say

The ADR-023/ADR-026 budgets, the registry/install audit, the parity check, the motion contract, the docs
template and the a11y rules are **not run**. A green result is "the source compiles, is linted, and a
browser rendered the primitives". It is not acceptance and must not be quoted as one.
[performance-acceptance.md](performance-acceptance.md) keeps its F03 verdict.

Manual audits that still exist: `pnpm check:static` (typecheck + lint + registry/install/parity),
`pnpm registry:check`, `pnpm install:check`, `pnpm parity:check`. Run them before a release, not before a
commit.

## When the premise stops being true

Rapid iteration ends when the component API stabilises. Then, in this order: restore the budget gates as a
release-only lane, restore per-component motion coverage for the properties consumers actually see, and
only then re-add the subprocess distribution audits. Doing it in the other order rebuilds the cost this
page removes.
