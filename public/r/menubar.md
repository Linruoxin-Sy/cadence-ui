# Menubar

> Application menus along the top of a window.

- Registry item: https://cadence.dev/r/menubar.json
- Install: `npx shadcn@latest add @cadence/menubar`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: data.transition, popup.anchored, exit.fade, geometry.resize, state.color, state.morph, text.change

## Installation

**Command**

```install
npx shadcn@latest add @cadence/menubar
```

The Controlled opening example also composes `@cadence/button`; install that item alongside Menubar when copying it.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion clsx tailwind-merge lucide-react
   ```

2. Copy and paste the following code into your project.

   [Source files: menubar](https://cadence.dev/r/menubar.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/cadence/menubar";

export function EditorMenubar() {
  const [result, setResult] = useState("No command yet");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Menubar aria-label="Editor">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarItem onClick={() => setResult("New local document")}>New</MenubarItem>
              <MenubarItem onClick={() => setResult("Saved locally")}>Save</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarItem onClick={() => setResult("Undo selected locally")}>Undo</MenubarItem>
              <MenubarItem onClick={() => setResult("Redo selected locally")}>Redo</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Help</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarItem render={<a href="/docs/changelog" />}>Changelog</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p role="status" className="text-sm text-muted-foreground">{result}</p>
    </div>
  );
}
```

## Moving between menus

The bar coordinates sibling menus. Use Left/Right to move between horizontal triggers and between open menus. The first fixed bar uses the default looping focus; the second sets `loopFocus={false}` so traversal stops at either end.

Current limitation: after opening menus with the pointer and dismissing them with Escape, moving to a previously dismissed neighbour can focus its trigger while leaving the earlier panel open. Press Enter on the focused trigger to open that menu. This also occurs with unstyled Base UI primitives, independent of Cadence motion. This pointer-history case remains an unresolved keyboard regression; fresh keyboard traversal is shown below.

<ComponentExample name="traversal" />

```tsx
"use client";

import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/cadence/menubar";

export function MenuTraversal() {
  return (
    <div className="flex flex-wrap gap-3">
      {[true, false].map((loopFocus) => (
        <Menubar key={String(loopFocus)} loopFocus={loopFocus} aria-label={loopFocus ? "Looping menus" : "Bounded menus"}>
          {["File", "Edit", "View"].map((label) => (
            <MenubarMenu key={label}>
              <MenubarTrigger>{label}</MenubarTrigger>
              <MenubarContent>
                <MenubarGroup><MenubarItem>{label} command</MenubarItem></MenubarGroup>
              </MenubarContent>
            </MenubarMenu>
          ))}
        </Menubar>
      ))}
    </div>
  );
}
```

## Horizontal and vertical

Orientation changes roving-focus keys, not layout classes. The vertical bar supplies `h-auto flex-col items-stretch` and places its panels on the right; the horizontal bar keeps the defaults. Up/Down traverses vertical triggers before a menu opens.

<ComponentExample name="orientation" />

```tsx
"use client";

import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/cadence/menubar";

export function MenuOrientations() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      {(["horizontal", "vertical"] as const).map((orientation) => (
        <Menubar key={orientation} orientation={orientation} aria-label={`${orientation} menus`}
          className={orientation === "vertical" ? "h-auto flex-col items-stretch" : undefined}>
          {["File", "Edit"].map((label) => (
            <MenubarMenu key={label}>
              <MenubarTrigger>{label}</MenubarTrigger>
              <MenubarContent side={orientation === "vertical" ? "right" : "bottom"}>
                <MenubarGroup><MenubarItem>{label} command</MenubarItem></MenubarGroup>
              </MenubarContent>
            </MenubarMenu>
          ))}
        </Menubar>
      ))}
    </div>
  );
}
```

## Shortcuts and groups

A `MenubarLabel` inside its `MenubarGroup` names that group. `inset` aligns labels and commands with selection marks. `MenubarShortcut` is a text hint only: this local example does not register a global shortcut or export a file. The Changelog item is a real link.

<ComponentExample name="grouping" />

