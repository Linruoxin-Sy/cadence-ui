# AGENTS.md

Working notes for coding agents in this repository.

Cadence UI is an animation-first React component library for shadcn. Components are not published as a
package: they are distributed as shadcn registry items and copied into the consumer's project, so the code
under `registry/cadence/**` ships as-is and is constrained accordingly.

The library is a **superset of shadcn's catalogue**: same ids, same exports, same props, same `data-slot`
values, plus a motion contract. The batch conventions, compatibility tiers, scope and future work live in
[docs/parity-plan.md](docs/parity-plan.md).

The motion v2 target is capability-based: every component is assessed for applicable appearance, geometry,
colour, text, number and interaction changes, with one owner for each animated property. A tier is not an
animation allowance. [docs/animation-system.md](docs/animation-system.md) defines that target; the issue
tracker records its implementation, entered from [docs/animation-system-plan.md](docs/animation-system-plan.md).
The current runtime,
registry metadata, MDX and test helpers remain the compatibility surface until migrated together; this design
update does not make v2 complete or make planned recipes and public helpers installable.

## Development mode: rapid iteration (2026-11)

The project is in rapid iteration. A component has to work; it is not required to hold a stable
appearance, a motion contract or a measured budget. [docs/testing.md](docs/testing.md) is the
convention; [docs/testing-feasibility.md](docs/testing-feasibility.md) is the analysis behind it.
This section overrides the verification requirements below for as long as the period lasts.

- **Verification is one pass.** `pnpm check` == `pnpm verify` == `typecheck:src` + `lint` + `test:smoke`,
  and it is one Chromium run over `tests/smoke/**`. Run it once when the change is complete, fix what it
  names, stop. Do not loop runs to nurse an assertion.
- **Tests are smoke, not contracts.** A changed or new component needs to render and perform its primary
  interaction in a browser. Per-property motion ownership, per-mode branches, budget evidence, payload
  audits and screenshots are not required and are no longer gated.
