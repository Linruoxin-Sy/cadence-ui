# Breadcrumb

> Hierarchy navigation, from the root to the current page.

- Registry item: https://cadence.dev/r/breadcrumb.json
- Install: `npx shadcn@latest add @cadence/breadcrumb`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, exit.fade, layout.move, geometry.resize, state.color, text.change

## Installation

**Command**

```install
npx shadcn@latest add @cadence/breadcrumb
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react lucide-react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: breadcrumb](https://cadence.dev/r/breadcrumb.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/cadence/breadcrumb";

export function Trail() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>plan.pdf</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

## A deep trail that collapses

`BreadcrumbEllipsis` is decorative, not a trigger. The caller chooses which ancestors to collapse.
Here a native `details` disclosure makes the hidden Documentation link reachable with Enter or Space,
including without JavaScript. Longer hierarchies can put multiple ancestor links in the disclosure.
Each trail owns its own open state; the component does not measure or truncate a route.

<ComponentExample name="collapsed" />

```tsx
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/cadence/breadcrumb";

export function CollapsedTrail() {
  return (
    <Breadcrumb aria-label="Collapsed guide trail">
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <details className="relative">
            <summary aria-label="Show ancestors" className="cursor-pointer list-none rounded-sm focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              <BreadcrumbEllipsis />
            </summary>
            <div className="absolute top-full left-0 rounded-md border bg-popover p-3 text-popover-foreground shadow-md">
              <BreadcrumbLink href="/docs" className="whitespace-nowrap">Documentation</BreadcrumbLink>
            </div>
          </details>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Motion contract</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

## A custom separator

`BreadcrumbSeparator` accepts any child; its default is a chevron. A slash stays decorative: the
separator is hidden from assistive technology, while every ancestor remains a native link.
This choice changes the separator alone, without changing the trail or its destinations.

<ComponentExample name="separator" />

```tsx
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/cadence/breadcrumb";

export function CustomSeparator() {
  return (
    <Breadcrumb aria-label="Slash trail">
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem><BreadcrumbLink href="/components">Components</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

## A router link

`BreadcrumbLink` accepts Base UI’s `render`. Pass the framework link to preserve client navigation
and prefetching; the rendered element is still an anchor with `data-slot="breadcrumb-link"`.
This Next.js example navigates to real Home and Components routes. The current page stays a
non-focusable `BreadcrumbPage`. In another router, replace only the `Link` import and element.

<ComponentExample name="router" />

```tsx
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/cadence/breadcrumb";

export function RouterTrail() {
  return (
    <Breadcrumb aria-label="Router trail">
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink render={<Link href="/components" />}>Components</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

## A path that changes

The caller owns the path, so it also owns what a change means. Insert, remove or rename a real destination and the
surviving ancestors keep their nodes, their `href` and their identity; only the new and changed crumbs fade, and
retained positions reflow to the final path. Reusing one label for a different destination is a new identity, not a
morph, so that revision keeps native layout. To let a removed ancestor fade out, keep it mounted for the exit - for
example inside `AnimatePresence` - and give every crumb a stable key.

<ComponentExample name="membership" />

```tsx
import { useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/cadence/breadcrumb";

export function ChangingTrail() {
  const [deep, setDeep] = useState(false);
  return (
    <div className="grid justify-items-start gap-3">
      <button type="button" className="text-sm underline" onClick={() => setDeep(!deep)}>
        {deep ? "Shorter path" : "Deeper path"}
      </button>
      <Breadcrumb aria-label="Changing trail">
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href="/components">Components</BreadcrumbLink></BreadcrumbItem>
          {deep ? (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink href="/components/navigation">Navigation</BreadcrumbLink></BreadcrumbItem>
            </>
          ) : null}
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
```

## When to use

- A hierarchy deeper than two levels, where the user needs to know where they are and
  how to get back up: `Workspace / Projects / cadence-ui`.
- A page reached through a drill-down — a file inside a folder inside a drive.
- A trail that doubles as navigation: every ancestor is a link, the current page is
  not.

## When not to use

- Two levels of depth. The header already links home; a trail of two items adds noise.
- A wizard or a multi-step form. That is a progress indicator, and it must not let the
  user jump to a step they have not reached.
- A history of where the user came from ("back to search results"). That is a back
  link, and it should look like one.

## API

| Part                   | Props                 | Notes                                                         |
| ---------------------- | --------------------- | ------------------------------------------------------------- |
| `Breadcrumb`           | native nav props      | `aria-label="breadcrumb"`.                                    |
| `BreadcrumbList`       | native ol props       | Flex row that wraps; owns the committed path revision.        |
| `BreadcrumbItem`       | native li props       | Inline flex, one gap; keeps its own presence and position.     |
| `BreadcrumbLink`       | `render`, anchor props| Anchor by default; `data-slot="breadcrumb-link"`.             |
| `BreadcrumbPage`       | native span props     | The current page: `aria-current="page"`, not a link.          |
| `BreadcrumbSeparator`  | native li props       | `role="presentation"`, `aria-hidden`; chevron by default.     |
| `BreadcrumbEllipsis`   | native span props     | Hidden from assistive tech; contains `sr-only` "More".        |

## Motion contract

Authored intensity is **medium**: Breadcrumb keeps destination identity while the trail grows, shrinks or renames: changed crumbs and separators fade, retained ancestors reflow toward the final path, the list owns its content-driven block size, and plain labels replace only their changed graphemes under one scoped foreground owner. Initial SSR and hydration content stays readable and does not replay an entrance.

| Recipe                       | Owner / properties                                 | Action                             |
| ---------------------------- | -------------------------------------------------- | ---------------------------------- |
| `data.transition/one-shot`   | List entrance, and a later inserted crumb; opacity | One short entrance                 |
| `exit.fade/one-shot`         | Retained leaving crumb; opacity                    | Fade, then lifecycle removal       |
| `geometry.resize/measured`   | List block height, one owner per revision          | Clamped height continuity          |
| `layout.move/one-shot`       | Each surviving crumb's own position                | Project to the final path          |
| `text.change/changed-runs`   | Plain link and page labels; changed runs           | Changed graphemes only, no stagger |
| `state.color/css-transition` | Link, page, separator and ellipsis foreground      | Scoped colour feedback             |

A committed path revision is one cause: the list measures the final crumb boxes once, every retained crumb projects from its own previous box, and the list alone owns the block height. Unchanged ancestor labels do not replay. A wrapped path that moves a crumb between rows, a passive viewport or font reflow, a clipped or oversized path, or a retained node that now points at another destination keeps native layout. The caret, focus outline, link activation, `aria-current` and the current page's non-focusable state never wait for an animation, and this component never derives a trail from the URL or navigates on its own.

Removing a crumb requires the caller to keep it mounted for the exit - for example inside `AnimatePresence`. The leaving crumb keeps only an inert, `aria-hidden` visual at its last committed box; it never stays actionable, and a restored ancestor replaces a stale exit.

## Accessibility

- The `nav` is labelled "breadcrumb" by default. Give each trail a distinct
  `aria-label` when several appear on one page, so readers can tell its landmarks apart.
- Order matters: `<ol>`/`<li>` gives the trail a length and a sequence, which is what
  a screen reader announces ("list, 3 items").
- The last item is `BreadcrumbPage`: `aria-current="page"`, `aria-disabled="true"`, and
  not focusable. It is where the user already is, so linking it is a no-op that costs a
  tab stop.
- Separators are decorative — `role="presentation"` and `aria-hidden` — so the trail is
  read as names, not as "chevron".
- An ellipsis must not be the only way to reach hidden ancestors: pair it with an accessible
  disclosure or menu. The native disclosure above supports Enter and Space and works without JavaScript.

## Responsiveness and performance

The list wraps and increases its gap at sm. A committed path revision owns the list's block height and each
retained crumb's position; passive viewport, font or scrollbar reflow stays native and does not animate. Collapsing a
deep trail into an ellipsis is caller-owned; the component does not measure width or choose hidden ancestors.

Motion work is bounded to the visible path: one measurement per committed revision, one projection per retained
crumb and no hidden measurement copy or list-invalid wrapper. A decorative ellipsis nested inside its item follows
that item instead of writing a second transform. Base UI behavior requires hydration; native HTML behavior remains
browser-owned. Composed controls retain their own dependencies and motion contracts. Server-rendered markup does not
imply that every interaction works without JavaScript.

## Notes for AI

- Do not wrap the current page in a link "for consistency". It is a `BreadcrumbPage`.
- Do not put the trail in a `Card` header as decoration; it is navigation and belongs
  near the top of the content region.
- If the hierarchy is generated from a route, derive the trail from the route's
  segments rather than hand-writing items — a trail that disagrees with the URL is
  worse than none.

---

Full index: https://cadence.dev/llms.txt