```tsx
"use client";

import { useState } from "react";
import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from "@/components/cadence/menubar";

export function GroupedCommands() {
  const [result, setResult] = useState("No export yet");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Menubar aria-label="Export commands">
        <MenubarMenu>
          <MenubarTrigger>Export</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarLabel inset>Document</MenubarLabel>
              <MenubarItem inset onClick={() => setResult("PDF selected locally")}>
                PDF<MenubarShortcut>⇧⌘P</MenubarShortcut>
              </MenubarItem>
              <MenubarItem inset onClick={() => setResult("PNG selected locally")}>PNG</MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarLabel>Help</MenubarLabel>
              <MenubarItem render={<a href="/docs/changelog" />}>Changelog</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p role="status" className="text-sm">{result}</p>
    </div>
  );
}
```

## Selection items

Checkboxes and radios keep the panel open by default. Sidebar and density are caller-owned values; Line numbers demonstrates independent uncontrolled state. Sidebar and density persist across panel lifetimes. Line numbers is an uncontrolled item: closing the panel unmounts it, so reopening restores its default.

<ComponentExample name="selection" />

```tsx
"use client";

import { useState } from "react";
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarTrigger } from "@/components/cadence/menubar";

export function MenuSelection() {
  const [sidebar, setSidebar] = useState(true);
  const [density, setDensity] = useState("comfortable");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Menubar aria-label="View settings">
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarLabel inset>Show</MenubarLabel>
              <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>Sidebar</MenubarCheckboxItem>
              <MenubarCheckboxItem defaultChecked inset>Line numbers</MenubarCheckboxItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarRadioGroup aria-label="Density" value={density} onValueChange={setDensity}>
              <MenubarLabel>Density</MenubarLabel>
              <MenubarRadioItem value="compact" inset>Compact</MenubarRadioItem>
              <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p role="status" className="text-sm">Sidebar: {sidebar ? "shown" : "hidden"}; density: {density}</p>
    </div>
  );
}
```

## Nested commands

A submenu belongs to its trigger, not to a neighbouring top-level menu. Right opens it and Left returns to its trigger in LTR. Selecting a destination updates only this local result and closes the menu tree.

<ComponentExample name="submenus" />

```tsx
"use client";

import { useState } from "react";
import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@/components/cadence/menubar";

export function NestedCommands() {
  const [result, setResult] = useState("Not moved");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Menubar aria-label="Organize document">
        <MenubarMenu>
          <MenubarTrigger>Organize</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarItem onClick={() => setResult("Kept here")}>Keep here</MenubarItem>
              <MenubarSub>
                <MenubarSubTrigger inset>Move to</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarGroup>
                    {["Backlog", "Review"].map((value) => (
                      <MenubarItem key={value} onClick={() => setResult(value)}>{value}</MenubarItem>
                    ))}
                  </MenubarGroup>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p role="status" className="text-sm">{result}</p>
    </div>
  );
}
```

## Item variants and closing

Default and destructive are item variants. `closeOnClick={false}` keeps the panel open for the middle action; it is separate from the visual `inset` choice. These handlers record local results and do not mutate a server document.

<ComponentExample name="items" />

```tsx
"use client";

import { useState } from "react";
import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/cadence/menubar";

export function ItemBehaviors() {
  const [result, setResult] = useState("No item action yet");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Menubar aria-label="Item commands">
        <MenubarMenu>
          <MenubarTrigger>Actions</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarItem onClick={() => setResult("Renamed locally")}>Rename</MenubarItem>
              <MenubarItem inset closeOnClick={false} onClick={() => setResult("Still open")}>Keep open</MenubarItem>
              <MenubarItem variant="destructive" onClick={() => setResult("Deleted locally")}>Delete</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p role="status" className="text-sm">{result}</p>
    </div>
  );
}
```

## Disabled bars and commands

Disable the entire bar, an individual trigger, or each item part independently. Disabled menu items may receive arrow-key focus, but cannot activate or change selection. The disabled submenu cannot open. Do not make disabled commands disappear from the keyboard model.

<ComponentExample name="disabled" />

