# Card

> Grouping related content, such as a summary or a record.

- Registry item: https://cadence.dev/r/card.json
- Install: `npx shadcn@latest add @cadence/card`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: enter.pop, exit.fade, state.color, geometry.resize, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/card
```

Usage and Content-sized render [Button](/components/button); Action in the header and Section
boundaries style their links with its `buttonVariants` export. Install it when copying those
compositions:

```install
npx shadcn@latest add @cadence/button
```

The top preview also renders [Badge](/components/badge):

```install
npx shadcn@latest add @cadence/badge
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: card](https://cadence.dev/r/card.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/cadence/card";
import { Button } from "@/components/cadence/button";

export function Plan() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Parity plan</CardTitle>
        <CardDescription>58 components, ten batches, one release train.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Batch B1 ships the eleven atoms.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Open plan</Button>
      </CardFooter>
    </Card>
  );
}
```

## Changing content

Update the record, add a seat, change its density or surface colour, or hide and reinsert it. Direct strings in Title, Description and Content use changed-only replacement; direct numbers keep their existing formatting and roll supported changed places. Rich children remain untouched. Change the surface independently to see its colour feedback; known background, border-colour and box-shadow transitions remain independent of changed text. Foreground, opacity, geometry and unknown transitions keep native text or cancel its paint. Reels retain the stricter stable-ancestor-paint boundary. The example explicitly selects plain monospace typography with normal font features so the native/canvas glyph correspondence is measurable; unverified shaping keeps native paint. A surviving `AnimatePresence` parent retains the one real Card for its exit.

<ComponentExample name="changing-content" />

```tsx
"use client";

import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/cadence/card";

export function ChangingCard() {
  const [ready, setReady] = useState(false);
  const [count, setCount] = useState(19);
  const [show, setShow] = useState(true);
  const [compact, setCompact] = useState(false);
  const [muted, setMuted] = useState(false);
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => setReady(value => !value)}>Update record</Button>
        <Button variant="outline" size="sm" onClick={() => setCount(value => value + 1)}>Add seat</Button>
        <Button variant="outline" size="sm" onClick={() => setCompact(value => !value)}>Change density</Button>
        <Button variant="outline" size="sm" onClick={() => setMuted(value => !value)}>Change surface</Button>
        <Button variant="outline" size="sm" onClick={() => setShow(value => !value)}>{show ? "Hide record" : "Show record"}</Button>
      </div>
      <AnimatePresence>
        {show && <Card key="record" fit="content" size={compact ? "sm" : "default"} className={muted ? "max-w-full bg-muted" : "max-w-full"} style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}>
          <CardHeader><CardTitle className="whitespace-nowrap">{ready ? "Release ready" : "Release pending"}</CardTitle><CardDescription className="whitespace-nowrap">{ready ? "Review complete" : "Awaiting review"}</CardDescription></CardHeader>
          <CardContent className="whitespace-nowrap">{count}</CardContent>
          <CardFooter><span className="text-xs text-muted-foreground">Seats in this workspace</span></CardFooter>
        </Card>}
      </AnimatePresence>
    </div>
  );
}
```

## Action in the header

`CardHeader` uses two columns when `CardAction` is present. Keep the action a real link or button; the card surface itself is not a keyboard control. A navigation action stays an anchor styled with `buttonVariants`: rendering it through Button's `render` would give the link button semantics.

<ComponentExample name="header-action" />

```tsx
"use client";

import { useRef, useState } from "react";
import { buttonVariants } from "@/components/cadence/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/cadence/card";

export function CardHeaderAction() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Workspace setup</CardTitle>
        <CardDescription>Connect your first project.</CardDescription>
        <CardAction><a className={buttonVariants({ variant: "outline", size: "sm" })} href="/docs/installation">Setup</a></CardAction>
      </CardHeader>
      <CardContent>Install a component to get started.</CardContent>
    </Card>
  );
}
```

## Compact

`size="sm"` tightens the shared spacing for every part. Compare default and small cards directly; size changes density, not content or a responsive breakpoint.

<ComponentExample name="sizes" />

```tsx
"use client";

