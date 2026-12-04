# Cadence motion design

Cadence gives every component the motion its content and interactions actually have. Components report
changes; shared policy coordinates them; recipes and tokens define their presentation; CSS, Motion and
existing engine adapters execute it. There is no per-component animation allowance and no opt-in
switch: a capability applies or it does not, and the contract says which.

This file owns the shared execution contract. Individual choreography lives in
[motion/components/<id>.md](motion/README.md); parameter assignments live in
[motion/presets.md](motion/presets.md); scope and catalogue conventions live in
[parity-plan.md](parity-plan.md).

---

## 1. Principles and architecture

| #   | Principle                        | Meaning                                                                                                 | Counter-example                                     |
| --- | -------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| M1  | Motion explains causality        | Where an element came from, where it went, and why it changed must be legible                           | Gratuitous bounce, spin, flicker                    |
| M2  | One coordinated change           | Related text, size, icon and colour changes share a cause and property owners                           | Parent and child independently spring the same size |
| M3  | Duration follows hierarchy       | Small controls fast, panels medium, whole pages slow                                                    | 600 ms button, 120 ms page                          |
| M4  | Interruptible and re-entrant     | Re-opening while a close animation runs reverses smoothly                                               | Hard cuts with CSS keyframes                        |
| M5  | Information outlives motion      | Every state stays readable and operable without its animation; an unprovable target commits immediately | State changes become invisible without motion       |
| M6  | Individually authored components | Design each component's parts, triggers and choreography; use global style as guidance                  | One generic effect copied across the catalogue      |

### 1.1 Four layers and three execution paths

| Layer                   | Owns                                                                                                                | Must not own                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Component signals       | Semantic state, change cause, stable identity, direction, content revision and selection of a reviewed part binding | Component-local raw durations, easing curves or physical constants |
| Policy and coordination | Initial presentation, ownership, group rhythm, cancellation and retargeting                                         | Validation, request state or business success/failure              |
| Recipes and tokens      | Properties, visual targets, timing, interruption and immediate-fallback contracts                                   | Application state transitions                                      |
| Executors               | CSS transitions/loops, Motion measurement/physics, existing engine adapters                                         | Independent competing writers or altered native semantics          |

CSS owns colour and suitable simple state/presence transitions. Motion owns measured geometry,
continuous layout, numeric reels and applicable gesture settling. Base UI, Embla, Recharts, DayPicker
and native WAAPI integrations retain their actual lifecycle and geometry ownership. A CSS `linear()`
spring approximation is an easing curve, not a physics spring that inherits velocity when retargeted.
Components use the same recipe regardless of its executor; there is no public engine selector.

Signals distinguish `presence`, `content`, `value`, `state`, `layout`, `gesture`, `viewport` and
`environment` causes. A content revision identifies one committed change, not an arbitrary React
render. Geometry targets come from measurement, never render-time layout reads. This is an internal
coordination contract, not a global application event bus.

### 1.2 Capability coverage

Every component/part is assessed for six capabilities and records the applicable trigger, owner,
default response and interruption policy. Coverage is **default** (owned here), **inherited**
(coordinated by a parent), **composed** (explicit caller composition), or **not applicable** with a
reason. An inherited capability is not proof of a local implementation.

| Capability      | Recipes                                                                                | Required outcome                                                              |
| --------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Appearance      | `reveal`, `enter.pop`, `exit.fade`, `exit.shrink`, `popup.anchored`, `data.transition` | A meaningful entrance/exit with a surviving lifecycle owner                   |
| Size            | `geometry.resize`                                                                      | Content-driven size continuity with one geometry owner                        |
| Surface colour  | `state.color`                                                                          | Explicit background/border/fill/stroke/shadow feedback on shared token clocks |
| Text colour     | `state.color`                                                                          | Foreground feedback coordinated with the surface, never postponing state      |
| Changed text    | `text.change`, `handoff`                                                               | Unchanged text identity survives; only changed text gets a replacement effect |
| Changed numbers | `number.roll`                                                                          | Stable place-value columns roll in the semantic direction                     |

