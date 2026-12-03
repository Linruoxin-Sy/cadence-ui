# Dropdown Menu

> Row actions, filters, and view settings behind one button.

- Registry item: https://cadence.dev/r/dropdown-menu.json
- Install: `npx shadcn@latest add @cadence/dropdown-menu`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: popup.anchored, exit.fade, geometry.resize, state.color, state.morph, text.change

## Installation

**Command**

```install
npx shadcn@latest add @cadence/dropdown-menu
```

The examples compose `@cadence/button`; install that item alongside the menu when copying them.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react lucide-react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: dropdown-menu](https://cadence.dev/r/dropdown-menu.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function RowActions() {
  const [result, setResult] = useState("No action yet");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => setResult("Renamed locally")}>Rename</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setResult("Duplicated locally")}>Duplicate</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuGroup>
                  {["Backlog", "In review", "Done"].map((value) => (
                    <DropdownMenuItem key={value} onClick={() => setResult(`Moved to ${value}`)}>
                      {value}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="destructive" onClick={() => setResult("Deleted locally")}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm text-muted-foreground">
        {result}
      </p>
    </div>
  );
}
```

## Items, shortcuts, and destructive actions

Default and destructive items are directly visible in one menu. inset aligns text with state indicators. Shortcut text is a visual hint, not a registered binding. closeOnClick=false keeps the local Keep open action available; other commands record a local result and close. No resource is deleted.

<ComponentExample name="items" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function MenuCommands() {
  const [result, setResult] = useState("No command yet");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Commands</DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => setResult("Edit selected")}>
              Edit<DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem inset closeOnClick={false} onClick={() => setResult("Still open")}>
              Keep open
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={() => setResult("Delete selected locally")}>
              Delete<DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm">
        {result}
      </p>
    </div>
  );
}
```

## Checkbox and radio items

The caller owns Comments and Density; Description is an independent uncontrolled item. Choosing these keeps the menu open so several settings can change in one visit. Their indicators expose aria-checked and animate at the authored timing. The status reads back local values only.

<ComponentExample name="selection" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function ViewMenu() {
  const [comments, setComments] = useState(false);
  const [density, setDensity] = useState("comfortable");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>View</DropdownMenuTrigger>
        <DropdownMenuContent className="w-52">
          <DropdownMenuGroup>
            <DropdownMenuLabel inset>Show</DropdownMenuLabel>
            <DropdownMenuCheckboxItem defaultChecked inset>
              Description
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={comments} onCheckedChange={setComments}>
              Comments
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup aria-label="Density" value={density} onValueChange={setDensity}>
            <DropdownMenuLabel>Density</DropdownMenuLabel>
            <DropdownMenuRadioItem value="compact" inset>
              Compact
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm">
        Comments: {comments ? "shown" : "hidden"}; density: {density}
      </p>
    </div>
  );
}
```

## Submenus

The submenu has its own portal and shares the surface motion contract. ArrowRight opens it and ArrowLeft returns to the parent trigger; hover also opens it. The parent also offers a direct Keep here command. The inset submenu records a different local destination when an item runs.

<ComponentExample name="submenus" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function MoveMenu() {
  const [destination, setDestination] = useState("Not moved");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Move item</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => setDestination("Current group")}>Keep here</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger inset>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuGroup>
                  {["Backlog", "Review"].map((value) => (
                    <DropdownMenuItem key={value} onClick={() => setDestination(value)}>
                      {value}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm">
        {destination}
      </p>
    </div>
  );
}
```

## Grouping

A label inside DropdownMenuGroup gives that group its accessible name. A label outside a group is only a visible caption, as Density is in the preceding radio example. Use separators between distinct command groups.

<ComponentExample name="grouping" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function GroupedMenu() {
  const [result, setResult] = useState("No grouped action yet");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Grouped actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Project commands</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuLabel inset>Pull request</DropdownMenuLabel>
            <DropdownMenuItem inset onClick={() => setResult("Review selected locally")}>
              Review
            </DropdownMenuItem>
            <DropdownMenuItem inset onClick={() => setResult("Summary selected locally")}>
              Copy summary
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>History</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setResult("Activity selected locally")}>View activity</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm">
        {result}
      </p>
    </div>
  );
}
```

## Controlled open

The external action opens the same controlled menu. A unique triggerId preserves the actual anchor. The caller owns the open flag and records local actions; native Escape and outside dismissal still work.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function ControlledMenu() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("No action");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open externally
      </Button>
      <DropdownMenu open={open} onOpenChange={setOpen} triggerId={id}>
        <DropdownMenuTrigger id={id} render={<Button variant="outline" />}>
          Controlled actions
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => setResult("Copied locally")}>Copy</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm">
        {result}
      </p>
    </div>
  );
}
```

