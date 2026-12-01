# Overall design

Cadence UI is an animation-first React component library distributed as shadcn registry source.
Installed files belong to the consumer. The documentation site renders the same source that is copied
into a consumer project. [Motion](animation-system.md), [site and distribution](documentation-site-and-distribution.md)
and [scope](parity-plan.md) define their respective contracts.

## 1. Design principles

| Principle                 | Contract                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| P1 Source ownership       | Ordinary editable source files, no runtime UI package or injected licensing                                         |
| P2 No alias assumptions   | Relative imports and bare package names inside shipped source                                                       |
| P3 Motion contract        | Every component has an individual design; every action names cause, recipe, modes and cancellation                  |
| P4 Accessibility parity   | Preserve native semantics, keyboard/focus, screen-reader state, and state that stays readable without its animation |
| P5 Docs as data           | One component MDX body feeds the site, registry docs and generated AI text                                          |
| P6 Light by default       | Declare dependencies explicitly; heavy optional engines never load incidentally                                     |
| P7 Traceability           | Item metadata and sourceSha identify distributed source; snapshots identify exact bytes                             |
| P8 Superset               | Same upstream ids, exports, props/defaults and data-slot; additions are documented                                  |
| P9 Motion follows meaning | Cover applicable changes with coordinated motion; each property has one owner and cause                             |
| P10 Pinned upstream       | upstream/manifest.json is authoritative; parity is checked against its pin                                          |
| P11 UI only               | Consumers own data, form state and validation                                                                       |

## 2. Architecture

`registry/cadence/**` + `registry.json` + `content/**` → registry build → `public/r/**` and generated
llms text. The Next App Router site imports registry source directly and renders MDX. Build steps
embed content, merge metadata and verify contracts; they do not rewrite component logic.

Each component has a small static Next route that imports its own preview and invokes the shared
server page template. The template binds that reference into MDX examples and supplies specimens as
children to the client measurement frame. The scaffold creates the entries and registry checks verify
them; no client-side catalogue chooses among all component modules. MCP and a distributed agent skill
are not product channels.

## 3. Repository and install layout

