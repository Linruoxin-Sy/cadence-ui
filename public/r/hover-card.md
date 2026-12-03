# Hover Card

> Previews of links, profiles, and repositories.

- Registry item: https://cadence.dev/r/hover-card.json
- Install: `npx shadcn@latest add @cadence/hover-card`
- Type: registry:ui
- Since: 0.3.0
- Motion recipes: popup.anchored, exit.fade, geometry.resize, state.color, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/hover-card
```

The action, placement and scope examples compose `@cadence/button`. Install that item when copying those examples.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: hover-card](https://cadence.dev/r/hover-card.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/cadence/hover-card";

export function ReviewerCard() {
  return (
    <p className="text-sm">
      Reviewed by{" "}
      <HoverCard>
        <HoverCardTrigger render={<a className="underline underline-offset-4" href="/docs/changelog" />}>@linruoxin</HoverCardTrigger>
        <HoverCardContent>
          <p className="text-sm font-medium">Lin Ruoxin</p>
          <p className="text-sm text-muted-foreground">Maintains the motion layer and the registry.</p>
        </HoverCardContent>
      </HoverCard>
    </p>
  );
}
```

## With an action inside

A real local Follow action belongs to this example alone. The supplementary card stays open while its pointer or focus is inside; the profile link remains useful without opening it. Nothing is sent to a server. Once keyboard focus opens this card, ArrowDown moves to Follow using a caller-owned ref. The portal does not itself insert that action immediately after the trigger in the page Tab order.

<ComponentExample name="action" />

```tsx
"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/cadence/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/cadence/hover-card";

export function FollowReviewer() {
  const follow = useRef<HTMLButtonElement>(null);
  const [following, setFollowing] = useState(false);
  return (
    <HoverCard>
      <HoverCardTrigger onKeyDown={(event) => { if (event.key === "ArrowDown") { event.preventDefault(); follow.current?.focus(); } }} render={<a href="/docs/changelog" className="text-sm underline" />}>Reviewer profile</HoverCardTrigger>
      <HoverCardContent>
        <p className="text-sm font-medium">Lin Ruoxin</p>
        <p className="mb-3 text-sm text-muted-foreground">Maintains the motion layer.</p>
        <Button size="xs" variant="secondary" ref={follow} aria-pressed={following} onClick={() => setFollowing((value) => !value)}>
          {following ? "Following" : "Follow"}
        </Button>
      </HoverCardContent>
    </HoverCard>
  );
}
```

## Placement

The preferred side defaults to bottom. Each trigger has its own fixed side and portal. Base UI can flip or shift a card near the viewport edge; these are placement preferences, not a promise to overflow.

<ComponentExample name="sides" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/cadence/hover-card";

export function HoverCardSides() {
  return (<div className="flex flex-wrap gap-3">
      {(["top","right","bottom","left"] as const).map((value) => (
        <HoverCard key={value}>
          <HoverCardTrigger render={<Button variant="outline" />}>{value}</HoverCardTrigger>
          <HoverCardContent side={value} alignOffset={0}>Preview: {value}</HoverCardContent>
        </HoverCard>
      ))}
    </div>);
}
```

## Alignment

Compare all three alignments below their triggers. This example sets alignOffset to zero so the edge or centre is visible; the component default remains 4px.

<ComponentExample name="alignments" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/cadence/hover-card";

export function HoverCardAlignments() {
  return (<div className="flex flex-wrap gap-3">
      {(["start","center","end"] as const).map((value) => (
        <HoverCard key={value}>
          <HoverCardTrigger render={<Button variant="outline" />}>{value}</HoverCardTrigger>
          <HoverCardContent align={value} alignOffset={0}>Preview: {value}</HoverCardContent>
        </HoverCard>
      ))}
    </div>);
}
```

## Logical placement

Logical sides follow the direction provider. In RTL, inline-start prefers the right and inline-end prefers the left; physical sides keep their meaning.

<ComponentExample name="logical-sides" />

