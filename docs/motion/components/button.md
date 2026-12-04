# Button motion contract

Button gives immediate press feedback while keeping its label and hit target stable through content changes. It adds no loading, success or request state. Inherit the [shared contract](../README.md) and [preset catalogue](../presets.md); bindings below are internal design names, not public APIs or recipe IDs.

## Contract references

```json motion-contract
{
  "schema": 1,
  "target": "motion",
  "regions": {
    "root": ["button"],
    "feedback": ["button-feedback"],
    "label": ["button-text", "button-number"],
    "rich": ["button"]
  },
  "axes": { "root": ["width", "height"] },
  "parts": {
    "root": ["button#Button"],
    "feedback": ["button#Button"],
    "label": ["button#Button"],
    "rich": ["button#Button"]
  }
}
```

## Capability ownership

| Capability      | Coverage and owner                                                                                                                                                                         | References                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| Appearance      | default: button root for independent dynamic insertion; inherited when a parent consumes the same entrance cause.                                                                          | default: `button.root.enter`, `button.root.exit`   |
| Size            | default: button root owns intrinsic label/icon-driven width and explicit size-variant dimensions; externally constrained axes and passive reflow follow the parent.                        | default: `button.root.resize`                      |
| Surface colour  | default: button background, border and scoped shadow respond to variant, hover, press, focus and disabled state.                                                                           | default: `button.root.colour`                      |
| Text colour     | default: button foreground; inherited by text and currentColor icons unless explicitly overridden.                                                                                         | default: `button.root.colour`                      |
| Changed text    | default: direct plain-text label retains unchanged graphemes; composed for rich children without a known display slot.                                                                     | default: `button.label.replace`; composed: `@rich` |
| Changed numbers | default: a supported direct numeric child is the quantity signal and uses compact reels without changing its existing output; identifier strings remain text and rich content is composed. | default: `button.label.roll`; composed: `@rich`    |

## Choreography

The presence.exit bindings below select the exit.fade recipe, not a popup ending phase.

Press compresses the surface itself: the root is the motion element, so paint, border and label scale
together to `scale.press` and settle back. A label that shrank on its own read as text moving rather than
as the button being pressed, so the press layer is the button.

Two elements opt out. A button carrying `aria-haspopup` is the anchor a positioner measures, so compressing
it would move that geometry; it keeps colour feedback. A caller `render` owns its own element and keeps
colour feedback for the same reason. Both are read from the element itself, so a trigger that renders
`Button` inherits the first without a second prop.

| Trigger / owner                                                  | Action                                                                                                                                      | Binding → preset → recipe/form                                                                                                                                                                             |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dynamic insertion / button                                       | Opacity entry; parent-owned removal retains a fade.                                                                                         | `button.root.enter` → `presence.inline` → `data.transition/opacity`; `button.root.exit` → `presence.exit` → `exit.fade/opacity`                                                                            |
| Native press and release / internal feedback visual              | scale.press toward the active state, then settle; native root hit geometry and semantics remain immediate.                                  | `button.feedback.press` → `feedback.press` → `feedback.press/scale`                                                                                                                                        |
| State change / button                                            | All declared paint is immediate while the root has DOM focus-within or invalid state; other eligible surface/foreground changes transition. | `button.root.colour` → `state.color` → `state.color/surface-foreground`                                                                                                                                    |
| Label or quantity revision / label region                        | Changed graphemes replace with stagger:none; quantities roll by semantic direction; root width retargets concurrently.                      | `button.label.replace` → `text.replace` → `text.change/changed-runs`; `button.label.roll` → `number.compact` → `number.roll/reels`; `button.root.resize` → `geometry.compact` → `geometry.resize/measured` |
| Explicit size variant or icon-slot occupancy change / root shell | Final typography/spacing commits once; interpolate only owned bounded dimensions.                                                           | `button.root.resize` → `geometry.compact` → `geometry.resize/measured`                                                                                                                                     |

