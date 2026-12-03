# Progress

> Uploads, imports, and other work with a measurable end.

- Registry item: https://cadence.dev/r/progress.json
- Install: `npx shadcn@latest add @cadence/progress`
- Type: registry:ui
- Since: 0.3.0
- Motion recipes: data.transition, data.transition, state.color, geometry.resize, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/progress
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: progress](https://cadence.dev/r/progress.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Progress } from "@/components/cadence/progress";

export function Upload() {
  return <Progress value={40} aria-label="Uploading assets" />;
}
```

`value` is required and may be `null` for indeterminate work. `Progress` renders
its own track and indicator; `ProgressLabel` and `ProgressValue` go inside it as
children.

## Labelled, with the number

ProgressLabel supplies the accessible name and ProgressValue formats the same value as a percentage. The label and number remain readable above the default track. Pass format or locale to the root to configure number formatting.

<ComponentExample name="labelled" />

```tsx
import { Progress, ProgressLabel, ProgressValue } from "@/components/cadence/progress";

export function LabelledProgress() {
  return (
    <Progress value={62} className="max-w-sm">
      <div className="flex w-full items-center justify-between">
        <ProgressLabel>Uploading assets</ProgressLabel>
        <ProgressValue />
      </div>
    </Progress>
  );
}
```

## Indeterminate

A null value omits aria-valuenow and pulses the full track using opacity. The pulse follows the theme animation token rather than a recipe clock.

<ComponentExample name="indeterminate" />

```tsx
import { Progress, ProgressLabel } from "@/components/cadence/progress";

export function IndeterminateProgress() {
  return (
    <Progress value={null} aria-label="Preparing preview" className="max-w-sm">
      <ProgressLabel>Preparing preview</ProgressLabel>
    </Progress>
  );
}
```

## Complete

A fixed completed task shows 100% and a separate status message. The caller supplies the completion announcement; a filled progressbar alone is not a live notification.

<ComponentExample name="complete" />

```tsx
import { Progress, ProgressLabel, ProgressValue } from "@/components/cadence/progress";

export function CompleteProgress() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Progress value={100}>
        <div className="flex w-full items-center justify-between">
          <ProgressLabel>Upload complete</ProgressLabel>
          <ProgressValue />
        </div>
      </Progress>
      <p role="status" className="text-sm text-muted-foreground">
        All files uploaded.
      </p>
    </div>
  );
}
```

## Custom range

Three completed steps in a five-step range render a 60% fill. The caller provides a more specific accessible value text without changing the numeric fraction.

<ComponentExample name="range" />

```tsx
"use client";

import { Progress, ProgressValue } from "@/components/cadence/progress";

export function CustomProgressRange() {
  return (
    <Progress
      value={3}
      min={0}
      max={5}
      aria-label="Build steps"
      getAriaValueText={() => "Step 3 of 5"}
      className="max-w-sm"
    >
      <ProgressValue />
    </Progress>
  );
}
```

## Composed track

A custom track is added alongside the default track, matching the root composition. Both indicators read the same fraction. This example compares a six-pixel custom track with the default eight-pixel track; it does not replace the default.

<ComponentExample name="composed" />

```tsx
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/cadence/progress";

export function ComposedProgress() {
  return (
    <Progress value={72} aria-label="Storage" className="max-w-sm">
      <ProgressTrack className="h-1.5 bg-muted">
        <ProgressIndicator className="bg-foreground" />
      </ProgressTrack>
    </Progress>
  );
}
```

## Caller-owned progress

The slider represents external upload reports; Complete upload supplies a final value. The caller owns updates and completion text. No timer invents progress, and none of these updates changes another example.

<ComponentExample name="caller-progress" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Progress, ProgressLabel, ProgressValue } from "@/components/cadence/progress";

export function CallerProgress() {
  const id = useId();
  const [value, setValue] = useState(62);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <label htmlFor={id} className="grid gap-2 text-sm">
        Upload progress
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
        />
      </label>
      <Progress value={value} aria-label="Uploading assets">
        <div className="flex w-full items-center justify-between">
          <ProgressLabel>Uploading assets</ProgressLabel>
          <ProgressValue />
        </div>
      </Progress>
      <p role="status" className="text-sm text-muted-foreground">
        {value === 100 ? "Upload complete" : `Uploaded ${value}%`}
      </p>
      <Button variant="outline" size="sm" onClick={() => setValue(100)}>
        Complete upload
      </Button>
    </div>
  );
}
```

