# Motion presets and component bindings

This document owns the parameter assignments used by the individual
[component contracts](README.md). [The motion design](../animation-system.md) owns recipe semantics,
base tokens and cost. Preset names are design identifiers with internal static
bindings, not public APIs, registry items or `Recipe` union members.

## 1. Vocabulary

| Term              | Responsibility                                                                    | Example                                    |
| ----------------- | --------------------------------------------------------------------------------- | ------------------------------------------ |
| Token             | A reusable authored value; defined once in the shared motion source               | `duration.fast`, `spring.smooth`           |
| Recipe            | Allowed properties, cause, continuity and cancellation semantics                  | `geometry.resize`, `text.change`           |
| Preset            | A reviewed selection of tokens and recipe options for a particular visual purpose | `geometry.compact`                         |
| Component binding | Assign a preset and recipe to a real part and phase, with a cause and owner       | `button.label.replace` uses `text.replace` |

A binding does not create a recipe. A recipe does not determine an entire component's choreography.
Two components may share a preset while using different parts, directions, ordering or triggers.
Sharing a preset name shares parameter selection only, never a live controller, measured origin,
selected-item scope or completion latch.

The Target forms column is the vocabulary for the contract checker: a suffix names the designed
property or engine form, not a new resolver option. `state.color/surface` covers scoped
background/border/shadow paint, `state.color/foreground` covers text or `currentColor` glyph paint, and
`state.color/surface-foreground` coordinates both; a surface-only binding cannot satisfy Text colour.
Native entries describe delegation rather than a Cadence recipe. Component prose may narrow a form,
never widen it.

### 1.1 Purpose names

Component prose names a motion by the impression it makes, not by the token it resolves to. Five names
are the whole reading vocabulary. A name owns one or more presets; a preset owns exactly one parameter
assignment, that is, one number. The call site names the preset, the prose names the name, and neither
writes a number.

| Purpose name | The impression                                      | Presets, and the token each resolves to                                                                            |
| ------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `snappy`     | something answers at once and stops                 | `feedback.press` (press), `state.indicator`, `layout.compact`, `number.compact`, `data.progress` (snappy)          |
| `responsive` | a size that follows its content                     | `geometry.compact` (sizeCompact), `geometry.panel` (sizePanel), `layout.sidebar` (sizeCompact)                     |
| `smooth`     | something keeps its identity while it changes place | `layout.reflow`, `number.roll`, `handoff.value` (smooth); recipe defaults for `layout.move` and `popup.anchored`   |
| `morph`      | a shape that changes identity                       | `layout.selection` (morph); recipe defaults for `geometry.resize`, `layout.shared` and `state.morph`               |
| `gentle`     | a large surface crossing the frame                  | `presence.sheet` (slow/out), `presence.sheet-exit` (base/in), `scroll.navigate` (page/inOut), the disclosure clock |

Three of the five names are also spring keys and two are not: `responsive` and `gentle` describe a family,
not a single spring. `gentle` is deliberately not a spring at all. The surfaces that need it — a sheet
edge, a page scroll, a disclosure — already have a CSS or primitive clock, and giving them a spring
would open a second writer on a property the engine animates. Naming a 160 ms fade with one of these
words would claim a spring that is not running; a short tween keeps its preset name and writes no purpose
name.

The vocabulary does not add an export, a resolver option, a `Recipe` member or a `spring` key. It is the
sentence a contract uses, and the preset table below is what it resolves to.

## 2. Single parameter source

Authored values and preset definitions live in `registry/cadence/lib/motion.ts`. CSS output and the
Motion/engine adapters derive from that source; there is no second constants file in a component, MDX,
preview, theme CSS or JSON animation database. Component source may select a named binding and supply
measured targets or semantic direction — never a literal duration, easing tuple, scale or physical
constant. Travel amplitude is the exception by design: it belongs to the surface that moves, so an
owner writes its own offset (a Tailwind translate step where CSS drives the transform, a named
constant beside the imperative writer otherwise) instead of reading it from a token.

