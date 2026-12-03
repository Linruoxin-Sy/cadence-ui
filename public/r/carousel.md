# Carousel

> A swipeable collection with previous and next controls.

- Registry item: https://cadence.dev/r/carousel.json
- Install: `npx shadcn@latest add @cadence/carousel`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: data.transition, enter.pop, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/carousel
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install embla-carousel-react@8.6.0 lucide-react motion clsx tailwind-merge @base-ui/react class-variance-authority
   ```

2. Copy and paste the following code into your project.

   [Source files: carousel](https://cadence.dev/r/carousel.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";
export function BasicExample() {
  return (
    <div className="w-full max-w-lg px-12 py-12">
      <Carousel
        aria-label="Project highlights"
        tabIndex={0}
        className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <CarouselContent className="touch-pan-y">
          {[1, 2, 3, 4].map((slide) => (
            <CarouselItem key={slide} aria-label={`${slide} of 4`}>
              <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                {slide}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
```

## Multiple visible slides

Size slides with caller classes. This fixed layout shows two at `md` and one on narrow screens; the collection remains finite and uses start alignment.

<ComponentExample name="multiple" />

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";

export function MultipleExample() {
  return (
    <div className="w-full max-w-lg px-12 py-12">
      <Carousel
        aria-label="Project pairs"
        tabIndex={0}
        opts={{ align: "start" }}
        className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <CarouselContent className="touch-pan-y">
          {[1, 2, 3, 4].map((slide) => (
            <CarouselItem key={slide} aria-label={`${slide} of 4`} className="md:basis-1/2">
              <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                {slide}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
```

## Vertical collection

Set `orientation="vertical"`, an explicit track height, and `touch-pan-x`. The pinned keyboard capture still uses ArrowLeft / ArrowRight on this axis; ArrowUp / ArrowDown are not carousel commands.

<ComponentExample name="vertical" />

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";

export function VerticalExample() {
  return (
    <div className="w-full max-w-lg px-12 py-12">
      <Carousel
        aria-label="Vertical updates"
        tabIndex={0}
        orientation="vertical"
        className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <CarouselContent className="h-40 touch-pan-x">
          {[1, 2, 3, 4].map((slide) => (
            <CarouselItem key={slide} aria-label={`${slide} of 4`}>
              <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                {slide}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
```

## Looping

This fixed loop wraps in both directions. Embla may disable looping if there is too little content to fill the viewport; four full-width slides provide sufficient content here.

<ComponentExample name="looping" />

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";

export function LoopingExample() {
  return (
    <div className="w-full max-w-lg px-12 py-12">
      <Carousel
        aria-label="Looping projects"
        tabIndex={0}
        opts={{ loop: true, align: "start" }}
        className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <CarouselContent className="touch-pan-y">
          {[1, 2, 3, 4].map((slide) => (
            <CarouselItem key={slide} aria-label={`${slide} of 4`}>
              <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                {slide}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
```

## Right-to-left

Set both native `dir="rtl"` and `opts.direction="rtl"`. The pinned controls still mean previous / next in collection order; their icons and physical positions are not automatically mirrored.

<ComponentExample name="rtl" />

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";

export function RtlExample() {
  return (
    <div className="w-full max-w-lg px-12 py-12">
      <Carousel
        aria-label="RTL projects"
        tabIndex={0}
        opts={{ direction: "rtl", align: "start" }}
        className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
        dir="rtl"
      >
        <CarouselContent className="touch-pan-y">
          {[1, 2, 3, 4].map((slide) => (
            <CarouselItem key={slide} aria-label={`${slide} of 4`}>
              <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                {slide}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
```

## Drag behavior

Compare default snap dragging, `dragFree`, and `watchDrag: false` directly. Direct pointer tracking and release interpolation stay with Embla. Free drag can stop between snaps; the buttons still navigate normally.

<ComponentExample name="drag" />

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";

export function DragExample() {
  return (
    <div className="w-full max-w-lg px-12 py-12">
      <div className="grid gap-12">
        <div className="grid gap-3">
          <p className="text-sm font-medium">Snapping drag</p>
          <Carousel
            aria-label="Snapping drag"
            tabIndex={0}
            className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <CarouselContent className="touch-pan-y">
              {[1, 2, 3, 4].map((slide) => (
                <CarouselItem key={slide} aria-label={`${slide} of 4`}>
                  <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                    {slide}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        <div className="grid gap-3">
          <p className="text-sm font-medium">Free drag</p>
          <Carousel
            aria-label="Free drag"
            tabIndex={0}
            opts={{ dragFree: true }}
            className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <CarouselContent className="touch-pan-y">
              {[1, 2, 3, 4].map((slide) => (
                <CarouselItem key={slide} aria-label={`${slide} of 4`}>
                  <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                    {slide}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        <div className="grid gap-3">
          <p className="text-sm font-medium">Buttons only</p>
          <Carousel
            aria-label="Buttons only"
            tabIndex={0}
            opts={{ watchDrag: false }}
            className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <CarouselContent className="touch-pan-y">
              {[1, 2, 3, 4].map((slide) => (
                <CarouselItem key={slide} aria-label={`${slide} of 4`}>
                  <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                    {slide}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </div>
  );
}
```

## Changing slides

These two caller-owned updates are limited to this example. Resize changes the real parent width; Change slides adds/removes the last keyed slide. Embla observes geometry and slide mutations and rebuilds its snaps. Existing slide DOM stays mounted; removing the selected last item clamps to a valid snap.

<ComponentExample name="changing-slides" />

```tsx
"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";
import { Button } from "@/components/cadence/button";
import { useState } from "react";

export function ChangingExample() {
  const [narrow, setNarrow] = useState(false);
  const [count, setCount] = useState(4);
  return (
    <div className="grid w-full max-w-lg gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setNarrow(!narrow)}>
          Resize track
        </Button>
        <Button size="sm" variant="outline" onClick={() => setCount(count === 4 ? 5 : 4)}>
          Change slides
        </Button>
      </div>
      <div className="px-12 py-12">
        <Carousel
          aria-label="Changing projects"
          tabIndex={0}
          opts={{ align: "start" }}
          className={`${narrow ? "mx-auto w-3/4" : "w-full"} outline-none focus-visible:ring-2 focus-visible:ring-ring`}
        >
          <CarouselContent className="touch-pan-y">
            {[1, 2, 3, 4, 5].slice(0, count).map((slide) => (
              <CarouselItem key={slide} aria-label={`${slide} of ${count}`}>
                <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                  {slide}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );
}
```

## Content updates

A plain string or number passed directly to `CarouselItem` is the one case Cadence animates inside a slide: text changes in place and finite numbers roll. Any other slide content stays yours to compose. Here both slides change at once; only the visible one plays, and the offscreen one simply reaches its latest value.

<ComponentExample name="content" />

```tsx
"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";
import { Button } from "@/components/cadence/button";
import { useState } from "react";

export function ContentExample() {
  const [step, setStep] = useState(0);
  const label = ["Kickoff", "Review", "Release"][step];
  const count = [3, 7, 12][step];
  return (
    <div className="grid w-full max-w-lg gap-4">
      <div className="flex justify-center">
        <Button size="sm" variant="outline" onClick={() => setStep((step + 1) % 3)}>
          Update slide content
        </Button>
      </div>
      <div className="px-12 py-12">
        <Carousel
          aria-label="Content updates"
          tabIndex={0}
          opts={{ align: "start" }}
          className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <CarouselContent className="touch-pan-y">
            <CarouselItem
              aria-label="Stage 1 of 2"
              className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold"
            >
              {label}
            </CarouselItem>
            <CarouselItem
              aria-label="Stage 2 of 2"
              className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold"
            >
              {count}
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );
}
```

## API and plugins

Use the real Embla API for external navigation and subscribe with cleanup. A stable lifecycle-only plugin reports readiness without adding animation. This example also keeps a native narrow-screen duration override; Cadence clamps its interpolation. Install Button for the external action.

<ComponentExample name="api" />

```tsx
"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";
import { Button } from "@/components/cadence/button";
import { useEffect, useMemo, useState } from "react";
import type { CarouselApi } from "@/components/cadence/carousel";

export function ApiExample() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(1);
  const [ready, setReady] = useState(false);
  const plugins = useMemo(
    () => [
      {
        name: "exampleStatus",
        options: {},
        init() {
          setReady(true);
        },
        destroy() {
          setReady(false);
        },
      },
    ],
    [],
  );
  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap() + 1);
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);
  return (
    <div className="grid w-full max-w-lg gap-4">
      <Button size="sm" variant="outline" onClick={() => api?.scrollTo(3, false)}>
        Go to last slide
      </Button>
      <div className="px-12 py-12">
        <Carousel
          aria-label="API projects"
          tabIndex={0}
          className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          setApi={setApi}
          plugins={plugins}
          opts={{ breakpoints: { "(max-width: 480px)": { duration: 37 } } }}
        >
          <CarouselContent className="touch-pan-y">
            {[1, 2, 3, 4].map((slide) => (
              <CarouselItem key={slide} aria-label={`${slide} of 4`}>
                <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                  {slide}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      <p role="status" className="text-center text-sm text-muted-foreground">
        Slide {current} of 4{ready ? " · Ready" : ""}
      </p>
    </div>
  );
}
```

The API is the actual Embla 8.6.0 instance, including events, `reInit`, `plugins`, `scrollTo`, `scrollProgress`, and `destroy`. Keep plugin instances stable. Plugins are not removed by clock changes: pause autoplay and independent plugin animation yourself and provide pause controls. Cadence clamps engine interpolation even when an API or plugin requests `jump=false`.

## Alignment and initial position

Compare `start`, `center`, and `end` with a fixed `startIndex: 1`. Each slide is two-thirds width and `containScroll: false` preserves the requested edge alignment instead of trimming the endpoint snaps. Arbitrary Embla options are pass-through configuration, not additional Cadence variants.

<ComponentExample name="alignment" />

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";

export function AlignmentExample() {
  return (
    <div className="w-full max-w-lg px-12 py-12">
      <div className="grid gap-12">
        <div className="grid gap-3">
          <p className="text-sm font-medium">Alignment: start</p>
          <Carousel
            aria-label="Align start"
            tabIndex={0}
            opts={{ align: "start", containScroll: false, startIndex: 1 }}
            className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <CarouselContent className="touch-pan-y">
              {[1, 2, 3, 4].map((slide) => (
                <CarouselItem key={slide} aria-label={`${slide} of 4`} className="basis-2/3">
                  <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                    {slide}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        <div className="grid gap-3">
          <p className="text-sm font-medium">Alignment: center</p>
          <Carousel
            aria-label="Align center"
            tabIndex={0}
            opts={{ align: "center", containScroll: false, startIndex: 1 }}
            className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <CarouselContent className="touch-pan-y">
              {[1, 2, 3, 4].map((slide) => (
                <CarouselItem key={slide} aria-label={`${slide} of 4`} className="basis-2/3">
                  <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                    {slide}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        <div className="grid gap-3">
          <p className="text-sm font-medium">Alignment: end</p>
          <Carousel
            aria-label="Align end"
            tabIndex={0}
            opts={{ align: "end", containScroll: false, startIndex: 1 }}
            className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <CarouselContent className="touch-pan-y">
              {[1, 2, 3, 4].map((slide) => (
                <CarouselItem key={slide} aria-label={`${slide} of 4`} className="basis-2/3">
                  <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                    {slide}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </div>
  );
}
```

## Custom controls

Use `useCarousel` inside the root for caller-owned controls with native disabled states. This horizontal row replaces the default outboard buttons; Button retains its own motion contract. The hook throws outside a Carousel.

<ComponentExample name="custom-controls" />

```tsx
"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/cadence/carousel";
import { Button } from "@/components/cadence/button";
import { useCarousel } from "@/components/cadence/carousel";

function ProjectControls() {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel();
  return (
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Button size="sm" variant="outline" disabled={!canScrollPrev} onClick={scrollPrev}>
        Earlier project
      </Button>
      <Button size="sm" disabled={!canScrollNext} onClick={scrollNext}>
        Later project
      </Button>
    </div>
  );
}

export function CustomControlsExample() {
  return (
    <div className="w-full max-w-lg px-12 py-12">
      <Carousel
        aria-label="Custom project controls"
        tabIndex={0}
        className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <CarouselContent className="touch-pan-y">
          {[1, 2, 3, 4].map((slide) => (
            <CarouselItem key={slide} aria-label={`${slide} of 4`}>
              <div className="flex h-36 items-center justify-center rounded-xl border bg-muted text-3xl font-semibold">
                {slide}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <ProjectControls />
      </Carousel>
    </div>
  );
}
```

## When to use

- Browse a short collection of related projects, cards or photos.
- Show one highlighted item with explicit previous/next navigation.
- Allow touch swiping alongside keyboard and button navigation.

## When not to use

- Use Tabs for named views that must remain directly selectable.
- Use Scroll Area for continuous reading or long lists.
- Keep essential content discoverable without relying on automatic advance.

## API

| Part | Contract |
| --- | --- |
| Root | Native div props/ref; `orientation="horizontal"` (or `vertical`); `opts` and `plugins` use Embla types; `setApi(api)` receives the public instance. |
| Track | Native div props/ref/style/classes target the **inner track**. Its fixed overflow-hidden outer viewport owns the `carousel-content` slot and Embla ref. |
| Slide | Native div props/ref; group/slide semantics. Default full basis; caller classes size each slide. A direct plain string or number child is the only display content Cadence owns; wrap rich content in elements. |
| Previous / Next | All Button props, including render, ref, state callback classes/styles and events. Defaults: outline, icon-sm. Caller disabled/onClick override the navigation defaults as upstream does. |
| Context hook | Context with API, viewport ref, original options, orientation, navigation functions and canScroll states. Throws outside Carousel. |
| API type | Exported Embla instance type (possibly undefined before initialization). |

The fixed Base UI API and new-york-v4 visuals are pinned at `96da9cc7f1aa`.
Navigation buttons retain the Base API's icon-sm default with the visual source's round size-8
shape. Orientation controls the axis even if opts.axis differs, as upstream does. Options such
as startIndex, align, loop, dragFree, watchDrag, breakpoints and direction pass to Embla.
For RTL set both native `dir="rtl"` and `opts.direction="rtl"`.

## Motion contract

Authored intensity is **medium**: Embla owns collection travel and the final snap, while one root opacity envelope and direct slide display changes stay local to their parts.

| Phase | Recipe | Behaviour |
| --- | --- | --- |
| Enter | `enter.pop/one-shot` | One short opacity envelope on the outer root when the carousel is inserted independently. Navigation, re-initialisation and retained surfaces never replay it, and nested slide content inserted with the surface shares that cause instead of adding a second entrance. |
| Interaction | `data.transition/one-shot` | `data.transition/one-shot`, engine form: Embla alone translates the track. Default duration.base maps to 22 attraction units via carouselClock. Explicit opts.duration remains native. |
| Interruption | — | Next/previous/drag retarget Embla's existing location and velocity. Release uses the effective base clock, including breakpoint options, instead of a hard-coded release duration. |
| Slide text | `text.change/changed-runs` | A direct plain string CarouselItem child changes in place without re-laying out the slide; rich slide trees and unchanged text remain composed and do not replay. A change observed while the slide is outside the viewport reaches its latest value immediately. |
| Slide number | `number.roll/reels` | A direct finite number CarouselItem child rolls compactly between values; formatted, formatted-string or rich numeric content stays caller-composed. |
| Buttons | — | Composed Button owns its declared feedback.press recipe. Static control placement/vertical rotation are layout. |

A clock change settles autonomous navigation without resetting selection. A held drag keeps its
native position and ownership; its release reaches the current engine target immediately. Local authored
tokens and effective overrides supply the default clock, while real API reInit/breakpoint/plugin options
retain their native precedence. Clock edits keep the instance and plugin identities.
Hidden/offscreen, print and forced-colours cancel owned settling without replay on restoration. Engine friction,
geometry and momentum destinations remain Embla-owned. Independent plugin animations remain
caller-owned. Removing the track transform would display the wrong slide; immediate means the correct state position.

## Keyboard and accessibility

| Keys | Action |
| --- | --- |
| Tab / Shift+Tab | Reach native controls and any focusable slide content. |
| Enter / Space | Activate a focused navigation button. |
| ArrowLeft / ArrowRight | Previous / next from inside the region, on both orientations (pinned upstream behaviour). |

Supply a region label and per-slide labels, and optionally a polite status as in the preview.
The root is not focusable by default; use tabIndex and a visible focus class when desired.
Embla scrolls focused offscreen slide content into view. Caller onKeyDownCapture replaces the
upstream capture handler; caller onClick similarly replaces the navigation action. This is not
a tab widget and does not hide offscreen content from assistive technology. Avoid interactive
content whose arrow handling conflicts with the root capture handler.

## Responsiveness and performance

Size slides with basis utilities and pair inner negative margins with slide padding. Vertical
tracks require an explicit height. Set touch-pan-y on horizontal tracks and touch-pan-x on
vertical tracks to preserve cross-axis page scrolling. Leave room for controls outside the viewport.
Embla observes viewport/slide geometry and slide mutations, reinitializing snaps as needed;
options/plugins reinitialize through the native React adapter. No layout reads happen in render: a
direct display change asks Embla's own cached slide-view records at commit instead of adding an
observer or per-frame measurement. SSR renders static first-slide markup, then Embla initializes
after hydration. No autoplay, virtualization or per-slide Motion instances are bundled. Embla alone
writes the track transform; Cadence adds only the outer-root opacity envelope and the direct
text/number paint of a plain slide child.

## Notes for AI

- Preserve opts, plugins, setApi, useCarousel and all native part props when adapting examples.
- Use the exposed Embla API for selection rather than applying another transform to the track.
- Keep the selected position under a zero duration; assert the lack of interpolation, not transform:none.
- Use Button for individual actions, Tabs for directly named panels, and Scroll Area for long content.

---

Full index: https://cadence.dev/llms.txt
