# Popover

> Filters, share links, and other controls tied to a trigger.

- Registry item: https://cadence.dev/r/popover.json
- Install: `npx shadcn@latest add @cadence/popover`
- Type: registry:ui
- Since: 0.3.0
- Motion recipes: popup.anchored, exit.fade, geometry.resize, state.color, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/popover
```

The examples compose `@cadence/button`, `@cadence/checkbox`, `@cadence/label`, `@cadence/field`,
and `@cadence/input` as needed. Install those items when copying their corresponding examples.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: popover](https://cadence.dev/r/popover.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Checkbox } from "@/components/cadence/checkbox";

import { Label } from "@/components/cadence/label";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/cadence/popover";

export function ColumnPopover() {
  const id = useId();
  const [columns, setColumns] = useState(["Name", "Status", "Owner"]);
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Visible columns</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Visible columns</PopoverTitle>
          <PopoverDescription>{columns.length} of four columns are shown.</PopoverDescription>
        </PopoverHeader>
        <div className="mt-3 flex flex-col gap-2">
          {["Name", "Status", "Owner", "Updated"].map((column) => (
            <div key={column} className="flex items-center gap-2">
              <Checkbox
                id={`${id}-${column}`}
                checked={columns.includes(column)}
                onCheckedChange={(checked) =>
                  setColumns((previous) =>
                    checked ? [...previous, column] : previous.filter((value) => value !== column),
                  )
                }
              />
              <Label htmlFor={`${id}-${column}`} className="font-normal">
                {column}
              </Label>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
```

## Column visibility

The panel contains real checkboxes with independent caller-owned selection and unique label IDs. Its description follows the visible column count. This is the same common composition used above.

<ComponentExample name="columns" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Checkbox } from "@/components/cadence/checkbox";

import { Label } from "@/components/cadence/label";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/cadence/popover";