Bindings stay statically addressable and dependencies explicit: a component selecting a colour preset
must not import a runtime map of the catalogue or load diff, measurement and reel renderers. A static
`bindMotionParameters(preset, form)` selects one exact form; `resolveMotionParameters(binding,
options)` resolves parameters only. Neither is a `Recipe` identifier or an executor, and neither
proves that text diffing, reels, measurement, clamping or cancellation exists.

The CSS compatibility block is generated from the same source. Duration inputs use
`--motion-source-duration-<name>`; the effective clock remains `--motion-duration-<name>`. Other
authored inputs are the single `--ease-out-quint` curve, `--motion-spring-<name>-duration`/`-bounce`,
`--motion-scale-<name>`, `--motion-rotation-half-turn` and `--motion-stagger-<name>`. There is no
`--motion-distance-*`: travel is not a token, so no CSS consumer can be retuned globally. A consumer
override written against an effective duration is already
scaled: preserve it exactly and do not apply the clock twice.

Providers and portals transport the owning scope's inputs through private fallback variables, so a
local class or style override still wins and only an actual provider/portal boundary resets the
aliases. A nested clock override resolves from authored inputs, never from a parent's generated
zero. A missing provider uses one shared document-root snapshot. A scope snapshot does not imply that
every component migrated its part-level bindings.

Computed style is sampled after a client commit or a scope/environment event — class and token style
changes, `data-theme`, `data-color-scheme`, font context/loading, stylesheet
load/unload and viewport resize. Frame writes do not resample tokens. CSS edited only through CSSOM,
or an application theme signal with no DOM event, dispatches `refreshCadenceMotionTokens()`. No
per-frame polling and no global per-glyph scan.

## 3. Default preset catalogue

