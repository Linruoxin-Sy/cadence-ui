# Context Menu

> Right-click actions on a file, row, or canvas.

- Registry item: https://cadence.dev/r/context-menu.json
- Install: `npx shadcn@latest add @cadence/context-menu`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: popup.anchored, exit.fade, geometry.resize, state.color, state.morph, text.change

## Installation

**Command**

```install
npx shadcn@latest add @cadence/context-menu
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react lucide-react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: context-menu](https://cadence.dev/r/context-menu.json)

3. Update the import paths to match your project setup.

## Usage

Right-click the focusable file target, or focus it and press Shift+F10. Open is a real
changelog link. Rename and Open with only update this local file label; application
commands, storage and authorization belong to the caller. Interactive menus need hydration;
the target, explanation and runnable code remain readable without JavaScript.

```tsx
"use client";

import { useState } from "react";
import { ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@/components/cadence/context-menu";

export function FileMenu() {
  const [name, setName] = useState("Roadmap.md");
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="flex h-24 w-56 flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-sm"
      >
        <span className="font-medium">{name}</span>
        <span className="text-xs text-muted-foreground">Right-click for actions</span>
      </ContextMenuTrigger>
      <ContextMenuContent aria-label="File actions">
        <ContextMenuGroup>
          <ContextMenuItem render={<a href="/docs/changelog" />}>Open</ContextMenuItem>
          <ContextMenuItem onClick={() => setName("Roadmap (renamed).md")}>Rename</ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Open with</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuGroup>
                <ContextMenuItem onClick={() => setName("Editor: Roadmap.md")}>Editor</ContextMenuItem>
                <ContextMenuItem onClick={() => setName("Preview: Roadmap.md")}>Preview</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}
```

## Where the panel opens

Right-click each fixed target. The panel is anchored to the cursor point, rather than to the target box. These four physical sides use an 8px gap and zero cross-axis offset so the difference is visible. Collision handling may flip the requested side near an edge; the default is right/start, with sideOffset=0 and alignOffset=4.

<ComponentExample name="sides" />

```tsx
"use client";

import { ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuTrigger } from "@/components/cadence/context-menu";

export function PointerSides() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <ContextMenu key={side}>
          <ContextMenuTrigger
            tabIndex={0}
            className="grid h-20 w-28 place-content-center rounded-md border border-dashed text-sm"
          >
            {side}
          </ContextMenuTrigger>
          <ContextMenuContent aria-label="File actions" side={side} sideOffset={8} alignOffset={0}>
            <ContextMenuGroup>
              <ContextMenuItem>Close menu</ContextMenuItem>
            </ContextMenuGroup>
          </ContextMenuContent>
        </ContextMenu>
      ))}
    </div>
  );
}
```

## Pointer alignment

Start, center and end align the panel against the cursor point along the cross axis. These are three separate bottom-side menus, not three configurations of a shared instance. Collision handling still shifts or flips the panel when space is limited.

<ComponentExample name="alignments" />

```tsx
"use client";

import { ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuTrigger } from "@/components/cadence/context-menu";

export function PointerAlignments() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["start", "center", "end"] as const).map((align) => (
        <ContextMenu key={align}>
          <ContextMenuTrigger
            tabIndex={0}
            className="grid h-20 w-28 place-content-center rounded-md border border-dashed text-sm"
          >
            {align}
          </ContextMenuTrigger>
          <ContextMenuContent aria-label="File actions" side="bottom" align={align} alignOffset={0} sideOffset={8}>
            <ContextMenuGroup>
              <ContextMenuItem>Close menu</ContextMenuItem>
            </ContextMenuGroup>
          </ContextMenuContent>
        </ContextMenu>
      ))}
    </div>
  );
}
```

## Logical sides in RTL

Logical inline-start and inline-end follow the direction provider. In this RTL example they request right and left respectively. The surrounding dir attribute also gives the native content its text direction. Install @base-ui/react alongside the component; it is already a Context Menu dependency.

<ComponentExample name="logical-sides" />

```tsx
"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuTrigger } from "@/components/cadence/context-menu";

