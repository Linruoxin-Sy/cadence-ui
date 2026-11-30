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

| #   | Principle                        | Meaning                                                                                      | Counter-example                                     |
| --- | -------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| M1  | Motion explains causality        | Where an element came from, where it went, and why it changed must be legible                | Gratuitous bounce, spin, flicker                    |
| M2  | One coordinated change           | Related text, size, icon and colour changes share a cause and property owners                | Parent and child independently spring the same size |
| M3  | Duration follows hierarchy       | Small controls fast, panels medium, whole pages slow                                         | 600 ms button, 120 ms page                          |
| M4  | Interruptible and re-entrant     | Re-opening while a close animation runs reverses smoothly                                    | Hard cuts with CSS keyframes                        |
| M5  | Reduced means equivalent         | Preserve information and operation while removing decorative travel, blur, stagger and loops | State changes become invisible after reduction      |
| M6  | Individually authored components | Design each component's parts, triggers and choreography; use global style as guidance       | One generic effect copied across the catalogue      |

### 1.1 Four layers and three execution paths

| Layer                   | Owns                                                                                                                | Must not own                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Component signals       | Semantic state, change cause, stable identity, direction, content revision and selection of a reviewed part binding | Component-local raw durations, easing curves or physical constants |
| Policy and coordination | Mode, initial presentation, ownership, group rhythm, cancellation and retargeting                                   | Validation, request state or business success/failure              |
| Recipes and tokens      | Properties, visual targets, timing, reduction and interruption contracts                                            | Application state transitions                                      |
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
default response and three-mode policy. Coverage is **default** (owned here), **inherited**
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
parts, six-capability applicability, every action in full/reduced/none, interruption, geometry
constraints and performance boundaries. Compound parts stay in one file. The shared documents define
the rules; they never replace an individual design with a family-level template.

Design authority is split deliberately: this file owns the execution contract; individual files own
choreography; [presets](motion/presets.md) own parameter assignments. A component may select a
different reviewed preset, but it cannot weaken semantics, modes, ownership, interruption,
accessibility or compatibility. If a local design needs a new shared property or engine, revise this
file first instead of hiding the exception in a component file.

---

## 2. Token system

### 2.1 One authored source, three runtime modes

There is no runtime intensity multiplier. Durations, distances, easings and springs have one authored
source in `registry/cadence/lib/motion.ts`. Mode and the `timeScale` clock resolve the active
presentation; the system preference can force reduction.

| Mode      | What changes                                  | Set by                                              |
| --------- | --------------------------------------------- | --------------------------------------------------- |
| `full`    | nothing: the authored timing                  | default                                             |
| `reduced` | transform/scale dropped, tween durations ×0.6 | `prefers-reduced-motion`, or the provider           |
| `none`    | every duration `0`, no transition at all      | `CadenceProvider mode="none"`, `data-motion="none"` |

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
  base: 0.22, // default
  slow: 0.32, // panels, drawers
  page: 0.45, // full page / large blocks
} as const;

export const ease = {
  out: [0.22, 1, 0.36, 1], // enter: fast start, slow settle
  inOut: [0.65, 0, 0.35, 1], // movement within the screen
  in: [0.7, 0, 0.84, 0], // exit
} as const;

export const spring = {
  press: { type: "spring", visualDuration: 0.24, bounce: 0.12 },
  snappy: { type: "spring", visualDuration: 0.26, bounce: 0 },
  travel: { type: "spring", visualDuration: 0.3, bounce: 0 },
  smooth: { type: "spring", visualDuration: 0.4, bounce: 0 },
  morph: { type: "spring", visualDuration: 0.42, bounce: 0 },
} as const;

export const distance = { xs: 4, sm: 8, md: 12, lg: 24, xl: 48 } as const;
export const scale = { in: 0.96, pop: 1.02, press: 0.97 } as const;
export const stagger = { char: 0.012, word: 0.035, item: 0.05 } as const;
export const reducedDurationScale = 0.6;
```

Springs are authored as `visualDuration` + `bounce`, which is time-defined: velocity is discarded on
interruption. Recipes that must be retargeted mid-flight declare `continuity: "velocity"` and
`transitionFor()` restates the token as `stiffness`/`damping`/`mass` after `timeScale`. A recipe that
needs continuity is argued for in the §3 table, never switched on in a component.

### 2.3 CSS-side exposure

```css
/* Generated from registry/cadence/lib/motion.ts; pnpm motion:tokens. */
@theme static {
  --ease-cadence-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-cadence-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-cadence-in: cubic-bezier(0.7, 0, 0.84, 0);
}

