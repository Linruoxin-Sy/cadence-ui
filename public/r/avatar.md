# Avatar

> People in comments, assignees, and member lists.

- Registry item: https://cadence.dev/r/avatar.json
- Install: `npx shadcn@latest add @cadence/avatar`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, exit.fade, geometry.resize, text.change, number.roll, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/avatar
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: avatar](https://cadence.dev/r/avatar.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/cadence/avatar";

export function Author() {
  return (
    <Avatar>
      <AvatarImage src="/ada.png" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  );
}
```

## Sizes

`size` sets `data-size` on each root. Small, default and large are 24, 32 and 40 CSS pixels; children follow their own root rather than a shared page setting.

<ComponentExample name="sizes" />

```tsx
import {
  Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage,
} from "@/components/cadence/avatar";

export function AvatarSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Avatar key={size} size={size} aria-label={`Ada Lovelace, ${size}`}>
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}
```

## Image and fallback

Always include a fallback. The first avatar shows initials while its image loads, then the image replaces them. The second deliberately supplies invalid image bytes to demonstrate an error; the third has no image at all. Base UI owns this loading state and swaps availability natively; a changed source on a retained image layer fades the newly current paint instead of replaying the fallback.

<ComponentExample name="image-fallback" />

```tsx
import {
  Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage,
} from "@/components/cadence/avatar";

export function AvatarImageAndFallback() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="grid justify-items-center gap-2 text-sm">
        <Avatar aria-label="shadcn">
          <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
        <span>Image</span>
      </div>
      <div className="grid justify-items-center gap-2 text-sm">
        <Avatar aria-label="Grace Hopper">
          <AvatarImage src="data:image/png;base64,invalid" alt="Grace Hopper" />
          <AvatarFallback>GH</AvatarFallback>
        </Avatar>
        <span>Failed image</span>
      </div>
      <div className="grid justify-items-center gap-2 text-sm">
        <Avatar aria-label="Ada Lovelace">
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        <span>No image</span>
      </div>
    </div>
  );
}
```

## Changing identity and size

A changed source on a retained image layer fades the new paint in; `keepMounted` keeps
that layer mounted so Base UI does not remount it. An explicit `size` change interpolates
the measured box and a direct numeric count reels, while a formatted `+3` string stays
text. The controls revise one specimen without replacing it; they use the Button item.

<ComponentExample name="changing" />

```tsx
"use client";

import { useState } from "react";
import {
  Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage,
} from "@/components/cadence/avatar";
import { Button } from "@/components/cadence/button";

export function AvatarChanging() {
  const [large, setLarge] = useState(false);
  const [alternate, setAlternate] = useState(false);
  const [count, setCount] = useState(1);
  const person = alternate
    ? { src: "/grace.svg", initials: "GH", name: "Grace Hopper" }
    : { src: "/ada.svg", initials: "AL", name: "Ada Lovelace" };
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-4">
        <Avatar size={large ? "lg" : "default"} aria-label={person.name}>
          <AvatarImage src={person.src} alt={person.name} keepMounted />
          <AvatarFallback>{person.initials}</AvatarFallback>
        </Avatar>
        <AvatarGroup aria-label="Reviewers">
          <AvatarGroupCount aria-label={`${count} more reviewers`}>{count}</AvatarGroupCount>
        </AvatarGroup>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => setAlternate((value) => !value)}>Swap identity</Button>
        <Button variant="outline" onClick={() => setLarge((value) => !value)}>Toggle size</Button>
        <Button variant="outline" onClick={() => setCount((value) => value + 1)}>Add reviewer</Button>
      </div>
    </div>
  );
}
```

## Presence

A badge is presence feedback, not a loading pulse. Its dot follows the root size and only fades on its own insertion or removal; a supplied icon is hidden at the smallest size. Keep a text alternative even when the icon disappears.

<ComponentExample name="presence" />

```tsx
import { CheckIcon } from "lucide-react";
import {
  Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage,
} from "@/components/cadence/avatar";

export function AvatarPresence() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Avatar key={size} size={size} aria-label={`Ada Lovelace, ${size}`}>
          <AvatarFallback>AL</AvatarFallback>
          <AvatarBadge>
            <CheckIcon aria-hidden="true" />
            <span className="sr-only">Online</span>
          </AvatarBadge>
        </Avatar>
      ))}
    </div>
  );
}
```

## Group

Group overlaps a short list and leaves overflow counting to the caller. Give all members of a group the same size; the count tile follows that group. These three independent groups show the supported sizes without linking their state.

<ComponentExample name="group" />

```tsx
import {
  Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage,
} from "@/components/cadence/avatar";