Every component also covers its own interactions — selection movement (`layout.shared`), list
reordering (`layout.move`), press feedback (`feedback.press`), control morph (`state.morph`), data
geometry (`data.transition`), gestures and viewport reveal. Those are part of its choreography, not a
seventh capability and not a reason to skip the six.

A Card entrance includes its title, description and controls; those parts do not each replay an
entrance. A separator has no numeric value to roll. Richness means complete relevant coverage, not
identical effects on every DOM node.

### 1.3 One contract per component

Each registry UI/block id has one maintained file in `docs/motion/components/<id>.md` describing its
parts, six-capability applicability, every action, interruption, geometry constraints and performance
boundaries. Compound parts stay in one file. The shared documents define
the rules; they never replace an individual design with a family-level template.

Design authority is split deliberately: this file owns the execution contract; individual files own
choreography; [presets](motion/presets.md) own parameter assignments. A component may select a
different reviewed preset, but it cannot weaken semantics, ownership, interruption,
accessibility or compatibility. If a local design needs a new shared property or engine, revise this
file first instead of hiding the exception in a component file.

---

## 2. Token system

### 2.1 One authored source, one runtime clock

There is no runtime intensity multiplier and no mode. Durations, easings and springs have
one authored source in `registry/cadence/lib/motion.ts`, and every action resolves at that authored
timing. A component that cannot perform an action commits its semantic target immediately instead of
inventing a quieter variant.

`CadenceProvider` scopes the tokens; it does not set a mode or a speed. Because there is one clock, a
component can be reasoned about from its recipe alone: the same call produces the same transition on a
component page, in an application, and in a test.

`meta.intensity` (`subtle` / `medium` / `expressive`) is documentation metadata: it records how loud a
component's authored motion is so a catalogue can group by it. No token reads it and it is not
adjustable at runtime. `meta.motionProfile` records the strongest authored extent — `scope`
(`static`/`local`/`surface`/`collection`), `travel` (`none`/`compact`/`extended`) and `coordination`
(`independent`/`group`/`identity`) — for the same descriptive purpose. Neither field grants or
restricts a capability, and neither is a runtime map.

### 2.2 Base tokens

```ts
// registry/cadence/lib/motion.ts
export const duration = {
  instant: 0.1, // state changes, presses
  fast: 0.16, // small element exit
  base: 0.3, // default: 300 ms
  slow: 0.32, // panels, drawers
  page: 0.45, // full page / large blocks
} as const;

/**
 * The only authored curve. Every transition and animation reads it, so no CSS
 * keyword (`linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`) is ever used.
 * It is emitted as `--ease-out-quint`, which also generates the `ease-out-quint`
 * utility and is installed as `--default-transition-timing-function`.
 */
export const ease = {
  outQuint: [0.22, 1, 0.36, 1], // fast start, long settle
} as const;

export const spring = {
  press: { type: "spring", visualDuration: 0.24, bounce: 0 },
  snappy: { type: "spring", visualDuration: 0.26, bounce: 0 },
  travel: { type: "spring", visualDuration: 0.3, bounce: 0 },
  smooth: { type: "spring", visualDuration: 0.4, bounce: 0 },
  morph: { type: "spring", visualDuration: 0.42, bounce: 0 },
  sizeCompact: { type: "spring", visualDuration: 0.28, bounce: 0 },
  sizePanel: { type: "spring", visualDuration: 0.36, bounce: 0 },
} as const;

export const scale = { in: 0.96, pop: 1.02, press: 0.97 } as const;
export const rotation = { halfTurn: 180 } as const;
export const stagger = { char: 0.012, word: 0.035, item: 0.05, reveal: 0.055 } as const;
```

There is no `distance` token. How far a surface travels is a property of that surface, not of the
system: it is written at the element that moves, as a Tailwind translate step where CSS drives the
transform and as a named constant beside an imperative writer otherwise.

Springs are authored as `visualDuration` + `bounce`, which is time-defined: velocity is discarded on
interruption. Recipes that must be retargeted mid-flight declare `continuity: "velocity"` and
`transitionFor()` restates the token as `stiffness`/`damping`/`mass`. A recipe that
needs continuity is argued for in the §3 table, never switched on in a component.

#### Choosing a spring

A component chooses a spring by what the element reports, not by which property it animates. These
three rules decide it, so a reviewer can reject a choice by citing one instead of arguing taste.

