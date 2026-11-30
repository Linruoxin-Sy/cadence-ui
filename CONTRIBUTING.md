# Contributing to Cadence

The library is in **rapid iteration**: verification is one browser pass, and migration cost is not a
constraint ([docs/testing.md](docs/testing.md)). The motion v2 budgets of
[ADR-026](docs/adr.md#adr-026--v2-performance-budgets-what-is-gated-what-is-monitored-what-is-retired) and
[ADR-023](docs/adr.md#adr-023--effects-first-migration-performance-governance-afterwards) are **suspended,
not met**: the four hard gates (own compiled code, per-id install addition, Motion runtime union, CLS) are
no longer run by `pnpm check`, and a green run says nothing about them. Nothing here turns a breach into a
pass; [performance-acceptance.md](docs/performance-acceptance.md) keeps its F03 verdict. Restore the gates
only when the API stabilises.


Thanks for helping. Cadence mirrors shadcn's component API and adds a motion contract. Motion has to
explain cause and effect, every animation needs a reduced-motion branch, and the library never owns
validation.

## Before you start

- If this is your first change, follow [docs/onboarding.md](docs/onboarding.md) for the toolchain, the
  first run and how to claim a task; this page then covers what the change itself must satisfy.
- Read the [parity plan](docs/parity-plan.md) for scope, batches, compatibility metadata and budgets.
- Read the [motion v2 design](docs/animation-system.md), its [implementation plan](docs/animation-system-plan.md),
  and the [architecture overview](docs/overall-design.md). The [user motion guide](content/docs/motion.mdx)
  describes the currently shipped surface.
- Read the component's individual target contract in [the motion catalogue](docs/motion/README.md)
  and the [preset assignments](docs/motion/presets.md). Design every component's choreography separately;
  global style guides visual choices while the common execution contract stays mandatory.
- When an action is declared but no runtime record joins it, read the
  [evidence recipes](docs/motion/evidence-recipes.md) before re-reading the checker source.
- Check `content/components/` and the open issues to see whether the component already exists; recipes
  are listed in the [animation system](docs/animation-system.md).
- Search existing issues before opening a new one.

Motion v2 assesses every component for applicable capabilities and assigns one owner to each animated
property; tiers do not grant or prohibit animation. The current runtime, registry schema, metadata, MDX,
and test helpers retain compatibility while migration continues. Shared `state.color` and CSS loop
executors have support; each component must still adopt the real owner, declare its implemented forms
and prove the corresponding policies in all three modes. The overall v2 marker remains gated.
The static selected-export adoption subgate checks proposed v2 action paths and installed owners;
its positive references do not certify host/property/mode execution or applicability boundaries.
Per-item v2 enablement still requires the pending strict joint runtime gate, alongside the existing
browser, installation and performance requirements.
Planned `text.change`, numeric rolling changes and public primitives are not installable APIs merely
because they appear in the design. Keep source, declarations and user-facing documentation in sync
for each migrated component, and leave outstanding implementation work explicit on its issue.

## Local setup

```bash
pnpm install
pnpm dev
```

The docs site renders every component from `registry/cadence/**`, so you can iterate on a component and
its preview in one place.

## Package manager

This repository is pnpm-only (`packageManager` pins the version). Run commands through pnpm's own
runner instead of `npx`, `npm exec`, `yarn` or `bun`, so each one resolves the same lockfile and the
same installed version:

| Situation                                  | Use               | Example                              |
| ------------------------------------------ | ----------------- | ------------------------------------ |
| A script declared in `package.json`        | `pnpm <script>`   | `pnpm check`                         |
| A binary already installed as a dependency | `pnpm exec <bin>` | `pnpm exec biome check .`            |
| A package this repository does not install | `pnpm dlx <pkg>`  | `pnpm dlx shadcn@latest docs button` |

`pnpm <name>` resolves package scripts only: a bare binary name fails with "Unknown script", which is
why an installed binary needs `pnpm exec` (or `pnpm dlx` when you deliberately want a version outside
the pin — `pnpm dlx shadcn@latest docs <id>` reads upstream documentation instead of the
`devDependencies` build). Scripts in `scripts/**` already call installed binaries through
`node_modules/.bin` for the same reason; no `npx` remains in the pipeline.

`npx` itself is not banned from the repository's text. The user-facing install instructions —
`npx shadcn@latest add @cadence/<id>` in `content/**` and the generated `public/r/**` — stay in their
npm form on purpose: the site's package-manager fence rewrites that exact line to `pnpm dlx`,
`yarn dlx` or `bunx` for the reader's selection, and `components/site/package-manager.ts` is the only
place that mapping lives. Keep those unchanged, and never hand-write a manager-specific variant next
to them. The convention covers commands that act on this repository: scripts, tests, CI, and the notes
that tell contributors and agents how to work here.

## Branch and merge policy

`main` is protected. Every change reaches it through a pull request; direct pushes, force pushes and
branch deletion are rejected, including for administrators. The required status is `check`, and the
branch must be up to date with `main` before merging.

Name the branch with one of these prefixes:

| Prefix      | Alias   | Use                                                               |
| ----------- | ------- | ----------------------------------------------------------------- |
| `feature/`  | `feat/` | New functionality or an enhancement to existing functionality     |
| `bugfix/`   | `fix/`  | A non-urgent, ordinary bug fix                                    |
| `hotfix/`   | —       | An urgent production fix, usually branched directly from `main`   |
| `release/`  | —       | Release preparation, for example `release/v1.2.0`                 |
| `chore/`    | —       | Non-code housekeeping such as dependency or configuration changes |
| `docs/`     | —       | Documentation-only changes                                        |
| `refactor/` | —       | Refactoring that does not change external behavior                |

Examples: `feature/avatar-motion`, `bugfix/select-focus`, `hotfix/toc-no-js`,
`release/v1.2.0`, `chore/pnpm-10`, `docs/pr-only-workflow`, `refactor/motion-runtime`.

- Branch from an up-to-date `main`. One focused change per branch; do not mix a component migration
  with an unrelated docs or chore change.
- Open the PR with `gh pr create --base main --head <branch>` or the web UI, and keep the PR template's
  motion-contract review and verification sections.
- Do not merge until `check` is green. `check` aggregates the parallel CI jobs; a failed, cancelled or
  skipped leg fails it.
- `hotfix/` still goes through a PR. Urgency changes the review priority, not the merge path.
- Delete the branch after merge and never reuse a merged branch name.

```bash
git switch main
git pull --ff-only
git switch -c feature/<topic>
# ... commit ...
git push -u origin feature/<topic>
gh pr create --base main --head feature/<topic>
```

### Enforcement

The policy above is checked, not remembered. Husky runs the committed hooks in `.husky/`, and one
predicate — `scripts/branch-policy.mjs` — runs at every place work could reach `main`:

| Layer                             | What runs                                                                                     | Refuses                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `pre-commit` / `pre-merge-commit` | `.husky/pre-commit` → `node scripts/branch-policy.mjs --commit`, then `pnpm exec lint-staged` | a commit on `main` or on a detached HEAD, and any branch name outside the table above       |
| `pre-push`                        | `.husky/pre-push` → `node scripts/branch-policy.mjs --push`                                   | a push (including force, delete or tag-to-branch) whose destination is `main` or unnamed    |
| CI                                | the `branch-policy` job in [check.yml](.github/workflows/check.yml) → `--ci`                  | a pull request whose head branch is protected or unnamed; fails the required `check` status |

`"prepare": "husky"` is why a clone needs no separate step: `pnpm install` installs the dispatcher in
`.husky/_`, points the repository-local `core.hooksPath` at it and picks up every hook file in `.husky/`.
Nothing outside that checkout is touched, and outside a git work tree husky exits without failing the
install. Re-run it after adding a hook:

```bash
pnpm install        # or: pnpm exec husky
pnpm branch:check   # validate the checked-out branch without committing
pnpm lint:staged    # run the staged-file pass on demand
```

`lint-staged` formats and re-stages only the files a commit actually contains, using the Biome command in
[`lint-staged.config.mjs`](lint-staged.config.mjs). It keeps the hook cheap and is not a gate: `pnpm check`
still decides whether a change may merge, so a commit that skipped the hook is repaired with `pnpm lint:fix`
before the pull request.

Hooks are local and can be skipped with `--no-verify`; that is for repairing your own history, never for
landing work. The remote still rejects the push, so branch protection stays the authority:

- require a pull request before merging, dismissing stale approvals (this repository requires zero
  approvals, because a sole maintainer cannot approve their own pull request);
- block direct pushes, force pushes and branch deletion, including for administrators (`enforce_admins`);
- require the `check` status with a branch up to date with `main` (strict).

Confirm those settings with `gh api repos/{owner}/{repo}/branches/main/protection` before relying on the
guards; a ruleset change on GitHub can silently loosen them.

A pull request from a fork is held to the same naming rule. When a contributor's branch is named
otherwise, re-home the commits onto a `feature/` branch in this repository instead of weakening the gate.

## Scaffold a component

```bash
node scripts/new-item.mjs --name tooltip --tier T2 --batch B4 --title "Tooltip" \
  --description "A short label shown on hover or focus." --motion popup.anchored
```

The script writes the source, docs, preview, and test, registers the preview, and appends the registry
item. Use `--input` for new input/data-owning APIs to include Validation and data ownership.
Then replace the stub body and TODO prose with the upstream API and source-backed documentation.

Also author `docs/motion/components/<id>.md` and its catalogue index entry before implementing motion.
The current scaffold does not generate these files. Assess six capability owners, each action's three
modes, rapid update/reversal/close behavior, preset bindings and geometry/performance constraints.
Keep target design in that file and actual delivered claims in public MDX; parameter values belong
in the shared catalogue/source, not component-local constants.

## What a component needs

A pull request is ready when the component has:

1. **Source** in `registry/cadence/<id>/index.tsx`, relative imports only (`../lib/motion`), `data-slot`
   on every part, and the same exports and props as shadcn.
2. **Registry metadata**: `meta.tier`, `meta.batch` (the parity batch from
   [the plan](docs/parity-plan.md#7-batches)), `meta.motion`, `meta.intensity`, `meta.complexity`, and
   `meta.upstream`. These compatibility fields remain required. Add exact installed ownership in
   `meta.motionCoverage` and review authored extent/travel/coordination in `meta.motionProfile`;
   neither promotes a legacy target or replaces runtime evidence. Declare only implemented recipes.
   Intra-registry dependencies are namespaced (`@cadence/button`).
3. **Docs** in `content/components/<id>.mdx` with frontmatter that matches `registry.json`
   (title, description, deps, registryDeps, motion, motionCoverage, motionProfile, intensity, complexity, since, tier). Follow the [tier-specific template](docs/documentation-site-and-distribution.md#2-component-page-templates-tier-specific-membership):
   required membership/order, responsiveness/performance at every tier, a motion contract table,
   and input data ownership. Follow the [preview authoring contract](docs/documentation-site-and-distribution.md#22-preview-capabilities):
   keep the top card focused on the component itself, with no demo configuration controls; show a compact
   range or its common usage. Explain states, variants and features in flat sections after Usage, each
   with a live preview card and matching runnable code. Extra flat examples do not change template validity.
4. **UI only**: no validation imports and no `schema` / `resolver` / `validate` props. Invalid state
   comes from `aria-invalid` / `data-invalid`. See [API and data ownership](docs/overall-design.md#8-component-api-and-ownership).
5. **Motion conformance**: the recipes declared in `meta.motion`, the MDX frontmatter, and the Motion contract
   table match what the source actually runs. Audit capability applicability and property ownership, with
   explicit branches driven by `useCadenceMotion().reduced` and `data-motion`. The v2 target preserves
   applicable short opacity/colour feedback under `reduced`, removes travel/layout/rolling/stagger and stops
   all continuous loops, including Spinner. Reveal stays visible without hidden-state enhancement.
   `none` cancels every animation, transition and delay, including colour. These are migration requirements,
   not guarantees of the unchanged runtime. Run the [motion conformance check](AGENTS.md#motion-conformance-check)
   and the checks for the implemented migration step before the PR.
6. **Accessibility**: roles, keyboard, focus, and a screen-reader story.
7. **A smoke line, if the component is a new primitive.** One case in `tests/smoke/interactions.test.tsx`
   that renders it and performs its primary action in Chromium. There is no per-component test file and no
   motion-contract helper ([docs/testing.md](docs/testing.md)). A component that composes covered
   primitives adds nothing.
8. **A preview** in `components/site/previews/<id>.tsx`, with its own generated
   `app/(site)/components/<id>/page.tsx` entry. The scaffold writes the entry;
   `registry:check` verifies its single preview import and shared page template.

Then run:

```bash
pnpm check
```

which typechecks the shipped source, runs Biome (lint, formatting, import order) over it, and runs one
Chromium smoke pass over `tests/smoke/**` (~17 s). It does **not** run `registry:check`, the install
matrix, the motion contract or the budgets; run `pnpm check:static` before a release. Neither replaces
looking at the three modes when the change is animated.

Commit the payload files the build changed — normally just your component's — and never edit them by
hand. `public/llms.txt` and `public/llms-full.txt` are not in Git: `registry:build` writes them for the
site and CI uploads them as a build artifact, so a missing copy is a missing build rather than a
merge problem. The full rule, including how to resolve a payload conflict, is
[ADR-025](docs/adr.md#adr-025--payloads-carry-their-own-content-hash-llms-output-is-not-committed).

## Verification loop

The library is in rapid iteration and verification is **one pass**. `pnpm check` is `pnpm verify`:
it typechecks the shipped source, lints it, and runs one Chromium pass over `tests/smoke/**` in about
17 seconds. CI runs the same command in one job.

Run it once when the change is complete, fix what it names, and stop. Do not re-run to nurse an
assertion: delete the assertion or fix the component. The convention is [docs/testing.md](docs/testing.md).

| Layer  | Command             | When                                                       |
| ------ | ------------------- | ---------------------------------------------------------- |
| Gate   | `pnpm check`        | Once, when the change is complete                          |
| Scoped | `pnpm test:smoke`   | While iterating, when only the browser lane is interesting |
| Audits | `pnpm check:static` | Before a release, never before a commit                    |

[`.github/workflows/check.yml`](.github/workflows/check.yml) has one `verify` job plus `branch-policy`
(the head branch name) and aggregates them into a single `check` job. Only `check` is a required status on
`main`; it fails when either job fails, is cancelled or is skipped.

The contract suite — component tests, the browser `runtime` pilots, the Playwright route specs, the
eight-file gate matrix and their fixtures — was **deleted**, not archived in-tree
([ADR-030](docs/adr.md#adr-030--tests-are-a-browser-smoke-lane-and-the-contract-suite-is-deleted)). The
payload build, static matrix, runtime, gate and browser-evidence jobs went with it. If you need one of them
back, restore the file and the job from Git history in the same commit and say why in the pull request.

A new component needs no test file. If it is a primitive others build on, add one line to
`tests/smoke/interactions.test.tsx`; if it composes covered primitives, add nothing.


## Style

- Formatting, import order, and lint rules are Biome's. Run `pnpm format` (or `pnpm lint:fix`) instead of
  hand-formatting; `pnpm lint` fails when a file is not formatted.
- Tailwind v4 utilities and shadcn semantic tokens only. No raw colors, no `transition-all`.
- Motion presets from `registry/cadence/lib/motion.ts`. No ad-hoc durations.
- Animate transform, opacity, or bounded filter; use measured, clamped `geometry.resize` for applicable
  content-driven width/height, instant under reduced/none. Scope colour feedback to explicit properties.
  Assign one writer per property and preserve native editing, direct manipulation and finite-work protections.
- Use Base UI `render`, `data-slot` on each part, and `cn()` with user classes last.
- Sentence case in UI copy.

## Licensing

By contributing, you agree that your contribution is licensed under the MIT License.

### Retained registry snapshots

Normal `registry:build` preserves and verifies `public/r/snapshots/**`. Never edit or delete a
previously distributed snapshot. To prepare an explicit snapshot, build/check current aliases,
run `node scripts/freeze-registry.mjs`, review and commit its entire new hash directory separately.
Do not freeze for ordinary docs-only commits. Verify production GET/HEAD/ETag/304/cache headers
when changing distribution; static file existence is not HTTP evidence. See ADR-017 and the registry guide.


## Internal documentation

Read docs/README.md for the current design contracts and future work. Keep completed-task records
in Git history and close the task out on its issue; the plan for open work lives in the tracker,
not in a file here. Reusable tests read minimal inputs from tests/fixtures; generated
audit output, traces and screenshots belong in ignored .cache/audits. Do not make tests depend on
previous measurement reports or add generated report directories under docs.
