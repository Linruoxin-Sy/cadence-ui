# AGENTS.md

Working notes for coding agents in this repository.

Cadence UI is an animation-first React component library for shadcn. Components are not published as a
package: they are distributed as shadcn registry items and copied into the consumer's project, so the
code under `registry/cadence/**` ships as-is and is constrained accordingly.

The library is a superset of shadcn's catalogue: same ids, same exports, same props, same `data-slot`
values, plus a motion contract. Scope and catalogue conventions live in
[docs/parity-plan.md](docs/parity-plan.md); the execution contract is
[docs/animation-system.md](docs/animation-system.md); each component's choreography is in
[docs/motion/components/<id>.md](docs/motion/README.md).

## Development mode: rapid iteration

The project is in rapid iteration. A component has to work; it is not required to hold a stable
appearance, a measured budget or a fully exercised motion contract. [docs/testing.md](docs/testing.md)
is the convention.

- **Verification is one pass.** `pnpm check` == `pnpm verify` == `typecheck:src` + `lint` + `test:smoke`,
  and it is one Chromium run over `tests/smoke/**`. Run it once when the change is complete, fix what
  it names, stop.
- **Tests are smoke, not contracts.** A changed or new component needs to render and perform its
  primary interaction in a browser. Per-property motion ownership, per-mode branches, budget evidence
  and screenshots are not asserted by the gate.
- **Migration cost is not a constraint.** Test files, fixtures, helpers, gates, budgets and scripts that
  no longer serve the current component are deleted outright rather than ported. Git history is the
  archive.
- **Vitest browser mode is the only runtime for new tests.** Do not add jsdom tests or new stubs for
  layout, `PointerEvent`, `getComputedStyle` or observer APIs.
