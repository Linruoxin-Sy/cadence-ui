# Onboarding

This page takes a new contributor from a clone to a green pull request. Component rules are in
[CONTRIBUTING.md](../CONTRIBUTING.md); the execution contract is in [the motion design](animation-system.md).
This page is only the path through them.

## 1. Prerequisites

| Requirement                 | How to get it                                                                                                         | Check                            |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Node 24                     | [`nvm`](https://github.com/nvm-sh/nvm) or [`fnm`](https://github.com/Schniz/fnm) — the repository pins it in `.nvmrc` | `node --version`                 |
| pnpm 12                     | `corepack enable` — `packageManager` in `package.json` selects the exact version                                      | `pnpm --version`                 |
| Git and a GitHub account    | —                                                                                                                     | `gh auth status`                 |
| Chromium for browser checks | `pnpm exec playwright install chromium`                                                                               | `pnpm exec playwright --version` |

Do not use `npm`, `yarn` or `bun`: the lockfile is pnpm-only and other lockfiles are ignored.

## 2. First run

```bash
git clone https://github.com/Linruoxin-Sy/cadence-ui.git
cd cadence-ui
corepack enable
pnpm install          # also installs the commit hooks through "prepare": "husky"
pnpm registry:build   # writes public/r/** from registry.json; required before the site and most checks
pnpm dev              # the docs site renders every component from registry/cadence/**
```

Then prove the checkout before changing anything:

```bash
pnpm check:static     # typecheck, Biome, registry, install matrix, parity
pnpm check            # typecheck, lint and the browser smoke lane
```

Both must pass on a clean `main`. If they do not, stop and report it — a red baseline is not your bug
to fix silently.

## 3. Where work comes from

The schedule lives in the [issue tracker](https://github.com/Linruoxin-Sy/cadence-ui/issues), not in
this repository.

- **Claim** the issue before starting, and keep one issue, one branch, one pull request. Do not fold
  an unrelated docs or chore change into a component change.
- Read the issue's _Blocked by_ list first; a pending dependency means the composition cannot be judged
  yet, not that the dependency text can be skipped.
- The issue carries the scope, the required reading and the acceptance list. It is the authority for
  that task; this page only explains how to run it.

## 4. Branch and pull request

```bash
git switch main && git pull --ff-only
git switch -c feature/<component>-motion
# ... work ...
git push -u origin feature/<component>-motion
gh pr create --base main --head feature/<component>-motion
```

`main` only receives pull request merges. The husky hooks refuse a commit on `main` and a push whose
destination is `main`; CI refuses a pull request from a branch outside the naming table in
[CONTRIBUTING.md](../CONTRIBUTING.md#branch-and-merge-policy). Put exactly one `Closes #<issue>` in the
pull request body, merge with `gh pr merge <n> --squash` once `check` is green, and delete the branch.

## 5. Verification layers

Run the narrowest layer that can still fail, then one full pass per change set.

| Layer         | Command                                    | When                                                   |
| ------------- | ------------------------------------------ | ------------------------------------------------------ |
| Static        | `pnpm check:static`                        | After editing source, metadata or docs; before staging |
| Smoke         | `pnpm check`                               | Once, when the change is complete                      |
| Docs contract | `node scripts/motion-targets.mjs`          | When a motion contract, preset or binding changed      |
| Release       | `pnpm registry:check`, `pnpm parity:check` | Before a release, not before a commit                  |

CI is the authority; `check` is the only required status on `main`. A local "all assertions passed"
note does not replace it.

## 6. Evidence and generated files

- Generated payloads under `public/r/**` come from `pnpm registry:build`; commit the ones your change
  produced and never hand-edit them. `public/llms.txt` and `public/llms-full.txt` are written by the
  same command but are not tracked, so a fresh checkout has no copy until you build.
- Never include a Next build tree in a commit.
- Motion behaviour that a reviewer cannot see from the diff — full/reduced/none, interruption, scroll
  and focus paths — deserves a short reproduction description in the pull request, plus a screenshot or
  recording for visual changes. Local artifacts belong in ignored `.cache/` and are not evidence anyone
  else can see.
- Report missing or failed measurements as missing or failed. A green smoke run is not a measured cost.

## 7. Common failures

| Symptom                                      | Cause                                                | Fix                                                                    |
| -------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------- |
| `registry:check` reports a stale payload     | Source, metadata or MDX changed after the last build | `pnpm registry:build`, then rerun the check                            |
| `Cannot find name 'beforeEach'`              | Test uses Vitest globals without importing them      | `import { beforeEach, afterEach } from "vitest"`                       |
| Conflict in `registry.json` or `public/r/**` | Both branches rebuilt generated files                | Take both items and rerun `pnpm registry:build`; never resolve by hand |
| Commit refused by the branch policy          | The checkout is on `main` or a detached HEAD         | `git switch -c feature/<topic>` first                                  |
| `pnpm install` installs a different pnpm     | Corepack is disabled                                 | `corepack enable`, then check `pnpm --version`                         |

## 8. Where things live

| Location                                                  | Holds                                                                  |
| --------------------------------------------------------- | ---------------------------------------------------------------------- |
| `registry/cadence/**`                                     | Shipped component source, copied verbatim into consumer projects       |
| `registry.json`, `public/r/**`                            | Install metadata and the payloads the registry serves                  |
| `content/components/*.mdx`, `components/site/previews/**` | User-facing documentation and previews                                 |
| `docs/**`                                                 | Concepts, contracts and per-component motion design — not the schedule |
| Issue tracker                                             | Scope, dependencies, acceptance and status for every task              |
| `.cache/`                                                 | Local reports, traces and build trees; never committed                 |