export function AvatarGroups() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {(["sm", "default", "lg"] as const).map((size) => (
        <AvatarGroup key={size} aria-label={`Reviewers, ${size}`}>
          <Avatar size={size} aria-label="Ada Lovelace"><AvatarFallback>AL</AvatarFallback></Avatar>
          <Avatar size={size} aria-label="Grace Hopper"><AvatarFallback>GH</AvatarFallback></Avatar>
          <Avatar size={size} aria-label="Katherine Johnson"><AvatarFallback>KJ</AvatarFallback></Avatar>
          <AvatarGroupCount aria-label="3 more reviewers">+3</AvatarGroupCount>
        </AvatarGroup>
      ))}
    </div>
  );
}
```

## When to use

- A person or an entity next to content they own: a comment, an assignee, a commit.
- A stack of participants, with a `+3` tile for the rest.
- A presence indicator on a collaborator, via `AvatarBadge`.

## When not to use

- A logo that must stay legible at small sizes; use the image with a fixed box.
- A decorative illustration; avatars imply a person or an account.
- More than about five faces. Past that the stack stops being readable — use
  `AvatarGroupCount` with a name list in the tooltip.

## API

| Part               | Props                        | Notes                                                        |
| ------------------ | ---------------------------- | ------------------------------------------------------------ |
| `Avatar`           | `size`, Base UI root props   | `size`: `"default" \| "sm" \| "lg"`. Sets `data-size`.        |
| `AvatarImage`      | Base UI image props          | `src`, `alt`; `keepMounted` retains the layer for a source fade. |
| `AvatarFallback`   | Base UI fallback props       | Rendered while loading and after an error.                    |
| `AvatarBadge`      | native span props            | Corner dot; sized from the root's `data-size`.                |
| `AvatarGroup`      | native div props             | Overlapping stack with a ring in the page colour.             |
| `AvatarGroupCount` | native div props             | The `+3` tile that closes a stack.                            |

All parts carry `data-slot`, so `[&>[data-slot=avatar]]:size-6` style overrides are
possible without a prop. A plain string child of `AvatarFallback` stays on the fallback
host, while a plain string or number child of `AvatarBadge` or `AvatarGroupCount` renders
inside a retained display span (`avatar-badge-text`/`avatar-group-count-text` or
`-number`); rich children are passed through untouched.

Root, Image and Fallback accept Base UI state callbacks for `className` and `style`.
Caller classes merge last; Badge and group parts use native string classes and object styles.

## Motion contract

Authored intensity is **medium**: Avatar coordinates an avatar group's presence and membership extent while each avatar owns its own size, retained image paint, changed text and scoped palette.

The image/fallback availability swap itself stays native and is never delayed. A paired
"half-drawn" crossfade is not attempted: Base UI decides when the image is displayable,
and only a changed source on a retained image layer fades the current paint.

| Behaviour                        | Recipe / form                 | Notes                                                                 |
| -------------------------------- | ----------------------------- | --------------------------------------------------------------------- |
| Insertion, removal and image paint | `data.transition/one-shot`  | One opacity channel per retained avatar, badge, group or count tile.  |
| Retained removal                 | `exit.fade/one-shot`          | Removes the retained host after the fade; no outgoing child copy.     |
| Explicit size or membership      | `geometry.resize/measured`    | Measures the committed native box; unmeasurable targets commit.       |
| Changed display text             | `text.change/changed-runs`    | Changed-run opacity only, with no travel, scale or stagger.           |
| Direct count quantity            | `number.roll/reels`           | A plain numeric count only; `+3` strings remain text.                 |
| Scoped palette                   | `state.color/css-transition`  | One surface/foreground owner per painted fallback, badge or count.    |

At zero duration, every transition, delay and loop stops and the final size, text,
quantity and palette commit immediately. A measured box or palette that cannot be
proved commits its semantic target the same way, without a quieter variant.

## Accessibility

- `AvatarImage` is an `<img>`: always pass a real `alt`. With a name beside the
  avatar, use `alt=""` so it is not announced twice.
- `AvatarFallback` prints initials. Those initials are the accessible name when the
  image is missing, so derive them from the person's actual name.
- `AvatarBadge` is a visual dot. Give it a text alternative when the presence state
  matters — e.g. `<span className="sr-only">Online</span>` inside it, or an
  `aria-label` on the badge.
- An avatar that links to a profile must be wrapped in an `<a>` with an accessible
  name; the image `alt` alone is not a link name.

## Responsiveness and performance

Avatar sizes are explicit rather than breakpoint-driven. Groups overlap avatars; the caller limits
the visible count and supplies overflow text. Base UI owns image loading and fallback state after
hydration.

A measured size adapter and a short presence/palette runtime; unchanged avatars
interpolate nothing. Base UI behavior requires hydration; native HTML behavior remains
browser-owned. Server-rendered markup does not imply that every interaction works without
JavaScript. The registry enforces a 4 KiB gzip budget for this item's own shipped source;
dependencies and application bundles are measured separately.

## Notes for AI

- Always render an `AvatarFallback`; without it a failed image leaves an empty hole.
- Do not add a pulsing or looping state to the presence dot. The badge fades on its own
  insertion or removal; a continuous loading pulse belongs to Skeleton, not Avatar.
- A plain string child is changed-run text; a plain numeric count child is a quantity
  reel. A formatted `+3` stays text by design.

---

Full index: https://cadence.dev/llms.txt
