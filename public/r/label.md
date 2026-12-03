# Label

> Naming inputs, selects, and other form controls.

- Registry item: https://cadence.dev/r/label.json
- Install: `npx shadcn@latest add @cadence/label`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, geometry.resize, state.color, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/label
```

The Usage and Disabled examples also use [Input](/components/input). Install it when
copying those examples:

```install
npx shadcn@latest add @cadence/input
```

To reproduce the styled checkboxes in the top preview, also install
[Checkbox](/components/checkbox):

```install
npx shadcn@latest add @cadence/checkbox
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: label](https://cadence.dev/r/label.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { useId } from "react";
import { Input } from "@/components/cadence/input";
import { Label } from "@/components/cadence/label";

export function EmailField() {
  const id = useId();
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>Email</Label>
      <Input id={id} type="email" autoComplete="email" />
    </div>
  );
}
```

## Wrapping instead of `htmlFor`

Either association works: `htmlFor` + `id`, or wrapping the control. Pick one per
field and keep it consistent.
This example wraps a native checkbox and needs no `id` or `htmlFor`. Clicking the
words toggles that checkbox; it does not affect the separate checkbox above.

<ComponentExample name="wrapping" />

```tsx
import { Label } from "@/components/cadence/label";

export function WrappedPreference() {
  return (
    <Label>
      <input type="checkbox" defaultChecked />
      Email me about releases
    </Label>
  );
}
```

## Disabled

The label follows the control without any prop: `peer-disabled:` handles a sibling
control placed before the label; `group-data-[disabled=true]:` handles a disabled group.
These two arrangements show both relationships. Set `disabled` on the actual
control; styling a label never disables an input. `useId` keeps repeated fields independent.

<ComponentExample name="disabled" />

```tsx
"use client";

import { useId } from "react";
import { Input } from "@/components/cadence/input";
import { Label } from "@/components/cadence/label";

export function DisabledFields() {
  const id = useId();
  return (
    <div className="flex flex-wrap items-start gap-4">
      <div className="group grid w-56 gap-2" data-disabled="true">
        <Label htmlFor={`${id}-slug`}>Slug</Label>
        <Input id={`${id}-slug`} disabled defaultValue="cadence" />
      </div>
      <div className="grid w-56 gap-2">
        <Input id={`${id}-workspace`} className="peer" disabled defaultValue="Cadence UI" />
        <Label htmlFor={`${id}-workspace`}>Workspace</Label>
      </div>
    </div>
  );
}
```

## Changing names and quantities

The control keeps its value, focus and selection when its label changes. Direct strings
replace only changed text. A direct number declares a display quantity and rolls changed
places; identifiers such as `"007"` stay strings. Rich labels, links and required markers
retain their native structure. Changing the name never delays its accessible value.

<ComponentExample name="changing" />

```tsx
"use client";

import { useId, useState } from "react";
import { Label } from "@/components/cadence/label";

export function ChangingName() {
  const id = useId();
  const [work, setWork] = useState(false);
  return (
    <div className="grid gap-3">
      <button type="button" onClick={() => setWork((value) => !value)}>Rename field</button>
      <Label htmlFor={id}>{work ? "Work email address" : "Email address"}</Label>
      <input id={id} type="email" defaultValue="ada@example.com" />
    </div>
  );
}
```

## When to use

- Every input, textarea, select, checkbox, radio, switch, and slider that needs a
  visible name.
- A group of controls that share one caption.
- A field whose purpose is not obvious from the placeholder alone (which is
  almost every field).

## When not to use

- As a placeholder. A placeholder disappears on the first keystroke and is not a
  name; use a real `Label`.
- As a heading. If the text introduces a section, use a heading so it appears in
  the document outline.
- For helper text or error text; those belong in the description/error slot so
  they can be wired through `aria-describedby`.

## API

| Prop        | Type              | Default | Description                          |
| ----------- | ----------------- | ------- | ------------------------------------ |
| `htmlFor`   | `string`          | –       | Id of the control this label names.  |
| `className` | `string`          | –       | Merged last.                         |

All native `label` props are forwarded.

## Motion contract

Authored intensity is **subtle**: Local opacity, changed name runs, compact quantity reels and readable intrinsic sizing preserve the native label association.
Initial SSR and hydration remain visible.

| Recipe | Action |
| ------ | ------ |
| `data.transition/one-shot` | Independent later insertion; root opacity only. A presenting parent consumes its initial child entrance. |
| `geometry.resize/measured` | Measured intrinsic width and destination-width block size; a coordinating parent consumes the child axes. Passive reflow and unsafe/clipped growth stay immediate. |
| `state.color/css-transition` | Scoped foreground only. Verified readable neutral paths may transition; actual DOM focus-within or invalid state makes paint immediate. Unknown palettes and an inherited colour owner remain immediate. |
| `text.change/changed-runs` | Direct strings replace changed graphemes with no stagger; native label/Text and unchanged content survive. Rich descendants remain native. |
| `number.roll/reels` | Direct quantities roll changed decimal places using exact React output. Strings remain text. Unsupported notation remains exact and immediate. |

Rapid revisions converge on the latest value. A zero duration cancels
active writers. Parent removal owns retention; Label creates no second activation target.
An external `htmlFor` control's focus does not create DOM focus-within on the label.
There is no floating label or input event handler.

## Accessibility

- Renders a native `<label>`; clicking it focuses the control with no JavaScript.
- The accessible name comes from the label's text, so never hide it with
  `display: none`. If the design needs a hidden label, use `sr-only`, not removal.
- `htmlFor` must point at an `id` that exists in the same document. Duplicate ids
  break the association silently.

## Responsiveness and performance

Labels use flex layout and inherit their available width. Keep long labels readable beside controls;
the caller owns stacking and responsive field layout.

Label uses the shared motion, text/number, colour and optional measurement runtime. One primitive display is enhanced; mixed rich content and unknown typography retain native
paint without changing caller font features. Labels rewrap at final width, and growth that
could hide the name settles immediately. A native label/control association works without
JavaScript; application rename controls need hydration. Functional migration
does not certify page cost, device FPS or performance governance.

## Notes for AI

- One label per control. Do not add `aria-label` on the control as well; two names
  fight, and the visible one wins in some browsers and loses in others.
- Keep the label short and noun-shaped ("Email", "Workspace name"), and put the
  explanation in the description slot.

---

Full index: https://cadence.dev/llms.txt
