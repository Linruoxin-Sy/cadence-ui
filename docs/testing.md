# Testing convention

Status: **in force**. `pnpm check` is the commit gate; the manual lanes below cover what it does not.

## The gate

```bash
pnpm check        # == pnpm verify == typecheck:src + lint + test:smoke
```

Types and lints the shipped source (`registry/**`, `components/**`, `app/**`, `lib/**`) plus the smoke
lane, then runs one Chromium pass over `tests/smoke/**` — about 17 s on the reference host, of which
the browser pass is about 3 s.

- Run it **once**, when the change is complete. Fix what it names, then stop.
- A re-run after a fix is allowed. A loop of runs to nurse a flaky assertion is not — delete the
  assertion or fix the component.
- CI runs exactly this command in one job.

## What the smoke lane asserts

| File                        | Assertion                                                                                                                                        |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `registry-imports.test.tsx` | every `registry/cadence/*/index.tsx` resolves through Vite and exports at least one component (63 ids, one case each).                           |
| `interactions.test.tsx`     | six primitives that own the shared plumbing render and perform their primary action in Chromium: button, input, switch, tabs, accordion, dialog. |

It does not assert motion, frames, modes, budgets, payloads, docs, accessibility rules or SSR.

A new component needs at most one line in `interactions.test.tsx` if it is a primitive others build
on, and nothing at all if it composes primitives already covered. Do not add a file per component.

## Why browser mode

jsdom needed stubs for `ResizeObserver`, `IntersectionObserver`, `matchMedia`, `PointerEvent`,
`scrollIntoView`, `elementFromPoint`, `getComputedStyle`, `offsetWidth` and `getBoundingClientRect`.
Every stub was a place where a component could agree with the test and disagree with a browser.
Browser mode has none of them, and it loads the real stylesheet — `tests/smoke/smoke.css` imports
`app/globals.css`, so a switch's box comes from `w-8 h-4` and the geometry in the test is the geometry
the consumer gets.

Versions matter: `vitest` 3.2.7 needs `@vitest/browser` 3.2.7 and `vitest-browser-react` **1.x**.
`vitest-browser-react` 2.x imports `vitest/browser`, which only exists from vitest 4.

Per-frame animation assertions are deliberately out of scope: font metrics, rAF scheduling and machine
load make them unstable, which is exactly why the deleted suite needed polling, long timeouts and
affected-only runs. Assert the outcome a user can observe, not the intermediate frame.

## Manual lanes

Run these before a release, not before a commit:

| Lane              | Command               | Covers                                                         |
| ----------------- | --------------------- | -------------------------------------------------------------- |
| Static contracts  | `pnpm check:static`   | typecheck, lint, registry, install matrix and parity           |
| Registry payloads | `pnpm registry:check` | targets, imports, metadata, recipes, docs, payload freshness   |
| Install cost      | `pnpm install:check`  | per-item compiled and dependency-inclusive addition            |
| Upstream parity   | `pnpm parity:check`   | pinned exports, slots, props, defaults and declared deviations |

## What a green `pnpm check` does not say

The cost limits in [the motion design §7](animation-system.md#7-cost), the registry/install audit,
parity, the motion contract, the docs template and accessibility rules are **not run**. A green result
means the source compiles, is linted, and a browser rendered the primitives. It is not acceptance and
must not be quoted as one.

## When the API stabilises

Then, in this order: restore the cost gates as a release-only lane, restore per-component motion
coverage for the properties consumers actually see, and only then re-add the subprocess distribution
audits. Doing it in the other order rebuilds the cost this convention removes.