export function ColumnPopover() {
  const id = useId();
  const [columns, setColumns] = useState(["Name", "Status", "Owner"]);
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Visible columns</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Visible columns</PopoverTitle>
          <PopoverDescription>{columns.length} of four columns are shown.</PopoverDescription>
        </PopoverHeader>
        <div className="mt-3 flex flex-col gap-2">
          {["Name", "Status", "Owner", "Updated"].map((column) => (
            <div key={column} className="flex items-center gap-2">
              <Checkbox
                id={`${id}-${column}`}
                checked={columns.includes(column)}
                onCheckedChange={(checked) =>
                  setColumns((previous) =>
                    checked ? [...previous, column] : previous.filter((value) => value !== column),
                  )
                }
              />
              <Label htmlFor={`${id}-${column}`} className="font-normal">
                {column}
              </Label>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
```

## Positioned by side

The four physical sides are separate fixed instances. Base UI flips a panel when space is insufficient, so the requested side is a preference rather than a guarantee. sideOffset controls the gap, not an animation distance.

<ComponentExample name="sides" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/cadence/popover";

export function PopoverSides() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger render={<Button variant="outline" />}>{side}</PopoverTrigger>
          <PopoverContent side={side} sideOffset={8} className="w-48">
            <PopoverHeader>
              <PopoverTitle>{side} placement</PopoverTitle>
              <PopoverDescription>Base UI can flip this panel to avoid a collision.</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
```

## Aligned to the trigger

Start, center, and end alignments are fixed instances on the bottom side. alignOffset is zero here; the caller can change the numeric offset without changing the motion recipe. Collision handling can shift the final position.

<ComponentExample name="alignments" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/cadence/popover";

export function PopoverAlignments() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["start", "center", "end"] as const).map((align) => (
        <Popover key={align}>
          <PopoverTrigger render={<Button variant="outline" />}>{align}</PopoverTrigger>
          <PopoverContent align={align} alignOffset={0} className="w-48">
            <PopoverHeader>
              <PopoverTitle>{align} alignment</PopoverTitle>
              <PopoverDescription>Aligned to this trigger along the cross axis.</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
```

## Logical sides and RTL

inline-start and inline-end follow reading direction. This RTL example supplies Base UI DirectionProvider as well as the DOM dir attribute; setting DOM direction alone does not configure Base UI positioning. Each logical side has its own trigger.

<ComponentExample name="logical-sides" />

```tsx
"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";

import { Button } from "@/components/cadence/button";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/cadence/popover";

export function LogicalPopovers() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-wrap gap-3">
        {(["inline-start", "inline-end"] as const).map((side) => (
          <Popover key={side}>
            <PopoverTrigger render={<Button variant="outline" />}>{side}</PopoverTrigger>
            <PopoverContent side={side} className="w-48">
              <PopoverHeader>
                <PopoverTitle>{side}</PopoverTitle>
                <PopoverDescription>Logical placement follows right-to-left direction.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        ))}
      </div>
    </DirectionProvider>
  );
}
```

## With a form

This form owns its draft and saved name. Save submits and explicitly closes; dismissing does not save. Reopening retains the draft in caller state. The non-modal default allows focus to leave the panel.

<ComponentExample name="form" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";

import { Field, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/cadence/popover";

export function FormPopover() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Open PRs");
  const [saved, setSaved] = useState("Open PRs");
  return (
    <div className="flex flex-col items-start gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" />}>Rename view</PopoverTrigger>
        <PopoverContent>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSaved(name);
              setOpen(false);
            }}
          >
            <PopoverHeader>
              <PopoverTitle>Rename this view</PopoverTitle>
              <PopoverDescription>The caller owns this draft and the saved name.</PopoverDescription>
            </PopoverHeader>
            <Field>
              <FieldLabel htmlFor={id}>View name</FieldLabel>
              <Input id={id} value={name} onValueChange={setName} required />
            </Field>
            <Button type="submit">Save view</Button>
          </form>
        </PopoverContent>
      </Popover>
      <p role="status" className="text-sm text-muted-foreground">
        View: {saved}
      </p>
    </div>
  );
}
```

## Controlled

The external application opener changes open without clicking the trigger. A unique triggerId and matching trigger id keep that controlled update anchored. Finish editing closes explicitly; the trigger and Escape also report open changes.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/cadence/popover";

export function ControlledPopover() {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open from application state
      </Button>
      <Popover open={open} onOpenChange={setOpen} triggerId={id}>
        <PopoverTrigger id={id} render={<Button variant="outline" />}>
          View options
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Application-owned panel</PopoverTitle>
            <PopoverDescription>The trigger ID anchors external open updates to the same trigger.</PopoverDescription>
          </PopoverHeader>
          <Button className="mt-3" onClick={() => setOpen(false)}>
            Finish editing
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}
```

## Modal when it has to be

False, true, and trap-focus are fixed instances. True blocks outside interactions and locks desktop page scrolling; trap-focus keeps focus inside without scroll locking. On touch devices Base UI may keep the page scrollable. Cadence does not export PopoverClose: compose Base UI Popover.Close through Button so Base UI registers the close part and enables the modal=true focus trap. It also gives touch screen readers an exit.

<ComponentExample name="modal" />

```tsx
"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";

import { Button } from "@/components/cadence/button";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/cadence/popover";

export function ModalPopovers() {
  return (
    <div className="flex flex-wrap gap-3">
      {([false, true, "trap-focus"] as const).map((modal) => (
        <Popover key={String(modal)} modal={modal}>
          <PopoverTrigger render={<Button variant="outline" />}>{String(modal)}</PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Modal: {String(modal)}</PopoverTitle>
              <PopoverDescription>
                False allows page interaction. True blocks outside interaction and locks desktop page scrolling.
                Trap-focus keeps focus inside without scroll locking.
              </PopoverDescription>
            </PopoverHeader>
            <PopoverPrimitive.Close render={<Button variant="outline" className="mt-3" />}>
              Close options
            </PopoverPrimitive.Close>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
```

## When to use

- A small set of controls that belongs to the thing it is attached to: column visibility, a filter, a
  share link, a colour picker.
- Context that would crowd the page if it were always visible, but that the user opens on demand.
- An edit that is scoped to one trigger and can be dismissed without losing the page.

## When not to use

- A confirmation that must be answered. Use `alert-dialog`: a popover can be dismissed by clicking away.
- A task that needs the whole screen or a focus trap. Use `dialog` or `sheet`.
- A one- or two-word hint on a control. Use `tooltip`, which cannot hold interactive content.

## API

| Part | Props | Notes |
| --- | --- | --- |
| `Popover` | `open`, `defaultOpen`, `onOpenChange`, `triggerId`, `modal` | Base UI root; `modal=false` by default, also accepts `true` and `"trap-focus"`. |
| `PopoverTrigger` | native button props, `render` | The anchor and the toggle. |
| `PopoverContent` | `side`, `align`, `sideOffset`, `alignOffset`, `render`, `className`, `style` | Portal, positioner and panel; side=`bottom`, align=`center`, sideOffset=`4`, alignOffset=`0`. Sides include physical and logical values. `className`/`style` accept Base UI state callbacks and merge last, including a caller transition or transform family, which then keeps its own paint. |
| `PopoverHeader` | `className` | Stacked title and description. |
| `PopoverTitle` | `render`, `className`, `style` | Base UI heading; the panel's accessible name. A plain string replaces only its changed runs; a direct number uses the compact numeric display slot. |
| `PopoverDescription` | `render`, `className`, `style` | Muted supporting text; becomes `aria-describedby`. Same changed-text and direct-quantity owners as the title. |

`PopoverContent` positions itself; there is no `PopoverAnchor` export, because Base UI anchors to the
trigger and upstream's Base UI surface has no anchor part.

## Motion contract

Authored intensity is **medium**: Popover owns one anchored panel presence with a short anchor-side approach, clamped measured width and height, scoped surface paint and the title/description text, quantity and foreground owners; Base UI keeps positioning, focus, dismissal and unmount, and composed controls keep their own motion.

Each portal surface keeps the token scope it was opened in, and a nested provider inherits whatever its CSS does not override. Base parts accept `className(state)` and `style(state)`; caller values merge last. A panel that cannot prove its target commits at zero duration and cancels the running writer.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| enter | panel `opacity 0 → 1` with a `4px` approach along the resolved side | `popup.anchored/one-shot` · `duration.base` | yes, a reversal continues from the current paint |
| exit | panel `opacity → 0`; the anchor does not move | `exit.fade/one-shot` · `duration.fast` | yes (reopen mid-exit) |
| size revision | clamped measured panel width and height while open | `geometry.resize/measured` · `spring.sizeCompact` | yes, retargets from the current size |
| title / description text | changed graphemes only, no stagger | `text.change/changed-runs` | yes, the newest diff replaces the old target |
| direct numeric title / description quantity | changed place values only | `number.roll/reels` | yes, retargets the current reel |
| panel surface and title/description paint | scoped surface or foreground colour; focus or an unprovable palette is immediate | `state.color/css-transition` | yes, latest committed colour |

The panel approaches from the side Base UI resolved instead of sliding across the positioner's coordinates:
`sideOffset` and `alignOffset` stay geometry, the positioner keeps its own transform and `--transform-origin`, and a
collision flip settles the panel on its new side rather than animating through the old one. The approach reads the
a 4 px offset of its own, so the travel never comes from a shared table. Base UI keeps portal, focus, dismissal and completion
ownership; focus, activation or selection inside an entering panel settles that panel immediately, and closing it
leaves independent updates on its external trigger intact.

## Keyboard interactions

Focus, activation or find/selection inside an entering popup settles its owned entrance
to the current resting paint immediately. Base UI keeps portal, focus and completion ownership;
closing the popup leaves independent updates on its external trigger intact.

| Keys | Action |
| --- | --- |
| Enter / Space | Opens the popover from its trigger. |
| Tab / Shift+Tab | Moves through the panel's controls and then out; modal focus trapping also needs a registered Base UI Close part, as in the modal example. |
| Escape | Closes the popover and returns focus to the trigger. |

Pressing outside closes it, which is the difference between a popover and an alert dialog.

## Accessibility

- Base UI gives the popup `role="dialog"`, `aria-expanded` on the trigger, `aria-controls`, and focus
  return on close. The panel is labelled by `PopoverTitle` and described by `PopoverDescription` when
  both are rendered.
- The trigger keeps `aria-expanded` in step, so assistive technology announces "collapsed" / "expanded"
  rather than a dialog appearing out of nowhere.
- `PopoverTitle` is optional for an interactive panel, but any popover that opens a region of controls
  should have one: an unnamed dialog is announced as just "dialog".
- Interactive controls inside the panel are reachable: the popover is non-modal, so Tab leaves it and
  the trigger's focus ring stays where the user left it.

## Responsive behavior

The panel is `w-72` wide and flips sides when the trigger has no room above or below; Base UI also
shifts it along the cross axis to stay inside the viewport. Its measured width and height are clamped
to the space Base UI reports as available, so a content change never grows the panel past the viewport.
On a narrow screen it can fill most of the width — pass `className="w-[calc(100vw-2rem)]"` or a max
width when the content is wider than the default.

## Performance

- One popup tree is mounted only while open; the portal unmounts after the exit animation finishes, because the
  close waits for the panel's own running animation rather than a timer.
- Animates `opacity` and one short `transform`, plus measured `width`/`height` when the panel's owned content
  changes — no `top`/`left` transition, no `sideOffset` interpolation and no JavaScript animation loop. Reopening
  during the exit reverses the fade.
- One natural-content observer per open panel clamps both measured axes to Base UI's available width and height;
  passive font or viewport reflow settles immediately instead of animating.

## Notes for AI

- Use `popover` for anchored, dismissible content; use `alert-dialog` for a deliberate confirmation.
- Pass the trigger through `render`, not a wrapper: the trigger is what the positioner anchors to and
  what gets `aria-expanded`.
- Modal popovers still dismiss on Escape and outside presses. Alert Dialog blocks outside dismissal;
  Escape can still cancel that confirmation.

Popover resolves its local token clock inside the portal. Callback classes/styles
are evaluated with Base UI state and
merged last. A panel that cannot prove its target cancels its writers and settles
the panel, its colours and its display slots immediately, including nested provider
overrides. Composed controls inside the panel
(buttons, checkboxes, inputs, fields) keep their own motion owners.

---

Full index: https://cadence.dev/llms.txt