## Disabled controls

The disabled trigger cannot open a menu. In the second menu, disabled commands, checkbox, radio and submenu triggers stay visible but cannot run. Base UI keeps disabled items keyboard-focusable so their unavailable state can be discovered. The enabled Done item remains available.

<ComponentExample name="disabled" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function DisabledMenus() {
  return (
    <div className="flex flex-wrap gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger disabled render={<Button variant="outline" />}>
          Disabled trigger
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem>Unavailable</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Unavailable commands</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem disabled>Delete locked item</DropdownMenuItem>
            <DropdownMenuCheckboxItem disabled defaultChecked>
              Locked visibility
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuRadioGroup defaultValue="locked">
            <DropdownMenuRadioItem value="locked" disabled>
              Locked density
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuGroup>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger disabled>Unavailable destination</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuGroup>
                  <DropdownMenuItem>Never opened</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuItem>Done</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
```

## Placement

Each menu prefers a fixed physical side. Collision detection may flip or shift it inside the viewport. The default is bottom with a 4px gap.

<ComponentExample name="sides" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function MenuSides() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["top", "right", "bottom", "left"] as const).map((value) => (
        <DropdownMenu key={value}>
          <DropdownMenuTrigger render={<Button variant="outline" />}>{value}</DropdownMenuTrigger>
          <DropdownMenuContent side={value} className="w-52">
            <DropdownMenuGroup>
              <DropdownMenuItem>Close menu</DropdownMenuItem>
              <DropdownMenuItem>Done</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </div>
  );
}
```

## Alignment

Compare the three alignments independently of the placement side. Alignment is relative to the trigger; default align is start and alignOffset is zero.

<ComponentExample name="alignments" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function MenuAlignments() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["start", "center", "end"] as const).map((value) => (
        <DropdownMenu key={value}>
          <DropdownMenuTrigger render={<Button variant="outline" />}>{value}</DropdownMenuTrigger>
          <DropdownMenuContent align={value} className="w-52">
            <DropdownMenuGroup>
              <DropdownMenuItem>Close menu</DropdownMenuItem>
              <DropdownMenuItem>Done</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </div>
  );
}
```

## Logical placement

Logical placement follows the direction provider: RTL inline-start prefers right and inline-end prefers left. Physical sides remain physical. The width cap follows Base UI's available-width variable so the panel fits the chosen side on a narrow viewport.

<ComponentExample name="logical-sides" />

```tsx
"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function LogicalMenus() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <div className="flex flex-wrap gap-3">
          {(["inline-start", "inline-end"] as const).map((value) => (
            <DropdownMenu key={value}>
              <DropdownMenuTrigger render={<Button variant="outline" />}>{value}</DropdownMenuTrigger>
              <DropdownMenuContent side={value} className="w-52 max-w-(--available-width)">
                <DropdownMenuGroup>
                  <DropdownMenuItem>Close menu</DropdownMenuItem>
                  <DropdownMenuItem>Done</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
        </div>
      </div>
    </DirectionProvider>
  );
}
```

## Non-modal menu

Compare modal true and false. Both keep the usual command keyboard path and dismiss on Escape; false permits outside pointer interaction while the menu is open. Use a popover when the panel contains a task form.

<ComponentExample name="modality" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/cadence/dropdown-menu";

export function MenuModality() {
  return (
    <div className="flex flex-wrap gap-3">
      {[true, false].map((modal) => (
        <DropdownMenu key={String(modal)} modal={modal}>
          <DropdownMenuTrigger render={<Button variant="outline" />}>{String(modal)}</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem>Copy</DropdownMenuItem>
              <DropdownMenuItem>Done</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </div>
  );
}
```

## When to use

- A row of actions behind one trigger: a table row, a card, a file.
- A filter or view setting where the panel stays open while several options change.
- A command list too long for a toolbar and too short to need search.

## When not to use

- A list of links for ordinary site navigation. Use a `navigation-menu` or plain links;
  a navigational command in a menu retains the menu's keyboard behavior.
- A value you select and read back. Use `select`, which keeps the chosen value in the trigger.
- A destructive answer that must be confirmed. Use `alert-dialog`; a menu item is a
  one-keystroke action and closes immediately.
- More than about a dozen entries, or entries the user has to search. Use `command`.

## API

### `DropdownMenu`

| Prop           | Type                       | Default | Description                                     |
| -------------- | -------------------------- | ------- | ----------------------------------------------- |
| `open`         | `boolean`                  | –       | Controlled open state.                          |
| `defaultOpen`  | `boolean`                  | `false` | Uncontrolled initial state.                     |
| `onOpenChange` | `(open: boolean) => void`  | –       | Fires on every open and close, including Escape. |
| `modal`        | `boolean`                  | `true`  | Limits outside pointer interaction and locks desktop scrolling. Tab dismisses the menu. |

### `DropdownMenuTrigger`

Native button props and `render`. The trigger owns `aria-haspopup="menu"` and
`aria-expanded`; pass a `Button` through `render` rather than wrapping one, so those land on
the element the user presses.

### `DropdownMenuContent`

| Prop          | Type                                          | Default    | Description                                    |
| ------------- | --------------------------------------------- | ---------- | ---------------------------------------------- |
| `side`        | `"top" \| "bottom" \| "left" \| "right"`      | `"bottom"` | Preferred side; flips when there is no room.   |
| `align`       | `"start" \| "center" \| "end"`                 | `"start"`  | Alignment along the trigger's edge.            |
| `sideOffset`  | `number`                                      | `4`        | Gap between trigger and panel, in pixels.       |
| `alignOffset` | `number`                                      | `0`        | Shift along the alignment axis.                 |
| `className`   | string or Base UI state callback                                      | –          | Merged last.                                    |

### `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem`

| Part                     | Props                                                              | Notes                                             |
| ------------------------ | ------------------------------------------------------------------ | ------------------------------------------------- |
| `DropdownMenuItem`       | `onClick`, `disabled`, `inset`, `variant`, `closeOnClick`            | `variant`: `"default" \| "destructive"`.          |
| `DropdownMenuCheckboxItem` | `checked`, `defaultChecked`, `onCheckedChange`, `inset`            | Keeps the menu open.                              |
| `DropdownMenuRadioGroup` | `value`, `defaultValue`, `onValueChange`                            | One selection for the group.                      |
| `DropdownMenuRadioItem`  | `value` (required), `disabled`, `inset`                             | Keeps the menu open.                              |
| `DropdownMenuSub`        | –                                                                  | Groups a submenu trigger and its content.         |
| `DropdownMenuSubTrigger` | `disabled`, `inset`                                                | Renders the chevron.                              |
| `DropdownMenuSubContent` | Same as `DropdownMenuContent`                                      | `side="right"`, `alignOffset={-3}` by default.    |

### `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator`

`DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator`,
`DropdownMenuShortcut`, `DropdownMenuPortal`.

## Motion contract

Authored intensity is **medium**: Dropdown Menu owns one anchored popup presence per open branch, its measured shell, scoped row and popup paint, indicator marks and plain row/label text while Base UI keeps placement, roving focus, typeahead and unmount.

| Phase                       | Properties                                                                                                                  | Token                                                   | Interruptible                                        |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------- |
| open                        | popup `opacity 0 → 1` with a short approach along the side Base UI resolved                                                   | `popup.anchored/one-shot` · `duration.fast`              | yes, a reversal continues from the current paint      |
| close                       | popup `opacity → 0`; the anchor does not move                                                                                | `exit.fade/one-shot` · `duration.fast`                   | yes (reopen mid-exit)                                 |
| content revision            | clamped measured popup width and height while the branch is open                                                             | `geometry.resize/measured` · `spring.sizeCompact`        | yes, retargets from the current size                  |
| item and shell paint        | scoped row surface/foreground and the popup, label, shortcut and separator paint; focus or an unprovable palette is immediate | `state.color/css-transition` · `duration.fast`           | yes, latest committed colour                          |
| checkbox / radio change     | mark `opacity` plus the preset's `scale.in` pose                                                                              | `state.morph/one-shot` · `spring.snappy`                 | yes, the slot retargets in place                      |
| plain row / label text      | changed graphemes only, no stagger                                                                                            | `text.change/changed-runs` · `duration.instant` exit / `duration.fast` enter | yes, the newest diff replaces the old target          |

The popup approach uses the shared anchored-presence executor: the positioner keeps its own transform and
`--transform-origin`, `sideOffset` and `alignOffset` are never interpolated, and a collision flip settles the panel on
its new side instead of travelling through the old one. The approach reads the panel's own 4 px offset, so no distance
literal is written here. Each mounted branch — the root menu and every submenu — is its own controller instance with
its own slot, so a submenu never reuses the parent's measured box or presence envelope.

The highlighted row is a colour change, not motion: `data-highlighted` switches the item's surface, and one scoped
`state.color` owner per row writes it. A travelling highlight would be a shared element across items — `layout.move`,
which belongs to `tabs` and `toggle-group`, not to a menu that can be entered at any row. Checkbox and radio marks
keep their independent state; there is no shared selection pill.

Each portal resolves token durations from its local provider. A nested provider inherits the clock
its CSS does not override. An action that cannot prove its target commits immediately and cancels the
running writer; a zero duration settles every property on the first frame. Restoring the clock never
replays an entrance. Base UI `className(state)` and `style(state)` callbacks are evaluated
before merging; caller utilities and styles win. Native `render`, events, refs and focus remain owned
by the primitive.

A plain item, group-label or shortcut string is diffed into changed runs; a rich item or label child (links, mixed
JSX, render callbacks) keeps its own content and is never split by the menu. An explicit `AnimatedNumber` child may
roll its own count; the menu never infers a quantity from a numeric-looking command name or shortcut.

## Keyboard interactions

| Keys                      | Action                                                              |
| ------------------------- | ------------------------------------------------------------------- |
| `Enter` / `Space` / `ArrowDown` | Opens the menu and highlights the first item.                 |
| `ArrowDown` / `ArrowUp`   | Moves the highlight; it wraps at the ends.                          |
| `Home` / `End`            | First and last item.                                                |
| Typeahead letters         | Highlights the next item whose label starts with them.              |
| `Enter` / `Space`         | Runs the highlighted item and closes the menu.                      |
| `ArrowRight`              | Opens the highlighted submenu; `ArrowLeft` closes it.               |
| `Escape`                  | Closes the menu, returns focus to the trigger, runs nothing.        |
| `Tab`                     | Closes the menu and moves to the next control in the page.          |

## Accessibility

- Base UI wires the trigger with `aria-haspopup="menu"` and `aria-expanded`, and renders the
  panel as `role="menu"` with `menuitem`, `menuitemcheckbox`, and `menuitemradio` parts.
- For a navigational command, use `DropdownMenuItem render={<a href="…" />}`. The anchor
  keeps its `href` and receives `role="menuitem"` and Base UI's focus and activation behavior.
  Do not nest a second interactive link inside an item.
- `DropdownMenuLabel` inside a `DropdownMenuGroup` is the group's accessible name. Outside a
  group it is a caption: visible to sighted users, not announced as a label.
- `DropdownMenuShortcut` is text, not a binding. Announce the shortcut in the item's label
  only when it is registered, or the reader is told about a key that does nothing.
- The default modal mode limits outside pointer interaction and locks desktop scrolling. `Tab`
  still dismisses the menu and continues the page order; this is not a dialog focus trap.

## Responsive behavior

The panel caps at `--available-height` and scrolls. The positioner can flip the side and
shift along the cross axis, but caller-defined widths can still exceed the available space
in side placements. Cap them with `max-w-(--available-width)` and verify open bounds;
reduce the `min-w-[8rem]` minimum too if the available space is narrower.
On touch, the menu opens on tap and
the highlighted item follows the tap; there is no hover state to design around. `min-w-[8rem]`
keeps short menus readable, and the panel does not stretch to the trigger's width — a menu
is as wide as its widest item.

## Performance

- One portal per open menu; closing unmounts it after the owned exit and Base UI's own completion.
- The popup animates `opacity` and one short `transform` on one element, plus a clamped measured
  `width`/`height` only for a known content revision. No per-frame JavaScript runs for those writes.
- Items carry no entrance of their own: a row owns only its scoped colour family, and a plain row or
  label string replaces changed graphemes in place. The check/radio mark animates two properties on a
  14px span.
- A page with a dozen closed menus pays for one component's source,
  no mounted popups, and no timers.

## Notes for AI

- Put the action on `onClick`. Base UI's menu item has no `onSelect`; a handler that only
  exists on `onSelect` never fires.
- Pass the trigger through `render` so `aria-haspopup` lands on the button, not on a wrapper.
- Group items before labelling them: a `DropdownMenuLabel` outside a `DropdownMenuGroup` is a
  caption, and a group without a label is announced as an unnamed group.
- Do not put a form with validation inside a menu. A menu is a list of commands; `popover`
  is the surface for controls.

The popup owns its `duration.fast` presence clock on the scoped tokens. A nested provider inherits
the clock its CSS does not override, and an action that cannot prove its target reaches it with
zero duration and no delay. A retained popup renders its final state without replaying the
entrance, and Base UI still completes its own exit protocol. Function-valued popup `className` and
`style` receive Base UI state and merge after the component defaults.

---

Full index: https://cadence.dev/llms.txt
