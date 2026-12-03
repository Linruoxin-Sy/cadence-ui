# Aspect Ratio

> Images, videos, and embeds that must keep their shape.

- Registry item: https://cadence.dev/r/aspect-ratio.json
- Install: `npx shadcn@latest add @cadence/aspect-ratio`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: enter.pop, exit.fade, geometry.resize, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/aspect-ratio
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: aspect-ratio](https://cadence.dev/r/aspect-ratio.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { AspectRatio } from "@/components/cadence/aspect-ratio";

export function Cover() {
  return (
    <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg">
      <img src="/cover.jpg" alt="Dashboard preview" className="size-full object-cover" />
    </AspectRatio>
  );
}
```

## Square

Use a ratio of `1` for a square crop. The image fills the reserved frame with `object-cover`; the ratio box owns layout, while the child owns its crop and accessible name. This self-contained illustration can be replaced by your own image.

<ComponentExample name="square" />

```tsx
"use client";

import { AspectRatio } from "@/components/cadence/aspect-ratio";

export function SquareImage() {
  return (
    <div className="w-full max-w-48">
      <AspectRatio ratio={1} className="overflow-hidden rounded-full">
        <img src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 320 240%22%3E%3Crect width=%22320%22 height=%22240%22 fill=%22%23334155%22/%3E%3Ccircle cx=%22240%22 cy=%2264%22 r=%2228%22 fill=%22%23fbbf24%22/%3E%3Cpath d=%22M0 240V180L100 80L240 240ZM120 240L240 120L320 200V240Z%22 fill=%22%2394a3b8%22/%3E%3C/svg%3E" alt="Illustrated mountains under a golden sun" className="size-full object-cover" />
      </AspectRatio>
    </div>
  );
}
```

## Video

A `16 / 9` frame reserves room for video before it loads. Native controls belong to the media itself and stay usable; there is no autoplay. This silent sample loads from MDN only when requested. Replace its source with your own clip and supply captions when it contains speech.

<ComponentExample name="video" />

```tsx
"use client";

import { AspectRatio } from "@/components/cadence/aspect-ratio";

export function VideoFrame() {
  return (
    <div className="w-full max-w-md">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg bg-muted">
        <video controls preload="none" aria-label="Silent flower video" poster="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 320 240%22%3E%3Crect width=%22320%22 height=%22240%22 fill=%22%23334155%22/%3E%3Ccircle cx=%22240%22 cy=%2264%22 r=%2228%22 fill=%22%23fbbf24%22/%3E%3Cpath d=%22M0 240V180L100 80L240 240ZM120 240L240 120L320 200V240Z%22 fill=%22%2394a3b8%22/%3E%3C/svg%3E" className="size-full object-cover">
          <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
          <track kind="captions" label="No spoken audio" srcLang="en" src="data:text/vtt,WEBVTT%0A%0A" default />
          Your browser does not support video playback.
        </video>
      </AspectRatio>
    </div>
  );
}
```

## Multiple ratios in one grid

`ratio` accepts a positive numeric width divided by height, rather than a finite list of variants. Here `4 / 3`, `1`, and `3 / 4` reserve different shapes at the same column width. The parent chooses columns and narrow-screen wrapping; media loading does not determine the frame heights.

<ComponentExample name="grid" />

```tsx
"use client";

import { AspectRatio } from "@/components/cadence/aspect-ratio";

export function RatioGrid() {
  const image = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 320 240%22%3E%3Crect width=%22320%22 height=%22240%22 fill=%22%23334155%22/%3E%3Ccircle cx=%22240%22 cy=%2264%22 r=%2228%22 fill=%22%23fbbf24%22/%3E%3Cpath d=%22M0 240V180L100 80L240 240ZM120 240L240 120L320 200V240Z%22 fill=%22%2394a3b8%22/%3E%3C/svg%3E";
  return (
    <div className="grid w-full max-w-lg grid-cols-1 items-start gap-4 sm:grid-cols-3">
      {[{ ratio: 4 / 3, label: "4 : 3" }, { ratio: 1, label: "1 : 1" }, { ratio: 3 / 4, label: "3 : 4" }].map(({ ratio, label }) => (
        <figure key={label} className="grid gap-2">
          <AspectRatio ratio={ratio} className="overflow-hidden rounded-md">
            <img src={image} alt="Illustrated mountains and sun" className="size-full object-cover" />
          </AspectRatio>
          <figcaption className="text-center text-xs text-muted-foreground">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
```

## Switching the ratio

Changing `ratio` on a mounted box is the one intentional geometry change this
component owns. The wrapper interpolates the physical dimension the new ratio moved
and leaves the definite width with its parent; the media keeps `object-cover` so each
intermediate frame crops instead of stretching. A ratio change whose target cannot
be measured commits the final box before paint.

<ComponentExample name="switch" />

```tsx
"use client";

import { useState } from "react";
import { AspectRatio } from "@/components/cadence/aspect-ratio";

export function RatioSwitch() {
  const [wide, setWide] = useState(true);
  const image = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 320 240%22%3E%3Crect width=%22320%22 height=%22240%22 fill=%22%23334155%22/%3E%3Ccircle cx=%22240%22 cy=%2264%22 r=%2228%22 fill=%22%23fbbf24%22/%3E%3Cpath d=%22M0 240V180L100 80L240 240ZM120 240L240 120L320 200V240Z%22 fill=%22%2394a3b8%22/%3E%3C/svg%3E";
  return (
    <div className="grid w-full max-w-md gap-3">
      <AspectRatio ratio={wide ? 16 / 9 : 1} className="overflow-hidden rounded-lg bg-muted">
        <img src={image} alt="Illustrated mountains and sun" className="size-full object-cover" />
      </AspectRatio>
      <button type="button" onClick={() => setWide((current) => !current)} className="justify-self-start rounded-md border px-3 py-1.5 text-sm">
        {wide ? "Square it" : "Widen it"}
      </button>
    </div>
  );
}
```

## When to use

- An image, video, or embed whose intrinsic size is unknown until it loads.
- A thumbnail grid that must not reflow as the images arrive.
- A placeholder that will be replaced by media of a known shape.

## When not to use

- Fixed-size icons or avatars; give them a size and be done.
- Text blocks. A ratio box around text clips exactly the content that needs to grow.
- A container whose height should follow its content — that is a normal block.

## API

| Prop        | Type     | Default | Description                                            |
| ----------- | -------- | ------- | ------------------------------------------------------ |
| `ratio`     | `number` | –       | Width ÷ height. Required — there is no sensible default. |
| `className` | `string` | –       | Merged last; `overflow-hidden` and the radius go here.  |

The ratio is written as `--ratio`, and the box uses `aspect-(--ratio)`. Your own
`style` is preserved: the custom property is merged after it.

## Motion contract

Authored intensity is **subtle**: Aspect Ratio fades its own reserved wrapper, interpolates the one physical dimension a ratio change moved and transitions an authored wrapper surface; media decode and parent resizing keep native ownership.

| Cause / owner                    | Recipe / form                | Action                                         |
| -------------------------------- | ---------------------------- | ---------------------------------------------- |
| Independent insertion / wrapper  | `enter.pop/one-shot`         | Opacity entrance, reserved space already final |
| Retained removal / wrapper       | `exit.fade/one-shot`         | One wrapper fade on the retained host          |
| `ratio` changes / wrapper        | `geometry.resize/measured`   | One dependent physical axis interpolated       |
| Authored wrapper surface changes | `state.color/css-transition` | Scoped surface colour                          |

Only the axis the new ratio actually moved is animated; the definite dimension stays
with its owner and the CSS ratio is never tweened. When the axis settles, the pixel
constraint is released so later parent constraints recompute native geometry. Give
the media `object-cover`, `object-contain`, `object-none` or `object-scale-down` so an
intermediate frame crops rather than stretches it; `object-fit: fill`, a caller
transition on the same axis, a `content-box` wrapper, an `auto`/content-derived ratio
and an unknown or zero frame each commit that axis immediately.

Mount the wrapper inside `AnimatePresence` to retain its exit; without a surviving
owner, removal is immediate. A retained exit keeps the original media subtree, so
focus, form participation and media resources stay with the parent. Re-entering the
same wrapper retargets the current opacity instead of replaying the entrance. Rapid
ratio changes retarget from the current presentation, and a simultaneous parent
resize or writing-mode change invalidates the old axis measurement. A zero duration
settles geometry, fades and colour before the next paint.

Image decode, video loading and responsive reflow never restart the entrance or
reset the ratio. Descendant text and interactive children keep their own colour
owners; the wrapper only transitions the surface palette it paints.

## Accessibility

- The box is a layout element with no role. Put the meaning on the media: a real
  `alt` on images, a `title` on iframes.
- A background-only ratio box (no media yet) is decorative — keep it empty, or give
  it `aria-hidden` if it would otherwise be an empty accessible node.
- Media that animates (autoplay video, GIF) counts against the CLS budget; pause or
  replace it yourself.

## Responsiveness and performance

The frame derives height from its available width and ratio. Give it a constrained parent and size
media to fill the frame; the caller owns breakpoint-specific ratios and image loading.

Server-rendered markup reserves the final box, so the media cannot shift the layout while it loads. The wrapper contributes one bounded measurement, one size writer and one border-box observer; it
never measures descendants or intercepts image decode. Interactive children and application handlers
still need their own client code, and server-rendered markup does not imply that every interaction
works without JavaScript.

## Notes for AI

- Always pass a `ratio`; `16 / 9` for video, `1` for avatars, `4 / 3` for photos.
- Put `object-cover` on the child, not on the ratio box. The box only reserves
  space; the child fills it.

---

Full index: https://cadence.dev/llms.txt