```tsx
"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Button } from "@/components/cadence/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/cadence/hover-card";

export function LogicalHoverCards() {
  return (<DirectionProvider direction="rtl"><div dir="rtl"><div className="flex flex-wrap gap-3">
      {(["inline-start","inline-end"] as const).map((value) => (
        <HoverCard key={value}>
          <HoverCardTrigger render={<Button variant="outline" />}>{value}</HoverCardTrigger>
          <HoverCardContent side={value} alignOffset={0}>Preview: {value}</HoverCardContent>
        </HoverCard>
      ))}
    </div></div></DirectionProvider>);
}
```

## Trigger delay

The trigger owns delay and closeDelay. This card waits 400ms on pointer entry and 300ms on pointer leave, giving time to cross into the card. The installed Base UI defaults are 600ms and 300ms. Focus also makes the preview reachable.

<ComponentExample name="delay" />

```tsx
"use client";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/cadence/hover-card";

export function DelayedReviewer() {
  return (
    <HoverCard>
      <HoverCardTrigger delay={400} closeDelay={300} render={<a href="/docs/changelog" className="text-sm underline" />}>Delayed profile</HoverCardTrigger>
      <HoverCardContent>Preview after a short pointer pause.</HoverCardContent>
    </HoverCard>
  );
}
```

## Controlled preview

The caller owns open state. The external action targets a unique triggerId so the preview has a real anchor even when opened externally. It remains supplementary and can still close through the normal pointer, focus and Escape paths.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/cadence/hover-card";