- **Migration cost is not a constraint.** Test files, fixtures, helpers, gates, budgets and scripts that no
  longer serve the current component are deleted outright rather than ported. Git history is the archive;
  there is no deprecation window and no parity debt to repay. The 90 000-line contract suite is already gone
  ([ADR-030](docs/adr.md#adr-030--tests-are-a-browser-smoke-lane-and-the-contract-suite-is-deleted)).
- **Vitest browser mode is the only runtime for new tests.** Do not add jsdom tests or new stubs for
  layout, `PointerEvent`, `getComputedStyle` or observer APIs; the existing ones are legacy.
- **Suspended is not passed.** The ADR-023/ADR-026 budgets, registry/install/parity audits, the motion
  contract and the docs template are not run by the gate. A green `pnpm check` says nothing about them
  and must never be quoted as acceptance.

## Motion v2 priorities (ADR-023) and budgets (ADR-026)

The functional migration is complete; [ADR-026](docs/adr.md#adr-026--v2-performance-budgets-what-is-gated-what-is-monitored-what-is-retired)
now decides the budgets on the S02-A cost matrix. Four hard gates **were** gated in the pre-iteration
`pnpm check` — own compiled
code ≤ 8 KB per id, the per-id install addition ratchet, the Motion runtime union ≤ 48 KB, and CLS
< 0.02 — while page total, route remainder and the desktop frame proxies are monitored and accepted
only in F03. The tier source ladder is retired and its per-item figure is still reported.
`scripts/performance-policy.mjs` carries the table, and a metric that is not in it cannot be assessed.
Preserve historical values, failed comparisons and missing measurements truthfully: monitored or
retired never means passed, and an invalid measurement fails under every class. Do not reduce required
effects to meet a number.

Numerical workload limits (concurrency, stagger, text/digit counts, drawing area and similar caps)
are adjustable settings, not fixed effect permissions. Subsequent effect tasks may revise shared
source/presets and relevant tests with a finite-work rationale and behavioral/visual evidence;
budget-specific builds or device performance proof are not prerequisites. This decision changes
no runtime constant automatically. Keep bounded work, latest-target coalescing, cancellation and
semantic convergence; no infinite backlog or removal of native-safety/invalid-input fallbacks.

ADR-026 replaced that advisory phase with a decision. Its acceptance run has happened and is recorded in
[docs/performance-acceptance.md](docs/performance-acceptance.md): every hard gate is green, three monitored
metrics are over their limits and the device criterion is unmeasured, so acceptance was **not** granted.
[ADR-027](docs/adr.md#adr-027--route-remainder-exceptions-the-six-pages-whose-remainder-is-their-own-item)
names the six `route-remainder` exceptions, and
[ADR-028](docs/adr.md#adr-028--the-two-frame-proxies-and-the-device-criterion-no-exception-no-waiver)
disposes the two frame proxies without an exception (the cause is removable, owned by #189) and the device
criterion as unmeasured and unwaived. #189 then landed, and
[ADR-029](docs/adr.md#adr-029--the-two-frame-proxies-inside-their-limits-a-recorded-sweep-not-an-acceptance)
records the sweep that puts both frame proxies inside their limits on the same host with the pre-change build
measured beside them; the acceptance page keeps its F03 verdict and acceptance still turns on the device
criterion. None of them turns a breach into a pass, and closing the governance epic does not.
Historical limits remain inputs, and one of them (the 120 KB page bar) is recorded as never met.
Distinguish functional completion from performance acceptance: a merged feature is not a measured
result. Page and device remeasurement belongs to a recorded sweep or the acceptance run, not to every
change; run behavioral, browser and visual verification as appropriate to the task.

API/native interaction/accessibility, full/reduced/none, cancellation/interruption, one property
owner, genuine source/action evidence, declaration = implementation = documentation, compatibility
and correctness checks remain mandatory. Functional v2 markers still require actual functional
evidence; this policy grants none. This section overrides conflicting budget/performance-stage
wording in older contracts, component bounds, retired task briefs and ADR-022; the budget numbers
themselves are [ADR-026](docs/adr.md#adr-026--v2-performance-budgets-what-is-gated-what-is-monitored-what-is-retired).

## Read the design record first

The `docs/` directory contains current concepts, contracts and future work for contributors, not site content. Start at [docs/README.md](docs/README.md). Completed work belongs in Git history, and the live plan, its dependencies and the handoff for an open task belong in its issue; generated reports go to `.cache/`; there is no regression-fixture directory any more (it went with the contract suite, ADR-030).

| Document                                                                                   | Read it before                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [docs/onboarding.md](docs/onboarding.md)                                                   | Setting up the checkout, claiming an issue, or opening a first pull request.                                                                                                      |
| [docs/testing.md](docs/testing.md)                                                         | Running any test, adding a test, changing CI, or deciding whether a claim is verified. One pass, browser mode, smoke only; the old suite is deleted.                              |
| [docs/parity-plan.md](docs/parity-plan.md)                                                 | Adding a component, choosing compatibility metadata/a batch, or selecting future work.                                                                                            |
| [docs/overall-design.md](docs/overall-design.md)                                           | Changing the repo layout, registry model, install paths, theming, component API, or build pipeline.                                                                               |
| [docs/animation-system.md](docs/animation-system.md)                                       | Writing or editing any animation: tokens, recipes, Base UI popup integration, reduced-motion strategy, performance budgets, motion tests.                                         |
| [docs/motion/README.md](docs/motion/README.md) and [presets](docs/motion/presets.md)       | Designing a component's own choreography, reading its `components/<id>.md` contract, or choosing/refining parameter bindings.                                                     |
| [docs/animation-system-plan.md](docs/animation-system-plan.md)                             | Implementing motion v2, checking migration dependencies, or claiming a capability is available.                                                                                   |
| [docs/documentation-site-and-distribution.md](docs/documentation-site-and-distribution.md) | Touching the docs site, the `public/r` endpoints, `llms.txt`, MCP, versioning, or the contribution flow.                                                                          |
| [docs/adr.md](docs/adr.md)                                                                 | Revisiting an architectural choice (registry-first, Base UI, Tailwind v4, Motion + optional GSAP, mirrored source tree, docs-as-data). Append a new ADR instead of rewriting one. |

Supporting material outside `docs/`:

- `content/docs/*.mdx` and `content/components/*.mdx` — user-facing documentation, rendered by the site and injected into registry payloads.
- `CONTRIBUTING.md` — what a component needs before a PR is ready.
- `README.md` — install commands, component list, repository map.

## Claim, branch, deliver

The schedule is the [issue tracker](https://github.com/Linruoxin-Sy/cadence-ui/issues?q=is%3Aissue%20label%3Amotion-v2),
not a file in this repository. A task is claimed by assigning yourself and swapping `status:ready` for
`status:claimed`; it is delivered by one pull request per issue with exactly one `Closes #<n>` in the body; the
merge closes the issue. The `plan` job that enforced the link, the `task` label and the claimed/in-review
status was removed for the iteration period (ADR-030); `.github/workflows/issue-status.yml` still writes the
status label from the pull request's events. No board, queue or
rolling handoff file carries state: a second contributor reads the same issue, and the ignored `.workbuddy/`
and `.cache/` directories are scratch space, not a plan. First change: [docs/onboarding.md](docs/onboarding.md).

## Rules that are easy to break

These follow from the documents above; the documents are authoritative if they disagree.

- **`main` is merge-only: open a branch before touching a file.** `main` is protected and direct, force and
  deletion pushes are rejected there. Start every task on a branch named `feature/`, `bugfix/`, `hotfix/`,
  `release/`, `chore/`, `docs/` or `refactor/` as defined in
  [CONTRIBUTING.md](CONTRIBUTING.md#branch-and-merge-policy), and land it through a pull request; `check`
  is the required aggregate status and nothing merges before it is green. The rule is enforced, not
  advisory: the husky hooks in `.husky/` — installed by `pnpm install` through `"prepare": "husky"`,
  which also points `core.hooksPath` at `.husky/_` — run `scripts/branch-policy.mjs` and refuse a commit
  on `main` or a detached HEAD and any push whose destination is `main`, while the `branch-policy` job
  fails `check` for a pull request from a branch outside the naming scheme. `pre-commit` then runs
  `lint-staged` (Biome on the staged files only), which formats and re-stages; it does not replace
  `pnpm check`. Do not reach for `--no-verify` to get work onto `main`; move existing work with
  `git switch -c feature/<topic> <commit>` instead.
- **Run repository commands through pnpm.** Use `pnpm <script>` for a `package.json` script,
  `pnpm exec <bin>` for a binary this repo already installs, and `pnpm dlx <pkg>` for a package it does
  not — never `npx`, `npm exec`, `yarn` or `bun` in scripts, tests, CI or the notes that describe working
  here. A bare `pnpm <bin>` is not a shortcut: it only resolves scripts. The one exception is the
  user-facing install copy `npx shadcn@latest add @cadence/<id>`, which `components/site/package-manager.ts`
  rewrites per selected manager; leave those MDX and payload lines in their npm form and do not add a
  manager-specific twin beside them. See [CONTRIBUTING.md](CONTRIBUTING.md#package-manager).
- **No `@/` aliases in shipped source.** Files under `registry/cadence/**` use relative imports only (`../lib/motion`), because the source tree mirrors the install tree. `@/` is fine in site code.
- **Shared code lives in `registry/cadence/lib/`.** Never reach for a host path such as `@/lib/utils`.
- **Never hard-code motion values.** Use the presets in `registry/cadence/lib/motion.ts` and the recipes listed in the animation system document; a new recipe means editing that document first.
- **Design each component individually.** Maintain its target contract in `docs/motion/components/<id>.md`: six-capability ownership, actions in all modes, interruption, bindings and geometry/performance bounds. Global style guides visual choices; shared execution rules remain mandatory. Parameter assignments belong in `docs/motion/presets.md` and the future shared runtime source, not duplicated component constants. These target files do not declare shipped capabilities.
- **Keep explicit mode branches.** Every animated component must keep `useCadenceMotion().reduced` and `data-motion`. The v2 target stops continuous loops, including Spinner, under `reduced`, and disables every transition, delay and loop, including colour, under `none`. These are migration requirements, not claims about the unchanged runtime.
- **Choose capabilities by applicability and ownership.** Use `transform`, `opacity`, or bounded `filter` for visual motion; measured width/height uses clamped `geometry.resize` wherever the component owns content-driven geometry. Disclosures follow the same rule. State colours use the shared `state.color` executor; component adoption remains explicit. Preserve native editing and direct manipulation, keep one writer per property, and follow the migration priority above. No `transition: all`, no `setTimeout`-driven animation, no reading layout during render.
- **Do not publish plans as capabilities.** Shared colour/loop support does not migrate a component: its actual implementation, declarations, docs and executed three-mode policy evidence must agree. `text.change`, revised numeric rolling and public motion helpers still require implementation, registry entries where applicable, docs and tests before install instructions or metadata. Keep existing schema fields and recipe declarations until their migration is implemented; the overall v2 marker remains gated.
- **Audit the animation before calling a component done.** After writing or editing a component, run the [motion conformance check](#motion-conformance-check): the declared recipes, the implementation, and the docs must agree, and all three modes must be proven. `registry:check` validates declarations and structural evidence; it does not prove runtime conformance.
- **Base UI `render`, not `asChild`.** Use `data-slot` on every part and merge classes with `cn()` (user classes last).
- **UI only, no validation (P11).** Never import `zod`, `react-hook-form`, `@hookform/resolvers`, `yup`, `valibot`, `joi`, or `superstruct`; never add `schema` / `resolver` / `validate` props. Render invalid state from `aria-invalid` / `data-invalid` only. `registry:check` enforces this.
- **Match upstream.** Exports, `data-slot` values, props, and their defaults are copied from shadcn; additions are allowed, renames, removals, and silent default changes are not (`meta.upstream` records the pinned style). A difference the visual style forces is recorded in `meta.parity.props` with a reason — `parity:check` fails on an unrecorded difference and on a record that no longer applies.
- **Upstream tooling is the CLI's `build`, never the skill's `add`.** Cadence authors a registry; it is not a shadcn consumer. There is no `components.json`, and the source tree is a hand-written mirror on purpose. Read upstream from `upstream/manifest.json` or `pnpm dlx shadcn@latest docs <id>`; never run `shadcn init` / `add` / `apply` here. See [shadcn tooling boundary](#shadcn-tooling-boundary).
- **Intra-registry dependencies are namespaced.** Use `@cadence/<id>` in `registryDependencies`; a bare name resolves against the default shadcn registry and installs the wrong file.
- **Docs are data.** `content/components/<id>.mdx` frontmatter must match `registry.json` (title, description, deps, registryDeps, motion, motionCoverage, motionProfile, intensity, complexity, since, tier); the build fails when docs or metadata are missing. Installed coverage records every reached integration owner per exact recipe/form; the internal six-capability target and legacy marker remain separate. Authored profiles describe extent/travel/coordination, never runtime parameters or animation permission.
- **Docs have a fixed section order, not a fixed section count.** `## Installation` then `## Usage` open every body; everything after them is a flat `##` — one section per example, no `## Examples` wrapper (only `## API` may group props under `### \`Part\``). Order and membership come from §2 of [docs/documentation-site-and-distribution.md](docs/documentation-site-and-distribution.md); how many examples you write is yours. `scripts/new-item.mjs` scaffolds this order.
- **Docs code blocks are the `code-block` item.** `components/site/mdx.tsx` maps `pre` to `components/site/code-fence.tsx`, which highlights at build time; never hand-roll a `<pre>` in site chrome, and add a new fenced language to `code-highlight/highlight.tsx` (nothing checks it now; verify by rendering a new language).

## Motion conformance check

Rendering is not the finish line. After writing or editing a component, audit the animation against
[docs/animation-system.md](docs/animation-system.md) and its applicable migration step in
[docs/animation-system-plan.md](docs/animation-system-plan.md) before `pnpm check`. Keep the shipped contract
accurate while implementing the target; a passing legacy check alone does not establish v2 conformance.

1. **Declared = implemented = documented.** The recipe names in `registry.json` (`meta.motion`), in the
   `motion:` frontmatter of `content/components/<id>.mdx`, in that file's Motion contract table, and in the
   source (`cm.transition("<recipe>")`, or the CSS `data-starting-style` / `data-ending-style` transitions of a
   CSS-only popup, or the `animate-*` loop of a continuous recipe) must be the same
   set. A declared-but-unused recipe, or an animated transition with no recipe behind it, is a defect.
2. **Tokens only.** No literal duration, easing tuple, distance, scale, or spring values under
   `registry/cadence/**` outside `lib/motion.ts` itself. Motion-driven parts use `cm.transition()`,
   `cm.distance`, `cm.spring`; CSS-only popups use token-backed `duration-*` and `ease-cadence-out` /
   `ease-cadence-in-out`; existing continuous loops use the framework's `animate-*` utility, which a project
   retunes through its `--animate-*` theme token.
3. **Three modes, explicit capability behaviour.** In v2, `full` plays applicable recipes; `reduced` drops
   travel/scale/layout, text and number rolling, stagger and continuous loops, while retaining applicable
   short opacity/colour feedback. Reveal enhancement stays visible without entering its hidden state machine.
   `none` reaches the semantic target immediately with zero duration and delay for every property, including
   colour, and no loops. Mapping `none` onto the `reduced` branch is a failure. Existing differences remain
   explicit migration work until the runtime, declarations, user docs and tests change together.
4. **The branch is in the tree.** Every animated part has `data-motion={cm.mode}` and reads
   `useCadenceMotion().reduced`; the reduced path is a JSX/class branch, not a media query alone. Under `none`
   no animated property may keep a non-zero transition in the v2 contract. A live downgrade must cancel
   the existing writer as well as change its next target.
5. **Properties keep explicit ownership.** Visual motion uses `transform`, `opacity`, bounded `filter`, and measured
   width/height through `geometry.resize` (clamped, instant under `reduced`/`none`). Applicable colour,
   border and shadow feedback must use scoped properties and the v2 mode contract when migrated. Capabilities
   do not permit two engines to own the same property. Numerical budgets follow ADR-026.
6. **Tests prove the mode by looking, not by asserting.** The motion-contract helper and its reporter are
   deleted ([ADR-030](docs/adr.md#adr-030--tests-are-a-browser-smoke-lane-and-the-contract-suite-is-deleted)):
   no per-component file, no `expectMotionContract`, no executed-policy evidence, and `registry:check` no
   longer requires a suite. A new primitive gets one line in `tests/smoke/interactions.test.tsx`; an animated
   change is checked by rendering full/reduced/none on the docs page and describing what you saw.
   Unit adoption does not prove browser first paint,
   per-frame cancellation, v2 colour/loop guarantees or the cross-library live audit.

This applies to a new component and to any component you touch — do not copy an existing component's
deviation. Fix implementation failures; keep remaining v2 work explicit on the issue that owns it rather
than changing user docs to claim unimplemented behaviour. If the scheme itself needs a change, edit
[docs/animation-system.md](docs/animation-system.md) first and explain it in the PR.

## Commands

```bash
pnpm install
pnpm dev              # docs site
pnpm lint             # biome check: lint + formatting + import order
pnpm lint:fix         # biome check --write
pnpm format           # biome format --write
pnpm registry:build   # rebuild public/r, the payload hashes and the untracked llms files
pnpm registry:check   # targets, payload freshness, docs coverage, exports, reported source gzip, P11
pnpm test             # unit tests
pnpm check            # typecheck + lint + registry:check + tests
node scripts/new-item.mjs --name <id> --tier <T0..T5> --title "Title" --description "Sentence."
pnpm dlx shadcn@latest docs <id>   # read upstream docs without touching the pin
```

Run `pnpm registry:build` before `pnpm check` whenever `registry.json`, `content/`, or shipped source changed —
the check compares payloads against source and fails on stale artifacts. `public/r/**` is build output you
commit and review; `public/llms.txt` and `public/llms-full.txt` are build output you do not commit at all,
and a missing one makes `registry:check` fail instead of skipping. Never hand-edit any of them
([ADR-025](docs/adr.md#adr-025--payloads-carry-their-own-content-hash-llms-output-is-not-committed)).
Every command above is pnpm's; see [the package-manager rule](#rules-that-are-easy-to-break) before
reaching for `npx`.

## Adding a component

1. Scaffold it: `node scripts/new-item.mjs --name tooltip --tier T2 --batch B4 --title "Tooltip" --description "…"`.
2. Put the source in `registry/cadence/<id>/index.tsx` (relative imports only, `data-slot` on every part).
   Before motion implementation, author `docs/motion/components/<id>.md`, add its index entry and resolve
   preset bindings. The scaffold creates an unfinished contract and index entry; author its references
   and choreography before implementation. Placeholder contracts deliberately fail `registry:check`.
3. Keep the item in `registry.json` with `files[].target` of `@components/cadence/<id>/index.tsx`, plus
   the current compatibility fields `meta.tier`, `meta.batch`, `meta.motion`, `meta.intensity`,
   `meta.complexity`, and `meta.upstream`, plus matching `meta.motionCoverage` and `meta.motionProfile`.
   Declare implemented recipes only; assess v2 capabilities by
   applicability and ownership, not tier.
4. Write `content/components/<id>.mdx` with matching frontmatter: tier-specific membership and order from documentation-site-and-distribution §2,
   including responsiveness/performance at every tier and input data ownership; no fixed heading count.
5. Add `components/site/previews/<id>.tsx`; the scaffold creates `app/(site)/components/<id>/page.tsx` with its single preview import. Keep that generated entry in sync with `scripts/component-routes.mjs`.
6. Add one line to `tests/smoke/interactions.test.tsx` only if the component is a new primitive.
7. Run the [motion conformance check](#motion-conformance-check) above only for a component that animates.
8. Run `pnpm check` once, and describe the full/reduced/none behaviour you observed in the PR.

## shadcn tooling boundary

The repository installs `shadcn` as a devDependency and vendors shadcn's own agent skill at
`.agents/skills/shadcn/` (pinned by `skills-lock.json`, excluded from Biome). Both are useful in exactly one
direction: reading. The skill is `user-invocable: false` and its description auto-triggers on "shadcn/ui" and
"component registries", which is every component task in this repo — so this section is the guard, not advice.

**Allowed**

- `pnpm dlx shadcn@latest docs <id>` — the live API and examples for the upstream component, when
  `upstream/manifest.json` gives you the surface but not the intent. `dlx`, not `exec`: the docs you
  read should be the current release, not the pinned `devDependencies` build.
- `pnpm registry:build` — `scripts/build-registry.mjs` shells out to `shadcn build` to emit `public/r/*.json`.
  That is the only shadcn invocation in the pipeline, and it takes an explicit registry path, not a project.
- `.agents/skills/shadcn/registry.md` — the registry schema (item types, `include`, dependency rules), which
  applies to this repo.

**Forbidden**

- `shadcn init` / `add` / `apply` / `create` — they scaffold a consumer project: `components.json`,
  `components/ui/**`, rewritten import aliases. That would put a second, unparitied copy of a component next to
  the mirrored one, and no check would notice.
- `--preset` codes — the visual style is pinned in `upstream/manifest.json` (`visualStyle`, `pin.ref`). Moving it
  is a `pnpm upstream:sync --ref <sha>` decision recorded in the manifest, never a preset.
- Trusting the skill's injected project context — it runs `shadcn info` in a repo without `components.json`, so
  its `aliases`, `resolvedPaths`, `style`, and `base` fields are empty or wrong. `base-ui` here comes from
  `meta.upstream.style` in `registry.json`.

When parity is the question, the answer comes from `upstream/manifest.json` plus `pnpm parity:check` — not from
the CLI, and not from the skill.
