# Textarea

> Comments, descriptions, and other longer text.

- Registry item: https://cadence.dev/r/textarea.json
- Install: `npx shadcn@latest add @cadence/textarea`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, geometry.resize, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/textarea
```

Usage, the examples and the top preview also use [Label](/components/label). Install
it when copying those compositions:

```install
npx shadcn@latest add @cadence/label
```

The Controlled value and character count example also renders [Button](/components/button)
for its external action:

```install
npx shadcn@latest add @cadence/button
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: textarea](https://cadence.dev/r/textarea.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Label } from "@/components/cadence/label";
import { Textarea } from "@/components/cadence/textarea";

export function Comment() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="comment">Comment</Label>
      <Textarea id="comment" rows={4} placeholder="Leave a note for the reviewer" />
    </div>
  );
}
```

## Auto-growing

`field-sizing-content` lets a supporting browser grow the box as you type. This example caps growth at `max-h-48`, then scrolls its contents. Growth keeps native ownership: there is no JavaScript resize fallback and no height transition behind the caret.

<ComponentExample name="auto-growing" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Label } from "@/components/cadence/label";
import { Textarea } from "@/components/cadence/textarea";

export function GrowingTextarea() {
  const id = useId();
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor={id}>Growing note</Label>
      <Textarea id={id} className="min-h-16 max-h-48" placeholder="Type another line…" />
    </div>
  );
}
```

## Resizable by the user

`field-sizing-fixed` opts out of content-driven sizing so the browser’s vertical resize handle controls the height. `resize-y` preserves the parent’s width; the minimum and maximum keep resizing bounded. Dragging the handle is a native interaction: the height follows the pointer with no easing.

<ComponentExample name="resizable" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Label } from "@/components/cadence/label";
import { Textarea } from "@/components/cadence/textarea";

export function ResizableTextarea() {
  const id = useId();
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor={id}>Resizable note</Label>
      <Textarea id={id} rows={3} className="field-sizing-fixed resize-y min-h-24 max-h-64" defaultValue="Drag the lower corner to make more room." />
    </div>
  );
}
```

## Explicit height revision

A caller-owned `rows` change is the one size change Cadence animates. Opting out of content sizing makes `rows` the author of the block, so switching the row count while the editor is unfocused interpolates the height once; typing, a focused editor and the browser's own resize handle stay immediate.

<ComponentExample name="rows-revision" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Label } from "@/components/cadence/label";
import { Textarea } from "@/components/cadence/textarea";

export function RowsRevisionTextarea() {
  const id = useId();
  const [rows, setRows] = useState(3);
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Label htmlFor={id}>Review note</Label>
      <Textarea id={id} rows={rows} className="field-sizing-fixed" defaultValue={"Ready for review.\nSecond line."} />
      <Button variant="outline" onClick={() => setRows((current) => (current === 3 ? 7 : 3))}>
        {rows === 3 ? "Give me more room" : "Restore the shorter box"}
      </Button>
    </div>
  );
}
```

## Invalid

The caller supplies the invalid attribute and error text. Editing keeps the supplied error state until the caller changes it; Textarea does not evaluate the message.

<ComponentExample name="invalid" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Label } from "@/components/cadence/label";
import { Textarea } from "@/components/cadence/textarea";

export function InvalidTextarea() {
  const id = useId();
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor={id}>Biography</Label>
      <Textarea id={id} aria-invalid="true" aria-describedby={`${id}-error`} defaultValue="I build design systems that…" />
      <p id={`${id}-error`} className="text-sm text-destructive">Keep it under 280 characters.</p>
    </div>
  );
}
```

## Disabled and read-only

Disabled fields cannot be edited or focused and are omitted from native form submission. Read-only text stays focusable and selectable and remains part of submission.

<ComponentExample name="disabled-readonly" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Label } from "@/components/cadence/label";
import { Textarea } from "@/components/cadence/textarea";

export function TextareaAvailability() {
  const id = useId();
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="grid gap-2">
        <Label htmlFor={`${id}-disabled`}>Disabled</Label>
        <Textarea id={`${id}-disabled`} name="disabled" disabled defaultValue="Editing is unavailable." />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-readonly`}>Read-only</Label>
        <Textarea id={`${id}-readonly`} name="summary" readOnly defaultValue="The release notes are ready for review." />
      </div>
    </div>
  );
}
```

## Controlled value and character count

The caller owns the text, native `maxLength` and its described character count. The external action replaces only this draft. This counter communicates the limit without adding a validation API. A controlled value update is native reflow, so it never animates the box.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Label } from "@/components/cadence/label";
import { Textarea } from "@/components/cadence/textarea";

export function ControlledTextarea() {
  const id = useId();
  const [value, setValue] = useState("");
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Label htmlFor={id}>Review note</Label>
      <Textarea id={id} value={value} onChange={(event) => setValue(event.target.value)} maxLength={280} aria-describedby={`${id}-count`} />
      <p id={`${id}-count`} role="status" className="text-sm text-muted-foreground">{value.length} / 280 characters</p>
      <Button variant="outline" onClick={() => setValue("Ready for review.")}>Use review note</Button>
    </div>
  );
}
```