All times are unit-clock values. `visualDuration` describes spring feel, not an exact
completion deadline. Tokens are owned by [the motion design §2.2](../animation-system.md#22-base-tokens);
the numbers below make the assignments reviewable. Which spring suits a cause follows
[the spring selection rules](../animation-system.md#choosing-a-spring); the table records the result of
those rules rather than a second policy.

| Preset key            | Recipe / execution contract                                            | Parameter assignment and intended scope                                                                                                                                                              | Target forms                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `viewport.reveal`     | `reveal`, explicit registered viewport entrance                        | `duration.base`, `ease.outQuint`; the reveal owner writes its own 12 px rise; optional `stagger.reveal` cycle, bounded by shared policy                                                              | `reveal/viewport`                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `presence.inline`     | `data.transition`, one-shot opacity form                               | `duration.fast` (160 ms), `ease.outQuint`; local newly inserted content, no travel or scale                                                                                                          | `data.transition/opacity`                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `presence.surface`    | `enter.pop`                                                            | `duration.base` (300 ms), `ease.outQuint`; opacity and optional `scale.in` to 1; no automatic child entrances                                                                                        | `enter.pop/surface`, `enter.pop/opacity`                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `presence.popup`      | `popup.anchored`                                                       | `duration.base`, `ease.outQuint`; opacity, optional 4 px travel from the resolved side or `scale.in`, both written by the popup owner; component chooses the property subset                         | `popup.anchored/presence`                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `presence.tooltip`    | `popup.anchored`, starting and ending opacity forms                    | `duration.instant` (100 ms), `ease.outQuint`; opacity on entry/exit, no travel by default; does not change open/close intent delays                                                                  | `popup.anchored/opacity-enter`, `popup.anchored/opacity-exit`                                                                                                                                                                                                                                                                                                                                                                                                                |
| `presence.menu`       | `popup.anchored`                                                       | `duration.fast`, `ease.outQuint`; opacity with optional 4 px travel on the popup surface; no item stagger                                                                                            | `popup.anchored/presence`                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `presence.sheet`      | `popup.anchored` / existing sheet adapter                              | `duration.slow` (320 ms), `ease.outQuint`; edge-directed translation of the surface; distance comes from its own measured extent                                                                     | `popup.anchored/edge`                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `presence.exit`       | `exit.fade` or the documented ending phase of `popup.anchored`         | `duration.fast`, `ease.outQuint`; opacity out, zero inherited entrance delay; a component must identify the actual recipe form                                                                       | `exit.fade/opacity`, `popup.anchored/ending`                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `presence.sheet-exit` | Ending phase of `popup.anchored`; optional `exit.fade` on the backdrop | `duration.base`, `ease.outQuint`; return to the originating edge; backdrop does not own panel geometry                                                                                               | `popup.anchored/edge-exit`, `exit.fade/opacity`                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `state.color`         | Target `state.color`                                                   | `duration.fast`, `ease.outQuint`; explicit background/text/border/fill/stroke and declared scoped shadow feedback, no stagger                                                                        | `state.color/surface`, `state.color/foreground`, `state.color/surface-foreground`                                                                                                                                                                                                                                                                                                                                                                                            |
| `feedback.press`      | `feedback.press`                                                       | Existing `spring.press` (bounce 0), `scale.press`; the component's own surface, never an element that anchors a popup — that one takes `state.color` instead                                         | `feedback.press/scale`                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `state.indicator`     | `state.morph`                                                          | `spring.snappy` (260 ms, bounce 0); component selects opacity, `scale.in`, measured thumb placement or `rotation.halfTurn` explicitly; no arbitrary SVG path morph permission                        | `state.morph/indicator`                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `layout.reflow`       | `layout.move`                                                          | `spring.smooth` (400 ms, bounce 0), physics-defined retargeting; visible stable identities only                                                                                                      | `layout.move/position`                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `layout.compact`      | `layout.move`                                                          | `spring.snappy`, converted for velocity continuity; compact sibling displacement                                                                                                                     | `layout.move/position`                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `layout.sidebar`      | `layout.move`, target size-linked projection form                      | Target `spring.sizeCompact`; the offcanvas transform is derived from the same space-progress owner as `geometry.compact`, not a separately timed spring                                              | `layout.move/size-linked`                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `layout.selection`    | `layout.shared`                                                        | `spring.morph`, physics-defined; one persistent indicator per single active selection scope                                                                                                          | `layout.shared/selection`                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `geometry.content`    | `geometry.resize`                                                      | `spring.morph` (420 ms, bounce 0), physics-defined, clamped; ordinary content-driven size                                                                                                            | `geometry.resize/measured`                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `geometry.compact`    | `geometry.resize`                                                      | Target `spring.sizeCompact`, same continuity/clamping; inline labels, counts and bounded controls                                                                                                    | `geometry.resize/measured`                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `geometry.panel`      | `geometry.resize`                                                      | Target `spring.sizePanel`, same continuity/clamping; bounded popup or panel changes                                                                                                                  | `geometry.resize/measured`                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `text.replace`        | Target `text.change`                                                   | Changed units exit with `duration.instant` / `ease.outQuint`, enter with `duration.fast` / `ease.outQuint`; replacement opacity only, no travel/scale/blur, built-in display bindings use no stagger | `text.change/changed-runs`                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `number.roll`         | Revised `number.roll`                                                  | `spring.smooth`, bounce 0; stable place-value reels, target direction and bounded travel; renderer and continuity adapter pending                                                                    | `number.roll/reels`                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `number.compact`      | Revised `number.roll`                                                  | `spring.snappy`, bounce 0; compact counts; same place-value semantics and continuity as the standard reel                                                                                            | `number.roll/reels`                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `content.switch`      | `data.transition`, local directional content form                      | `duration.base`, `ease.outQuint`; opacity and translation on the owned content paint only, at the caller's own 4 px offset; axis/sign follow semantic activation order and direction                 | `data.transition/directional-content`                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `content.month`       | `data.transition`, calendar month-grid form                            | `duration.base`, `ease.outQuint`; opacity and translation of the actual month grid at the calendar's 8 px offset, with calendar/RTL direction; no per-day entrance                                   | `data.transition/month-grid`                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `data.update`         | `data.transition`, one-shot or documented data-engine form             | `duration.base`, `ease.outQuint` for one-shot/Recharts forms; Embla uses the documented attraction-unit calibration and option precedence, not a CSS ease; never introduces a second geometry writer | `data.transition/opacity`, `data.transition/embla`, `data.transition/recharts`                                                                                                                                                                                                                                                                                                                                                                                               |
| `data.progress`       | `data.transition`, determinate progress form                           | `spring.snappy`, bounce 0; share a bounded monotonic phase with `number.compact`; incompatible retargets show the latest readout immediately, without delaying semantics                             | `data.transition/determinate`                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `status.loop`         | `data.transition`, continuous form                                     | Existing framework `--animate-spin` / `--animate-pulse` theme clock; only while active and visible; never a recipe-clock substitution                                                                | `data.transition/continuous`                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `handoff.value`       | `handoff`                                                              | `spring.smooth`, physics-defined, real visible origin; destination-only fallback when origin is unavailable                                                                                          | `handoff/value`                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `scroll.navigate`     | `scroll.navigate`                                                      | `duration.page` (450 ms), `ease.outQuint`; explicit navigation only, user input cancels                                                                                                              | `scroll.navigate/scroll`                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `engine.native`       | Actual named primitive/native engine, not a new recipe                 | Native direct manipulation or existing engine-owned settling; no Cadence duration overlay; the component contract must identify engine and cancellation path                                         | `native/css-layout`, `native/embla`, `native/recharts`, `native/base-ui-combobox`, `native/cmdk`, `native/base-ui-context-menu`, `native/base-ui-drawer`, `native/base-ui-menu`, `native/base-ui-preview-card`, `native/input`, `native/input-otp`, `native/base-ui-popover`, `native/resizable-panels`, `native/base-ui-scroll-area`, `native/base-ui-select`, `native/base-ui-slider`, `native/table`, `native/textarea`, `native/base-ui-toast`, `native/base-ui-tooltip` |

### 3.1 Selection rules

`enter.pop/opacity` is the exact surface form for a stationary fade, including backdrops; use
`enter.pop/surface` only when the component actually chooses the scale envelope. An inherited binding
uses its owner's preset and property subset. A composition choosing a different preset declares that
as an override at the existing owner, with a reason and cancellation proof; it cannot silently
call a second writer an inherited effect.

Bindings name one actual recipe/form per property. A Base popup's CSS ending phase may remain
`popup.anchored` while a separately animated backdrop uses `exit.fade`; listing both possibilities
here does not authorize declaring both when only one executes. Opacity-only subparts may use a subset
of an existing recipe's properties. New spatial forms or arbitrary path, radius, padding or font-size
motion require a reviewed recipe change.

Text displacement that makes room for a changed run is layout ownership, not travel added by
`text.replace`; a spatial replacement needs its own reviewed preset. `data.update` does not imply
local content travel — use `content.switch` or `content.month` for those bounded directional forms.
Directional paint is separate from the size host, native popup positioner, scroll position and any
selection marker, and a reversal retargets from the currently displayed offset without remounting
semantic content.

For `handoff.value`, a missing or unsafe source before the flight uses the component's ordinary
changed-run replacement. Once a flight is running, losing its mapping, owner, visibility or an
unprovable destination retires it and exposes the already-current destination immediately, without
restarting a destination fade for the same consumed revision.

For `data.progress`, a shared bounded monotonic phase coordinates compatible fill and reel travel.
That phase is animation progress, never an interpolated business percentage: if the fill is at 60
while the committed value moves from 100 to 80, the fill still travels toward 80 while the readout's
semantic trend decreases. When directions cannot safely share the phase, show the latest readout
immediately and retarget the fill independently.

`engine.native` is not a recipe: it names the actual primitive or engine that owns direct manipulation
or settling, and the component contract must identify the engine and its cancellation
path. It cannot exempt authored autonomous movement from cost.

## 4. Resolution order

1. The component contract selects the part, cause, form, preset and property subset.
2. The preset references tokens; theme overrides replace the exposed values.
3. Stagger is clamped to the shared ceiling and the recipe clock settles before any physics conversion.
4. A zero duration cancels every library-authored duration, delay and loop; it never removes semantics.

A focus or invalid state on a colour owner settles its whole declared paint immediately;
colour feedback never postpones that information. A positive-to-positive clock change keeps captured
clocks for tweens but retimes physics controllers.

## 5. Geometry, text and numerical limits

Preset selection never changes natural-content ownership. Observe natural content and size one
separate host per axis, with no render-time reads and no per-frame glyph measurement. Passive
viewport, font or ancestor reflow resolves immediately. Components specify destination-width reflow
versus continuous reflow, and text is never scaled to simulate a size. Clamp rendered geometry to
valid intrinsic, closed and available sizes; closing disclosure height may reach zero. Temporary
clipping belongs to the content viewport, never to focus outlines or portal positioning. An axis that
would hide a required label, a focused control or caret settles immediately instead of cropping.

A compound parent and child either delegate the affected axis to one named owner or resolve
coordinated destinations from natural layout before either writer starts. A parent must not treat
every interpolated child frame as a new content event. Measurement after hidden or zero-size recovery
establishes a baseline; it is not a new entrance.

Text decomposition preserves existing typography, white space and inline flow; a safe run or immediate
rendering is preferable to a new line-break policy. Reels retarget from current presentation without
replaying an update queue: an unchanged place stays still, direction comes from the semantic value
change, and the default presentation is a bounded two-cell reel per changed place travelling at most
one cell. Carry, precision, locale, affix and digit-count changes keep their documented presentation,
and a formatter-only revision settles the numeric lane without inventing growth.

Workload values are adjustable settings, not effect permissions and not budgets. Coalescing retains at
most the latest committed destination per owner and never debounces semantic state. On overflow,
reduce the moving set or show the latest final state; never delay semantic data or grow a backlog.

| Limit                     | Bound                                                                                                    | Overflow behaviour                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Automatic collection work | At most 50 participating collection visuals in one known scope, including still-active earlier revisions | Apply the affected collection presence/layout immediately; preserve all semantic items and native layout |
| Stagger concurrency       | At most 20 elements entering together, and 400 ms total stagger after the shared cap                     | Reduce the moving set or show the group immediately                                                      |
| Changed-text moving set   | At most 64 changed graphemes per owned slot/revision, grouped into safe shaping runs                     | Apply affected text immediately; retained content does not replay                                        |
| General text diff input   | At most 2048 graphemes per compared owned display string                                                 | Show final affected content immediately; large owners work on bounded visible lines                      |
| Middle-diff work          | At most 4096 candidate comparisons after prefix/suffix trimming                                          | Abort the visual diff and commit final affected text                                                     |
| Numeric moving set        | At most 12 changed place-value columns per numeric display                                               | Show the complete final formatted value immediately; never drop significant digits                       |
| Chart data interpolation  | At most 200 participating samples/marks in one chart, including still-active visible series              | Commit final data geometry immediately; do not resample or omit data                                     |
| Pending targets           | One latest committed target per owner                                                                    | Replace the obsolete target; no queue of intermediate text, digits or measurements                       |

Eligibility is decided from known rendered identities or the virtualizer's visible range before any
per-member layout read or retained-copy allocation. Measuring every row and then falling back is not
bounded work. Manual transforms, pagination and virtualisation are not unlimited exemptions: a
composed adapter declares its own bounded visible working set, one placement owner and its own
evidence. Otherwise the affected collection uses immediate native layout.
