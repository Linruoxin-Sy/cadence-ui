# Switch

> Settings that take effect immediately, such as alerts or visibility.

- Registry item: https://cadence.dev/r/switch.json
- Install: `npx shadcn@latest add @cadence/switch`
- Type: registry:ui
- Since: 0.3.0
- Motion recipes: data.transition, state.morph, state.color, geometry.resize

## Installation

**Command**

```install
npx shadcn@latest add @cadence/switch
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: switch](https://cadence.dev/r/switch.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { useId } from "react";
import { Label } from "@/components/cadence/label";
import { Switch } from "@/components/cadence/switch";

export function SwitchSettings() {
  const id = useId();
  return (
    <div className="flex w-full max-w-md items-center justify-between gap-4">
      <div className="grid gap-1">
        <Label htmlFor={id}>Deploy alerts</Label>
        <p id={`${id}-help`} className="text-sm text-muted-foreground">
          A notification for every failed build.
        </p>
      </div>
      <Switch id={id} aria-describedby={`${id}-help`} />
    </div>
  );
}
```

## Sizes

Both `default` and `sm` are fixed here, each initially off and on. Travel is measured from the track and thumb, so either size lands at its own endpoint. Each switch remains independently interactive.

<ComponentExample name="sizes" />

```tsx
"use client";

import { useId } from "react";
import { Label } from "@/components/cadence/label";
import { Switch } from "@/components/cadence/switch";

export function SwitchSizes() {
  const id = useId();
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
      <div className="flex items-center gap-3">
        <Switch id={`${id}-off`} />
        <Label htmlFor={`${id}-off`}>Off</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id={`${id}-on`} defaultChecked />
        <Label htmlFor={`${id}-on`}>On</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id={`${id}-small-off`} size="sm" />
        <Label htmlFor={`${id}-small-off`}>Small</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id={`${id}-small-on`} size="sm" defaultChecked />
        <Label htmlFor={`${id}-small-on`}>Small, on</Label>
      </div>
    </div>
  );
}
```

## Controlled

The caller owns this immediate preference and status. Turn alerts off demonstrates an external update, separate from the other examples. This example keeps state locally; a real application persists the preference and reports save failures.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Label } from "@/components/cadence/label";
import { Switch } from "@/components/cadence/switch";

export function ControlledSwitch() {
  const id = useId();
  const [on, setOn] = useState(false);
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-3">
        <Switch id={id} checked={on} onCheckedChange={setOn} />
        <Label htmlFor={id}>Alerts</Label>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        Alerts {on ? "on" : "off"} in this example
      </p>
      <Button variant="outline" size="sm" onClick={() => setOn(false)}>
        Turn alerts off
      </Button>
    </div>
  );
}
```

## In a settings row

The label names the setting and the description explains its effect. The switch keeps its size while the caller’s row lets the text wrap.

<ComponentExample name="settings" />

```tsx
"use client";

import { useId } from "react";
import { Label } from "@/components/cadence/label";
import { Switch } from "@/components/cadence/switch";

export function SwitchSettings() {
  const id = useId();
  return (
    <div className="flex w-full max-w-md items-center justify-between gap-4">
      <div className="grid gap-1">
        <Label htmlFor={id}>Deploy alerts</Label>
        <p id={`${id}-help`} className="text-sm text-muted-foreground">
          A notification for every failed build.
        </p>
      </div>
      <Switch id={id} aria-describedby={`${id}-help`} />
    </div>
  );
}
```

## Disabled and read-only

Disabled switches retain their state and leave the tab order. Read-only stays focusable but cannot change. The disabled row marker also dims the label; neither state is a substitute for explaining why a setting is unavailable.

<ComponentExample name="disabled" />

```tsx
"use client";

import { useId } from "react";
import { Label } from "@/components/cadence/label";
import { Switch } from "@/components/cadence/switch";