export function LogicalPointerSides() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-wrap gap-3">
        {(["inline-start", "inline-end"] as const).map((side) => (
          <ContextMenu key={side}>
            <ContextMenuTrigger
              tabIndex={0}
              className="grid h-20 w-32 place-content-center rounded-md border border-dashed text-sm"
            >
              {side}
            </ContextMenuTrigger>
            <ContextMenuContent
              aria-label="File actions"
              side={side}
              alignOffset={0}
              sideOffset={8}
              className="max-w-(--available-width)"
            >
              <ContextMenuGroup>
                <ContextMenuItem>Close menu</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuContent>
          </ContextMenu>
        ))}
      </div>
    </DirectionProvider>
  );
}
```

## Beside a row menu

A visible row menu makes the same actions discoverable for touch and keyboard users. Share action data and callbacks; render ContextMenuItem inside ContextMenu and DropdownMenuItem inside DropdownMenu. Both routes below update the same local result. Also install @cadence/dropdown-menu and @cadence/button for this composition; no file is opened or renamed on a server.

<ComponentExample name="row-menu" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuTrigger } from "@/components/cadence/context-menu";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/cadence/dropdown-menu";

export function RowMenu() {
  const [result, setResult] = useState("No row action yet");
  const actions = ["Open", "Rename"];
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <ContextMenu>
          <ContextMenuTrigger tabIndex={0} className="rounded-md border border-dashed px-6 py-4 text-sm">
            Roadmap.md
          </ContextMenuTrigger>
          <ContextMenuContent aria-label="File actions">
            <ContextMenuGroup>
              {actions.map((action) => (
                <ContextMenuItem key={action} onClick={() => setResult(`${action} selected locally`)}>
                  {action}
                </ContextMenuItem>
              ))}
            </ContextMenuGroup>
          </ContextMenuContent>
        </ContextMenu>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>Row actions</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              {actions.map((action) => (
                <DropdownMenuItem key={action} onClick={() => setResult(`${action} selected locally`)}>
                  {action}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <p role="status" className="text-sm">
        {result}
      </p>
    </div>
  );
}
```

## Selection items

Checkbox and radio items stay open by default. Grid and sort belong to this example; Rulers demonstrates an uncontrolled default. Labels name the Show group and Sort radio group, while separators divide the sections. Inset keeps labels and plain text aligned with the reserved indicator space.

<ComponentExample name="selection" />

```tsx
"use client";

import { useState } from "react";
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/cadence/context-menu";

export function SelectionMenu() {
  const [grid, setGrid] = useState(true);
  const [sort, setSort] = useState("name");
  return (
    <div className="grid gap-3">
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} className="rounded-md border border-dashed px-6 py-4 text-sm">
          View options
        </ContextMenuTrigger>
        <ContextMenuContent aria-label="File actions">
          <ContextMenuGroup>
            <ContextMenuLabel inset>Show</ContextMenuLabel>
            <ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid} inset>
              Grid
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem defaultChecked>Rulers</ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuRadioGroup aria-label="Sort" value={sort} onValueChange={setSort}>
            <ContextMenuLabel>Sort</ContextMenuLabel>
            <ContextMenuRadioItem value="name" inset>
              Name
            </ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">Date modified</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuContent>
      </ContextMenu>
      <p role="status" className="text-sm">
        Grid: {grid ? "shown" : "hidden"}; sort: {sort}
      </p>
    </div>
  );
}
```

## Submenus

ArrowRight opens Open with; ArrowLeft returns to its parent trigger in LTR. The selected application is recorded locally and closes both panels. Each submenu owns its own portal; it is not a second root menu.

<ComponentExample name="submenus" />

```tsx
"use client";

import { useState } from "react";
import { ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@/components/cadence/context-menu";

export function Submenu() {
  const [result, setResult] = useState("Not opened");
  return (
    <div className="grid gap-3">
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} className="rounded-md border border-dashed px-6 py-4 text-sm">
          Open a file
        </ContextMenuTrigger>
        <ContextMenuContent aria-label="File actions">
          <ContextMenuGroup>
            <ContextMenuItem onClick={() => setResult("Default app")}>Default app</ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger inset>Open with</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuGroup>
                  {["Editor", "Preview"].map((app) => (
                    <ContextMenuItem key={app} onClick={() => setResult(app)}>
                      {app}
                    </ContextMenuItem>
                  ))}
                </ContextMenuGroup>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <p role="status" className="text-sm">
        {result}
      </p>
    </div>
  );
}
```