```tsx
"use client";

import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@/components/cadence/menubar";

export function DisabledCommands() {
  return (
    <div className="flex flex-wrap gap-3">
      <Menubar disabled aria-label="Disabled bar">
        <MenubarMenu><MenubarTrigger>Disabled bar</MenubarTrigger>
          <MenubarContent><MenubarGroup><MenubarItem>Unavailable</MenubarItem></MenubarGroup></MenubarContent>
        </MenubarMenu>
      </Menubar>
      <Menubar aria-label="Disabled commands">
        <MenubarMenu><MenubarTrigger disabled>Disabled trigger</MenubarTrigger>
          <MenubarContent><MenubarGroup><MenubarItem>Unavailable</MenubarItem></MenubarGroup></MenubarContent>
        </MenubarMenu>
        <MenubarMenu><MenubarTrigger>Unavailable commands</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarItem disabled>Delete locked document</MenubarItem>
              <MenubarCheckboxItem disabled defaultChecked>Locked sidebar</MenubarCheckboxItem>
            </MenubarGroup>
            <MenubarRadioGroup defaultValue="locked">
              <MenubarRadioItem disabled value="locked">Locked density</MenubarRadioItem>
            </MenubarRadioGroup>
            <MenubarGroup>
              <MenubarSub>
                <MenubarSubTrigger disabled>Unavailable destination</MenubarSubTrigger>
                <MenubarSubContent><MenubarGroup><MenubarItem>Never opened</MenubarItem></MenubarGroup></MenubarSubContent>
              </MenubarSub>
              <MenubarItem>Done</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}
```

## Controlled opening

Control an individual `MenubarMenu` with `open`/`onOpenChange`. The external action is part of this focused behavior example; `useId` and `triggerId` preserve its real File anchor. The bar itself has no shared `open` prop. Escape and selecting Save close through the same callback.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/cadence/menubar";

export function ControlledMenu() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("No controlled action");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>Open externally</Button>
      <Menubar aria-label="Controlled menu">
        <MenubarMenu open={open} onOpenChange={setOpen} triggerId={id}>
          <MenubarTrigger id={id}>File</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup><MenubarItem onClick={() => setResult("Saved locally")}>Save</MenubarItem></MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p role="status" className="text-sm">{result}</p>
    </div>
  );
}
```

## Panel sides

These four fixed menus demonstrate physical sides without a placement selector. `sideOffset` defaults to 8px. Base UI may flip or shift to avoid the viewport; a requested side is not a guarantee on a narrow screen.

<ComponentExample name="sides" />

```tsx
"use client";

import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/cadence/menubar";

export function MenuSides() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Menubar key={side} aria-label={`${side} placement`}>
          <MenubarMenu><MenubarTrigger>{side}</MenubarTrigger>
            <MenubarContent side={side}><MenubarGroup><MenubarItem>Done</MenubarItem></MenubarGroup></MenubarContent>
          </MenubarMenu>
        </Menubar>
      ))}
    </div>
  );
}
```

## Panel alignment

Start, center and end compare the panel with its trigger on the cross axis. These examples explicitly set `alignOffset={0}` for exact alignment; the component default is -4px. Alignment is independent of side.

<ComponentExample name="alignments" />

```tsx
"use client";

import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/cadence/menubar";

export function MenuAlignments() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["start", "center", "end"] as const).map((align) => (
        <Menubar key={align} aria-label={`${align} alignment`}>
          <MenubarMenu><MenubarTrigger>{align}</MenubarTrigger>
            <MenubarContent align={align} alignOffset={0}><MenubarGroup><MenubarItem>Done</MenubarItem></MenubarGroup></MenubarContent>
          </MenubarMenu>
        </Menubar>
      ))}
    </div>
  );
}
```

## Right-to-left menus

Set both Base UI direction context and DOM direction, including portal content. In RTL, inline-start resolves to the right and inline-end to the left; horizontal trigger traversal reverses. Panels remain constrained to available viewport width.

<ComponentExample name="logical-sides" />

```tsx
"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/cadence/menubar";

