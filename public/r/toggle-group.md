# Toggle Group

> Text alignment, view density, and other mode sets.

- Registry item: https://cadence.dev/r/toggle-group.json
- Install: `npx shadcn@latest add @cadence/toggle-group`
- Type: registry:ui
- Since: 0.3.0
- Motion recipes: data.transition, layout.shared, state.morph, feedback.press, geometry.resize, layout.move, state.color, text.change

## Installation

**Command**

```install
npx shadcn@latest add @cadence/toggle-group
```

Installing the group also installs `toggle`, because the items share its variant
classes.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: toggle-group](https://cadence.dev/r/toggle-group.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function Alignment() {
  return (
    <ToggleGroup variant="outline" defaultValue={["left"]} aria-label="Text alignment">
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRight />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
```

## Visual variants

Default, outline and segmented are fixed, independent single-selection groups. Each starts on Week; clicking its selected item clears it.

<ComponentExample name="variants" />

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function GroupVariants() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {(["default", "outline", "segmented"] as const).map((variant) => (
        <ToggleGroup key={variant} variant={variant} defaultValue={["week"]} aria-label={`${variant} range`}>
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  );
}
```

## Multiple

Multiple permits independent marks. Adjacent pressed fills join at zero spacing. Pressing Bold off does not change Italic.

<ComponentExample name="multiple" />

```tsx
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function MultipleGroup() {
  return (
    <ToggleGroup multiple defaultValue={["bold"]} aria-label="Text style">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
```

## Segmented with a required selection

The caller ignores empty arrays to require one selection. The pill style alone does not require a value or select a newly focused item.

<ComponentExample name="segmented" />

```tsx
"use client";

import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function SegmentedGroup() {
  const [range, setRange] = useState(["week"]);
  return (
    <ToggleGroup
      variant="segmented"
      value={range}
      onValueChange={(next) => {
        if (next.length) setRange(next);
      }}
      aria-label="Time range"
    >
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  );
}
```

## Spacing

Zero spacing joins adjacent pressed fills; one spacing step separates them. Both groups retain independent multiple selection and an outer strip.

<ComponentExample name="spacing" />

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function GroupSpacing() {
  return (
    <div className="flex flex-wrap gap-4">
      {[0, 1].map((spacing) => (
        <ToggleGroup
          key={spacing}
          variant="outline"
          multiple
          spacing={spacing}
          defaultValue={["bold", "italic"]}
          aria-label={`Spacing ${spacing}`}
        >
          <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
          <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
          <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  );
}
```

## Vertical

A fixed vertical group lays out items in a column and uses Up/Down for roving focus. Focus alone does not change selection.

<ComponentExample name="vertical" />

```tsx
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function VerticalGroup() {
  return (
    <ToggleGroup orientation="vertical" variant="outline" defaultValue={["left"]} aria-label="Vertical alignment">
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
```

## Sizes

Small, default and large items are 32, 36 and 40px tall. These three horizontal groups use their own fixed size, inherited by each item.

<ComponentExample name="sizes" />

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function GroupSizes() {
  return (
    <div className="flex flex-wrap gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <ToggleGroup key={size} size={size} variant="outline" defaultValue={["day"]} aria-label={`${size} size`}>
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  );
}
```

## Controlled

The value is always an array, including for a single-selection group. The external alignment button changes only this caller-owned value; choosing the selected item can clear it.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function ControlledGroup() {
  const [value, setValue] = useState(["center"]);
  return (
    <div className="grid justify-items-start gap-3">
      <ToggleGroup value={value} onValueChange={setValue} aria-label="Controlled alignment">
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>
      <p role="status" className="text-sm text-muted-foreground">
        Selection: {value[0] ?? "none"}
      </p>
      <Button variant="outline" size="sm" onClick={() => setValue(["left"])}>
        Align left externally
      </Button>
    </div>
  );
}
```

## Disabled

The first group skips a disabled middle item when moving focus and uses loopFocus={false} to stop at either end. The default is to wrap focus. The second disables the whole group and retains its selected Day.

<ComponentExample name="disabled" />

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function DisabledGroups() {
  return (
    <div className="flex flex-wrap gap-4">
      <ToggleGroup defaultValue={["day"]} loopFocus={false} aria-label="Disabled item" variant="outline">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week" disabled>
          Week
        </ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup disabled defaultValue={["day"]} aria-label="Disabled group" variant="outline">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
```

## Changing content

Change a label, size or item order independently, or use Change together to revise
selection and layout in one commit. Clear removes the plate; restoration starts
at the current item. Multiple selection keeps local decorations attached to their
own items. Numeric-looking option labels remain identities. An explicitly composed
[Animated Number](/components/animated-number) owns the Items quantity.

<ComponentExample name="changing-content" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/cadence/toggle-group";

export function ChangingRange() {
  const [long, setLong] = useState(false);
  const [value, setValue] = useState(["week"]);
  return (
    <div className="grid justify-items-start gap-3">
      <ToggleGroup
        variant="segmented"
        value={value}
        onValueChange={setValue}
        aria-label="Changing range"
        style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}
      >
        <ToggleGroupItem value="day">{long ? "Day overview" : "Day"}</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
      <Button variant="outline" onClick={() => setLong(!long)}>Change label</Button>
    </div>
  );
}
```

This example also uses Button and Animated Number. Install them for the full live
composition; their motion remains separately owned:

```install
npx shadcn@latest add @cadence/button @cadence/animated-number
```

## When to use

- A small set of modes that belong to one control: text alignment, view density,
  a time range.
- A formatting toolbar where several marks can be active at once
  (`multiple`).
- Icon toolbars with a shared tinted fill (`default` or `outline`), or short text
  choices on a pill-shaped track (`segmented`).

## When not to use

- Exactly one option with a text label and a longer list; use `radio-group`, which
  exposes radio semantics rather than a row of toggle buttons.
- A single independent on/off command; use `toggle`.
- Navigation between pages; use `tabs`, which owns `role="tablist"`.

## API

### `ToggleGroup`

| Prop            | Type                                        | Default        | Description                              |
| --------------- | ------------------------------------------- | -------------- | ---------------------------------------- |
| `value`         | `readonly string[]`                         | –              | Controlled pressed values.               |
| `defaultValue`  | `readonly string[]`                         | `[]`           | Uncontrolled initial values.             |
| `onValueChange` | `(value: string[], details) => void`        | –              | Fired when any item changes.             |
| `disabled`      | `boolean` | `false` | Disables every item. |
| `loopFocus`     | `boolean` | `true` | Wrap arrow focus at either end. |
| `multiple`      | `boolean`                                   | `false`        | Allow more than one pressed item.        |
| `spacing`       | `number`                                    | `0`            | Gap in Tailwind spacing steps.           |
| `orientation`   | `"horizontal" \| "vertical"`                | `"horizontal"` | Axis, also drives arrow keys.            |
| `variant`       | `"default" \| "outline" \| "segmented"`     | `"default"`    | Shared strip, bordered strip, or pill track. |
| `size`          | `"sm" \| "default" \| "lg"`                 | `"default"`    | Inherited by every item.                 |

### `ToggleGroupItem`

| Prop        | Type     | Default | Description                          |
| ----------- | -------- | ------- | ------------------------------------ |
| `value`     | `string` | –       | Required. Identifies the item.       |
| `disabled`  | `boolean`| `false` | Keeps it visible but unpressable.    |
| `className` | `string` / state callback | –       | Merged last.                         |

Native React animation/drag events, cancellation and React 19 callback/object
refs stay on the original target. Both Base UI `render` forms receive their native
props and state. Rich JSX and custom item renders keep their content structure
and omit automatic press/text enhancement when safe separation is unavailable.

## Motion contract

Authored intensity is **medium**: One group entrance and measured strip coordinate shared or local selection, retained item reflow, primitive changed runs and independent press feedback.

| Phase | Properties | Token | Interruptible |
| ----- | ---------- | ----- | ------------- |
| insertion | root opacity, no item stagger | `data.transition/one-shot` | yes |
| single selection | one plate transform in group-content coordinates | `layout.shared/selection` | yes |
| multiple selection | local indicator opacity and scale | `state.morph/one-shot` | yes |
| press / release | safe inner content scale | `feedback.press/one-shot` | yes |
| label, set or size revision | measured strip dimensions | `geometry.resize/measured` | yes |
| retained item reflow | item translation, coupled to selection plate | `layout.move/one-shot` | yes |
| state / variant | scoped track, item foreground, indicator surface and border/shadow paint | `state.color/css-transition` | yes |
| primitive label revision | changed-run opacity, retained native Text node | `text.change/changed-runs` | yes |

First placement and restoration after an empty selection are immediate. A
controlled request never moves the plate before the value is accepted. Single
and multiple decorations belong to this group instance, so equal item values in
another group cannot share a plate or press origin. Multi-select has no travelling
shared plate and single-select has no second selected fill under it.

The group lays exact labels out at their final widths, then projects safe retained
positions and strip extent from one snapshot. A fixed selection follows that same
projection. A safe simultaneous selection/reflow composes the selection clock and strip
projection once in the same plate writer. An unsafe custom adapter, missing source,
focused or held layout settles the affected geometry together; independent press/text/colour owners
remain eligible on their own clock. Growth never introduces truncation. Passive
font/viewport changes settle immediately. Caller scrolling is preserved.

The actual rendered plate/track/foreground palette is checked across the affected
labels. Unknown or unreadable combinations place the plate and known affected paint
immediately. Focus feedback is immediate. Rich children remain composed and only an
explicit quantitative child rolls digits; an ordinary numeric option label uses
text replacement. Native editing, copying and selection take precedence over paint.

A zero clock cancels existing spatial writers but retains a held `scale.press`
pose until release. Disabling, blur or a changed native action clears local feedback
without changing selection.
SSR and no-JS show the current selected decoration and exact text; hydration does
not replay an entrance. Later insertion has one root opacity owner, with parent
appearance taking precedence.

## Keyboard interactions

| Keys               | Action                                        |
| ------------------ | --------------------------------------------- |
| `Tab`              | Enters the group at the last pressed item.    |
| `Arrow Right/Down` | Moves focus to the next item.                 |
| `Arrow Left/Up`    | Moves focus to the previous item.             |
| `Space` / `Enter`  | Presses the focused item.                     |

With `loopFocus` (default) the arrows wrap around at the ends.

## Accessibility

- The group renders `role="group"`; each item is a `<button>` with `aria-pressed`.
- Name the group with `aria-label` or `aria-labelledby` — a row of icon buttons
  with no group name is announced as unrelated buttons.
- Icon-only items need their own `aria-label`; the group name does not describe
  them.
- Do not use a toggle group where `role="tablist"` is correct; tabs imply a panel
  that is shown, a toggle group implies state.
- Selection fills are decorative (`aria-hidden`) and never receive focus.

## Validation and data ownership

| The component does                              | You do                                    |
| ----------------------------------------------- | ----------------------------------------- |
| Forwards `disabled` and the pressed values      | Deciding whether a selection is required  |
| Renders the visual pressed state                | Persisting the choice                     |
| Exposes `aria-invalid` styling on items         | Validation and error text                 |

[Field](/components/field) shows how the invalid state and its message are wired.

## Responsive behavior

Horizontal groups do not wrap; with more than about five items on a narrow screen,
switch to `orientation="vertical"` or replace the group with a `select`.

## Performance

One bounded registration set and natural measurement strip per group; one
shared selection projection or item-local indicator controls. Geometry is read
only after commit, with one ResizeObserver for the group/selected target and
bounded environment invalidation. Changed-text paint uses the shared finite-work
transaction, preserving one current accessible/copyable value. Rich or unsupported
layouts retain native exact content. No timers, per-glyph observers or render-time
layout reads.

## Notes for AI

- `value` is always an array, with or without `multiple`.
- Use `variant="segmented"` for a pill-shaped control; no separate component is needed.
- Use `multiple` for independent pressed fills; `spacing={0}` joins neighbors.
- To require a selection, control the value and ignore empty change requests.
- For "one of N" with text labels, prefer `radio-group`; for panels, `tabs`.

---

Full index: https://cadence.dev/llms.txt