## Destructive and disabled items

Default and destructive commands are directly present in one menu. Rename and Keep open use inset; Keep open opts out of dismissal. F2 and the delete hint are text only: the component does not bind those shortcuts. Disabled command, checkbox, radio and submenu parts can receive keyboard focus but cannot activate. The second target disables the entire root: neither right-click nor Shift+F10 opens its Cadence menu. aria-disabled announces that state on the focusable div. Delete records a local result; production deletion and any confirmation belong to the caller.

<ComponentExample name="items" />

```tsx
"use client";

import { useState } from "react";
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@/components/cadence/context-menu";

export function ItemStates() {
  const [result, setResult] = useState("No command yet");
  return (
    <div className="grid gap-3">
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} className="rounded-md border border-dashed px-6 py-4 text-sm">
          File commands
        </ContextMenuTrigger>
        <ContextMenuContent aria-label="File actions">
          <ContextMenuGroup>
            <ContextMenuLabel inset>File</ContextMenuLabel>
            <ContextMenuItem inset onClick={() => setResult("Renamed locally")}>
              Rename<ContextMenuShortcut>F2</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem inset closeOnClick={false} onClick={() => setResult("Still open")}>
              Keep open
            </ContextMenuItem>
            <ContextMenuItem disabled onClick={() => setResult("Incorrectly activated")}>
              Locked command
            </ContextMenuItem>
            <ContextMenuCheckboxItem disabled defaultChecked>
              Locked visibility
            </ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuRadioGroup defaultValue="locked">
            <ContextMenuRadioItem disabled value="locked">
              Locked sort
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>
          <ContextMenuGroup>
            <ContextMenuSub>
              <ContextMenuSubTrigger disabled>Unavailable app</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuGroup>
                  <ContextMenuItem>Never opened</ContextMenuItem>
                </ContextMenuGroup>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem variant="destructive" onClick={() => setResult("Deleted locally")}>
              Delete<ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <ContextMenu disabled>
        <ContextMenuTrigger
          tabIndex={0}
          aria-disabled="true"
          className="rounded-md border border-dashed px-6 py-4 text-sm opacity-50"
        >
          Disabled target
        </ContextMenuTrigger>
        <ContextMenuContent aria-label="File actions">
          <ContextMenuGroup>
            <ContextMenuItem>Unavailable</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <p role="status" className="text-sm">
        {result}
      </p>
    </div>
  );
}
```

## Controlled open

The caller owns open and observes Base UI change reasons. Open at the target with a right-click or Shift+F10, then close through a caller-owned action or Escape. ContextMenu has no modal or triggerId prop in this installed API. Use its real target event to establish the cursor anchor; setting open=true from an unrelated button does not supply that point.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useState } from "react";
import { ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuTrigger } from "@/components/cadence/context-menu";