1. **Anything that reports state settles without overshoot.** A thumb, a disclosure height, a panel
   width, a progress fill and a changed value all land on their target. Every spring token carries
   `bounce: 0`, and a spring written for a state reporter keeps it: an overshoot displays a state that
   is briefly not true.
2. **Feedback takes the shortest spring that stays legible.** `press` answers a press, `snappy`
   answers a compact indicator or a selection thumb, and `morph` carries one shared highlight between
   positions. A longer spring on the same cause reads as lag; a shorter one finishes before it is
   understood.
3. **No routine motion overshoots.** No token carries a non-zero bounce, so the choice is never "which
   spring bounces"; a visible rebound belongs to a celebration or a physical toy, which is not a
   catalogue capability and would take its own reviewed recipe. `press` carried 0.12 until it was
   removed: at 3 % scale the rebound is not legible enough to justify the anchored-popup exception it
   forced. Where scaling the press would move the hit target or the geometry a popup is positioned
   against, the press takes colour feedback instead.

These rules constrain a selection; they never add one. A recipe with no fitting spring is a recipe
change argued in [§3](#3-recipe-catalogue), not a component-local bounce or a literal duration.

### 2.3 CSS-side exposure

```css
/* Generated from registry/cadence/lib/motion.ts; pnpm motion:tokens. */
@theme static {
  --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);
  --default-transition-duration: 300ms;
  --default-transition-timing-function: var(--ease-out-quint);
}

@layer base {
  :root {
    --motion-source-version: 1;
    --motion-source-duration-instant: 0.1s;
    --motion-source-duration-fast: 0.16s;
    --motion-source-duration-base: 0.3s;
    --motion-source-duration-slow: 0.32s;
    --motion-source-duration-page: 0.45s;
    --motion-scale-in: 0.96;
    --motion-scale-pop: 1.02;
    --motion-scale-press: 0.97;
    --motion-rotation-half-turn: 180deg;
    --motion-stagger-char: 0.012s;
    --motion-stagger-word: 0.035s;
    --motion-stagger-item: 0.05s;
    --motion-stagger-reveal: 0.055s;
    --motion-spring-press-duration: 0.24s;
    --motion-spring-press-bounce: 0;
    --motion-spring-snappy-duration: 0.26s;
    --motion-spring-snappy-bounce: 0;
    --motion-spring-travel-duration: 0.3s;
    --motion-spring-travel-bounce: 0;
    --motion-spring-smooth-duration: 0.4s;
    --motion-spring-smooth-bounce: 0;
    --motion-spring-morph-duration: 0.42s;
    --motion-spring-morph-bounce: 0;
    --motion-spring-size-compact-duration: 0.28s;
    --motion-spring-size-compact-bounce: 0;
    --motion-spring-size-panel-duration: 0.36s;
    --motion-spring-size-panel-bounce: 0;
    --motion-duration-instant: var(--cadence-effective-instant, calc(var(--motion-source-duration-instant) + 0s * 1));
    --motion-duration-fast: var(--cadence-effective-fast, calc(var(--motion-source-duration-fast) + 0s * 1));
    --motion-duration-base: var(--cadence-effective-base, calc(var(--motion-source-duration-base) + 0s * 1));
    --motion-duration-slow: var(--cadence-effective-slow, calc(var(--motion-source-duration-slow) + 0s * 1));
    --motion-duration-page: var(--cadence-effective-page, calc(var(--motion-source-duration-page) + 0s * 1));
  }

  [data-cadence-scope] {
    --motion-source-duration-instant: var(--cadence-inherited-motion-source-duration-instant, inherit);
    --motion-source-duration-fast: var(--cadence-inherited-motion-source-duration-fast, inherit);
    --motion-source-duration-base: var(--cadence-inherited-motion-source-duration-base, inherit);
    --motion-source-duration-slow: var(--cadence-inherited-motion-source-duration-slow, inherit);
    --motion-source-duration-page: var(--cadence-inherited-motion-source-duration-page, inherit);
    --motion-scale-in: var(--cadence-inherited-motion-scale-in, inherit);
    --motion-scale-pop: var(--cadence-inherited-motion-scale-pop, inherit);
    --motion-scale-press: var(--cadence-inherited-motion-scale-press, inherit);
    --motion-rotation-half-turn: var(--cadence-inherited-motion-rotation-half-turn, inherit);
    --motion-stagger-char: var(--cadence-inherited-motion-stagger-char, inherit);
    --motion-stagger-word: var(--cadence-inherited-motion-stagger-word, inherit);
    --motion-stagger-item: var(--cadence-inherited-motion-stagger-item, inherit);
    --motion-stagger-reveal: var(--cadence-inherited-motion-stagger-reveal, inherit);
    --ease-out-quint: var(--cadence-inherited-ease-out-quint, inherit);
    --motion-spring-press-duration: var(--cadence-inherited-motion-spring-press-duration, inherit);
    --motion-spring-press-bounce: var(--cadence-inherited-motion-spring-press-bounce, inherit);
    --motion-spring-snappy-duration: var(--cadence-inherited-motion-spring-snappy-duration, inherit);
    --motion-spring-snappy-bounce: var(--cadence-inherited-motion-spring-snappy-bounce, inherit);
    --motion-spring-travel-duration: var(--cadence-inherited-motion-spring-travel-duration, inherit);
    --motion-spring-travel-bounce: var(--cadence-inherited-motion-spring-travel-bounce, inherit);
    --motion-spring-smooth-duration: var(--cadence-inherited-motion-spring-smooth-duration, inherit);
    --motion-spring-smooth-bounce: var(--cadence-inherited-motion-spring-smooth-bounce, inherit);
    --motion-spring-morph-duration: var(--cadence-inherited-motion-spring-morph-duration, inherit);
    --motion-spring-morph-bounce: var(--cadence-inherited-motion-spring-morph-bounce, inherit);
    --motion-spring-size-compact-duration: var(--cadence-inherited-motion-spring-size-compact-duration, inherit);
    --motion-spring-size-compact-bounce: var(--cadence-inherited-motion-spring-size-compact-bounce, inherit);
    --motion-spring-size-panel-duration: var(--cadence-inherited-motion-spring-size-panel-duration, inherit);
    --motion-spring-size-panel-bounce: var(--cadence-inherited-motion-spring-size-panel-bounce, inherit);
  }
}
```

The block is derived from `lib/motion.ts` by `pnpm motion:tokens` and automatically before registry
builds. `app/globals.css`, the `cadence-theme` registry item and this fence are generated outputs;
`registry:check` compares their `scope → variable → value` maps against the authored module, so even
coordinated drift fails. `--ease-out-quint` is the only curve: it generates the `ease-out-quint`
utility, is installed as `--default-transition-timing-function`, and `--default-transition-duration`
is the authored `duration.base` (300 ms), so every Tailwind `transition-*`/`duration-*` and every
CSS-only popup falls back to the same clock. Durations stay CSS variables, read by a CSS-only popup as
`duration-(--motion-duration-base)`, so a static popup uses the same clock as a scripted one without a
JS branch. Authored inputs, local/provider/portal capture and
override precedence are defined in [the preset contract](motion/presets.md#2-single-parameter-source).

---

### 2.4 Clock

A recipe resolves to its token duration, ease and delay. There is no scale over it: a zero duration is
only ever a _decision_ a component makes for an action it cannot perform (an unprovable palette, a
refused layout, an environment that must be immediate), and it is expressed as `{ duration: 0 }` at
that call site. Continuous CSS loops follow the theme clock rather than a recipe clock.

---

## 3. Recipe catalogue

A recipe is a reusable motion formula resolved through `useCadenceMotion().transition(recipe, opts)`
or its documented CSS/engine adapter. Recipe identifiers are stable and shared by source, metadata
and documentation; a name is not proof that a renderer exists, so declarations and implementation
ship together.

| Recipe            | Purpose                                                                           | Key parameters                      | Immediate fallback                          |
| ----------------- | --------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------- |
| `reveal`          | Viewport entrance with explicit replay policy                                     | `delay` (the owner writes the rise) | Visible immediately; no entrance            |
| `enter.pop`       | Popovers and cards appearing                                                      | `origin`, `scale`                   | Semantic target immediately                 |
| `exit.fade`       | Element disappearing                                                              | `duration`                          | Removal completes immediately               |
| `exit.shrink`     | Closing a popover                                                                 | `scale`                             | Removal completes immediately               |
| `popup.anchored`  | Base UI popups                                                                    | `side`, `align`                     | Placement corrects immediately, no approach |
| `layout.move`     | List/grid reordering                                                              | `spring`                            | Final position immediately                  |
| `layout.shared`   | Shared elements (tab indicator, card expansion)                                   | `layoutId` / measured targets       | Final placement immediately                 |
| `list.stagger`    | Items appearing one by one                                                        | `stagger`, `delayChildren`          | Items visible at once                       |
| `gesture.drag`    | Drag / swipe to dismiss                                                           | `axis`, `threshold`, `velocity`     | Direct manipulation retained, no settling   |
| `scroll.progress` | Reading progress, parallax                                                        | `offset`                            | Current value immediately                   |
| `scroll.navigate` | Navigate to a document section after an explicit link activation                  | measured destination                | Destination immediately                     |
| `scroll.story`    | Scroll-narrative timeline                                                         | `trigger`, `scrub`                  | End state directly                          |
| `text.reveal`     | Headline reveals word by word / line by line                                      | `by`, `stagger`                     | Whole block immediately                     |
| `text.change`     | Changed-only native display text                                                  | `locale`, `granularity`             | Exact native text immediately               |
| `text.split`      | Character by character (GSAP)                                                     | `type`                              | Shown as a whole                            |
| `number.roll`     | Explicit independently committed numeric changes                                  | `locales`, `format`, `direction`    | Exact current value immediately             |
| `data.transition` | Data surfaces changing state in place                                             | `loop`, `form`                      | Static loop, engine geometry immediate      |
| `state.morph`     | A control's own state changing in place (check tick, radio dot, switch thumb)     | `axis`, `scale`                     | Final indicator immediately                 |
| `state.color`     | Explicit surface/foreground colour feedback                                       | scoped properties, fast tween       | Focus and invalid paint commit immediately  |
| `geometry.resize` | A control's measured width/height following its content                           | `axis`, `min`                       | Final size immediately                      |
| `handoff`         | A value flying from a source that unmounts to a destination that mounts elsewhere | `origin`                            | Destination state immediately               |
| `feedback.press`  | Press feedback                                                                    | `scale`                             | Colour change only                          |

### 3.1 What is not a recipe

Five recipes opt into `continuity: "velocity"`: `layout.move`, `layout.shared`, `geometry.resize`,
`number.roll` and `handoff`. They exist to be retargeted while still moving. Every other spring stays
time-defined on purpose: `press` is a sub-pixel scale and a popup scales by 4%, where losing inherited
velocity is invisible or undesirable.

Some things that look like motion are deliberately not recipes:

- **Theme switching.** A view transition is a document-level operation and resolves to no Motion
  transition; the site's theme toggle performs it directly.
- **A gesture a primitive already owns.** Base UI's drawer moves the sheet through
  `--drawer-swipe-*`; Drawer declares `popup.anchored` + `exit.fade` and documents the swipe in its
  contract instead of re-implementing the drag.
- **Instant measured layout.** Applying an observed size immediately is layout, not motion. It needs
  an owner and a measurement, not a duration.

Measured geometry and numeric reels are information, not decoration: an action that cannot interpolate
them commits their final value immediately, and a size tween never runs as a second layout writer.
`scroll.navigate` and reels likewise jump when their destination is not provable. `handoff` may keep a
short destination opacity while dropping the transform. Numeric reels use smooth physics with
the current painted offset, discard opposing velocity on reversal, clamp travel to one cell and
settle unreadable interruptions immediately.

---

## 4. Ownership and lifecycle

**One writer per property.** CSS and Motion never drive the same property on one node; a size has one
owner per axis; a popup's placement belongs to its primitive. Disjoint properties on one node are
fine — a colour hook and a loop can share an element by separating their refs.

- **Entrance and exit.** SSR and hydration present final content. An exit needs an owner that remains
  mounted until the surface actually finishes; exiting content leaves the accessible name and tab
  order without releasing a modal lifecycle. Re-entry reverses the existing surface without resetting
  focus or state, and entrance delays never carry into exit.
- **Interruption.** Re-opening during a close reverses from the current visual state. A live clock
  change cancels active motion, not just the next animation, and a zero clock settles before the next
  paint even when the target did not change. Restoring a clock does not replay settled transitions.
- **Latest target wins.** Coalesce to the latest committed state, cancel obsolete completion callbacks
  and removed-node writes, and keep position/velocity where the recipe promises continuity. Direct
  input takes priority over autonomous settling. A rejected controlled update starts no animation.
- **Completion** is an outcome of owned visual work, not a guarantee that a browser end event arrives.
  Never guess completion from `visualDuration` and never add a timeout watchdog.
- **Unmount and retention.** Decorative retention is paint-only: no duplicated ids, ARIA targets, form
  associations, live regions or effects, and no recursive cloning of an arbitrary subtree. It must not
  change scroll overflow or anchoring.
- **Native surfaces stay native.** `contentEditable`, inputs, IME composition, selection, undo and
  autofill are never replaced by a display animation. Animated text and number presentation sit beside
  native editing, not on top of it.
- **State is immediate.** Focus, invalid/disabled state, error and success text, and accessible names
  commit without waiting for a queue or a minimum interval. Never default every update to `aria-live`;
  `aria-hidden` alone does not remove outgoing text from selection or copy.
- **Environment.** Forced-colours and print present current semantic paint immediately. A hidden
  document cancels one-shot work and pauses loops; restoration establishes current geometry without
  replaying missed revisions.

---

## 5. Composition-layer API

```ts
export type Recipe =
  | "reveal"
  | "enter.pop"
  | "exit.fade"
  | "exit.shrink"
  | "popup.anchored"
  | "layout.move"
  | "layout.shared"
  | "list.stagger"
  | "gesture.drag"
  | "scroll.progress"
  | "scroll.navigate"
  | "scroll.story"
  | "text.reveal"
  | "text.change"
  | "text.split"
  | "number.roll"
  | "data.transition"
  | "state.morph"
  | "state.color"
  | "geometry.resize"
  | "handoff"
  | "feedback.press";

export function useCadenceMotion(): {
  transition(recipe: Recipe, options?: { delay?: number; duration?: number }): Transition;
  spring: typeof spring;
  scope: MotionScopeSnapshot;
  parameters(binding: MotionParameterBinding, options?: MotionParameterOptions): ResolvedMotionParameters;
};
```

Provider semantics: `CadenceProvider` is optional. Without one, a component reads the document scope;
with one, it inherits that subtree's tokens. A nested provider inherits whatever its CSS does not
override. Neither form selects a mode or a speed, so every writer owns one recipe timing and observes
only the token changes its contract names.

`MotionConfig` is not a promise to control caller-authored animations. `LazyMotion`/`m` is only an
optimisation when required features, first paint and interactions survive.

Changed text and numeric values are presentation capabilities inside the component that owns the
native host, not standalone registry items. Neither adds a second writer: the owning component keeps
its geometry, input and accessibility.

| Capability          | Scope                                                                            | Boundary                                                          |
| ------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Text presentation   | Changed display text, stable retained graphemes, insert/delete, shaping fallback | Owns character transitions; the enclosing component owns geometry |
| Number presentation | Numeric value, locale formatting, stable digit places                            | Display only; native input, IME and caret handling stay native    |

There is no shipped viewport-entrance primitive. The documentation site keeps its own visible-first
reveal path for site content; components expose no viewport entrance.

```tsx
<CadenceProvider>
  <Button>{label}</Button>
  <Badge>{count}</Badge>
</CadenceProvider>;
```

Supported plain-string slots use the text capability internally; number-valued display slots use
numeric semantics. Mixed JSX is left to its own owner, so links, refs, keys, selection and
accessibility stay intact. Per-instance duration/easing/spring knobs are not part of the
API; overrides go through shared tokens.

---

## 6. One clock

The library has one motion clock and no modes ([ADR-031](adr.md)). This is a decision, not an unfinished
branch: a second clock would have to be honoured by every host, mask, canvas layer and native CSS writer,
and a half-honoured downgrade is worse than a single authored one. Reduced-motion support was removed
with the modes rather than left as a hidden second path.

What remains is the environment, which is lifecycle rather than preference:

| Environment                  | Response                                                     |
| ---------------------------- | ------------------------------------------------------------ |
| Hidden document              | Cancel one-shot work; pause loops; settle on return          |
| Print                        | Current semantic paint immediately; no delay or hidden state |
| Forced colours               | Current semantic paint immediately                           |
| Offscreen owner              | Eligible one-shot work waits for visibility; loops pause     |
| Zero duration at a call site | That action commits its semantic target immediately          |

Bypassing a decorative reveal never bypasses a semantic state machine: a Dialog still opens and
closes, and a Switch still changes value. An animation delay is not an interaction timer: tooltip
intent delays, toast lifetime, pause rules, application-owned debouncing and native event order are
never derived from a recipe clock.

Errors, progress, loading and success remain available as text, icons and native state, because motion
never carries information on its own.

---

## 7. Cost

A component must bound what it animates. These limits are how that is measured; `pnpm check` does not
measure them, and a release sweep does.

| Metric               | Limit                                            | Class     |
| -------------------- | ------------------------------------------------ | --------- |
| Own compiled code    | ≤ 8 000 B gzip per id                            | hard gate |
| Install addition     | ≤ recorded per id + 1 024 B; new ids ≤ 224 000 B | hard gate |
| Motion runtime union | ≤ 48 000 B gzip                                  | hard gate |
| CLS                  | < 0.02 session maximum, cold and interaction     | hard gate |
| Route remainder      | ≤ 40 000 B gzip per route                        | monitored |
| Page total           | ≤ 550 000 B gzip per route                       | monitored |
| Frame share / block  | ≤ 1% of frames over 25 ms, no block over 150 ms  | monitored |

An invalid measurement fails under every class. Workload settings — participants, stagger,
grapheme/sample/column caps, drawing area — are not budgets: they stay adjustable with finite-work
reasoning and behaviour/visual evidence.

Implementation rules:

1. **Budget properties explicitly.** Spatial presentation uses transform/opacity; optional filter blur
   is limited to reviewed small text areas at ≤4 px and is off by default. Colour, border, fill, stroke
   and declared shadow feedback use `state.color`; measured width/height uses `geometry.resize`. No
   generic padding/font-size/radius/path animation is implied by a recipe name.
2. **No layout-read loops.** Read `getBoundingClientRect`/`offsetWidth` only in a committed client
   layout phase, an event measurement transaction or a `ResizeObserver` callback. Batch reads before
   writes; never read during render or once per frame/glyph.
3. **`will-change` is removed once done**, or left to Motion.
4. **Bound collection work before measuring.** Reject an oversized set before per-member reads or copy
   allocation and use immediate native presentation.
5. **Reading surfaces do not bounce.** Text, numeric readouts and size recipes author bounce zero.
6. **Keep optional engines optional.** A GSAP-backed item declares and loads that dependency
   explicitly; no basic capability requires it.
7. **Keep `AnimatePresence` subtrees small** — wrap only what needs an exit.
8. **Interruptible springs are physics-defined**; never hand a `visualDuration` spring to an element
   that must reverse smoothly.
9. **Measured geometry is clamped** against intrinsic/closed/available constraints. Clamp the rendered
   value, not the spring.
10. **Bound text and group work**: retained characters do not animate again, diff work has a budget,
    and the stagger ceiling applies after the shared cap.

---

## 8. Review

Send back without discussion:

- A generic effect applied to a family because they share a category.
- Motion that does not name a cause, an owner or an interruption outcome.
- Two writers on one property, or a wrapper that changes native semantics.
- A duration, easing, scale or spring literal outside the shared token source.
- A travel offset read from a central table instead of written by the surface that moves.
- An entrance that delays focus, validation, error text or native editing.
- A loop that keeps running while hidden, or a reel that animates a value nobody can read.
- A copied constant or a duplicated table instead of a link to its owning document.

Before approving a component, check that its contract resolves every default capability to an action
row and binding, that every action names its target and its interruption, that cancellation has an
owner, and that the acceptance scenarios describe behaviour a browser can actually show.
