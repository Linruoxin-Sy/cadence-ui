# Tooltip

> Hints for icon buttons, shortcuts, and truncated values.

- Registry item: https://cadence.dev/r/tooltip.json
- Install: `npx shadcn@latest add @cadence/tooltip`
- Type: registry:ui
- Since: 0.3.0
- Motion recipes: popup.anchored, geometry.resize, state.color, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/tooltip
```

Optionally wrap the app in `TooltipProvider` once to set one delay for every tooltip; Base UI does not
require it.
These examples also use `@cadence/button`; the icon example uses `lucide-react`.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: tooltip](https://cadence.dev/r/tooltip.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { BoldIcon } from "lucide-react";

import { Button } from "@/components/cadence/button";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/cadence/tooltip";

export function BoldTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon-sm" />} aria-label="Bold">
        <BoldIcon aria-hidden="true" />
      </TooltipTrigger>
      <TooltipContent>Bold (⌘B)</TooltipContent>
    </Tooltip>
  );
}
```

## Positioned by side

The four physical sides have separate fixed triggers. Base UI flips and shifts the label when space runs out. sideOffset changes the gap; the hint only fades, so the resolved placement is the only position it ever occupies.

<ComponentExample name="sides" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/cadence/tooltip";

export function TooltipSides() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
          <TooltipContent side={side} sideOffset={8}>
            {side} placement
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
```

## Aligned to the trigger

Start, center, and end are fixed cross-axis alignments on the default top side. alignOffset is zero here; numeric offsets remain caller choices. The content and arrow follow collision handling.

<ComponentExample name="alignments" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/cadence/tooltip";

export function TooltipAlignments() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["start", "center", "end"] as const).map((align) => (
        <Tooltip key={align}>
          <TooltipTrigger render={<Button variant="outline" />}>{align}</TooltipTrigger>
          <TooltipContent align={align} alignOffset={0}>
            {align} alignment with this trigger
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
```

## Logical sides and RTL

inline-start and inline-end follow Base UI DirectionProvider. This example also sets DOM dir=rtl for text. The two independent triggers cover logical placement without a side selector.

<ComponentExample name="logical-sides" />

```tsx
"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";

import { Button } from "@/components/cadence/button";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/cadence/tooltip";

export function LogicalTooltips() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-wrap gap-3">
        {(["inline-start", "inline-end"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
            <TooltipContent side={side}>{side} follows RTL</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </DirectionProvider>
  );
}
```

## A delay for the whole app

Place TooltipProvider around the application once to give all its tooltips the same 300ms hover delay. These two hints stand in for that application scope. Adjacent hints can open instantly while the provider group is active. Keyboard focus opens immediately. Without a provider or trigger override, Base UI uses its default 600ms; Cadence TooltipProvider itself defaults delay to zero.

<ComponentExample name="delay" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/cadence/tooltip";

