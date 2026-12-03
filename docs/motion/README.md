# Component motion contracts

Every component has an individually authored motion design. The global visual style provides
direction — clear causes, readable content, restrained travel, responsive controls, coherent rhythm —
but it does not prescribe one universal entrance, one duration for every component, or identical
effects on every part. The shared execution contract in
[the motion design](../animation-system.md) remains mandatory: semantics, ownership,
interruption, accessibility, compatibility and cost cannot be weakened by a local design.

## 1. Storage and authority

```text
docs/
  animation-system.md          shared execution contract and visual guidance
  motion/
    README.md                 conventions and complete catalogue index
    presets.md                shared parameter assignments and override rules
    components/
      button.md               Button's part-level choreography
      tabs.md                 Tabs' part-level choreography
      ...                     exactly one file for each registry UI/block id
```

One file per component keeps a review local and compound parts together; do not create one file per
animation phase or per part. Families in the catalogue are navigation aids, never an animation
category with its own allowance.

| Location                      | Authoritative content                                        | Must not claim                               |
| ----------------------------- | ------------------------------------------------------------ | -------------------------------------------- |
| `animation-system.md`         | Shared execution rules, recipe contracts and visual guidance | Every component must look identical          |
| `motion/presets.md`           | Token assignments, preset scope and override precedence      | A preset is a public API or a new recipe     |
| `motion/components/<id>.md`   | Parts, six capabilities, actions, interruption and bounds    | A binding is a new export, prop or data-slot |
| `content/components/<id>.mdx` | Shipped usage and the consumer-facing motion contract        | Internal binding names as public capability  |
| `registry.json` and source    | Implemented declarations, dependencies and payload identity  | A design binding as a registry field         |

Read the component file before changing its animation, and change the shared contract first if a local
design needs a new property, engine or exception. Keep one source per decision: never copy a token
table into a component file, an MDX page or a preview.

## 2. Required structure of each component file

Each file names actual exported parts or internal visual regions of those parts. An internal
`<id>.<part>.<phase>` binding is a design identifier, not an exported component, prop or data-slot.
The current source and manifest establish the public surface.

1. **Intent and scope:** the component's characteristic motion and the parts it owns.
2. **Capability ownership:** all six baseline capabilities assessed individually, with cause,
   responsible part and relationship. Split a row when different parts differ.
3. **Choreography:** per action, its trigger/owner, the behaviour at the authored timing and a binding
   to a named preset and recipe/form. An action with three or more tracks also gets a row in the
   `## Timeline` section that follows (§2.3).
4. **Interruption and lifecycle:** rapid revisions, reversal and reopen, close/unmount, direct input,
   a zero clock and token changes, and the engine's cancellation responsibility.
5. **Geometry and performance:** animated axes, measured natural content, constraints, text reflow
   policy, clipping scope and bounded work specific to the component.
6. **Acceptance scenarios:** the behaviour to prove, including the interruption and immediate-fallback
   paths that can actually fail.

### 2.1 Contract references

The first section after the intro holds one fenced `json motion-contract` block:

```json motion-contract
{
  "schema": 1,
  "target": "motion",
  "parts": { "root": ["button#Button"], "label": ["button#Button"] },
  "regions": { "label": ["button-text", "button-number"] },
  "axes": { "root": ["width", "height"] }
}
```

`parts` maps a binding segment to real `component-id#Export` anchors. `regions` claims the literal
`data-slot` hosts a part occupies; `axes` claims the physical dimensions it measures. All three are
claims about the component, so they must match the source. `target` names this motion design.

### 2.2 Review connections, not presence

Every default capability must resolve to an action row and binding; an inherited or composed
capability names its actual owner and the reference contract without claiming a second local
implementation. Conversely, every action needs a semantic cause, permitted properties, a
preset/recipe form and a named immediate fallback where the target cannot be proved.

A binding anchor must cover every public part named in its action, including internal regions hosted
by that part. A prose mention alone does not connect an omitted label, badge, submenu or backdrop to
its controller. Grouped colour bindings name distinct regions or one shared controller. Inherited
bindings keep the dependency's exact preset and form unless the local contract declares an override at
that same owner.

Optional geometry needs a concrete immediate fallback; "animate if possible" without a rule is not a
complete design. A binding with multiple possible forms selects the one actually designed for that
part. An opacity-only `presence.surface` action never implies scale.

The six rows are Appearance, Size, Surface colour, Text colour, Changed text and Changed numbers. An
action such as indicator movement, chart interpolation or a direct gesture adds rows to the
choreography table; it does not substitute for evaluating the six.

