# Scope and conventions

This is the authority for component scope, catalogue conventions and unresolved work. Keep it current
by replacing resolved items — it is not a completion log. Concepts and contracts live in the other
[design documents](README.md).

## 1. Product objective

Provide a source-distributed, API-compatible superset of shadcn with purposeful motion. A consumer can
keep upstream JSX and gain the documented full/reduced/none contract without losing native semantics,
accessibility, controlled state or source ownership.

Every component also has an [individual motion contract](motion/README.md). Shared style is guidance;
the execution contract is binding. Per-component files own parts, choreography and mode/interruption
behaviour, and the shared preset catalogue owns parameters.

## 2. Scope

The formal catalogue is 59 components: 57 `registry:ui` and two `registry:block` compositions (Data
Table and Date Picker). `registry.json` is the item inventory; `upstream/manifest.json` pins the
comparison surface. This scope does not imply that every future upstream or AI component is scheduled.

Toc is a Cadence original, explicitly requested for document navigation. Its origin metadata is
`meta.upstream: { registry: "cadence", style: "native", version: <since>, reason: <why original> }`.
It has no fabricated upstream surface; the other 58 items keep their pinned shadcn parity
requirements.

AnimatedText, AnimatedNumber, Reveal and RevealGroup are additional standalone primitives with their
own registry entries and their own documented API subsets. They use the same policy and presets as the
catalogue; their existence does not make them part of the 59.

## 3. Compatibility and ownership

Follow overall-design P1–P11. Keep upstream ids, exports, slots, props and defaults; document additive
APIs and justified `meta.parity.props` differences. UI renders invalid state; consumers own
validation, stable data ids and application state. Base `render` and React 19.0 ref/event semantics are
contracts.

## 4. Installation

Items install to `@components/cadence/<id>/index.tsx` beside the consumer's `components/ui` tree.
Relative shared imports survive verbatim. Dependencies use `@cadence` namespaces. No consumer CLI
scaffolding belongs in this registry authoring repository.

## 5. Work boundaries

Work on the chosen requirement and the regressions it actually affects. Do not reopen arbitrary
caller/API combinations or start a new compatibility effort because a finite proof has limits. Normal
reversible fixes and measurements proceed within scope. Framework adoption, changed limits, removal of
functionality, dependency exemptions, publication and catalogue expansion need explicit decisions.
Keep one implementation session per task; avoid unbounded candidate experiments.

## 6. Component conventions

### 6.1 Source and documentation

Source, registry metadata, MDX and preview use the same id. Follow CONTRIBUTING.md for the scaffold,
checks and pull request contract. Registry payloads follow actual source changes, not every internal
doc edit.

Maintain `docs/motion/components/<id>.md` and its index entry for each UI/block component. Compound
parts remain in one component file; shared token values are referenced rather than copied into it.

### 6.2 Metadata

Each component declares `meta.batch`, `motion`, `intensity`, `complexity`, `since` and `upstream`. MDX
frontmatter matches registry metadata. Categories are
layout/form/navigation/overlay/feedback/data/ai/utility. Complexity is S/M/L; intensity describes
authored behaviour independently of runtime mode. Recipes declare implemented behaviour, not a wish
list.

### 6.3 Capability coverage

Every component is evaluated for appearance, content-driven size, surface colour, text colour,
changed-text animation and numeric rolling. Applicable behaviour is integrated by default, with
ownership at the relevant part or composition. Native editing, arbitrary rich children and passive
layout changes keep their documented boundaries. Viewport reveal, shared selection, gestures and other
additional effects follow their own causes and contracts.

Disclosure height uses the measured, clamped `geometry.resize` recipe, including its documented Base UI
CSS form; there is no separate `disclosure.height` recipe. `data.transition` covers data surfaces,
continuous status and engine-driven geometry. Measured geometry applicability depends on ownership,
semantic cause and the mode contract, not on a component category.

### 6.4 Acceptance

Preserve upstream/API/native semantics and the documented recipe contract. Smoke coverage, applicable
browser paths, SSR/no-JS, keyboard/focus behaviour and dual-theme visual review must support the
change. Behavioural failures and missing functional evidence block acceptance; a design decision or a
green smoke run is not evidence that a capability is delivered. Cost is assessed by the release sweep
described in [the motion design §7](animation-system.md#7-cost).

For preview-route or provider-boundary changes, exercise actual client navigation and browser history
with a pending timer, an active portal and an exercised engine. Departed nodes must not write, modal
ownership must clean up, new-page input must take focus, and shared layout/settings must survive.

### 6.5 Documentation subtitles

The subtitle is the `description` in `content/components/<id>.mdx` — mirrored in `registry.json`,
rendered under the title on the component page, repeated on `/components` and in `llms.txt`. It answers
one question: **where would I use this?**

| Rule              | Write                                                  | Not                                                             |
| ----------------- | ------------------------------------------------------ | --------------------------------------------------------------- |
| Name a situation  | `Destructive actions that need confirmation.`          | `A modal confirmation that interrupts the flow.`                |
| Leave motion out  | `Focused tasks such as renaming or inviting.`          | `A modal that fades and settles in.`                            |
| One short line    | `Statuses, counts, and categories.`                    | `A compact status label that animates with the page around it.` |
| No prop inventory | `Login codes, email verification, and device pairing.` | `A one-time password field with slot and caret props.`          |
| No marketing tone | `Errors, warnings, and page-level status messages.`    | `A beautiful, powerful way to show alerts.`                     |

One short sentence or fragment, ideally ≤ 12 words. Do not repeat the title, do not describe how the
component looks or moves, and change the MDX frontmatter and `registry.json` together — `registry:check`
compares the copies, not the tone.

## 7. Batches

`meta.batch` groups sidebar items in dependency order; these are catalogue categories, not a
completion diary. Keep ids stable so scaffolding and the sidebar agree.

| Batch | Group                      |
| ----- | -------------------------- |
| B1    | Atoms                      |
| B2    | Structure and feedback     |
| B3    | Form controls              |
| B4    | Overlays                   |
| B5    | Menus and selection        |
| B6    | Disclosure and collections |
| B7    | Heavy data and navigation  |
| B8    | Compositions               |
| B9    | AI first                   |

### 7.1 Pagination semantics

Pagination renders real anchors styled with `buttonVariants`, preserving link semantics,
`aria-current` and the upstream slot/variant/size attributes. Do not wrap navigation links in a
primitive that changes their role to button. Current parity exceptions otherwise live in registry
metadata.

## 8. Unscheduled and excluded work

AI expansion is unscheduled. Before any of it starts, agree streaming ownership, state, cancel and
retry, obtain and pin the actual upstream sources, and confirm the `@shadcn/react` install path.
Candidate ids include Chat, Prompt Input, Message Scroller, Message, Marker, Model Selector, Reasoning,
Chain of Thought, Tool, Task, Queue, Sources, Inline Citation, Plan, Confirmation, Checkpoint,
Subagent, Terminal, Test Results, Context, File Tree, Suggestion, Trace, Stack Trace and Questionnaire.
This list is not a scheduled batch.

`form` is excluded because consumers own validation and state; native-select is excluded in favour of
Select; sonner is excluded in favour of Toast. MCP, a distributed agent skill, additional AI-text
endpoints, release automation and hosting are future decisions, not current tasks.
