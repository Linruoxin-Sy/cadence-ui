# Architecture decisions

These are the decisions that shape the library today. Identifiers stay stable so source, docs and
review comments can cite them; a reversal adds a new decision instead of rewriting the old one.
Retired decisions and their reasoning are in Git history.

| ID      | Decision                                                            | Consequence                                                                                                    |
| ------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| ADR-001 | Distribute registry-first                                           | Consumers own copied MIT source; no runtime UI package, no runtime licensing, no injected bundler magic        |
| ADR-002 | Base UI owns primitives                                             | Accessibility, state, focus and controlled/uncontrolled semantics belong to Base UI; Motion decorates          |
| ADR-003 | Tailwind v4 and shadcn semantic tokens                              | No CSS Modules or parallel styling system in shipped components                                                |
| ADR-004 | Motion first, optional GSAP                                         | Regular UI uses Motion or the documented CSS/engine adapter; a timeline feature declares GSAP explicitly       |
| ADR-005 | Mirror the install tree                                             | Registry and consumer trees keep identical relative relationships; no AST rewriting, no host aliases           |
| ADR-006 | Docs as data                                                        | One MDX body feeds the rendered page, registry docs and generated llms text; frontmatter equals metadata       |
| ADR-008 | Free MIT scope                                                      | No paid tier, account, billing, licence enforcement or telemetry                                               |
| ADR-009 | One Next App Router product                                         | Framework research does not authorize a replacement without a concrete full-route result                       |
| ADR-010 | Base `render` instead of `asChild`                                  | Forward Base UI `render`, class/style callbacks, native events and React refs as-is                            |
| ADR-011 | API-compatible shadcn superset                                      | Pinned ids, exports, props/defaults and `data-slot`; deviations recorded in `meta.parity.props`                |
| ADR-012 | Physics-defined interruptible springs                               | Author `visualDuration` + `bounce`; only continuity recipes convert to stiffness/damping/mass                  |
| ADR-013 | Measured geometry and cross-tree handoff                            | `geometry.resize` and `handoff` own measurement, clamping, origin fallback and mode semantics                  |
| ADR-014 | Directory index entry points                                        | `registry/cadence/<id>/index.tsx` installs to `@components/cadence/<id>/index.tsx`                             |
| ADR-015 | Instant measured layout is not motion                               | Applying an observed size immediately is layout; observe content and size a separate shell                     |
| ADR-016 | Full-route proof before framework adoption                          | Investigation only: a reduced fixture cannot certify SSR, focus, accessibility or script cost                  |
| ADR-017 | Revalidated aliases and immutable snapshots                         | `/r` aliases revalidate with exact-byte ETags; published tree-hash snapshots are never rewritten               |
| ADR-018 | Explicit origin for Cadence originals                               | An original records registry `cadence`, style `native`, version `since` and a nonempty reason                  |
| ADR-019 | Component routes own their preview import                           | One static entry per component; navigation disables automatic prefetch                                         |
| ADR-020 | Motion is capability-based                                          | Six capabilities per component; a component category grants or denies no animation                             |
| ADR-021 | Individual choreography, shared execution rules                     | One contract file per id; global semantics, modes, ownership and accessibility stay mandatory                  |
| ADR-024 | An inactive continuous owner releases the CSS family                | Owner intent releases the family; environment pauses keep ownership and write `animation: none`                |
| ADR-025 | Payloads carry their own content hash, llms output is not committed | `meta.sourceSha` is the item's own hash; the build is the only writer of `public/r/**`                         |
| ADR-026 | Cost limits are classified as hard gates or monitored metrics       | Only the class decides whether a value blocks; an invalid measurement fails under every class                  |
| ADR-030 | Tests are a browser smoke lane                                      | `pnpm check` is the commit gate; behavioural contracts, budgets and distribution audits are not run by it      |
| ADR-031 | One clock, no motion mode or playback speed                         | Reads no OS preference; a subtree can only rescope its tokens                                                  |
| ADR-032 | A contract names time, not only ownership                           | Five reading names for springs; one number per preset; exit budget below entry except a symmetric engine clock |

## 1. Why the motion model looks like this

ADR-020 replaced per-component animation allowances with capability ownership. Every component is
assessed for appearance, size, surface colour, text colour, changed text and changed numbers; an
applicable capability is integrated by default, and an inapplicable one needs a stated reason rather
than an exemption. The catalogue's group labels and intensity tags survive only as descriptive metadata,
not as permissions.

ADR-021 keeps that shared contract from flattening into one template: each component is designed at the
level of its real parts, causes and coordinated actions, in one file per id, with parameters held in a
shared catalogue. Global rules can be narrowed by a local design but never weakened.

ADR-024 exists because "inactive" has two meanings. When the owner's own intent is inactive, the
animation family is released and owned by nobody. When the environment pauses it — offscreen, hidden,
downgraded — the owner keeps the family and writes `animation: none`, so resuming does not replay a
revision it missed.

ADR-031 keeps one authored clock. A second, softer timing would have to be honoured by every host,
canvas layer and native CSS writer, and a half-honoured downgrade is worse than one authored timing,
so the library reads no `prefers-reduced-motion` preference and reserves no fallback. A consumer that
needs a slower subtree rescopes `--motion-duration-*`; that is a token decision, not a mode.

ADR-032 adds the layer ADR-021 left implicit. A contract could say who owns a property and how it is
interrupted, and still not say what finishes first; seven spring tokens encoded roles rather than feels,
so a longer token name was carrying a cause the preset already owned. The fix is a five-name reading
vocabulary where a name owns one or more presets and a preset owns exactly one number, a timeline table
for any action with three or more tracks, and two invariants that were always true but never written:
exit is shorter than entry, and `bounce` is zero everywhere. A primitive clock that cannot be split — the
disclosure height above all — is the single exemption, and it must be declared rather than assumed.

## 2. Why distribution works this way

ADR-001 and ADR-005 make the copied file the product: the consumer can read, edit and own it. That is
only possible if the source has no import rewriting, no host-alias assumption and no hidden runtime
dependency, which is why shipped files use relative imports and namespaced registry dependencies.

ADR-017 and ADR-025 protect byte identity. Revalidating aliases keep the registry honest for the current
build; tree-hash snapshots and per-item hashes make "what did the consumer receive" answerable later.
The build is the only writer of `public/r/**`, and llms output is a build artifact rather than a
committed file, so a rebuild is reproducible and merge conflicts stay resolvable.

## 3. Why verification is thin right now

ADR-030 deleted the contract suite — around 90 000 lines and 1 494 cases — because a slow, partly red
gate trains people to ignore it, and the per-property assertions could not survive real browser
timing. What remains is a browser smoke lane: shipped source typechecks and lints, every registry entry
resolves and exports, and six primitives perform their primary interaction in Chromium with the real
stylesheet.

This is a deliberate trade, not a claim that behaviour is verified. A green `pnpm check` says the
component works, not that its motion contract, budgets, accessibility rules, payload identity or SSR
behaviour hold. Those are assessed by the manual lanes in [testing.md](testing.md) and by the release
sweep in [the motion design §7](animation-system.md#7-cost). When the API stabilises, the order is:
restore the cost gates as a release-only lane, restore per-property motion coverage, then re-add the
subprocess distribution audits.
