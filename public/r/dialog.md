# Dialog

> Focused tasks such as renaming, inviting, or confirming.

- Registry item: https://cadence.dev/r/dialog.json
- Install: `npx shadcn@latest add @cadence/dialog`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: enter.pop, exit.fade, geometry.resize, state.color, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/dialog
```

This also installs `button`, whose variant classes style the built-in close controls.
The editing example additionally uses `@cadence/field` and `@cadence/input`.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react lucide-react motion clsx tailwind-merge class-variance-authority
   ```

2. Copy and paste the following code into your project.

   [Source files: dialog](https://cadence.dev/r/dialog.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/cadence/dialog";
import { Field, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";
import { CadenceProvider } from "@/components/cadence/lib/provider";

export function EditingDialog() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("cadence-ui");
  const [saved, setSaved] = useState("cadence-ui");
  return (
    <div className="flex flex-col items-start gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>Rename project</DialogTrigger>
        <DialogContent>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSaved(name);
              setOpen(false);
            }}
          >
            <DialogHeader>
              <DialogTitle>Rename project</DialogTitle>
              <DialogDescription>The URL stays the same. Existing links keep working.</DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor={id}>Project name</FieldLabel>
              <Input id={id} value={name} onValueChange={setName} required />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
              <Button type="submit">Save name</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p className="text-sm text-muted-foreground" role="status">
        Project: {saved}
      </p>
    </div>
  );
}
```

## Editing a project

The form owns its draft and saved name. Save submits the form and closes it; Cancel dismisses without saving. Reopening keeps the caller-owned draft. Each instance uses its own ID and state.

<ComponentExample name="editing" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/cadence/dialog";
import { Field, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";
import { CadenceProvider } from "@/components/cadence/lib/provider";

export function EditingDialog() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("cadence-ui");
  const [saved, setSaved] = useState("cadence-ui");
  return (
    <div className="flex flex-col items-start gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>Rename project</DialogTrigger>
        <DialogContent>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSaved(name);
              setOpen(false);
            }}
          >
            <DialogHeader>
              <DialogTitle>Rename project</DialogTitle>
              <DialogDescription>The URL stays the same. Existing links keep working.</DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor={id}>Project name</FieldLabel>
              <Input id={id} value={name} onValueChange={setName} required />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
              <Button type="submit">Save name</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p className="text-sm text-muted-foreground" role="status">
        Project: {saved}
      </p>
    </div>
  );
}
```

## Controlled

An external application action can open the dialog without a DialogTrigger. The root reports Escape and outside dismissal through onOpenChange; the caller closes after finishing. Base UI restores focus to the previously focused opener when there is no trigger.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/cadence/dialog";
import { Field, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";
import { CadenceProvider } from "@/components/cadence/lib/provider";

export function ControlledDialog() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open from application state
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Application-owned dialog</DialogTitle>
            <DialogDescription>
              The caller owns open. Escape and outside presses still report changes.
            </DialogDescription>
          </DialogHeader>
          <Button onClick={() => setOpen(false)}>Finish task</Button>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-sm text-muted-foreground">
        Dialog {open ? "open" : "closed"}
      </p>
    </div>
  );
}
```

## Without the built-in close button

showCloseButton=false removes only the corner control. Supply a visible DialogClose; Escape and outside dismissal still work.

<ComponentExample name="without-close" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/cadence/dialog";
import { Field, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";
import { CadenceProvider } from "@/components/cadence/lib/provider";

export function WithoutCloseDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Review changes</DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Review changes</DialogTitle>
          <DialogDescription>
            The corner button is hidden. This visible action and Escape still close the dialog.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button />}>Done reviewing</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

## Footer with a close action

DialogFooter showCloseButton adds a Close action. Preparing the export updates caller state and keeps the panel open; closing remains a separate action.

<ComponentExample name="footer-close" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/cadence/dialog";
import { Field, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";
import { CadenceProvider } from "@/components/cadence/lib/provider";

export function FooterCloseDialog() {
  const [prepared, setPrepared] = useState(false);
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Export details</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Export details</DialogTitle>
          <DialogDescription>Prepare the export without dismissing the panel.</DialogDescription>
        </DialogHeader>
        <p role="status" className="text-sm">
          {prepared ? "Export prepared" : "Ready to export"}
        </p>
        <DialogFooter showCloseButton>
          <Button onClick={() => setPrepared(true)}>Prepare export</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

## Long content

Constrain the panel height and enable overflow-y-auto when its body is long. The panel scrolls independently and the final Close action remains reachable. The component does not impose a scrolling height for every consumer. Initial focus targets the heading so opening a long panel starts at the top; Tab can then reach its close controls.

<ComponentExample name="long-content" />

```tsx
"use client";

import { useRef } from "react";
import { Button } from "@/components/cadence/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/cadence/dialog";