## When to use

- Work with a measurable end: an upload, an import, a multi-step build.
- Work long enough that the user would otherwise wonder whether anything is
  happening, and short enough that they will watch the bar.
- A determinate value next to other numbers, where the bar is a second reading of
  the same fact.

## When not to use

- Work of unknown duration. Pass `value={null}` for an indeterminate bar, or use
  `spinner` when there is no bar to fill.
- A page that is simply loading its own content; use `skeleton`.
- A value that is not progressing toward an end, like a score. Render the number.

## API

### `Progress`

| Prop              | Type                                  | Default | Description                                  |
| ----------------- | ------------------------------------- | ------- | -------------------------------------------- |
| `value`           | `number \| null`                      | –       | Required. `null` means indeterminate.        |
| `min`, `max`      | `number`                              | `0`, `100` | Range.                                    |
| `format`          | `Intl.NumberFormatOptions`            | –       | How `ProgressValue` formats the number.      |
| `getAriaValueText`| `(formatted: string, raw: number \| null) => string`              | –       | Human-readable value for assistive tech.     |
| `className`       | `string` / state callback                              | –       | Merged last; the default is a wrap layout.   |

### `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue`

Plain wrappers over Base UI's parts; each forwards `className` and native props.
`ProgressIndicator` carries the motion.

## Motion contract

Authored intensity is **subtle**: A local progress root owns its entrance, content-driven height and
per-part paint; the fill retargets inside the caller's fixed track, the formatted readout settles when the
fill still has to travel, and the status pulse is one theme-clock opacity owner.

Recipes: `data.transition/one-shot`, `data.transition/continuous`, `state.color/css-transition`,
`geometry.resize/measured`, `text.change/changed-runs`, `number.roll/reels`.

| Phase              | Properties                              | Token                          | Interruptible |
| ------------------ | --------------------------------------- | ---------------------------------- | ------------- |
| insertion          | `opacity` entrance at the current value | `data.transition/one-shot`     | yes           |
| value change       | `scaleX old → new` (one-shot)           | `data.transition/one-shot`     | yes           |
| indeterminate      | `opacity` pulse (continuous)            | `data.transition/continuous`   | yes           |
| readout change     | changed digits roll; settled when the fill travels | `number.roll/reels`  | yes           |
| label text change  | changed runs only, `stagger: none`      | `text.change/changed-runs`     | yes           |
| colour change      | track background, label/value foreground | `state.color/css-transition`  | yes           |
| content growth     | measured root height, clamped            | `geometry.resize/measured`     | yes           |

The fill is a `scaleX` transform on an element that keeps the full track width, so a value change never
triggers layout. Position is information: the fill follows the authored timing, and an action that cannot
prove its target places the new value immediately. A revised `min`/`max`, `format` or `locale` that
changes normalization, and any determinate ↔ indeterminate boundary, settle the fill through a
zero-length clock so the new geometry is placed instead of being interpolated from a full-width
indeterminate shape.

## Keyboard interactions

No keyboard interaction: the progress bar is not focusable. If the user can cancel
the work, put a `button` next to it.

## Accessibility

- Base UI puts `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, and
  `aria-valuenow` on the root; `value={null}` omits `aria-valuenow`.
- Give it a name with `aria-label`, or render `ProgressLabel` inside the root and
  let Base UI wire it.
- Announce completion outside the bar (text or `toast`); a full bar is not
  announced by a screen reader on its own.
- Never hide the percentage behind the animation: `ProgressValue` is the readable
  copy of the same fact.

## Responsive behavior

The bar fills its container and stays 8px tall at every breakpoint. When it sits in
a card header, keep the label and value on one line and let the bar take the next
line — the default `flex-wrap` layout does this without extra classes.

## Performance

One animated indicator per track. A determinate update uses a native transform animation; an indeterminate bar runs a CSS opacity loop. These do not animate layout, but whole-page frame performance still needs measurement. Avoid driving `value` from `requestAnimationFrame`
yourself; pass the real value and let the transition smooth it.

## Notes for AI

- `value` is required; pass `null` for indeterminate, never `undefined`.
- Use `scaleX`, not width. A width transition relayouts the track every frame.
- For work with no measurable end and no bar, use `spinner`, not a fake percentage.

---

Full index: https://cadence.dev/llms.txt
