# Badge

> Statuses, counts, and categories.

- Registry item: https://cadence.dev/r/badge.json
- Install: `npx shadcn@latest add @cadence/badge`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, exit.fade, state.color, geometry.resize, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/badge
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: badge](https://cadence.dev/r/badge.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Badge } from "@/components/cadence/badge";

export function Release() {
  return (
    <div className="flex items-center gap-2">
      <span className="font-medium">Parity plan</span>
      <Badge variant="secondary">0.2.0</Badge>
    </div>
  );
}
```

## Variants

Choose one of six visual weights for a status or category. The `link` variant is
only a style; use `render` when the badge should navigate.

<ComponentExample name="variants" />

```tsx
import { Badge } from "@/components/cadence/badge";

export function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  );
}
```

## With an icon

Pair a short label with an icon; the text still communicates the status without
depending on the icon or colour.

<ComponentExample name="icon" />

```tsx
import { CheckIcon, ClockIcon, GitBranchIcon } from "lucide-react";
import { Badge } from "@/components/cadence/badge";

export function BadgeIcons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge><CheckIcon />Verified</Badge>
      <Badge variant="secondary"><ClockIcon />Pending</Badge>
      <Badge variant="outline"><GitBranchIcon />main</Badge>
    </div>
  );
}
```

## As a link

`render` replaces the element, so a badge stays a `span` unless you ask for
something else. The `[a&]` selectors only switch on hover when it really is a link.
These anchors use native focus and Enter navigation to the changelog.

<ComponentExample name="link" />

```tsx
import { Badge } from "@/components/cadence/badge";

export function BadgeLinks() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="outline" render={<a href="/docs/changelog" />}>3 releases</Badge>
      <Badge variant="ghost" render={<a href="/docs/changelog" />}>Changelog</Badge>
    </div>
  );
}
```

## Changing content

Direct string children replace only changed text, with no character stagger. Direct numeric children
use compact reels; numeric-looking strings such as `"00123"` and `"v1.2.3"` remain labels. Supported
font/layout correspondence is checked against the real native text. Pixel layers follow its native
position through a verified CSS anchor; unavailable or caller-owned anchors use native paint. Unsupported shaping, clipping,
editing, or device scaling keeps the exact latest text immediately. This example uses a known
monospace font to make the supported effect easy to inspect; Badge imposes no typography.

<ComponentExample name="changing-content" />

```tsx
"use client";

import { useState } from "react";
import { Badge } from "@/components/cadence/badge";
import { Button } from "@/components/cadence/button";

export function Status() {
  const [ready, setReady] = useState(false);
  const [quantity, setQuantity] = useState(19);
  return (
    <div className="flex flex-col items-start gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="secondary" style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}>
          {ready ? "Status ready" : "Status retry"}
        </Badge>
        <Badge style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}>{quantity}</Badge>
        <Badge variant="outline">v1.2.3</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" size="sm" onClick={() => setReady((value) => !value)}>Change status</Button>
        <Button variant="outline" size="sm" onClick={() => setQuantity((value) => value + 1)}>Increase quantity</Button>
      </div>
    </div>
  );
}
```

The controls use the separately installed `@cadence/button` item. Consumers own status, quantity,
request state, formatting and stable keys. Rich JSX stays intact: compose `AnimatedText` or
`AnimatedNumber` explicitly for a known rich-content display slot. Keep application announcements
on a suitable surrounding live region; decorative motion does not add an implicit live region.

## Independent presence

A newly inserted badge fades when its enclosing presentation has already appeared. An enclosing
Cadence presentation consumes the same initial entrance; Badge does not replay it. Use a surviving
`AnimatePresence` parent for retained removal. An exiting badge becomes inert and hidden from
assistive technology immediately; reintroducing the same key reverses its opacity.

<ComponentExample name="presence" />

```tsx
"use client";

import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { Badge } from "@/components/cadence/badge";
import { Button } from "@/components/cadence/button";