export function AppTooltipDelay() {
  return (
    <TooltipProvider delay={300}>
      <div className="flex flex-wrap gap-3">
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>Upload help</TooltipTrigger>
          <TooltipContent>Upload files up to 10 MB</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>Share help</TooltipTrigger>
          <TooltipContent>Only invited people can read this project</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
```

## Disabled controls

A native disabled button cannot receive keyboard focus. The outer Button renders a span through nativeButton=false and uses disabled plus focusableWhenDisabled: it provides button semantics, a focus ring, and blocked activation while remaining focusable. It wraps the truly disabled native Deploy button. pointer-events-none sends pointer targeting to the wrapper, so both hover and keyboard focus reveal the explanation.

<ComponentExample name="disabled" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/cadence/tooltip";

export function DisabledControlTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            render={<span />}
            nativeButton={false}
            disabled
            focusableWhenDisabled
            variant="ghost"
            className="h-auto p-0"
          />
        }
        aria-label="Why Deploy is unavailable"
      >
        <Button disabled className="pointer-events-none">
          Deploy
        </Button>
      </TooltipTrigger>
      <TooltipContent>Finish the required fields first</TooltipContent>
    </Tooltip>
  );
}
```

## Controlled

The external Show shortcut action owns open state. A unique triggerId anchors that update to Keyboard help; normal focus, hover, and Escape still report changes through onOpenChange. The popup carries only explanatory text.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/cadence/tooltip";

export function ControlledTooltip() {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={() => setOpen((value) => !value)}>
        {open ? "Hide shortcut" : "Show shortcut"}
      </Button>
      <Tooltip open={open} onOpenChange={setOpen} triggerId={id}>
        <TooltipTrigger id={id} render={<Button variant="outline" />}>
          Keyboard help
        </TooltipTrigger>
        <TooltipContent>Press ⌘K to search</TooltipContent>
      </Tooltip>
    </div>
  );
}
```

## When to use

- An icon-only control whose meaning is not obvious from the icon alone.
- The full value behind a truncated label, or a keyboard shortcut next to an action.
- A hint that helps the first use of a dense control and is useless once learned.

## When not to use

- Anything the user must read to act: a tooltip disappears on scroll, touch, and Escape. If the content
  matters, put it on the page or in a `popover`.
- Interactive content. A tooltip cannot hold a button or a link; use `popover`.
- The accessible name of a button that already has text. Two labels that disagree is worse than one.

## API

| Part | Props | Notes |
| --- | --- | --- |
| `TooltipProvider` | `delay` | Optional. One delay for every tooltip inside. |
| `Tooltip` | `open`, `defaultOpen`, `onOpenChange`, `triggerId`, `disabled` | Base UI root; `triggerId` anchors external open updates. |
| `TooltipTrigger` | native button props, `render`, `delay`, `closeDelay`, `disabled` | Hover/focus target; carries `aria-describedby`. Trigger `disabled` suppresses the hint; disable the rendered Button separately to block its action. |
| `TooltipContent` | `side`, `align`, `sideOffset`, `alignOffset`, `render`, `className` | Renders portal, positioner, popup, and arrow. `side` defaults to `top`, `sideOffset` to `4`. A plain string child renders in the owned hint slot, so a changed hint replaces only its changed characters; a directly supplied number uses the compact quantity slot. Rich children render unchanged. |

## Motion contract

Authored intensity is **medium**: Tooltip owns one short opacity envelope on its own hint surface, a clamped measured width and height when the hint changes, scoped surface and foreground paint, and the changed-run text and compact quantity owners; Base UI keeps positioning, focus, intent delays and unmount, and rich children keep their own composed owners.

Each portal surface keeps the token scope it was opened in, and a nested provider inherits whatever its CSS does not override. Base parts accept `className(state)` and `style(state)`; caller values merge last. A hint that cannot prove its target settles on the first frame and cancels the running writer instead of post-dating the open/close event.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| enter | hint `opacity 0 → 1`; no travel and no scale | `popup.anchored/one-shot` · `duration.instant` | yes, a reversal continues from the current opacity |
| exit | hint `opacity → 0` on the same channel | `popup.anchored/one-shot` · `duration.instant` | yes (reopen mid-exit) |
| hint revision | one measured hint width and height transaction, clamped to Base UI's available space | `geometry.resize/measured` · `spring.sizeCompact` | yes, retargets from the current size |
| changed hint text | changed graphemes only, no stagger | `text.change/changed-runs` | yes, the newest diff replaces the old target |
| direct numeric hint quantity | changed place values only | `number.roll/reels` | yes, retargets the current reel |
| hint surface and foreground | scoped colour pair; an unprovable caller palette is immediate | `state.color/css-transition` | yes, latest committed colour |

A tooltip is small enough that `duration.instant` is the whole envelope: nothing here waits for an exit
to finish, and the hint never travels or scales like a menu. The arrow is a child of the same surface and
inherits its paint, so it fades with the hint and cannot be left behind by a surface transition. Base UI's
positioner keeps the coordinates, so a collision flip or an anchor move is native and immediate, and the
provider's intent delays (`delay`, `closeDelay`) stay interaction timing rather than presentation timing.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Tab / Shift+Tab | Focus shows the label; leaving hides it. |
| Escape | Hides the label and leaves focus on the trigger. |
| Enter / Space | Activates the trigger. The tooltip does not swallow the press. |

Keyboard focus provides an additional route to the same explanation. Keep essential instructions
visible on the page, including for touch users.

## Accessibility

- Base UI's own tooltip adds neither `role="tooltip"` nor `aria-describedby`; Cadence wires both. The
  trigger points at the popup only while it is open — a closed popup would otherwise leave a dangling
  id, which axe reports — and the popup is `role="tooltip"`.
- The tooltip must not be the only name of a control. Give an icon button a real `aria-label`; the
  tooltip is the extra sentence, not the name.
- Text stays readable in both themes: `bg-foreground` / `text-background` invert, so the label keeps
  contrast against whatever surface it floats over.
- Escape dismisses it without moving focus, so a tooltip never traps a keyboard user.

## Responsive behavior

The label is `w-fit` with a `max-w-xs` cap and wraps at word boundaries (`text-balance`) instead of
running off screen. Base UI flips the side and shifts the alignment when the viewport cannot fit it.

## Performance

- The popup tree is mounted only while the label is open; a page can carry dozens of tooltips without
  paying for them all.
- The hint writes one opacity animation; it only measures its natural width and height when the hint
  actually changes, and never polls hover. A changed hint lays out at its final width once, then the
  shell animates around that layout.

## Notes for AI

- Use a tooltip to name or explain a control, never to deliver information the user needs to proceed.
- Do not put a link, button, or form inside it; use `popover`.
- Give every icon-only trigger an `aria-label`: the tooltip complements the name, it does not replace it.

---

Full index: https://cadence.dev/llms.txt