export function ControlledReviewer() {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={() => setOpen((value) => !value)}>{open ? "Hide preview" : "Show preview"}</Button>
      <HoverCard open={open} onOpenChange={setOpen} triggerId={id}>
        <HoverCardTrigger id={id} render={<a href="/docs/changelog" className="text-sm underline" />}>Controlled profile</HoverCardTrigger>
        <HoverCardContent>Caller-owned profile preview.</HoverCardContent>
      </HoverCard>
    </div>
  );
}
```

## When to use

- A preview of what a link leads to: a profile, a repository, a document — enough to decide whether to
  click.
- Context that helps a name make sense — the person behind an `@handle`, the project behind a package.
- A short panel with one or two actions that should not interrupt the page.

## When not to use

- A label for an icon. Use `tooltip`: it is smaller, quicker, and announced as a description.
- Content the user opened on purpose. Use `popover`: hover cards close when the pointer moves on, and
  anything with a task in it deserves a deliberate open.
- Information the user needs to answer a question. Nothing that appears and disappears on hover can be
  the only place it lives.

## API

| Part | Props | Notes |
| --- | --- | --- |
| `HoverCard` | `open`, `defaultOpen`, `onOpenChange`, `triggerId` | Base UI root; owns open state. `triggerId` names the trigger an externally driven open should stay anchored to. |
| `HoverCardTrigger` | native anchor props, `render`, `delay`, `closeDelay` | The link or button the card describes. |
| `HoverCardContent` | `side`, `align`, `sideOffset`, `alignOffset`, `render`, `className`, `style` | Renders portal, positioner, and popup. `side` defaults to `bottom`, `sideOffset` to `4`, `alignOffset` to `4`. `className`/`style` accept Base UI state callbacks and merge last. A plain string child renders in the owned text slot, so a changed preview replaces only its changed characters; a directly supplied number uses the compact quantity slot. Rich children render unchanged. |

The portal renders `data-slot="hover-card-portal"`; the popup is `data-slot="hover-card-content"`. There
is no `HoverCardArrow`: upstream's Base UI surface has none, and the card is a surface rather than a
pointer. The internal positioner and the two display spans carry host markers, not new public parts.

## Motion contract

Authored intensity is **medium**: Hover Card owns one anchored preview presence with a short anchor-side approach, clamped measured width and height, one scoped surface and inherited foreground palette, and the changed-run text and compact quantity owners a primitive preview string or direct number can supply; Base UI keeps positioning, hover/focus intent delays, traversal and unmount, and rich preview children keep their own composed owners.

Each portal surface resolves its own token clock. A nested provider inherits whatever its CSS does not override. Base parts accept `className(state)` and `style(state)`; caller values merge last. An action that cannot prove its target commits immediately and settles every target on the first frame, cancelling the running writer.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| enter | panel `opacity 0 → 1` with a `4px` approach along the resolved side | `popup.anchored/one-shot` · `duration.base` | yes, a reversal continues from the current paint |
| exit | panel `opacity → 0`; the anchor does not move | `exit.fade/one-shot` · `duration.fast` | yes (reopen mid-exit) |
| size revision | clamped measured panel width and height while open | `geometry.resize/measured` · `spring.sizeCompact` | yes, retargets from the current size |
| primitive content text | changed graphemes only, no stagger | `text.change/changed-runs` | yes, the newest diff replaces the old target |
| direct numeric content quantity | changed place values only | `number.roll/reels` | yes, retargets the current reel |
| panel surface and inherited foreground | scoped background, border and foreground colour; focus or an unprovable palette is immediate | `state.color/css-transition` | yes, latest committed colour |

The panel approaches from the side Base UI resolved instead of sliding across the positioner's coordinates:
`sideOffset` and `alignOffset` stay geometry, the positioner keeps its own coordinates, and a collision flip settles
the panel on its new side rather than animating through the old one. The approach reads the panel's own 4 px offset, so
no distance literal is written here. Unlike `popover`, a hover card is entered by intent rather than by an explicit
click, so the approach is a short arrival at the edge the positioner already lined up and it never delays the
trigger's own hover/focus behaviour: Base UI keeps portal, delay, traversal, dismissal and completion ownership.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Tab / Shift+Tab | Focusing the trigger opens the card. In the action example, ArrowDown moves to Follow; Tab otherwise follows the page order. |
| Escape | Closes the card and returns focus to the trigger. |
| Enter | Follows the trigger link, or activates the focused button. |
| Space | Activates a focused button; native links keep their normal Space scrolling behavior. |
| ArrowDown | In the action example, moves from the open trigger to Follow through the caller-owned ref. |

Keyboard focus opens the card for the same reason it does in a tooltip: without it, the content would
exist only for pointer users.

## Accessibility

- The trigger carries the accessible name; the card is supplementary. That is why Cadence does not give
  the popup `role="dialog"` or wire it as the trigger's description: a panel that may hold several
  paragraphs and a button is neither a name nor a description, and a screen reader reading it on every
  focus would be noise.
- The action example supplies an explicit ArrowDown focus bridge into its portal. Do not assume the
  portal puts actions directly after the trigger in page Tab order; use a popover for a deliberate task.
- Hover is never the only path: focus opens it too, and Escape closes it, so the card never traps a
  keyboard user.
- If the card is the only place a piece of information exists, it is in the wrong component — move it
  into the page or into a `popover`.

## Responsive behavior

The panel is `w-64` with `p-4`; Base UI flips it to another side and shifts the alignment when the
viewport cannot fit it. Its measured width and height are clamped to the space Base UI reports as available, so a
content change never grows the preview past the viewport. On touch devices there is no hover: tapping the trigger
link may navigate directly without revealing the preview. All previewed information must also be available at the
destination or in visible page content.

## Performance

- Mounted only while open, so a page of links carries no extra popup trees.
- Animates `opacity` and one short `transform`, plus measured `width`/`height` when the preview's owned content
  changes: no layout read per frame, no `top`/`left` transition, no `sideOffset` interpolation and no JavaScript
  animation loop. The card follows the anchor through the positioner, not through React state.
- One natural-content observer per open preview clamps both measured axes to the space the positioner reports;
  passive font or viewport reflow settles immediately instead of animating.
- The close waits for the panel's own running animation rather than a timer, so the portal leaves as soon as the
  owned exit finishes and never keeps an invisible interactive card behind.

## Notes for AI

- Use `hover-card` only for a preview of the linked thing; use `popover` for anything the user opens to
  act, and `tooltip` for a label.
- The trigger must have its own text or `aria-label`; the card is not its name.
- Keep the card small: a person, a repository, a document summary, one action. If it needs scrolling, it
  wants to be a `popover` or a page.

Hover Card resolves its local token clock inside the portal from the scoped tokens.
Callback classes/styles are evaluated with Base UI state and merged last. An action that
cannot prove its target commits immediately and settles the panel, its colours and
its display slots on the first frame, including nested provider overrides.
Composed controls inside the panel (buttons, links, avatars) keep their own motion owners.

---

Full index: https://cadence.dev/llms.txt
