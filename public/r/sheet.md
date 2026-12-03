# Sheet

> Filters, details, and settings that keep the page in view.

- Registry item: https://cadence.dev/r/sheet.json
- Install: `npx shadcn@latest add @cadence/sheet`
- Type: registry:ui
- Since: 0.3.0
- Motion recipes: popup.anchored, enter.pop, exit.fade, geometry.resize, state.color, text.change, number.roll, feedback.press

## Installation

**Command**

```install
npx shadcn@latest add @cadence/sheet
```

This also installs `button`, which the sheet uses for its close control and its footer actions.
Install `@cadence/checkbox` and `@cadence/field` for the filter composition, and `@cadence/input` for the controlled form.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react lucide-react motion clsx tailwind-merge class-variance-authority
   ```

2. Copy and paste the following code into your project.

   [Source files: sheet](https://cadence.dev/r/sheet.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Checkbox } from "@/components/cadence/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/cadence/field";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/cadence/sheet";

export function FiltersSheet() {
  const id = useId();
  const [openOnly, setOpenOnly] = useState(true);
  const [applied, setApplied] = useState("Open only");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>Open filters</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>Choose filters for this local view.</SheetDescription>
          </SheetHeader>
          <FieldGroup className="px-4">
            <Field orientation="horizontal">
              <Checkbox id={id} checked={openOnly} onCheckedChange={setOpenOnly} />
              <FieldLabel htmlFor={id}>Open only</FieldLabel>
            </Field>
          </FieldGroup>
          <SheetFooter>
            <Button variant="outline" onClick={() => setOpenOnly(false)}>
              Clear selection
            </Button>
            <SheetClose render={<Button onClick={() => setApplied(openOnly ? "Open only" : "All items")} />}>
              Apply filters
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <p role="status" className="text-sm text-muted-foreground">
        {applied}
      </p>
    </div>
  );
}
```

## The four edges

Each trigger opens an independent sheet at a fixed edge. Right is the default. Side panels use three quarters of the viewport with a desktop width cap; top and bottom panels span the width and size to content.

<ComponentExample name="edges" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/cadence/sheet";

export function SheetEdges() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["right", "left", "top", "bottom"] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="outline" />}>{side}</SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>{side} sheet</SheetTitle>
              <SheetDescription>A fixed {side} edge.</SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose render={<Button variant="outline" />}>Done</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}
```

## Without the built-in close button

showCloseButton=false removes only the corner control. Keep a clear footer close action, Escape and outside dismissal. This example provides an explicit Done action. `SheetFooter showCloseButton` renders the same Button-backed close for you, with `closeLabel` for a localized wording.

<ComponentExample name="footer-close" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/cadence/sheet";

export function FooterCloseSheet() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open footer close</SheetTrigger>
      <SheetContent showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>View details</SheetTitle>
          <SheetDescription>The footer provides the visible close action.</SheetDescription>
        </SheetHeader>
        <p className="px-4 text-sm">A short details panel.</p>
        <SheetFooter>
          <SheetClose render={<Button />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
```

## A long list

Keep the header, close button and footer outside the scrolling body. A min-height of zero lets the middle flex child shrink. Initial focus on the title opens the list at its beginning without jumping to a footer control. The entries link to the changelog, so Tab reaches the scrolling body and PageDown scrolls it without requiring a pointer.

<ComponentExample name="long-list" />

```tsx
"use client";

import { useRef } from "react";
import { Button } from "@/components/cadence/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/cadence/sheet";

export function LongSheet() {
  const title = useRef<HTMLHeadingElement>(null);
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Browse activity</SheetTrigger>
      <SheetContent initialFocus={title}>
        <SheetHeader>
          <SheetTitle ref={title} tabIndex={-1}>
            Activity
          </SheetTitle>
          <SheetDescription>Scroll the list while the footer stays in view.</SheetDescription>
        </SheetHeader>
        <section aria-label="Activity entries"  className="min-h-0 flex-1 overflow-y-auto px-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"><ol className="flex flex-col gap-4">
          {Array.from({ length: 30 }, (_, index) => (
            <li key={index.toString()} className="rounded-md border p-3 text-sm">
              <a href="/docs/changelog" className="underline underline-offset-4">Activity {index + 1}: documentation updated.</a>
            </li>
          ))}
        </ol></section>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
```