export function OptionalStatus() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex flex-col items-start gap-5">
      <div className="flex min-h-8 items-center gap-3">
        <span>Release status</span>
        <AnimatePresence>{visible && <Badge key="status" variant="secondary">Available</Badge>}</AnimatePresence>
      </div>
      <Button variant="outline" size="sm" onClick={() => setVisible((value) => !value)}>Toggle status</Button>
    </div>
  );
}
```

## When to use

- A short status: `Active`, `Beta`, `Deprecated`, `3 open`.
- A category or tag next to a title, where the colour carries the grouping.
- A count attached to a navigation item or a filter chip.

## When not to use

- Anything the user must click to act; use `button` (a badge has no focus, no
  press feedback, and no keyboard path).
- More than about three words. A long label belongs in running text or in a `card`
  header, not in a pill.
- A detailed or urgent message; use `alert`, `toast`, or an inline message with an appropriate announcement.

## API

| Prop        | Type                                                                                             | Default     | Description                                      |
| ----------- | ------------------------------------------------------------------------------------------------ | ----------- | ------------------------------------------------ |
| `variant`   | `"default" \| "secondary" \| "outline" \| "ghost" \| "destructive" \| "link"`                     | `"default"` | Visual weight.                                   |
| `render`    | `ReactElement \| (props, state) => ReactElement`                                                  | –           | Base UI composition; replaces `asChild`.         |
| `className` | `string`                                                                                          | –           | Merged last.                                     |

`data-slot="badge"` and `data-variant` are rendered from the component's state, so
you can restyle per variant from CSS without touching this file. All native span
props are forwarded.

## Motion contract

Authored intensity is **subtle**: Local status replacement, compact quantity reels, readable inline-size continuity and independent opacity presence preserve the native label or link.

| Phase | Properties | Recipe / tokens | Interruptible |
| --- | --- | --- | --- |
| Independent insertion | root opacity | `data.transition/one-shot` | yes |
| Retained removal | root opacity; semantics removed immediately | `exit.fade/one-shot` | yes |
| Content revision | measured inline width; constrained/unverified render axes remain native | `geometry.resize/measured` | yes |
| Status text | changed-only opacity; unchanged text identity retained | `text.change/changed-runs` | yes |
| Direct quantity | changed numeric places, compact reels | `number.roll/reels` | yes |
| Eligible state paint | background, foreground, border and shadow | `state.color/css-transition` | yes |

Every applicable effect plays at the authored timing. Short text, presence opacity and eligible colour
feedback still run; a width or numeric target that cannot be proved commits immediately. A zero duration
reaches every target with no delay. A live clock change cancels active writers. Rapid revisions coalesce
to the newest semantic content; no old status or quantity waits in a queue.

Plain spans gain no hover affordance. Actual anchors keep their native hover and focus styles.
Palette switches and caller paint whose contrast is unknown commit immediately, avoiding an unreadable
intermediate foreground/background pair. Focus-within and invalid state settle all owned paint
immediately. Caller colour/opacity/transition ownership is respected.

Badge owns direct string/number display changes and intrinsic width. Fixed or externally constrained
widths, passive row reflow and unverified custom-render geometry follow native layout. A native
`render={<a />}` without custom paint/layout also retains intrinsic width continuity. Growth reaches the final
width immediately when a smaller intermediate shell would hide the new label; safe shrinkage retains
continuity. Rich children keep their original nodes, refs, keys, events and direct SVG selectors.

## Accessibility

- The badge is a `span`, so it is not in the tab order and has no role — the text
  itself is the message.
- Colour is never the only signal: every variant still carries readable text.
- When rendered as a link it inherits the anchor's semantics, focus ring, and
  keyboard behaviour, and gains `[a&]:hover` styles automatically.

## Responsiveness and performance

Badges keep intrinsic width and do not wrap their text. Keep labels short; let the parent wrap a
collection or provide an overflow strategy for long labels.

The initial server, no-JavaScript and hydration presentation remains readable with the exact native
text. Effects enhance later accepted changes; they do not replay the first screen. Base UI composition
still requires hydration for application handlers. No additional item-specific CSS is required beyond
the installed Cadence theme/provider setup.

One inline-size owner coordinates the root; text and reels share bounded transactions with current
semantic output. Unknown geometry or text correspondence takes the immediate native path.

## Notes for AI

- Never attach `onClick` to a badge; switch to `button` with `size="sm"`.
- Keep stable keys and pass actual numbers only for quantities; do not parse identifiers or version strings.
- Use `AnimatePresence` when removal must retain a fade, and a surrounding `aria-live` region when changes need announcements.

---

Full index: https://cadence.dev/llms.txt