import { useRef, useState } from "react";
import { Badge } from "@/components/cadence/badge";
import { Button } from "@/components/cadence/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/cadence/card";

export function CardSizes() {
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
      {(["default", "sm"] as const).map((size) => (
        <Card key={size} size={size}>
          <CardHeader><CardTitle>{size === "sm" ? "Compact" : "Default"}</CardTitle><CardDescription>Workspace summary</CardDescription></CardHeader>
          <CardContent>Every part follows one spacing property.</CardContent>
          <CardFooter><span className="text-xs text-muted-foreground">size=&quot;{size}&quot;</span></CardFooter>
        </Card>
      ))}
    </div>
  );
}
```

## Content-sized

`fit="content"` hugs its real flow box, even in a stretching grid. One geometry owner measures final layout and interpolates only safe owned axes. Toggle the caller-owned text to compare it with a normal card; the same shell and caller ref remain in place. Narrowing the parent wraps the text and remeasures it. A target it cannot measure commits immediately. Wrapping width, focused editors, constrained axes and any dimension that would conceal required content keep native layout. Use it when differing content heights carry information; ordinary card grids usually should line up.

<ComponentExample name="content-sized" />

```tsx
"use client";

import { useRef, useState } from "react";
import { Badge } from "@/components/cadence/badge";
import { Button } from "@/components/cadence/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/cadence/card";

export function ContentSizedCard() {
  const [expanded, setExpanded] = useState(false);
  const fitRef = useRef<HTMLDivElement>(null);
  return (
    <div className="grid w-full max-w-lg grid-cols-1 items-stretch gap-4 sm:grid-cols-2">
      <Card fit="content" ref={fitRef} data-testid="fit-card" className="max-w-sm">
        <CardHeader><CardTitle>Content fit</CardTitle></CardHeader>
        <CardContent>{expanded ? "The surface follows its own content. A caller ref still reaches the same measured shell while the text wraps as the viewport narrows." : "Short content."}</CardContent>
        <CardFooter><Button variant="outline" onClick={() => setExpanded((value) => !value)}>Toggle content</Button></CardFooter>
      </Card>
      <Card>
        <CardHeader><CardTitle>Normal grid item</CardTitle><CardDescription>This card stretches with its row.</CardDescription></CardHeader>
        <CardContent>A longer summary can fill more vertical space. The content-sized neighbour keeps its own measured height rather than inheriting this card’s height.</CardContent>
      </Card>
    </div>
  );
}
```

Fit owns its native block height even with a stretching `h-full` class; use an ordinary Card for an explicit fixed height. External min/max constraints still apply.

## Section boundaries

Add `border-b` to the header and `border-t` to the footer. The parts already adjust their padding for those boundaries, without introducing another Card part.

<ComponentExample name="boundaries" />

```tsx
"use client";

import { useRef, useState } from "react";
import { buttonVariants } from "@/components/cadence/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/cadence/card";