## Controlled form

The caller owns open, draft and saved values. Save updates local state and closes; Cancel leaves the saved value unchanged and preserves the draft for reopening. No request or validation is performed. Each form owns its label ID.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Field, FieldGroup, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/cadence/sheet";

export function ControlledSheet() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("Weekly digest");
  const [saved, setSaved] = useState("Weekly digest");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button variant="outline" />}>Edit title</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit title</SheetTitle>
            <SheetDescription>Save changes to this local example.</SheetDescription>
          </SheetHeader>
          <form
            className="flex min-h-0 flex-1 flex-col"
            onSubmit={(event) => {
              event.preventDefault();
              setSaved(draft);
              setOpen(false);
            }}
          >
            <FieldGroup className="px-4">
              <Field>
                <FieldLabel htmlFor={id}>Title draft</FieldLabel>
                <Input id={id} value={draft} onValueChange={setDraft} />
              </Field>
            </FieldGroup>
            <SheetFooter>
              <SheetClose render={<Button type="button" variant="outline" />}>Cancel</SheetClose>
              <Button type="submit">Save title</Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
      <p role="status" className="text-sm">
        Saved: {saved}
      </p>
    </div>
  );
}
```

## Modal behavior

Compare modal=true (scroll lock and focus trap), false (page interaction remains available), and trap-focus (focus trap without scroll lock). SheetContent always renders its backdrop, including false and trap-focus; use a suitable composition when the page must remain visually unobscured.

<ComponentExample name="modality" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/cadence/sheet";

export function SheetModality() {
  return (
    <div className="flex flex-wrap gap-3">
      {([true, false, "trap-focus"] as const).map((modal) => (
        <Sheet key={String(modal)} modal={modal}>
          <SheetTrigger render={<Button variant="outline" />}>{String(modal)}</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Mode: {String(modal)}</SheetTitle>
              <SheetDescription>Focus and scrolling follow the root modal setting.</SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose render={<Button variant="outline" />}>Done</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}
```

## When to use

- A task that should keep the page in view: filters, a details panel, settings for the thing behind it.
- A form too tall or too wide for a `popover`, opened on purpose and dismissed on purpose.
- Mobile navigation or a secondary menu, where a full dialog would feel heavy.

## When not to use

- A confirmation that must be answered before anything continues. Use `alert-dialog`.
- A hint about a control. Use `tooltip` or `hover-card`.
- A flow with its own steps and URL. That is a page, not an overlay.

## API

| Part | Props | Notes |
| --- | --- | --- |
| `Sheet` | `open`, `defaultOpen`, `onOpenChange`, `modal` | Base UI dialog root. |
| `SheetTrigger` | native button props, `render` | Opens the sheet. |
| `SheetContent` | `side` (`"right" \| "left" \| "top" \| "bottom"`), `showCloseButton`, `overlayClassName`, `overlayStyle`, `render`, `className`, `style` | Renders portal, overlay, and popup. The overlay hooks paint only the backdrop. |
| `SheetOverlay` | `className`, `style` | Only needed when replacing `SheetContent`. |
| `SheetPortal` | `container` | Available for a custom portal target. |
| `SheetClose` | native button props, `render` | Closes the sheet. Pass `render={<Button />}` to close with a Button. |
| `SheetHeader` | `className` | Padding and stacking only. |
| `SheetFooter` | `className`, `showCloseButton`, `closeLabel`, `closeClassName`, `closeStyle` | Stacking only by default; `showCloseButton` adds one Button-backed close action, exactly like `DialogFooter`. |
| `SheetTitle` | `className` | Required accessible name. |
| `SheetDescription` | `className` | Supporting text. |

## Motion contract

Authored intensity is **medium**: Sheet owns its panel edge flight, the independently owned backdrop opacity, the panel's measured block size, scoped paint and owned title/description display while Base UI keeps mounting, modality and focus.

