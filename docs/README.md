# Design and contributor documentation

This directory contains current concepts and contracts. User-facing documentation lives in
`content/docs/` and `content/components/`; component inventory and install metadata live in
`registry.json`. Completed work and measurements live in Git history; the open task list lives in the
issue tracker.

| Read                                                            | Before                                                                                |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [Onboarding](onboarding.md)                                     | Setting up the checkout, claiming an issue, or opening a first pull request           |
| [Overall design](overall-design.md)                             | Changing architecture, install paths, shared code, APIs, themes or the build          |
| [Motion design](animation-system.md)                            | Changing tokens, recipes, modes, engine integration or motion rules                   |
| [Component motion contracts](motion/README.md)                  | Designing or reviewing one component's parts, choreography and capabilities           |
| [Presets and bindings](motion/presets.md)                       | Selecting component rhythm or changing shared parameter assignments                   |
| [Site and distribution](documentation-site-and-distribution.md) | Changing MDX, previews, site controls, registry HTTP or snapshots                     |
| [Testing](testing.md)                                           | Running, adding or deleting a test; changing CI; deciding whether a claim is verified |
| [Architecture decisions](adr.md)                                | Revisiting a foundational decision                                                    |
| [Scope and conventions](parity-plan.md)                         | Choosing work, a batch, or checking catalogue conventions                             |

## How the documents fit

The [motion design](animation-system.md) owns the execution contract: what a capability is, which
recipe and token present it, how modes resolve and who owns each property. Each component then has one
[individual contract](motion/README.md) describing its parts and actions, and the
[preset catalogue](motion/presets.md) holds the shared parameter values. Source, registry metadata and
public MDX must describe the same delivered behaviour: a design decision does not install a recipe, and
a declared recipe is only a claim until the component implements it.

Keep rules in their owning document and link to them. Update future work by replacing resolved items,
not by appending completion logs. Add no task-status, evidence or archive directory here. Generated
reports, traces and screenshots belong in ignored `.cache/`. Test inputs belong in `tests/smoke/` when
the smoke lane needs them.

## Verification reality

`pnpm check` is the commit gate, and it is deliberately narrow: shipped source typechecks and lints,
every registry entry resolves, and six primitives perform their primary interaction in a browser. It
does not assert motion, modes, budgets, payloads, accessibility rules or SSR. Do not quote a green
result as acceptance; [testing.md](testing.md) states exactly what each lane covers and
[the motion design §7](animation-system.md#7-cost) defines the cost limits a release sweep measures.