export function RtlMenus() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-wrap gap-3">
        {(["inline-start", "inline-end"] as const).map((side) => (
          <Menubar key={side} aria-label={`${side} RTL`}>
            <MenubarMenu><MenubarTrigger>{side}</MenubarTrigger>
              <MenubarContent side={side} className="min-w-0 w-48 max-w-(--available-width)">
                <MenubarGroup><MenubarItem>Done</MenubarItem></MenubarGroup>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu><MenubarTrigger>Help</MenubarTrigger>
              <MenubarContent><MenubarGroup><MenubarItem>About</MenubarItem></MenubarGroup></MenubarContent>
            </MenubarMenu>
          </Menubar>
        ))}
      </div>
    </DirectionProvider>
  );
}
```

## Modal and non-modal menus

The default `modal={true}` limits outside pointer interactions and locks desktop page scrolling while a click-opened menu is present. `false` allows the rest of the document to remain interactive. These are menu semantics: Forward Tab leaves the bar and closes the panel. From a panel item, Shift+Tab first returns to the bar trigger with its panel still open; a second Shift+Tab leaves the bar and closes it. Escape closes directly and returns to the trigger.

<ComponentExample name="modality" />

```tsx
"use client";

import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/cadence/menubar";

export function MenuModality() {
  return (
    <div className="flex flex-wrap gap-3">
      {[true, false].map((modal) => (
        <Menubar key={String(modal)} modal={modal} aria-label={`modal ${modal}`}>
          <MenubarMenu><MenubarTrigger>{String(modal)}</MenubarTrigger>
            <MenubarContent><MenubarGroup><MenubarItem>Done</MenubarItem></MenubarGroup></MenubarContent>
          </MenubarMenu>
        </Menubar>
      ))}
    </div>
  );
}
```

## When to use

- A desktop-style application shell with a menu across the top.
- A documentation tool or editor where File / Edit / View are the mental model.
- A dense toolbar whose commands need names, shortcuts, and grouping.

## When not to use

- A web page's main navigation. Use links or `navigation-menu`: a menu bar hides its
  destinations behind a click.
- One trigger with a list of actions. Use `dropdown-menu`.
- Commands a user reaches for a dozen times a minute. First-class buttons beat two clicks.

## API

`Menubar` takes `modal` (default `true`), `disabled`, and `orientation` (default
`"horizontal"`), and `loopFocus` (default `true`). Vertical orientation needs caller layout classes. Each `MenubarMenu` accepts the menu root state props (`open`, `defaultOpen`, `onOpenChange`, `triggerId`); these do not belong on the bar. Every other part mirrors `dropdown-menu` under menubar slots:

| Part                                                                                  | Notes                                                    |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `MenubarMenu`                                                                         | One top-level menu; wraps the trigger and its content.    |
| `MenubarTrigger`                                                                      | The label in the bar. Opens on click, `Enter`, `ArrowDown`. |
| `MenubarContent`                                                                      | The panel: `min-w-[12rem]`, `sideOffset={8}`, `alignOffset={-4}`. |
| `MenubarItem`                                                                         | `onClick`, `inset`, `variant`.                            |
| `MenubarCheckboxItem` / `MenubarRadioGroup` / `MenubarRadioItem`                        | Selection that keeps the panel open.                      |
| `MenubarSub` / `MenubarSubTrigger` / `MenubarSubContent`                                | A nested menu.                                           |
| `MenubarGroup` / `MenubarLabel` / `MenubarSeparator` / `MenubarShortcut` / `MenubarPortal` | Structure.                                            |

## Motion contract

Authored intensity is **medium**: Menubar owns the bar entrance plus the bar and trigger paint, while each open menu keeps dropdown-menu's anchored shell, row palettes and selection marks.

| Phase                 | Properties                                                                                                                             | Token                                          | Interruptible |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------------- |
| bar presence          | bar `opacity 0 → 1` when it is inserted into an already-presented document; a page-load bar stays at rest, and removal fades through the enclosing presence | `data.transition/one-shot`                     | yes           |
| bar / trigger paint   | scoped bar background, foreground and border; scoped trigger background and foreground                                                 | `state.color/css-transition`                   | yes           |
| trigger label         | changed graphemes only; unchanged text keeps its identity and the strip reflows natively                                               | `text.change/changed-runs`                     | yes           |
| open                  | panel `opacity 0 → 1` with a short anchor-side approach                                                                                | `popup.anchored/one-shot`                      | yes           |
| close                 | panel `opacity → 0`; the anchor does not move                                                                                          | `exit.fade/one-shot`                           | yes           |
| check / radio         | mark `opacity` + the preset's `scale.in` pose                                                                                          | `state.morph/one-shot`                         | yes           |
| shell revision        | clamped measured panel width and height at the current anchor                                                                          | `geometry.resize/measured`                     | yes           |

The bar strip and its trigger positions are native flex layout, not an animated owner: a trigger's
width tween could crop a required label and a transformed trigger would move its own popup anchor.
The bar's opacity envelope runs once on an independent insertion (a page-load bar stays at rest) and
its removal fades through the enclosing presence; it never writes a resting opacity. A zero duration
settles the entrance, panel opacity, travel, scale and measured geometry before the next paint.

Each portal resolves token durations from its local provider. Base UI `className(state)` and `style(state)` callbacks are evaluated
before merging; caller utilities and styles win. Native `render`, events and ref cleanup
remain owned by the primitive, and an unverified caller palette settles the scoped paint
immediately instead of tweening colours the library cannot verify.

## Keyboard interactions

| Keys                        | Action                                                        |
| --------------------------- | ------------------------------------------------------------- |
| `ArrowLeft` / `ArrowRight`  | Traverses horizontal top-level menus (reversed in RTL); while open, opens the neighbour unless entering a submenu; after the pointer/Escape history described above, Enter may be needed. |
| `ArrowDown` / `Enter` / `Space` | Opens a horizontal menu; Up/Down traverses closed vertical triggers. |
| `ArrowUp` / `ArrowDown`     | Moves the highlight inside an open menu.                       |
| `Home` / `End`              | First and last item.                                           |
| `Escape`                    | Closes the menu and returns focus to its trigger.              |
| `Tab`                       | Leaves the open menu/bar for the next page control and closes the panel. |
| `Shift+Tab`                 | From a panel item, returns to its trigger and keeps the panel open; another Shift+Tab leaves the bar and closes it. |

## Accessibility

- The root is `role="menubar"` with `aria-orientation`; each trigger is `aria-haspopup="menu"`
  and reports `aria-expanded`, so the bar announces its structure rather than a row of
  buttons that happen to open panels.
- Roving focus keeps one tab stop for the whole bar: `Tab` enters it once and leaves it once,
  which is what makes a menu bar usable without forty presses.
- `MenubarLabel` inside a `MenubarGroup` is that group's accessible name.
- Shortcut hints are text. Register the keys yourself, or a screen reader will announce a
  shortcut that does nothing.

## Responsive behavior

A menubar is a desktop pattern. Its default bar is a single fixed-height flex row; it does not
automatically wrap triggers. Keep labels short, constrain panels to the available width, and
supply layout classes if wrapping or vertical presentation is required. For touch, prefer `dropdown-menu` behind a single
trigger, or a `navigation-menu`; long-pressing a menu bar is not a gesture anyone expects.

## Performance

- One portal per open menu; a closed bar mounts only its triggers.
- The bar owns one opacity entrance and two small scoped paint families; the open panel keeps
  the same anchored presence, measured shell and row palettes as `dropdown-menu`.
- The item parts come from `dropdown-menu` through a
  `registryDependencies` entry, so the two install once and the menu behaviour is one file.

## Notes for AI

- Use `menubar` only for an application shell. For a site's navigation, links are the
  correct element and `navigation-menu` is the right component.
- Wrap each top-level menu in `MenubarMenu`; a bare `MenubarTrigger` has no menu to open.
- Keep the bar to a handful of menus. Each one is a click away from invisible content.
- Leave the strip on native layout: the bar fades in/out and owns its paint, but its width,
  trigger reflow and the menu surfaces stay with the layout engine and `dropdown-menu`.

---

Full index: https://cadence.dev/llms.txt