export function DisabledSwitches() {
  const id = useId();
  return (
    <div className="grid gap-4">
      <div className="group flex items-center gap-3" data-disabled="true">
        <Switch id={`${id}-off`} disabled />
        <Label htmlFor={`${id}-off`}>Unavailable, off</Label>
      </div>
      <div className="group flex items-center gap-3" data-disabled="true">
        <Switch id={`${id}-on`} disabled defaultChecked />
        <Label htmlFor={`${id}-on`}>Unavailable, on</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id={`${id}-readonly`} readOnly defaultChecked />
        <Label htmlFor={`${id}-readonly`}>Read-only setting</Label>
      </div>
    </div>
  );
}
```

## When to use

- A setting that takes effect immediately: public/private, alerts on/off, a feature
  flag.
- A row in a settings list, where the label describes the thing and the switch
  describes its state.
- A preference with no submit button. Flipping it saves.

## When not to use

- The change is only applied on submit; use `checkbox`, which is the familiar form
  control for a pending decision.
- One of several options; use `radio-group`.
- A formatting command on a selection; use `toggle`.

## API

| Prop              | Type                        | Default     | Description                                    |
| ----------------- | --------------------------- | ----------- | ---------------------------------------------- |
| `checked`         | `boolean`                   | –           | Controlled state.                              |
| `defaultChecked`  | `boolean`                   | `false`     | Uncontrolled initial state.                    |
| `onCheckedChange` | `(checked, details) => void`| –           | Fired on click and on Space.                   |
| `size`            | `"sm" \| "default"`         | `"default"` | Track and thumb scale.                         |
| `disabled`        | `boolean`                   | `false`     | Ignores interaction and form submission.       |
| `readOnly`        | `boolean`                   | `false`     | Focusable, submitted, not changeable.          |
| `required`        | `boolean`                   | `false`     | Blocks submit until switched on.               |
| `name`, `value`   | `string`                    | –           | Form field identity and submitted value.       |
| `className`       | `string` / state callback                    | –           | Merged last.                                   |

## Motion contract

Authored intensity is **subtle**: The thumb travels only within its measured track, the track and the thumb each own one scoped palette, and an explicit size revision remeasures the endpoint.

The thumb is the protagonist. It travels between two measured endpoints — the
distance is read from the track and the thumb, never written down — while the
track and the thumb each run one state paint transaction. Nothing else in the
control moves.

| Recipe / form | Action |
| ------------- | ------ |
| `data.transition/one-shot` | One opacity entrance on a switch inserted into an already-presented page. A presenting parent (such as an entering field), a hidden or unusable control and an already-visible switch keep native paint, and the thumb never sweeps in. |
| `state.morph/one-shot` | The thumb's own endpoint revision: the measured travel with a non-overshooting indicator spring. The first measurement and a passive font/viewport/caller-layout change paint the endpoint immediately, and a rapid toggle retargets the same thumb host. |
| `state.color/css-transition` | The track's background, border and focus-ring paint on one clock, and the thumb's own fill on its own host. Real DOM focus and a palette we cannot prove settle all of that paint at its target. |
| `geometry.resize/measured` | An explicit `size` change interpolates the measured track box. The thumb endpoint is remeasured from the same change and held to the interval that stays valid through the whole transaction, then painted at the exact measured endpoint. |

The thumb always ends up in the right place: position is state, not decoration.
A zero duration settles the thumb, the track box and every colour before the
next paint. A native form reset stays Base UI's own path: Cadence adds no
callback, revision or replay for it.

## Keyboard interactions

| Keys    | Action                                  |
| ------- | --------------------------------------- |
| `Tab`   | Moves focus to the switch.              |
| `Space` | Toggles the switch, unless `readOnly`.  |
| `Enter` | Toggles with the default Base UI keyboard handling, unless `readOnly`. |

## Accessibility

- Base UI renders `role="switch"` with `aria-checked` and a hidden input, so the
  value is submitted with the form.
- The state is not carried by colour alone: the thumb position, the track colour,
  and `aria-checked` change together.
- Give it a name with `Label htmlFor` or `aria-label`. "On" is a state, not a name.
- A switch that saves immediately should announce the outcome (a `toast` or an
  inline status), because there is no submit step to confirm it.

## Validation and data ownership

| The component does                              | You do                                          |
| ------------------------------------------------ | ----------------------------------------------- |
| Forwards `name`, `value`, `disabled`, `required` | Persisting the setting and handling failures     |
| Forwards supplied `aria-invalid`                   | Deciding whether the switch needs one at all     |
| Renders the on/off state                         | Announcing that the change was saved             |

Invalid semantics do not add a destructive track style; supply a visible error message when needed.
There is no `validate` or `schema` prop. [Field](/components/field) shows how the invalid state
and its message are wired.

## Responsive behavior

The control is fixed-size at every breakpoint; the row around it is what changes.
In a narrow layout, let the label and description wrap above the switch instead of
shrinking the track.

## Performance

One `ResizeObserver` pair per switch measures the track and the thumb, so a font
or layout change does not desynchronise the endpoint; an owned size writer is
excluded from that read. The animation itself is a single `transform`
transition, one scoped colour family on the track and one on the thumb, plus one
measured width/height transaction when the `size` prop changes. No layout read
happens during interaction.

## Notes for AI

- Use `switch` only for immediate settings. If there is a Save button, use
  `checkbox`.
- The track and thumb colours are one scoped state transaction, not decorative
  motion; do not add a second colour writer or animate unrelated properties.
- Keep the label outside the switch. A switch with no label has no accessible name.

---

Full index: https://cadence.dev/llms.txt