| Relationship   | Meaning                                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------------------- |
| Default        | An applicable ordinary API/content change receives the effect without extra animation wiring                  |
| Inherited      | A named parent, part or dependency already coordinates the same event; this part supplies no duplicate writer |
| Composed       | Caller-authored rich content or an explicit additional effect uses a documented helper; identify the boundary |
| Not applicable | This part lacks that semantic event, or animating it would violate native operation; state why                |

Do not turn every built-in label into composed behaviour. Known owned plain strings and supported
direct numeric display values use the shared helpers by default. Mixed JSX, rich content, links,
render callbacks and external labels keep their structure and opt into explicit composition.
Numeric-looking strings, dates, code, identifiers and OTP characters are not counters.

## 2.3 Timeline

A choreography row names who owns a property and which preset drives it. It does not say when. Where an
action has three or more tracks, the contract carries a `## Timeline` section immediately after
Choreography, and that section is the only place in the file where a structural number may appear. It is
a separate section rather than a second table inside Choreography, because the checker requires exactly
one action table there and because the ordering question deserves its own reading.

| Column      | Content                                                                         |
| ----------- | ------------------------------------------------------------------------------- |
| `start`     | offset from the action's clock in ms; `0` unless deliberately staggered         |
| `track`     | `lead`, `support`, `engine` or `loop`                                           |
| `target`    | `element.property`, using the part names from the contract block                |
| `from → to` | endpoints; a share of the element's own size for travel, never a guessed px sum |
| `preset`    | `name → preset` for a spring track, `— → preset` for a tween track              |
| `interrupt` | `reverse`, `retarget`, `settle`, `restart` or `ignore`                          |

A track is one preset assignment, not one property: a preset that has an exit and an entry phase is still
one track. An action with one or two tracks is fully described by its choreography row. From three tracks
upward the action carries a table, because only then can the row no longer say which track finishes first.

The row kind is read from how `start` is written, because the columns cannot mean the same thing for
every engine. A table that pretends a spring has an end time is worse than prose, because it looks
checkable.

- **tween** — `0–160`: a real interval; a duration token owns both ends.
- **spring** — a bare offset, `0`: no end follows, because `visualDuration` is a feel rather than a
  deadline. The missing end is the signal, not an omission.
- **engine** — `native`: the primitive owns the clock. The row declares the overlap and the exemption; it
  does not author them.
- **loop** — `period 1.2s`, only while visible and active.

Four rules govern the table.

- **Numbers have an owner.** A number is either a token reference, written as its preset name and never
  expanded, or a structural number: a phase offset, a travel amplitude, a `transform-origin`. A bare
  token value (`220`, `0.4`, a `cubic-bezier`) in a component file is a defect, not a detail.
- **One lead per action.** Exactly one `lead` track. Every `support` track starts at an offset the lead
  can justify and finishes inside the lead's window, or the row states why it cannot.
- **Exit is shorter than entry.** The exit budget of a cause is strictly smaller than its entry budget.
  The only exemption is a primitive clock that cannot be split, and the row must say `engine: symmetric`
  and argue it.
- **The column is not the contract.** `interrupt` names which reversal behaviour applies; the detailed
  path, the owner and the measured axis stay in the sections below. A timeline adds time and never
  restates them.

## 3. Common execution obligations

These apply to every contract; a local file may add stricter rules, never weaker ones.

- **One writer per property.** CSS, Motion and an engine never write the same property on one node.
  A size has one owner per axis; placement, scroll and hit geometry stay with the primitive.
- **One clock at the writer.** A contract names what its own parts do at the authored timing,
  including token changes and a zero clock. A zero duration removes duration and delay, not semantics.
- **Cancellation is owned.** Each action names what cancels it: pointer release, lost capture, blur,
  disabled state, a new revision, parent close, unmount. Completion callbacks from a retired owner
  must not detach, cancel or overwrite the current one.
- **Latest committed state wins.** Rapid revisions coalesce; stale end events do not restore an old
  value, and a re-entry reverses from the current visual state.
- **Direct input is immediate.** Native editing, selection, IME and drag capture are never delayed or
  re-routed through an animation queue.
- **State is readable throughout.** Focus, invalid, disabled, error and success remain visible and
  accessible during every entrance, exit and transition. A retained exit may not expose an obsolete
  name or action.
- **Geometry is measured and clamped.** Measure natural content after commitment, clamp to available
  space, and release temporary constraints instead of keeping a stale numeric width.