export function CardBoundaries() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="border-b"><CardTitle>Release notes</CardTitle><CardDescription>Review the latest changes.</CardDescription></CardHeader>
      <CardContent>Components, fixes and documentation updates.</CardContent>
      <CardFooter className="border-t"><a className={buttonVariants({ variant: "outline" })} href="/docs/changelog">Read changelog</a></CardFooter>
    </Card>
  );
}
```

## When to use

- A unit of content that belongs together: a summary, a plan, an account, a
  record in a grid.
- A surface that needs a header, an optional action, body content, and a footer.
- A list of comparable items where the boundary itself carries meaning.

## When not to use

- To fake spacing. A card is a boundary; use padding if you only need breathing
  room.
- As a page layout. Nesting cards inside cards flattens the hierarchy.
- For a modal or a popover; those are overlays with their own focus rules.

## API

| Part              | Props                           | Notes                                                                              |
| ----------------- | ------------------------------- | ---------------------------------------------------------------------------------- |
| `Card`            | `size`, `fit`, native div props | `size` sets `--card-spacing` and `data-size`; `fit`: `"content"` hugs the content. |
| `CardHeader`      | native div props                | Grid header; reacts to `CardAction` and a bottom border.                           |
| `CardTitle`       | native div props                | Bold, leading-none. Does not create a heading.                                     |
| `CardDescription` | native div props                | Muted supporting text.                                                             |
| `CardAction`      | native div props                | Top-right slot inside the header.                                                  |
| `CardContent`     | native div props                | Body; carries the horizontal padding.                                              |
| `CardFooter`      | native div props                | Bottom row; reacts to a top border.                                                |

Every part sets `data-slot`, so CSS can reach it:
`[&>[data-slot=card-header]]:gap-4`. Under `fit="content"` the parts are wrapped
in one `data-slot="card-flow"` box. Its header releases inline-size containment so the title participates in intrinsic fit width. The flow supplies the natural destination and keeps that destination width only during an eligible width flight, then releases it. This is the element the height is measured
from — style the parts from the shell as before, and the flow box only if you
need the measured layer itself.

## Motion contract

Authored intensity is **medium**: One retained surface envelope and measured size transaction coordinate direct display changes, quantity reels and disjoint readable paint without rewriting rich content.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| Independent insertion | root opacity; first SSR/hydration stays visible | `enter.pop/one-shot` | Yes |
| Retained removal | root opacity; inert and hidden from accessibility immediately | `exit.fade/one-shot` | Yes, reinsert the same key |
| Content or density change | measured owned height and safe nonwrapping fit width | `geometry.resize/measured` | Yes, latest destination |
| Direct display string | changed graphemes only, no stagger | `text.change/changed-runs` | Yes |
| Direct quantity | changed decimal places with exact prior output | `number.roll/reels` | Yes |
| Palette change | explicit background, foreground, border and fixed-topology shadow properties at disjoint owners | `state.color/css-transition` | Yes |
| Zero duration | immediate current semantic target; no duration or delay | Same recipes, zero clock | Cancels active work |

An ancestor Card owns the same entrance and resize cause once. Independently overridden text colours have their own owner; ordinary inherited paint stays at the ancestor. Unknown caller palettes, transition/animation owners, unsafe shaping or pixel transport use immediate local fallbacks. Passive viewport/font/media reflow is native. Strings such as `00123` remain text. Forms, media, rich JSX and actual editable contexts retain their native content and lifetimes. Returning from editing retains a native-edited buffer as the baseline without replay; a later changed display value resumes caller output. There is no automatic hover lift on the plain Card surface.

## Accessibility

- `Card` is a plain `div`: no role, no landmark. That is correct for a visual
  grouping — but it means the card is not a navigable region. If a set of cards is
  the main content, wrap it in a `<section>` or a list (`<ul>/<li>`).
- `CardTitle` renders a `div`. When the title belongs in the document outline, put
  a heading inside it: `<CardTitle><h3 …>Parity plan</h3></CardTitle>`, or render
  the card with `aria-labelledby` pointing at the title's id.
- A card that is clickable must contain a real link or button; do not put
  `onClick` on the card and call it done — it is invisible to keyboard users.

## Responsiveness and performance

Cards follow their parent grid/flex layout. The caller owns columns, overflow and narrow-screen wrapping; `size="sm"` changes spacing, not a breakpoint. Fit uses natural fit-content CSS with one existing card-flow and no cloned children or permanent pixel height. Unsupported, hidden, constrained or focus-sensitive geometry resolves natively. Temporary animation locks release to current caller CSS; later viewport changes stay responsive.

Card includes client motion, colour, measured geometry and bounded text/quantity helpers. Observers and active writers are retired on cleanup; rich body content is not traversed into animated display parts. Shared workload limits bound decoration and latest-target fallback. No-JavaScript HTML stays readable, while example controls require hydration.

## Notes for AI

- Use `CardFooter` for actions, not a bare `div` — it keeps spacing consistent when
  `size` changes.
- Do not add hover lift to a card that is not interactive. Independent content/presence changes already have their own owners.
- `fit="content"` is opt-in and per card. A grid of cards is meant to line up; only
  reach for the content-sized variant when the differences between cards are the
  information.

---

Full index: https://cadence.dev/llms.txt
