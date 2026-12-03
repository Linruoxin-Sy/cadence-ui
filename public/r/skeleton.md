# Skeleton

> Placeholders while cards, tables, and lists load.

- Registry item: https://cadence.dev/r/skeleton.json
- Install: `npx shadcn@latest add @cadence/skeleton`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, geometry.resize, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/skeleton
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: skeleton](https://cadence.dev/r/skeleton.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Skeleton } from "@/components/cadence/skeleton";

export function CardPlaceholder() {
  return (
    <div className="grid w-full max-w-sm gap-3" aria-busy="true" aria-live="polite">
      <Skeleton className="h-40 w-full rounded-xl" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}
```

## Text lines

Match line lengths to the incoming paragraph and put the busy state on the containing region. These blocks are decorative and do not receive focus.

<ComponentExample name="text-lines" />

```tsx
import { Skeleton } from "@/components/cadence/skeleton";

export function TextLines() {
  return (
    <div className="grid w-full max-w-sm gap-2" role="status" aria-busy="true" aria-label="Loading paragraph">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-11/12" />
      <Skeleton className="h-4 w-3/5" />
    </div>
  );
}
```

## Avatar and name

A circular block and two short lines reserve the shape of a person row. The caller chooses sizes; Skeleton has no size or shape variants.

<ComponentExample name="avatar-name" />

```tsx
import { Skeleton } from "@/components/cadence/skeleton";

export function AvatarAndName() {
  return (
    <div className="flex w-full max-w-sm items-center gap-3" role="status" aria-busy="true" aria-label="Loading person">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}
```

## Swapping in the real content

The application owns loading and the response. Load profile simulates that response; Reload profile returns to the placeholder. Keep the region mounted and reserve its height while only its children change. The action remains outside the busy region so it stays available.

<ComponentExample name="swap-content" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Skeleton } from "@/components/cadence/skeleton";

export function SwappingContent() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <section aria-label="Profile" aria-busy={loading} aria-live="polite" className="flex min-h-14 items-center gap-3">
        {loading ? (
          <>
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="grid gap-2">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-20" />
            </div>
          </>
        ) : (
          <>
            <div aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm">AL</div>
            <div className="grid text-sm"><strong>Ada Lovelace</strong><span>Engineer</span></div>
          </>
        )}
      </section>
      <Button variant="outline" size="sm" onClick={() => setLoading((value) => !value)}>
        {loading ? "Load profile" : "Reload profile"}
      </Button>
    </div>
  );
}
```

## When to use

- A first load longer than about 300 ms, where the shape of the incoming content is
  known: a card, a table row, a list item, a comment.
- A region that swaps content in place, so the layout does not jump when the real
  content arrives.
- A page that renders several independent regions which resolve at different times.

## When not to use

- A wait under 300 ms. The placeholder appears and disappears before it can be
  read, which reads as a flicker.
- An action the user just triggered (a save, a submit); use the button's own busy
  state or a `spinner`, so the feedback lands where the user is looking.
- Content whose shape you do not know. A placeholder that is the wrong shape is
  worse than a spinner: it promises a layout that never arrives.

## API

| Prop        | Type     | Default | Description                                        |
| ----------- | -------- | ------- | -------------------------------------------------- |
| `className` | `string` | –       | Merged last — the shape (`h-4 w-2/3`) lives here.   |

All native `div` props are forwarded. `data-slot="skeleton"` is
always set.

## Motion contract

Authored intensity is **subtle**: The padding pulse changes local opacity only; the placeholder's own box and surface paint are separate local owners.

The placeholder owns three things and nothing else. It pulses while the region is busy, it interpolates its
own measured box when you explicitly change its shape, and it transitions its own surface paint. It never
fades in or out: the parent owns whether the placeholder exists, so a handoff is a native removal rather than
a second writer competing with the pulse.

| Owner              | Action                                        | Recipe / form                              |
| ------------------ | --------------------------------------------- | ------------------------------------------ |
| Opacity pulse      | theme-clock opacity loop while busy           | `data.transition/continuous`               |
| Owned box          | one measured width/height writer              | `geometry.resize/measured`                 |
| Surface paint      | background/border/shadow clock                | `state.color/css-transition`               |

The pulse is CSS-backed (`--animate-pulse` on the theme clock, driven by `useContinuousMotion`) rather than a
Motion loop, because a page can render dozens of placeholders. Only `opacity` changes, so the pulse can never
trigger layout, and `busy={false}` releases the animation family instead of pinning a static animation.

Every busy placeholder carries the same informative grey block; short colour feedback runs on the
authored clock too. A static block is easier to mistake for loaded content than a dim one, so the shape, not the loop, carries the
meaning. A surface whose target cannot be proved — a hidden box or an unreadable palette — commits its resting paint immediately.

## Keyboard interactions

None. A skeleton is not focusable and never receives input; focus stays on whatever
the user was doing when the region started loading.

## Accessibility

- The skeleton itself is decorative: its text is nothing, so it is not announced.
- The **region** owns the state: `aria-busy="true"` while loading, removed when done.
  Add `aria-live="polite"` there only if the region resolves without any other
  change the user would notice.
- Shape is a promise. Keep the placeholder's height close to the real content, or
  the swap reintroduces exactly the layout shift the skeleton was meant to avoid.
- The block is never hidden: the loading
  state is still communicated by shape and by `aria-busy`, never by motion alone.

## Responsive behavior

A skeleton takes its size from utilities, so it follows whatever grid it is dropped
into. Avoid a hard-coded pixel height on a full-width block; use a ratio
(`aspect-video`) or a relative height so the placeholder matches the real card at
every breakpoint.

## Performance

- One CSS animation per element, on `opacity` only; no JS loop, no layout read.
- The pulse is compositor-friendly, but the animation-system budget still applies:
  fewer than twenty simultaneously animating elements. For a long list, render one
  placeholder row per screen rather than one per future row.
- No `will-change`: the browser promotes an opacity animation on its own.

## Notes for AI

- Never animate a skeleton into the real content with a custom cross-fade; swap the
  children and let the container's height stay put.
- Put the loading state on the region (`aria-busy`), not on each block.
- Do not use a skeleton as a generic "loading…" indicator for an action; a `spinner`
  next to the control is clearer.

---

Full index: https://cadence.dev/llms.txt