@layer base {
  :root {
    --motion-source-version: 1;
    --motion-source-duration-instant: 0.1s;
    --motion-source-duration-fast: 0.16s;
    --motion-source-duration-base: 0.22s;
    --motion-source-duration-slow: 0.32s;
    --motion-source-duration-page: 0.45s;
    --motion-distance-xs: 4px;
    --motion-distance-sm: 8px;
    --motion-distance-md: 12px;
    --motion-distance-lg: 24px;
    --motion-distance-xl: 48px;
    --motion-scale-in: 0.96;
    --motion-scale-pop: 1.02;
    --motion-scale-press: 0.97;
    --motion-rotation-half-turn: 180deg;
    --motion-stagger-char: 0.012s;
    --motion-stagger-word: 0.035s;
    --motion-stagger-item: 0.05s;
    --motion-stagger-reveal: 0.055s;
    --motion-spring-press-duration: 0.24s;
    --motion-spring-press-bounce: 0.12;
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
    --motion-duration-instant: var(
      --cadence-effective-instant,
      calc(var(--motion-source-duration-instant) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-fast: var(
      --cadence-effective-fast,
      calc(var(--motion-source-duration-fast) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-base: var(
      --cadence-effective-base,
      calc(var(--motion-source-duration-base) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-slow: var(
      --cadence-effective-slow,
      calc(var(--motion-source-duration-slow) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-page: var(
      --cadence-effective-page,
      calc(var(--motion-source-duration-page) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
  }

  [data-cadence-scope] {
    --motion-source-duration-instant: var(--cadence-inherited-motion-source-duration-instant, inherit);
    --motion-source-duration-fast: var(--cadence-inherited-motion-source-duration-fast, inherit);
    --motion-source-duration-base: var(--cadence-inherited-motion-source-duration-base, inherit);
    --motion-source-duration-slow: var(--cadence-inherited-motion-source-duration-slow, inherit);
    --motion-source-duration-page: var(--cadence-inherited-motion-source-duration-page, inherit);
    --motion-distance-xs: var(--cadence-inherited-motion-distance-xs, inherit);
    --motion-distance-sm: var(--cadence-inherited-motion-distance-sm, inherit);
    --motion-distance-md: var(--cadence-inherited-motion-distance-md, inherit);
    --motion-distance-lg: var(--cadence-inherited-motion-distance-lg, inherit);
    --motion-distance-xl: var(--cadence-inherited-motion-distance-xl, inherit);
    --motion-scale-in: var(--cadence-inherited-motion-scale-in, inherit);
    --motion-scale-pop: var(--cadence-inherited-motion-scale-pop, inherit);
    --motion-scale-press: var(--cadence-inherited-motion-scale-press, inherit);
    --motion-rotation-half-turn: var(--cadence-inherited-motion-rotation-half-turn, inherit);
    --motion-stagger-char: var(--cadence-inherited-motion-stagger-char, inherit);
    --motion-stagger-word: var(--cadence-inherited-motion-stagger-word, inherit);
    --motion-stagger-item: var(--cadence-inherited-motion-stagger-item, inherit);
    --motion-stagger-reveal: var(--cadence-inherited-motion-stagger-reveal, inherit);
    --ease-cadence-out: var(--cadence-inherited-ease-cadence-out, inherit);
    --ease-cadence-in-out: var(--cadence-inherited-ease-cadence-in-out, inherit);
    --ease-cadence-in: var(--cadence-inherited-ease-cadence-in, inherit);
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

  [data-motion="full"] {
    --motion-duration-instant: var(
      --cadence-effective-instant,
      calc(var(--motion-source-duration-instant) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-fast: var(
      --cadence-effective-fast,
      calc(var(--motion-source-duration-fast) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-base: var(
      --cadence-effective-base,
      calc(var(--motion-source-duration-base) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-slow: var(
      --cadence-effective-slow,
      calc(var(--motion-source-duration-slow) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-page: var(
      --cadence-effective-page,
      calc(var(--motion-source-duration-page) * 1 * var(--cadence-time-scale, 1) + 0s * 1)
    );
  }

  [data-motion="reduced"] {
    --motion-duration-instant: var(
      --cadence-effective-instant,
      calc(var(--motion-source-duration-instant) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-fast: var(
      --cadence-effective-fast,
      calc(var(--motion-source-duration-fast) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-base: var(
      --cadence-effective-base,
      calc(var(--motion-source-duration-base) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-slow: var(
      --cadence-effective-slow,
      calc(var(--motion-source-duration-slow) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
    );
    --motion-duration-page: var(
      --cadence-effective-page,
      calc(var(--motion-source-duration-page) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
    );
  }

  [data-motion="none"] {
    --motion-duration-instant: calc(0s + 0s * 1);
    --motion-duration-fast: calc(0s + 0s * 1);
    --motion-duration-base: calc(0s + 0s * 1);
    --motion-duration-slow: calc(0s + 0s * 1);
    --motion-duration-page: calc(0s + 0s * 1);
  }

  @media (prefers-reduced-motion: reduce) {
    :root {
      --motion-duration-instant: var(
        --cadence-effective-instant,
        calc(var(--motion-source-duration-instant) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
      --motion-duration-fast: var(
        --cadence-effective-fast,
        calc(var(--motion-source-duration-fast) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
      --motion-duration-base: var(
        --cadence-effective-base,
        calc(var(--motion-source-duration-base) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
      --motion-duration-slow: var(
        --cadence-effective-slow,
        calc(var(--motion-source-duration-slow) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
      --motion-duration-page: var(
        --cadence-effective-page,
        calc(var(--motion-source-duration-page) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
    }

    [data-motion="full"] {
      --motion-duration-instant: var(
        --cadence-effective-instant,
        calc(var(--motion-source-duration-instant) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
      --motion-duration-fast: var(
        --cadence-effective-fast,
        calc(var(--motion-source-duration-fast) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
      --motion-duration-base: var(
        --cadence-effective-base,
        calc(var(--motion-source-duration-base) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
      --motion-duration-slow: var(
        --cadence-effective-slow,
        calc(var(--motion-source-duration-slow) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
      --motion-duration-page: var(
        --cadence-effective-page,
        calc(var(--motion-source-duration-page) * 0.6 * var(--cadence-time-scale, 1) + 0s * 1)
      );
    }
  }
}
```

The block is derived from `lib/motion.ts` by `pnpm motion:tokens` and automatically before registry
builds. `app/globals.css`, the `cadence-theme` registry item and this fence are generated outputs;
`registry:check` compares their `scope → variable → value` maps against the authored module, so even
coordinated drift fails. `--ease-*` generates the `ease-cadence-out` utility; durations stay CSS
variables, read by a CSS-only popup as `duration-(--motion-duration-base)`, which is what keeps
`data-motion="none"` honest without a JS branch. Authored inputs, local/provider/portal capture and
override precedence are defined in [the preset contract](motion/presets.md#2-single-parameter-source).

---

### 2.4 Clock

`timeScale` (provider prop, default `1`) multiplies durations, spring `visualDuration` and delays;
it scales nothing inside `none`. A zero clock is a valid setting resolved to
`{ duration: 0, delay: 0 }` — immediate recipe timing, not a different mode. It does not stop
continuous CSS loops, which follow the theme clock. Negative or non-finite `timeScale` throws
`RangeError`.

---

## 3. Recipe catalogue

A recipe is a reusable motion formula resolved through `useCadenceMotion().transition(recipe, opts)`
or its documented CSS/engine adapter. Recipe identifiers are stable and shared by source, metadata
and documentation; a name is not proof that a renderer exists, so declarations and implementation
ship together.

| Recipe            | Purpose                                                                           | Key parameters                   | Reduced behaviour                                                 |
| ----------------- | --------------------------------------------------------------------------------- | -------------------------------- | ----------------------------------------------------------------- |
| `reveal`          | Viewport entrance with explicit replay policy                                     | `distance`, `delay`              | Bypass decorative controller; visible                             |
| `enter.pop`       | Popovers and cards appearing                                                      | `origin`, `scale`                | Fade only                                                         |
| `exit.fade`       | Element disappearing                                                              | `duration`                       | Same (opacity kept)                                               |
| `exit.shrink`     | Closing a popover                                                                 | `scale`                          | Fade only                                                         |
| `popup.anchored`  | Base UI popups                                                                    | `side`, `align`                  | No scale, pure cross-fade                                         |
| `layout.move`     | List/grid reordering                                                              | `spring`                         | Layout disabled, instant jump                                     |
| `layout.shared`   | Shared elements (tab indicator, card expansion)                                   | `layoutId` / measured targets    | Disabled, immediate switch                                        |
| `list.stagger`    | Items appearing one by one                                                        | `stagger`, `delayChildren`       | All fade in together (no stagger)                                 |
| `gesture.drag`    | Drag / swipe to dismiss                                                           | `axis`, `threshold`, `velocity`  | Direct operation retained; no inertial travel                     |
| `scroll.progress` | Reading progress, parallax                                                        | `offset`                         | Static value (no smoothing)                                       |
| `scroll.navigate` | Navigate to a document section after an explicit link activation                  | measured destination             | Immediate destination                                             |
| `scroll.story`    | Scroll-narrative timeline                                                         | `trigger`, `scrub`               | End state shown directly                                          |
| `text.reveal`     | Headline reveals word by word / line by line                                      | `by`, `stagger`                  | Whole block fades in                                              |
| `text.change`     | Changed-only native display text                                                  | `locale`, `granularity`          | Changed-only opacity, no stagger                                  |
| `text.split`      | Character by character (GSAP)                                                     | `type`                           | Shown as a whole                                                  |
| `number.roll`     | Explicit independently committed numeric changes                                  | `locales`, `format`, `direction` | Exact current value immediately, without duration or delay        |
| `data.transition` | Data surfaces changing state in place                                             | `mode`, `loop`                   | Loops static; engine geometry instant; permitted one-shot opacity |
| `state.morph`     | A control's own state changing in place (check tick, radio dot, switch thumb)     | `axis`, `scale`                  | Indicator at full size, thumb jumps                               |
| `state.color`     | Explicit surface/foreground colour feedback                                       | scoped properties, fast tween    | Short colour tween; none cancels duration and delay               |
| `geometry.resize` | A control's measured width/height following its content                           | `axis`, `min`                    | Instant size change, opacity kept                                 |
| `handoff`         | A value flying from a source that unmounts to a destination that mounts elsewhere | `origin`                         | Cross-fade at the destination                                     |
| `feedback.press`  | Press feedback                                                                    | `scale`                          | Colour change only                                                |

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

Reduced mode drops geometry and reels to their final value immediately: a width tween is still layout
motion, and the size is information. `scroll.navigate` and numeric reels likewise jump. `handoff` may
keep a short destination opacity while dropping the transform. Numeric reels use smooth physics with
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
- **Interruption.** Re-opening during a close reverses from the current visual state. A live downgrade
  cancels active motion, not just the next animation; reduced, none and a zero clock settle before the
  next paint even when the target did not change. Resuming full does not replay settled transitions.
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
export type CadenceMode = "full" | "reduced" | "none";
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
  mode: CadenceMode;
  /** drop transform / scale / layout — true for both `reduced` and `none` */
  reduced: boolean;
  /** `mode === "none"` only: a CSS-driven component must resolve to zero duration */
  disabled: boolean;
  timeScale: number;
  transition(recipe: Recipe, options?: { delay?: number; duration?: number; timeScale?: number }): Transition;
  distance: typeof distance;
  spring: typeof spring;
};
```

`reduced` and `disabled` are deliberately two flags. A component that branches on `reduced` alone
keeps a 100 ms fade under `none`; that is the failure the split exists to prevent.

Provider semantics: `CadenceProvider` is optional, and standalone components follow the system
preference. A provider adds an inherited mode and clock; a nested provider inherits the values it does
not set, and an explicit nested `full` can override an outer `none` only subject to the OS preference.
A local full override can never bypass a reduced-motion preference. Every writer owns its recipe
timing and observes the mode and clock changes its contract names.

`MotionConfig` is not a promise to control caller-authored animations. `LazyMotion`/`m` is only an
optimisation when required features, first paint and interactions survive.

Standalone primitives use the same policy and ship as their own registry items:

| Primitive        | Scope                                                                            | Boundary                                                          |
| ---------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `AnimatedText`   | Changed display text, stable retained graphemes, insert/delete, shaping fallback | Owns character transitions; the enclosing component owns geometry |
| `AnimatedNumber` | Numeric value, locale formatting, stable digit places                            | Display only; native input, IME and caret handling stay native    |
| `Reveal`         | One surface entering the viewport, once or repeat                                | Readable first screen, hydration and no-JS fallback               |
| `RevealGroup`    | Group-owned reveal order with bounded stagger                                    | One owner per group; no nested duplicate entrances                |

```tsx
<CadenceProvider mode="full">
  <Button>{label}</Button>
  <Badge>
    Selected <AnimatedNumber value={count} /> items
  </Badge>
  <AnimatedText value={description} locale="en" />
  <RevealGroup replay="repeat" stagger="cycle">
    <Reveal render={<Card />}>Narrative content</Reveal>
  </RevealGroup>
</CadenceProvider>;
```

Supported plain-string slots use the text capability internally; number-valued display slots use
numeric semantics. Mixed JSX composes the relevant primitive explicitly, so links, refs, keys,
selection and accessibility stay intact. Per-instance duration/easing/spring knobs are not part of the
API; overrides go through shared tokens.

---

## 6. Modes

System preference is a ceiling. Modes apply at the property owner's resolved scope: a full-mode parent
envelope can still move or fade a subtree containing a nested `none` child — that child creates no
local motion but cannot opt out of its ancestor's geometry or opacity, and must not counter-transform
or cancel the parent's writer.

| Capability                 | Full                                            | Reduced                                               | None                                 |
| -------------------------- | ----------------------------------------------- | ----------------------------------------------------- | ------------------------------------ |
| Decorative viewport reveal | Configured once/repeat                          | Bypass controller; visible                            | Bypass controller; visible           |
| Semantic popup/presence    | Appropriate travel/scale and opacity            | Short opacity only                                    | Immediate lifecycle target           |
| Size/position              | Measured continuity                             | Immediate geometry, no delay                          | Immediate geometry, no delay         |
| Colour                     | Token transition                                | Shortened colour transition                           | Immediate; cancel duration and delay |
| Changed text               | Changed-unit entry/exit; retained-unit movement | Changed-part fade, no travel/blur/stagger             | Immediate text                       |
| Numeric reels              | Place-value rolling                             | Final value immediately                               | Final value immediately              |
| Direct manipulation        | Follow input; applicable release settling       | Preserve operation, remove decorative/inertial motion | Preserve necessary direct operation  |
| Continuous status effects  | Active, visible, pausable CSS loop              | Static equivalent status                              | Static equivalent status             |

Bypassing the decorative reveal controller never bypasses a semantic state machine: a reduced Dialog
still opens and closes, and a Switch still changes value. None disables every library-authored
transition, including colour, opacity, filter and loops. Static placement transforms are permitted
when they represent final geometry.

An animation delay is not an interaction timer. None and a zero clock remove presentation delay,
stagger and animation-only exit holds; they do not remove tooltip intent delays, toast lifetime and
pause rules, application-owned debouncing or native event order.

Errors, progress, loading and success remain available as text, icons and native state in every mode.
Reduced motion cannot remove an input method without an equivalent accessible operation.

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
    and the stagger ceiling applies after `timeScale`.

---

## 8. Review

Send back without discussion:

- A generic effect applied to a family because they share a category.
- Motion that does not name a cause, an owner or a mode outcome.
- Two writers on one property, or a wrapper that changes native semantics.
- A duration, easing or distance literal outside the shared token source.
- An entrance that delays focus, validation, error text or native editing.
- A loop that keeps running under reduced/none, or a reel that animates under `none`.
- A copied constant or a duplicated table instead of a link to its owning document.

Before approving a component, check that its contract resolves every default capability to an action
row and binding, that every action carries all three mode outcomes, that interruption and cancellation
have an owner, and that the acceptance scenarios describe behaviour a browser can actually show.