Each portal surface resolves its own token clock. A nested provider inherits whatever its CSS does not override. Base parts accept `className(state)` and `style(state)`; caller values merge last. An action that cannot prove its target commits immediately and cancels the running writer.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| enter | panel `opacity 0 → 1` plus a `transform` translation from its own edge extent | `popup.anchored/one-shot` · `duration.slow` | yes, a reversal continues from the current paint |
| backdrop enter | backdrop `opacity 0 → 1` on its own host, independent of the panel flight | `enter.pop/one-shot` · `duration.base` | yes |
| exit | panel `opacity → 0` and `transform` back off its edge; backdrop `opacity → 0` | `exit.fade/one-shot` · panel `duration.base` / backdrop `duration.fast` | yes (reopen mid-exit) |
| content revision | clamped measured panel block size while open | `geometry.resize/measured` · `spring.sizePanel` | yes, retargets from the current size |
| title / description text | changed graphemes only, no stagger | `text.change/changed-runs` | yes, the newest diff replaces the old target |
| direct numeric title / description quantity | changed place values only | `number.roll/reels` | yes, retargets the current reel |
| panel / backdrop / title / description paint | scoped surface or foreground colour; focus or an unprovable palette is immediate | `state.color/css-transition` | yes, latest committed colour |
| press on the Button-backed close | `scale.press` on Button's own safe layer, omitted when that layer is unavailable | `feedback.press/one-shot` | native activation and close stay immediate |

The travel distance is the panel's own rendered width or height, expressed as a percentage of that box, so
each edge and size enters from exactly off its edge without a distance token per side. A caller transform
keeps its own family, and the panel then runs the opacity half only. A live `side` change settles the
obsolete envelope and places the new edge immediately instead of flying across the viewport. Only the block
axis is measured: a side panel keeps its full height and caller/viewport-owned width, so a content revision
there settles natively rather than rewrapping text on every frame.

Focus, pointer or key activation inside an entering panel settles that panel immediately while the
independently owned backdrop may continue. Base UI retains focus, portal, modality and completion ownership,
including `preventUnmountOnClose`. The built-in close control is a `Button`, so its paint, box, label,
quantity and press behavior are that component's own owners, never a second sheet writer.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Tab / Shift+Tab | Cycles focus inside the sheet; focus never reaches the page behind it. |
| Escape | Closes the sheet and returns focus to the trigger. |
| Enter / Space | Activates the focused control. |

The panel and backdrop resolve local token clocks from the scoped tokens. A nested provider inherits
whatever its CSS does not override. An action that cannot prove its target places the panel at its
open geometry immediately and cancels the running writer, so no hidden starting pose remains.
Caller state callback classes/styles still merge last.

## Accessibility

- Base UI provides `role="dialog"`, `aria-modal`, `aria-labelledby` / `aria-describedby`, focus
  trapping, focus return, scroll lock, and Escape handling.
- `SheetTitle` is required: a sheet without an accessible name is invalid. `SheetDescription` becomes
  the description, so put the consequence there, not in a second paragraph.
- The built-in close control is a button with a screen-reader-only "Close" label; it sits in the
  top-right corner at every side and never traps the focus ring.
- A destructive footer action uses `variant="destructive"` plus a specific verb; the colour is never the
  only signal.

## Responsive behavior

A right or left sheet is `w-3/4` capped at `sm:max-w-sm`; a top or bottom sheet spans the width with an
auto height. Long content should scroll inside a wrapper (see "A long list"), so the footer stays
reachable and the page behind does not move.

## Performance

- One popup tree is mounted only while open; the overlay and panel unmount after the exit.
- Animates `opacity` and `transform` only: the panel is `fixed` at its edge, so nothing reflows and the
  page behind never reads layout. The travel is a percentage of the panel's own box, never a measured
  viewport distance.
- One measured block-size owner serves the panel's natural height; a side panel's inline size is never
  interpolated, so text does not rewrap per frame.
- The close control is a `Button`, so its press feedback follows the same motion clock as the sheet.

## Notes for AI

- Use `sheet` for a task beside the page; use `alert-dialog` when the answer must be deliberate, and
  `popover` when the content is small and anchored to a control.
- Always render `SheetTitle`; put the side effect of closing (reset, discard) in the footer, not in the
  title.
- Name the footer action after its effect ("Apply filters"), not "OK".
- If the sheet opens a form, remember P11: the sheet renders invalid state from `aria-invalid` but never
  validates anything itself.

---

Full index: https://cadence.dev/llms.txt