| Path                                          | Owner                                                            |
| --------------------------------------------- | ---------------------------------------------------------------- |
| registry/cadence/<id>/index.tsx               | Component source and public exports                              |
| registry/cadence/lib/                         | Shared helpers, providers and motion tokens                      |
| docs/motion/README.md, docs/motion/presets.md | Contract index, shared parameter assignments and binding rules   |
| docs/motion/components/<id>.md                | Part-level motion contract per UI/block id                       |
| registry.json                                 | Item types, targets, dependencies, recipes and batches           |
| upstream/manifest.json                        | Pinned upstream API surface and visual style                     |
| content/components/*.mdx                      | User-facing component content and metadata                       |
| content/docs/*.mdx                            | User-facing guides                                               |
| app/, components/site/, lib/                  | Next site, content loading and registry HTTP handling            |
| public/r/                                     | Generated aliases and tracked immutable snapshots                |
| scripts/                                      | Registry, parity and reusable development tools                  |
| tests/smoke/                                  | The browser smoke lane, `.smoke.css` importing `app/globals.css` |
| .cache/                                       | Ignored generated reports and experimental builds                |

Source `registry/cadence/<id>/index.tsx` installs to `@components/cadence/<id>/index.tsx`. Consumers
import `@/components/cadence/<id>`. Shared helpers install at the same relative depth, so
`../lib/motion` and `../button` survive verbatim. No AST/import rewriting, extra consumer copy or host
`@/lib/utils` dependency is allowed. Site-only code may use `@/`. The shared `(site)` layout keeps
sidebar and provider identity across guides and catalogue navigation.

## 4. Technology and compatibility

Next App Router, React 19, Base UI, Tailwind v4, Motion, TypeScript, pnpm, Vitest browser mode and
Biome. Exact ranges belong to `package.json` and `pnpm-lock.yaml`; upstream style and pin belong to the
manifest, not a consumer CLI preset. Shipped source supports React 19.0, including cleanup refs; do not
require later APIs such as `useEffectEvent`. Third-party engine integrations are reviewed on dependency
upgrades. GSAP is optional architecture, not an installed writer.

## 5. Registry and distribution

Components are `registry:ui`, compositions `registry:block`, helpers `registry:lib`; base/theme items
provide setup and tokens. An item includes only its own files. Use namespaced `registryDependencies`
such as `@cadence/button`; never duplicate dependency files or use a bare id that resolves to shadcn's
default registry. Packages go in `dependencies`.

Current aliases revalidate, while explicit tree-hash snapshots retain immutable exact bytes. See
[site and distribution §4](documentation-site-and-distribution.md#4-registry-endpoints). Neither
`sourceSha` nor `meta.since` is a release announcement. Keep captured snapshots during every build and
deployment; never regenerate or delete a distributed snapshot in normal work.

## 6. Metadata and docs

Every component records batch, recipes, intensity, complexity, since and pinned upstream. An explicitly
scoped Cadence original instead records `meta.upstream.registry: "cadence"`, `style: "native"`, its
`since` as version and an origin reason; it cannot replace a pinned item. The MDX frontmatter matches
registry metadata; the body is injected into registry payloads. Categories are
layout/form/navigation/overlay/feedback/data/ai/utility. Recipe, intensity and complexity describe
different things: intensity is authored behaviour, not a runtime multiplier.

`meta.motion` declares implemented recipes and forms. `meta.motionCoverage` lists every reached
integration owner per declared recipe/form with a relationship and reason; it never copies planned
capabilities into installed claims. `meta.motionProfile` describes actual extent, travel and
coordination for authored intensity; recipe names alone do not classify it. `meta.parity.props`
records justified upstream prop/default deviations, and a stale or missing record fails parity. Public
export, slot and default changes cannot hide in documentation cleanup.

Description and subtitle conventions are in the scope document. In short: the subtitle is a use-case
line that names where the component belongs, not how it looks or moves.

## 7. Theming

Reuse shadcn semantic variables and Tailwind v4 `@theme`; add semantic extensions only when needed.
Motion tokens live in the shared motion module and cadence-theme CSS. No component-local hardcoded
colours or motion values. Consumer classes win after `cn()` merging. Site brand styling stays in site
chrome and must not leak into installed components or previews. Sidebar semantic colours use their
sidebar tokens. Theme changes preserve contrast and readable focus states in both themes.

Global motion style guides causality, rhythm and restraint; individual contracts own choreography;
[the preset catalogue](motion/presets.md) owns parameters, CSS/Motion output and override order. A new
preset does not bypass modes, geometry clamping, native semantics or work limits, and does not
introduce a consumer-facing configuration object.

## 8. Component API and ownership

Match upstream compound parts, props, defaults and `data-slot`. Use Base UI `render`, evaluate its
class/style callbacks correctly, merge user values last and preserve element/function render forms.
Support controlled and uncontrolled state without resetting caller values, refs, focus or node
identity. React 19 refs are props and may return cleanup functions. Native event cancellation and
primary-pointer ownership must survive wrapper composition; synthetic Motion events must not cancel
unrelated controls.

Render invalid state from `aria-invalid`/`data-invalid` and associate descriptions and errors
accessibly. Do not import validation or form-state libraries, and do not add schema/resolver/validate
APIs. Applications own stable data ids, loading, filtering, retries and validation. Structural
components can own applicable motion capabilities like any other part. Native editable content stays
immediate; animated text and number presentation must not take over input, selection or composition
state.

## 9. Shared runtime

All installable shared code lives in `registry/cadence/lib` and is referenced through registry items.
`CadenceProvider` is optional: standalone components still read the document clock. A provider scopes
the motion tokens for its subtree. Every writer owns its recipe timing and observes the token changes
its contract names.

The design coordinates CSS state feedback, Motion geometry/content work and existing native or
third-party engine adapters through one policy; it does not require a Motion wrapper on every DOM
node. A zero duration stops all Cadence-authored transitions including colour feedback, while the
semantic state remains readable.

## 10. Build and validation

- `pnpm registry:build`: shadcn build using the explicit registry, then docs/meta/sourceSha finalisation.
- `pnpm registry:check`: targets, imports, metadata, recipes, docs, payload freshness, snapshot integrity.
- `pnpm parity:check`: pinned upstream exports/slots/props/defaults and declared deviations.
- `pnpm check:static`: typecheck, lint, registry, install matrix and parity.
- `pnpm check`: typecheck and lint of shipped source plus the browser smoke lane. It is the commit gate.
- `node scripts/new-item.mjs --name <id> --batch <B1..B9> …`: scaffold authoring files.

Rebuild registry payloads before check when registry metadata, content or shipped source changes. Pure
internal docs or tool changes do not refresh payload provenance. Keep necessary builds and checks
serial; verify a free port and stop services started by the task. Audit output belongs in ignored
`.cache/`. Build freshness is not a runtime or performance certificate.

Upstream tooling is read-only: use the pinned manifest or `shadcn docs <id>`. Never run
init/add/apply/create/preset in this authoring repository; shadcn build inside the registry pipeline is
allowed. No `components.json` or second `components/ui` tree belongs here.

## 11. Definition of done

A component requires source, matching metadata and MDX, a registered preview, a smoke interaction where
it owns shared plumbing, and motion conformance where applicable. Verify the actual action,
same-node cancellation and relevant browser paths, not only helper imports or `data-motion`
attributes. Required correctness checks, current payloads and dual-theme visual review must agree.
Performance is assessed by the release sweep, not by `pnpm check`. CONTRIBUTING.md owns the pull
request checklist; [scope](parity-plan.md) owns conventions and remaining work.

## 12. Security and scope

Components are MIT source with no runtime licence checks or telemetry. Keep arbitrary HTML/input
ownership explicit, handle clipboard failures visibly, and avoid exposing host environment secrets.
Publication, deployment, release tags, paid tiers and new external services require separate scope.