export function ControlledMenu() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("Not opened");
  return (
    <div className="grid gap-3">
      <ContextMenu
        open={open}
        onOpenChange={(value, details) => {
          setOpen(value);
          setReason(details.reason);
        }}
      >
        <ContextMenuTrigger tabIndex={0} className="rounded-md border border-dashed px-6 py-4 text-sm">
          Controlled target
        </ContextMenuTrigger>
        <ContextMenuContent aria-label="File actions">
          <ContextMenuGroup>
            <ContextMenuItem
              closeOnClick={false}
              onClick={() => {
                setReason("Caller closed");
                setOpen(false);
              }}
            >
              Close from caller
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <p role="status" className="text-sm">
        {open ? "Open" : "Closed"}: {reason}
      </p>
    </div>
  );
}
```

## When to use

- A canvas, map, or list of files where the object itself is the target.
- A table row with more actions than fit in a cell.
- A destructive action that should be one gesture away, not one visible button.

## When not to use

- An action a user needs to discover. A context menu is invisible until someone
  right-clicks; put the primary action in the row and keep the menu for the rest.
- A single toggle. Use a `checkbox` or `switch` that is always visible.
- The same list on a touch device only: a long-press competes with scroll and text
  selection. Keep a visible `dropdown-menu` as well.

## API

### `ContextMenu`

`open`, `defaultOpen`, `onOpenChange` and the remaining Base UI Context Menu root props.
The installed API omits `modal` and `triggerId`; it retains the underlying modal menu behavior.
Outside pointer interaction is blocked while open and desktop scrolling is locked.
Tab stays within the open panel. Shift+Tab or Escape closes the root menu and returns
focus to the target; activating an ordinary command also dismisses it.

### `ContextMenuTrigger`

Native div props and `render`. The trigger is the area that listens for `contextmenu` and
long-press; it renders a `div` by default, so give it the box you want to be right-clickable.

### `ContextMenuContent`

| Prop          | Type                                     | Default     | Description                                   |
| ------------- | ---------------------------------------- | ----------- | --------------------------------------------- |
| `side`        | `"top" \| "bottom" \| "left" \| "right" \| "inline-start" \| "inline-end"` | `"right"`   | Requested side from the cursor; collisions may flip it. |
| `align`       | `"start" \| "center" \| "end"`            | `"start"`   | Alignment along that side.                    |
| `sideOffset`  | `number`                                 | `0`         | Gap from the pointer.                         |
| `alignOffset` | `number`                                 | `4`         | Shift along the alignment axis.               |
| `className`   | string or Base UI state callback                                 | –           | Merged last.                                  |

### `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioItem`

`ContextMenuItem` (`onClick`, `disabled`, `inset`, `variant`), `ContextMenuCheckboxItem`,
`ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuSub`, `ContextMenuSubTrigger`,
`ContextMenuSubContent` — the same parts and props as `dropdown-menu`, with context-menu
slots.

### `ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator`

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`,
`ContextMenuPortal`.

## Motion contract

Authored intensity is **medium**: Context Menu owns one anchored popup presence per open branch at the invocation point, its measured shell, scoped row and popup paint, indicator marks and plain row/label text while Base UI keeps the pointer origin, placement, roving focus and unmount.

| Phase                   | Properties                                                                                                                       | Token                                                                       | Interruptible                                   |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------- |
| open                    | popup `opacity 0 → 1` with a short approach along the side Base UI resolved                                                        | `popup.anchored/one-shot` · `duration.fast`                                  | yes, a reversal continues from the current paint |
| close                   | popup `opacity → 0`; the invocation point does not move                                                                            | `exit.fade/one-shot` · `duration.fast`                                       | yes (reopen mid-exit)                            |
| content revision        | clamped measured popup width and height while the branch is open                                                                   | `geometry.resize/measured` · `spring.sizeCompact`                            | yes, retargets from the current size              |
| item and shell paint    | scoped row surface/foreground and the popup, label, shortcut and separator paint; focus or an unprovable palette is immediate       | `state.color/css-transition` · `duration.fast`                               | yes, latest committed colour                      |
| checkbox / radio change | mark `opacity` plus the preset's `scale.in` pose                                                                                   | `state.morph/one-shot` · `spring.snappy`                                     | yes, the slot retargets in place                  |
| plain row / label text  | changed graphemes only, no stagger                                                                                                 | `text.change/changed-runs` · `duration.instant` exit / `duration.fast` enter | yes, the newest diff replaces the old target      |

The panel approaches from the side Base UI resolved, at the invocation point rather than at a
control: `createAnchoredPresence` writes `opacity` and one short `transform` on the popup only,
while the positioner keeps its own coordinates and `--transform-origin`. `sideOffset` and
`alignOffset` are never interpolated, and a collision flip settles the panel on its new side
instead of travelling through the old one. The approach reads the panel's own 4 px offset, so no
distance literal is written here. Each mounted branch — the root menu and every submenu — is its
own controller instance with its own registered slot, so a submenu never reuses the parent's
measured box or presence envelope.