## When to use

- A sentence or a paragraph: a comment, a description, a commit message, a note.
- A field where the user's text is longer than the visible box should be.
- Anywhere the browser's native resize handle is useful.

## When not to use

- A single line (email, name, slug); use `input`.
- Rich text. A `textarea` holds plain text; formatting needs an editor, which is
  out of scope for this library.
- A value that must stay fixed in height; a `textarea` grows, and a fixed box hides
  the overflow from the user.

## API

| Prop        | Type     | Default | Description               |
| ----------- | -------- | ------- | ------------------------- |
| `className` | `string` | –       | Merged last.              |

All native `textarea` props are forwarded, including `rows`, `maxLength`,
`required`, `readOnly`, `disabled`, and `aria-*`.

## Motion contract

Authored intensity is **subtle**: Textarea fades its own later insertion, transitions only the chrome and foreground it paints, and interpolates one explicit rows or authored-height revision while the editor is unfocused; typing, field-sizing growth, selection and pointer resizing keep native ownership.

The native control stays the only editor node. Cadence never duplicates the
editor, mirrors the value or measures each keystroke, so typing, composition,
selection and `field-sizing` growth stay the browser's own.

| Recipe                       | Action                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data.transition/one-shot`   | Independent insertion of a later-mounted field fades the control's own opacity. A presenting Field or group owns the entrance instead, and focus, a hidden host or a missing presenting parent keeps native paint.                                                                                                                                                                                       |
| `state.color/css-transition` | Background, foreground, border and the scoped focus/invalid shadow. DOM focus-within, invalid state, a theme-owned switch and any palette we cannot prove settle every declared property at its target; otherwise an authored colour change transitions.                                                                                                                                                 |
| `geometry.resize/measured`   | One explicit block revision — a caller `rows` change or an authored px height — measured once from the committed box at the final width and clamped to the CSS min/max height. A focused editor, typing, composition, pointer work and the native resize handle, value-driven reflow, `field-sizing` growth, passive wrapping and a caller clock on the same axis all commit final geometry immediately. |

Focus and invalid changes retarget directly; there is no shake, queued warning or
validation logic. Entering composition or editing cancels any conflicting size work, and
blur does not replay skipped work. Parent removal owns any exit, so the control is never
held in a retained fade that postpones native focus cleanup. An unprovable target
finishes geometry immediately, and a zero clock also cancels colour and opacity without
leaving a copied value behind. A native scroll position is never reset for an animation.

## Accessibility

- Renders a native `<textarea>`, so Enter inserts a newline and Escape does not
  close anything — expected behaviour in a form.
- Give it a `label`, and never rely on the placeholder as a name.
- If you cap the length with `maxLength`, say so in the description; a silent stop
  in typing reads as a broken field.
- `resize-y` keeps the horizontal layout stable; full `resize` lets a long word
  break the page.
- The height transition never clips the focus outline or the visible text; when the
  destination would scroll, the box settles at its native size instead.

## Validation and data ownership

Same contract as `input`: the field renders state, you own the state.

| The component does                                 | You do                                                   |
| -------------------------------------------------- | -------------------------------------------------------- |
| Styles `aria-invalid="true"`                       | Deciding validity (length, format, required)             |
| Renders what `aria-describedby` points at           | Writing the error text and the counter ("12 / 280")      |
| Forwards `required`, `readOnly`, `disabled`, `name` | Form state and submission                                |

Character counters are yours to render: the component does not count. Keep the
count in the description slot and point `aria-describedby` at it, so a screen
reader hears it before the limit is hit.

## Responsiveness and performance

The textarea fills its parent, has a minimum height and uses CSS field-sizing-content where
supported. The browser owns growth and user resizing; provide a height or overflow policy for long
text when needed. There is no JavaScript auto-grow fallback.

The motion runtime adds one opacity entrance, a scoped colour clock on the paint the
component declares, and one measured block-height owner for an eligible `rows` or
authored-height revision. Active typing, passive resizing and `field-sizing` growth do
no measurement, and no transition runs behind the caret.

## Notes for AI

- Do not implement auto-resize with a `scrollHeight` loop; `field-sizing-content`
  is the CSS-only answer and it matches upstream.
- Never own the character count in component state. Render it next to the field and
  wire it through `aria-describedby`.
- Do not animate a value change, a width change or a native resize. Only an explicit
  `rows` or authored px height is eligible, and only while the editor is unfocused.

---

Full index: https://cadence.dev/llms.txt