## Interruption and lifecycle

Pointer cancellation, lost capture, blur and disabled changes release the press owner. Repeated label revisions target the newest content without queuing earlier words. Removal requires a surviving parent presence owner; reintroduction reverses from the current visual state. A zero duration cancels scale, reels, width, colour and presence work and clears delayed callbacks. An anchored trigger keeps its positioning geometry stable.

A retained exit is decorative and cannot activate or expose an obsolete name. A caller key or native target revision cancels any obsolete label/press transaction even if the visible label matches; Button does not infer business identity from callback internals. Parent close cancels local text/size work; its completion cannot restart press or restore a removed label.

A newly created inline ref or click/render callback on the same retained button is not a new action
identity. Preserve its accepted held/released state and current eligible motion while handing off
external ref registration. Actual host/key replacement revokes old writes; it must not be simulated
by clearing every animation whenever a caller function changes.

## Geometry and performance

Measure intrinsic inline size after commitment, clamp it to available space, and never stretch the label with root scale-based layout correction. Preserve the existing single-line label policy; changes resolve final truncation before interpolating the host width, rather than rewrapping during travel. Fixed-width buttons skip width measurement. Keep keyboard focus and pointer hit testing available throughout. A composed Spinner owns its rotation; Button does not rotate or replay unchanged label characters.

One natural-content measurement supplies both width and any explicit height destination. If an intermediate shell would additionally hide the final visible label, icon or focus affordance, commit that axis immediately rather than introduce temporary truncation. Parent layout consumes this final destination once, never the changing shell bounds. Bound work to one owned label transaction and one direct quantity group; unsafe shaping or shared work-limit overflow applies affected content immediately. A numeric string is not parsed; numbers inside mixed quantity/affix JSX stay native.

A custom `render` must preserve the native ref/event target, direct-child icon selectors and existing layout. Press decoration requires a safe internal visual layer separate from hit/focus/anchor geometry; if none exists, use the declared colour feedback and omit press scale rather than inserting incompatible wrappers. The same rule applies to icon-only buttons and composed triggers. With a zero duration, an accepted held press reaches `scale.press` immediately and release reaches rest immediately. Entrance completion restores current disabled/caller opacity, not a hard-coded fully opaque button.

A completed exit stays transparent while a surviving parent waits for other retained descendants;
zero-clock removal keeps the same semantic target. A new caller opacity owner revokes that envelope.

Evaluate press-layer ownership across `scale`, `translate` and the `transform` list together. Native
anchor placement or a caller transform does not become unowned merely because press uses another
CSS property. Use a verified independent visual layer or the existing colour-only fallback; release
only the press channel on cancellation. This requirement does not disable default feedback for ordinary
layout classes that establish no transform conflict.

## Acceptance scenarios

Press a caller-rendered anchored button using CSS individual transforms and interrupt
with a clock change or node replacement. Hit/focus/anchor geometry and caller transform targets remain
intact, with no doubled scale, stale restored transform or new containing block around caller content.

Rerender during entry, press and a label revision with a fresh inline ref and callback
but the same node/semantic target. Ref cleanup/attachment stays balanced and motion continues without
a restart or forced terminal frame. Then actually replace the host/key and deliver old cleanup and
completion callbacks; they cannot detach, cancel or overwrite the new owner.

Exercise pointer and keyboard press cancellation; repeated Save/Saving/Saved label changes; a quantity crossing a digit boundary; icon-only and constrained-width buttons; rich children; parent insertion without double entrance; a live scope change and a zero clock during press and resize.

Replace an action while its DOM node is retained, change size during press, and grow a localized label inside a narrow clipped parent; no stale activation/name or transient unreadable label is permitted.

Use a custom anchor render with direct SVG children, set a zero clock while holding a press, and disable during entry; refs/selectors, native activation, correct static scale and disabled opacity survive. Focus or mark the root invalid during a colour transition: all its declared paint settles immediately, not only the focus ring.