The highlighted row is a colour change, not motion: `data-highlighted` switches the item's
surface, and one scoped `state.color` owner per row writes it. A travelling highlight would be a
shared element across items — `layout.move`, which belongs to `tabs` and `toggle-group`, not to a
menu that can be entered at any row. Checkbox and radio marks keep their independent state; there
is no shared selection pill.

Each portal resolves token durations from its local provider, and a nested provider
inherits whatever its CSS does not override. A reversal cancels the approach, the
mark scale and measured geometry while keeping the short opacity and colour feedback;
an action that cannot prove its target settles every property on the first frame and
cancels the running writers. A token change never remounts the target or clears
caller-owned selection. Base UI `className(state)` and
`style(state)` callbacks are evaluated before merging; caller utilities and styles win. Native
`render`, events, refs and focus remain owned by the primitive.

A plain item, group-label or shortcut string is diffed into changed runs; a rich item or label
child (links, mixed JSX, render callbacks) keeps its own content and is never split by the menu. An
explicit `AnimatedNumber` child may roll its own count; the menu never infers a quantity from a
numeric-looking command name, shortcut or radio value.

## Keyboard interactions

| Keys                      | Action                                                        |
| ------------------------- | ------------------------------------------------------------- |
| `Shift+F10` / Context Menu key | Opens the menu at the focused element.                   |
| `ArrowDown` / `ArrowUp`   | Moves the highlight.                                          |
| Typeahead letters         | Highlights the next item starting with them.                  |
| `Enter` / `Space`         | Runs the highlighted item.                                    |
| `ArrowRight` / `ArrowLeft` | Opens or closes a submenu.                                   |
| `Escape`                  | Closes the menu and returns focus to the trigger.             |
| `Tab`                     | Keeps focus in the open context menu.                         |
| `Shift+Tab`               | Closes the root menu and returns focus to the target.         |

## Accessibility

- The trigger keeps the browser's own `contextmenu` event: the menu opens from the keyboard
  with `Shift+F10` or the dedicated key, which is what a screen reader user presses.
- The panel is `role="menu"` and the items are `menuitem` / `menuitemcheckbox` /
  `menuitemradio`, so "right-click for options" is announced as a menu, not as a tooltip.
- On touch, Base UI opens the menu on a long press and cancels it if the finger moves —
  which is why the same actions must also be reachable from a visible control.
- Escape restores focus to the target. The installed Context Menu uses a modal focus manager
  internally: Tab stays within the open menu, while Shift+Tab closes the root menu and
  returns focus to the target. Unlike Dropdown Menu, it does not expose a modal prop.
  Keep Escape and visible command paths available.

## Responsive behavior

The panel flips to the side with room and shifts along the cross axis to stay inside the
viewport, so a right-click near the bottom-right corner opens up and to the left. On a
narrow screen it caps its height at `--available-height` and scrolls. The caller must
contain unusually wide content; the RTL example caps width at `--available-width`.

## Performance

- One portal per open panel, including an additional portal for a submenu; closing unmounts it
  after the owned exit and Base UI's own completion.
- The popup animates `opacity` and one short `transform` on one element, plus a clamped measured
  `width`/`height` only for a known content revision. No per-frame JavaScript runs for those writes.
- Items carry no entrance of their own: a row owns only its scoped colour family, and a plain row or
  label string replaces changed graphemes in place. The check/radio mark animates two properties on a
  14px span.
- Base UI owns target and item event handling; the example adds no per-frame positioning loop.
- The item and submenu parts share their classes with
  `dropdown-menu` but not its file, so the two install independently.

## Notes for AI

- Use `onClick` for the action; there is no `onSelect` on Base UI's menu item.
- Do not hide the only path to an action behind a context menu — pair it with a visible
  control, because a context menu is undiscoverable and unavailable on most touch flows.
- `ContextMenuTrigger` is the right-click area, so its content is what the user aims at;
  avoid making the whole page a trigger.

---

Full index: https://cadence.dev/llms.txt