- **Suspended is not passed.** The cost limits in [the motion design §7](docs/animation-system.md#7-cost),
  the registry/install/parity audits, the motion contract and the docs template are not run by the gate.
  A green `pnpm check` says nothing about them and must never be quoted as acceptance.

## Motion rules

Ownership and semantics are not optional, even while visual polish is.

- **One writer per property.** CSS, Motion and an engine never drive the same property on one node.
  A size has one owner per axis; placement, scroll and hit geometry stay with the primitive.
- **Tokens only.** No literal duration, easing tuple, distance, scale or spring outside
  `registry/cadence/lib/motion.ts`. Motion parts use `cm.transition()`, `cm.distance`, `cm.spring`;
  CSS-only popups use token-backed `duration-*` and `ease-cadence-*`; continuous loops use the
  framework's `animate-*` utilities.
- **Three modes, explicit branches.** Every animated part has `data-motion={cm.mode}` and reads
  `useCadenceMotion()`. `reduced` drops travel, scale, layout, rolling, stagger and continuous motion
  while keeping short opacity/colour feedback; `none` reaches the semantic target with zero duration
  and delay for every property, including colour. Mapping `none` onto the reduced branch is a failure.
  A live downgrade cancels the running writer, not just the next target.
- **Design each component individually.** Its contract records six-capability applicability, actions in
  all three modes, interruption, bindings and geometry/work bounds. Global style guides visual choices;
  shared execution rules stay mandatory. Parameters live in `docs/motion/presets.md` and the shared
  runtime source, never duplicated per component.
- **Declared = implemented = documented.** The recipes in `registry.json` (`meta.motion`), the `motion:`
  frontmatter, the Motion contract table in the component MDX and the source must be the same set. A
  declared-but-unused recipe, or an animated transition with no recipe, is a defect.
- **Do not publish plans as capabilities.** A shared recipe does not make a component implement it.
  Source, declarations, docs and behaviour change together; a component that does not implement a
  capability describes what it does instead.
- **Capabilities follow applicability and ownership.** Visual motion uses `transform`, `opacity`, or
  bounded `filter`; content-driven width/height uses clamped `geometry.resize`; colour feedback uses
  scoped properties. Preserve native editing and direct manipulation. No `transition: all`, no
  `setTimeout`-driven animation, no layout reads during render.
- **Work is bounded.** Text diffs, glyphs, reels, observers and stagger follow the shared limits; an
  oversized or unsupported input takes the immediate native path.

## Read the design record first

`docs/` contains current concepts and contracts, not site content. Start at [docs/README.md](docs/README.md).
Completed work belongs in Git history; the live plan and handoff for an open task belong in its issue.

| Document                                                                                   | Read it before                                                                                     |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| [docs/onboarding.md](docs/onboarding.md)                                                   | Setting up the checkout, claiming an issue, or opening a first pull request.                       |
| [docs/testing.md](docs/testing.md)                                                         | Running any test, adding a test, changing CI, or deciding whether a claim is verified.             |
| [docs/parity-plan.md](docs/parity-plan.md)                                                 | Adding a component, choosing metadata or a batch, or checking catalogue conventions.               |
| [docs/overall-design.md](docs/overall-design.md)                                           | Changing repo layout, registry model, install paths, theming, component API or the build pipeline. |
| [docs/animation-system.md](docs/animation-system.md)                                       | Writing or editing any animation: tokens, recipes, Base UI integration, modes, ownership, cost.    |
| [docs/motion/README.md](docs/motion/README.md) and [presets](docs/motion/presets.md)       | Designing a component's choreography or choosing/refining parameter bindings.                      |
| [docs/documentation-site-and-distribution.md](docs/documentation-site-and-distribution.md) | Touching the docs site, the `public/r` endpoints, `llms.txt`, versioning or the contribution flow. |
| [docs/adr.md](docs/adr.md)                                                                 | Revisiting an architectural choice. Add a new decision instead of rewriting an accepted one.       |

## Claim, branch, deliver

The schedule is the [issue tracker](https://github.com/Linruoxin-Sy/cadence-ui/issues), not a file in
this repository. A task is claimed by assigning yourself and swapping `status:ready` for
`status:claimed`; it is delivered by one pull request per issue with exactly one `Closes #<n>` in the
body, and the merge closes the issue. No board, queue or rolling handoff file carries state; `.cache/`
is scratch space, not a plan. First change: [docs/onboarding.md](docs/onboarding.md).

## Rules that are easy to break

- **`main` is merge-only: open a branch before touching a file.** Branch names come from
  [CONTRIBUTING.md](CONTRIBUTING.md#branch-and-merge-policy); `check` is the required aggregate status.
  Husky hooks refuse a commit on `main` or a detached HEAD and any push whose destination is `main`.
  `pre-commit` runs Biome on staged files only; it does not replace `pnpm check`.
- **Run repository commands through pnpm.** `pnpm <script>`, `pnpm exec <bin>`, `pnpm dlx <pkg>` — never
  `npx`, `npm exec`, `yarn` or `bun`. The one exception is the user-facing install copy
  `npx shadcn@latest add @cadence/<id>`, which the site rewrites per package manager.
- **No `@/` aliases in shipped source.** Files under `registry/cadence/**` use relative imports only
  (`../lib/motion`), because the source tree mirrors the install tree. `@/` is fine in site code.
- **Shared code lives in `registry/cadence/lib/`.** Never reach for a host path such as `@/lib/utils`.
- **Base UI `render`, not `asChild`.** Use `data-slot` on every part and merge classes with `cn()`, user
  classes last.
- **UI only, no validation.** Never import `zod`, `react-hook-form`, `@hookform/resolvers`, `yup`,
  `valibot`, `joi` or `superstruct`; never add `schema` / `resolver` / `validate` props. Render invalid
  state from `aria-invalid` / `data-invalid` only.
- **Match upstream.** Exports, `data-slot` values, props and defaults come from shadcn; additions are
  allowed, renames, removals and silent default changes are not. A visual-style difference is recorded
  in `meta.parity.props` with a reason, and `parity:check` fails on a missing or stale record.
- **Intra-registry dependencies are namespaced.** Use `@cadence/<id>` in `registryDependencies`; a bare
  name resolves against shadcn's default registry and installs the wrong file.
- **Docs are data.** `content/components/<id>.mdx` frontmatter must match `registry.json` (title,
  description, dependencies, motion, motionCoverage, motionProfile, intensity, complexity, since); the
  build fails when docs or metadata are missing. `meta.motionCoverage` records reached integration
  owners of declared forms only.
- **Docs have a fixed section order, not a fixed section count.** `## Installation` then `## Usage` open
  every body; everything after is a flat `##`, one section per example, no `## Examples` wrapper (only
  `## API` may group props under `### \`Part\``). Membership comes from §2 of
  [docs/documentation-site-and-distribution.md](docs/documentation-site-and-distribution.md).
- **Docs code blocks are the `code-block` item.** `components/site/mdx.tsx` maps `pre` to
  `components/site/code-fence.tsx`, which highlights at build time; never hand-roll a `<pre>` in site
  chrome, and add a new fenced language to `code-highlight/highlight.tsx`.
- **Upstream tooling is the CLI's `build`, never the skill's `add`.** There is no `components.json` and
  the tree is a hand-written mirror. Read upstream from `upstream/manifest.json` or
  `pnpm dlx shadcn@latest docs <id>`; never run `shadcn init` / `add` / `apply` here.

## Motion review

Rendering is not the finish line, but a passing smoke run is not a measurement either. Before calling a
component done:

1. Check that its contract in `docs/motion/components/<id>.md` still describes what the source does:
   parts, six capabilities, actions in full/reduced/none, interruption, geometry and bounds.
2. Check tokens: no literal durations or easings outside `lib/motion.ts`, and no second writer on one
   property.
3. Render the component in all three modes and exercise its primary interaction, a rapid revision and a
   live mode change. Describe what you saw in the pull request, including anything you could not check.
4. If the scheme itself needs to change, edit [docs/animation-system.md](docs/animation-system.md) first
   and explain it in the pull request.

## Commands

```bash
pnpm install
pnpm dev              # docs site
pnpm lint             # biome check: lint + formatting + import order
pnpm lint:fix         # biome check --write
pnpm format           # biome format --write
pnpm registry:build   # rebuild public/r, the payload hashes and the untracked llms files
pnpm registry:check   # targets, payload freshness, docs coverage, exports, P11
pnpm check:static     # typecheck + lint + registry + install matrix + parity
pnpm check            # typecheck + lint + browser smoke (~17s)
node scripts/new-item.mjs --name <id> --batch <B1..B9> --title "Title" --description "Sentence."
pnpm dlx shadcn@latest docs <id>   # read upstream docs without touching the pin
```

Run `pnpm registry:build` before `pnpm check` whenever `registry.json`, `content/` or shipped source
changed — the check compares payloads against source and fails on stale artifacts. `public/r/**` is
build output you commit and review; `public/llms.txt` and `public/llms-full.txt` are build output you do
not commit, and a missing one makes `registry:check` fail instead of skipping. Never hand-edit any of
them.

## Adding a component

1. Scaffold it: `node scripts/new-item.mjs --name tooltip --batch B4 --title "Tooltip" --description "…"`.
2. Put the source in `registry/cadence/<id>/index.tsx` (relative imports only, `data-slot` on every
   part). Before implementing motion, author `docs/motion/components/<id>.md` and resolve its preset
   bindings; the scaffold creates an unfinished contract that `registry:check` rejects until it is real.
3. Keep the item in `registry.json` with `files[].target` of `@components/cadence/<id>/index.tsx`, plus
   `meta.batch`, `meta.motion`, `meta.intensity`, `meta.complexity`, `meta.upstream`,
   `meta.motionCoverage` and `meta.motionProfile`, and declare implemented recipes only.
4. Write `content/components/<id>.mdx` with matching frontmatter and the section order from
   documentation-site-and-distribution §2, including responsiveness/performance and, for input
   components, data ownership.
5. Add `components/site/previews/<id>.tsx`; the scaffold creates
   `app/(site)/components/<id>/page.tsx` with its single preview import. Keep that entry in sync with
   `scripts/component-routes.mjs`.
6. Add one line to `tests/smoke/interactions.test.tsx` only if the component is a new primitive.
7. Run `pnpm check` once and describe the full/reduced/none behaviour you observed.

## shadcn tooling boundary

The repository installs `shadcn` as a devDependency and vendors shadcn's agent skill at
`.agents/skills/shadcn/` (pinned by `skills-lock.json`, excluded from Biome). Both are useful in exactly
one direction: reading.

**Allowed**

- `pnpm dlx shadcn@latest docs <id>` — the live API and examples, when `upstream/manifest.json` gives
  you the surface but not the intent.
- `pnpm registry:build` — `scripts/build-registry.mjs` shells out to `shadcn build` to emit
  `public/r/*.json`. That is the only shadcn invocation in the pipeline.
- `.agents/skills/shadcn/registry.md` — the registry schema, which applies to this repo.

**Forbidden**

- `shadcn init` / `add` / `apply` / `create` — they scaffold a consumer project (`components.json`,
  `components/ui/**`, rewritten aliases), putting a second, unparitied copy beside the mirrored one.
- `--preset` codes — the visual style is pinned in `upstream/manifest.json`; moving it is a
  `pnpm upstream:sync --ref <sha>` decision recorded in the manifest.
- Trusting the skill's injected project context — it runs `shadcn info` in a repo without
  `components.json`, so its aliases, paths and style are empty or wrong.

When parity is the question, the answer comes from `upstream/manifest.json` plus `pnpm parity:check` —
not from the CLI, and not from the skill.