- **Work is bounded.** Text diffs, moving glyphs, reels, observers and group stagger have limits;
  oversized or unsupported input takes the immediate native path.
- **Fallbacks are explicit.** A missing origin, unsupported shaping, RTL or high-DPR reel, unknown
  measurement or unavailable engine resolves to a named immediate presentation, never a half-run
  animation.
- **Existing engines stay owners.** Base UI, Embla, Recharts, DayPicker and native CSS keep their
  lifecycle and geometry; the contract names the adapter and the cancellation path instead of adding
  a competing writer.

## 4. Parameter review

A contract may select a reviewed preset and supply measured targets or semantic direction. It may not
supply new literal durations, easing tuples, scales or physical constants, and it may narrow a
preset's optional properties but never widen them. Travel amplitude is not a token: the contract states
how far its surface moves and the surface writes that offset itself. Rhythm may differ between
components; ownership, interruption, readability and native behaviour may not. The preset catalogue
owns the values and the override order.

## 5. Catalogue

| Family                        | Individual contracts                                                                                                                                                                                                                                                                                     |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public motion primitives      | [Animated Text](components/animated-text.md), [Animated Number](components/animated-number.md), [Reveal](components/reveal.md), [Reveal Group](components/reveal-group.md)                                                                                                                               |
| Actions and groups            | [Button](components/button.md), [Button Group](components/button-group.md), [Toggle](components/toggle.md), [Toggle Group](components/toggle-group.md)                                                                                                                                                   |
| Inline structure              | [Badge](components/badge.md), [Kbd](components/kbd.md), [Label](components/label.md), [Separator](components/separator.md)                                                                                                                                                                               |
| Editing and fields            | [Input](components/input.md), [Textarea](components/textarea.md), [Input OTP](components/input-otp.md), [Input Group](components/input-group.md), [Field](components/field.md)                                                                                                                           |
| Surfaces and identity         | [Card](components/card.md), [Aspect Ratio](components/aspect-ratio.md), [Avatar](components/avatar.md), [Item](components/item.md), [Empty](components/empty.md), [Alert](components/alert.md)                                                                                                           |
| Selection and progress        | [Checkbox](components/checkbox.md), [Radio Group](components/radio-group.md), [Switch](components/switch.md), [Slider](components/slider.md), [Progress](components/progress.md)                                                                                                                         |
| Ongoing feedback              | [Skeleton](components/skeleton.md), [Spinner](components/spinner.md)                                                                                                                                                                                                                                     |
| Overlays                      | [Dialog](components/dialog.md), [Alert Dialog](components/alert-dialog.md), [Popover](components/popover.md), [Tooltip](components/tooltip.md), [Hover Card](components/hover-card.md), [Sheet](components/sheet.md), [Drawer](components/drawer.md), [Toast](components/toast.md)                       |
| Menus and search              | [Select](components/select.md), [Combobox](components/combobox.md), [Dropdown Menu](components/dropdown-menu.md), [Context Menu](components/context-menu.md), [Menubar](components/menubar.md), [Command](components/command.md)                                                                         |
| Disclosure and navigation     | [Accordion](components/accordion.md), [Collapsible](components/collapsible.md), [Tabs](components/tabs.md), [Navigation Menu](components/navigation-menu.md), [Sidebar](components/sidebar.md), [Toc](components/toc.md), [Breadcrumb](components/breadcrumb.md), [Pagination](components/pagination.md) |
| Data and dates                | [Table](components/table.md), [Data Table](components/data-table.md), [Calendar](components/calendar.md), [Date Picker](components/date-picker.md), [Chart](components/chart.md)                                                                                                                         |
| Viewports and manipulation    | [Carousel](components/carousel.md), [Scroll Area](components/scroll-area.md), [Resizable](components/resizable.md)                                                                                                                                                                                       |
| Files, conversations and code | [Attachment](components/attachment.md), [Bubble](components/bubble.md), [Code Block](components/code-block.md)                                                                                                                                                                                           |

## 6. Maintenance

Read the component file before changing its animation. Update the shared contract first when a rule
changes, then the component, then source, registry metadata, public MDX and previews together. A new
catalogue component needs its own file and index entry before its motion is implemented; a new
exported part is assessed inside its component file.

Do not rename a file independently of its registry id. Temporary review reports belong in `.cache/`,
not in this directory. `scripts/motion-targets.mjs` checks the references described above: it walks
every contract, resolves each binding to a real part and an allowed preset form, and reports the
contracts that no longer join.