export function LongContentDialog() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Read the changelog</DialogTrigger>
      <DialogContent initialFocus={titleRef} className="max-h-[70vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle ref={titleRef} tabIndex={-1}>Release notes</DialogTitle>
          <DialogDescription>Scroll this panel to read every change.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 text-sm text-muted-foreground">
          {Array.from({ length: 16 }, (_, index) => index + 1).map((change) => (
            <p key={change}>
              Change {change}: Components keep their native semantics, caller-owned data, and documented
              motion behavior.
            </p>
          ))}
        </div>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  );
}
```

## Modal and non-modal behavior

The fixed triggers cover modal=true (the default), false, and trap-focus. True traps focus and locks page scrolling; false removes focus trapping and scroll locking; trap-focus retains the focus trap without locking page scrolling. DialogContent still renders its backdrop in every case, so an outside pointer press hits that backdrop and dismisses the panel; modal=false does not remove it. Use Popover for an anchored non-modal surface without this backdrop. Every panel still has a name and close action.

<ComponentExample name="modality" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/cadence/dialog";
import { Field, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";
import { CadenceProvider } from "@/components/cadence/lib/provider";

export function DialogModality() {
  return (
    <div className="flex flex-wrap gap-3">
      {([true, false, "trap-focus"] as const).map((modal) => (
        <Dialog key={String(modal)} modal={modal}>
          <DialogTrigger render={<Button variant="outline" />}>{String(modal)}</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Modal: {String(modal)}</DialogTitle>
              <DialogDescription>
                True traps focus and locks page scrolling; false removes the focus trap and scroll lock; trap-focus keeps the focus
                trap without scroll locking. DialogContent still renders a backdrop.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
```

## When to use

- A focused task that must interrupt the page: rename, invite, confirm.
- Content that needs a modal, a focus trap, and an obvious escape route.
- A short form whose result matters more than the page behind it.

## When not to use

- Non-blocking hints and menus; use `popover` or `tooltip`.
- Long multi-step flows; use a page or a wizard.
- Mobile sheets with drag gestures; use `drawer`.

## API

| Part | Props | Notes |
| --- | --- | --- |
| `Dialog` | `open`, `defaultOpen`, `onOpenChange`, `modal` | Base UI root; `modal` defaults to `true`, also accepts `false` or `"trap-focus"`. |
| `DialogTrigger` | native button props, `render` | Opens the dialog. |
| `DialogContent` | `showCloseButton`, `overlayClassName`, `overlayStyle`, `render`, `className` | Renders portal, overlay, and popup. `overlayClassName` / `overlayStyle` target only the built-in backdrop. |
| `DialogOverlay` | `className` | Only needed when replacing `DialogContent`. |
| `DialogClose` | native button props, `render` | Closes the dialog. |
| `DialogHeader` / `DialogFooter` | `className`; footer `showCloseButton=false` | Layout; footer can add a Close action. |
| `DialogTitle` | `className` | Required accessible name; a plain string or number keeps its own changed-text/number display. |
| `DialogDescription` | `className` | Optional supporting text; a plain string or number keeps its own changed-text/number display. |

## Motion contract

Authored intensity is **medium**: Dialog owns its panel and backdrop presence, the panel's measured block size, scoped paint and owned title/description display; Base UI keeps mounting, modality and focus.

Each portal surface resolves its own token clock; a nested provider inherits whatever its CSS does not override. Base parts accept `className(state)` and `style(state)`; caller values merge last. A zero duration settles every target on the first frame and retires the active writer.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| enter | backdrop opacity; panel opacity with a bounded `scale.in` envelope | `enter.pop/one-shot` · `duration.base` / `duration.fast` | yes, a reversal continues from the current paint |
| exit | panel and backdrop opacity only | `exit.fade/one-shot` · `duration.fast` | yes (reopen mid-exit) |
| content revision | clamped measured panel height while open | `geometry.resize/measured` · `spring.sizePanel` | yes, retargets from the current size |
| title / description text | changed graphemes only, no stagger | `text.change/changed-runs` | yes, the newest diff replaces the old target |
| direct numeric title / description quantity | changed place values only | `number.roll/reels` | yes, retargets the current reel |
| content / overlay / title / description paint | scoped surface or foreground colour; focus or an unprovable palette is immediate | `state.color/css-transition` | yes, latest committed colour |

The panel stays mounted while Base UI completes its own native close protocol, so reopening mid-exit
reverses the current paint. Focus, activation or selection inside an entering panel settles that panel
immediately while an independently owned backdrop may continue; Base UI retains focus, portal, modality
and completion ownership, including `preventUnmountOnClose`. The built-in close controls are native
buttons that reuse Button's variant classes; they keep native activation and static paint and add no
second Cadence writer. A caller-rendered `DialogClose` with Button acquires that Button's own owners.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Tab / Shift+Tab | Cycles focus inside the dialog. |
| Escape | Closes the dialog and returns focus to the trigger. |
| Enter / Space | Activates the focused control. |

## Accessibility

- Base UI provides `role="dialog"`, `aria-modal`, `aria-labelledby` / `aria-describedby`,
  focus trapping, focus return, scroll lock, and Escape handling.
- The close button is a real button with a screen-reader-only label.
- `DialogTitle` is required; a dialog without an accessible name is invalid.
- Base UI completes its own close protocol before unmounting, so focus is never
  lost mid-flight.

## Responsive behavior

The panel is centred and capped at `max-w-lg`; on narrow viewports it keeps a 1rem gutter.
For long content, the caller adds a maximum height and `overflow-y-auto`, as in Long content above,
so the popup scrolls independently. Hydrated open/close interactions require JavaScript; no-JS retains the triggers and readable examples.

## Performance

- One popup tree is mounted only while open, plus the exit retention Base UI needs.
- The panel reads its natural height once per known content revision; there is no
  animation loop and no per-frame layout read. Only the block axis is measured;
  the inline size stays laid out at its destination.

## Notes for AI

- Always render a `DialogTitle`; it is the accessible name.
- Keep the confirming action specific ("Delete project", not "OK").
- Do not animate height inside the dialog; mount content instead.

---

Full index: https://cadence.dev/llms.txt
