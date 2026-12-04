# Table of Contents

> Section navigation for documentation, guides, and long articles.

- Registry item: https://cadence.dev/r/toc.json
- Install: `npx shadcn@latest add @cadence/toc`
- Type: registry:ui
- Since: 0.5.0
- Motion recipes: data.transition, layout.shared, geometry.resize, state.color, text.change

## Installation

**Command**

```install
npx shadcn@latest add @cadence/toc
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: toc](https://cadence.dev/r/toc.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Toc } from "@/components/cadence/toc";

export function Example() {
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_12rem]">
      <article>
        <h2 id="overview" className="scroll-mt-24">
          Overview
        </h2>
        <p>Introduce the topic here.</p>
        <h2 id="details" className="scroll-mt-24">
          Details
        </h2>
        <p>Explain the details here.</p>
      </article>
      <aside>
        <Toc
          className="sticky top-24"
          items={[
            { id: "overview", title: "Overview" },
            { id: "details", title: "Details" },
          ]}
        />
      </aside>
    </div>
  );
}
```

## Nested sections

Pass `depth: 3` for a subsection. Entries stay in document order and indent one level. The caller supplies unique heading ids and readable labels; Toc does not parse Markdown. Each card uses its own id prefix so its links cannot target the surrounding documentation.

<ComponentExample name="nested" />

```tsx
"use client";

import { useId } from "react";
import { Toc } from "@/components/cadence/toc";

export function Nested() {
  const id = useId();
  const items = [
    { id: `${id}-api`, title: "API" },
    { id: `${id}-props`, title: "Props", depth: 3 },
    { id: `${id}-keyboard`, title: "Keyboard" },
  ] as const;
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      <Toc items={items} label="Reference sections" />
      <div className="grid gap-4 text-sm">
        <section>
          <h3 id={items[0].id} className="scroll-mt-24 font-medium">
            API
          </h3>
          <p className="mt-1 text-muted-foreground">Component reference.</p>
          <h4 id={items[1].id} className="mt-3 scroll-mt-24 font-medium">
            Props
          </h4>
          <p className="mt-1 text-muted-foreground">Caller-supplied options.</p>
        </section>
        <section>
          <h3 id={items[2].id} className="scroll-mt-24 font-medium">
            Keyboard
          </h3>
          <p className="mt-1 text-muted-foreground">Use Tab and Enter on native links.</p>
        </section>
      </div>
    </div>
  );
}
```

## Controlled active section

Supply `activeId` when a router or your observer owns the current section; an empty string clears the highlight. This disables automatic window tracking. The external Mark actions update only this instance, while its delegated link handler keeps caller state in sync with link activation.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useId, useState } from "react";
import { Toc } from "@/components/cadence/toc";
import { Button } from "@/components/cadence/button";

export function Controlled() {
  const id = useId();
  const items = [
    { id: `${id}-overview`, title: "Overview" },
    { id: `${id}-details`, title: "Details" },
  ] as const;
  const [activeId, setActiveId] = useState<string>(items[0].id);
  return (
    <div className="grid w-full gap-5">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => setActiveId(items[0].id)}>
          Mark Overview
        </Button>
        <Button variant="outline" size="sm" onClick={() => setActiveId(items[1].id)}>
          Mark Details
        </Button>
        <Button variant="outline" size="sm" onClick={() => setActiveId("")}>
          Clear highlight
        </Button>
      </div>
      <Toc
        items={items}
        activeId={activeId}
        label="Controlled sections"
        onClick={(event) => {
          const link =
            event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[data-toc-id]") : null;
          if (link) setActiveId(link.dataset.tocId ?? "");
        }}
      />
      <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
        {items.map((item) => (
          <h3 key={item.id} id={item.id} className="scroll-mt-24 font-normal">
            {item.title}
          </h3>
        ))}
      </div>
    </div>
  );
}
```

## Scroll tracking

Without `activeId`, Toc follows headings on window scroll, resize and initial layout. For a bounded article, the caller tracks that scrolling host and supplies `activeId`, as in this example. Scroll the complete article or activate its links: navigation uses the real scroll container and the wrapped label determines the indicator height. The caller keeps entries and heading ids aligned; it does not add another smooth-scroll clock.

<ComponentExample name="scroll-tracking" />

```tsx
"use client";

import { useId, useState } from "react";
import { Toc } from "@/components/cadence/toc";

export function ScrollTracking() {
  const id = useId();
  const items = [
    { id: `${id}-overview`, title: "Overview" },
    { id: `${id}-installation`, title: "Installation" },
    { id: `${id}-usage`, title: "Usage with longer section titles that wrap across lines" },
    { id: `${id}-api`, title: "API" },
  ] as const;
  const [activeId, setActiveId] = useState<string>(items[0].id);
  const paragraphs = [
    "Choose a section link or scroll this article. Its reading indicator follows the section nearest the top of this scrolling region.",
    "Install the component, then supply the same stable heading ids to both the article and the navigation. Each example here owns a separate id prefix.",
    "Long section titles wrap without widening the navigation rail. The indicator follows the full label height. The article keeps its native keyboard and pointer scrolling.",
    "The caller owns the entries, labels and scroll container. Toc supplies the links, current-section semantics and motion-aware navigation to their real targets.",
  ] as const;
  return (
    <div className="grid w-full min-w-0 gap-5 sm:grid-cols-[minmax(0,1fr)_10rem]">
      <section
        aria-label="Example article"
        tabIndex={0}
        className="h-80 min-w-0 overflow-y-auto overscroll-contain rounded-md border p-4 text-sm outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
        onScroll={(event) => {
          const host = event.currentTarget;
          const top =
            host.getBoundingClientRect().top + host.clientTop + Number.parseFloat(getComputedStyle(host).paddingTop);
          let current: string = items[0].id;
          for (const item of items) {
            const heading = document.getElementById(item.id);
            if (heading && heading.getBoundingClientRect().top <= top + 1) current = item.id;
          }
          if (host.scrollTop + host.clientHeight >= host.scrollHeight - 1) current = items.at(-1)?.id ?? items[0].id;
          setActiveId(current);
        }}
      >
        {items.map((item, index) => (
          <section key={item.id} className="min-h-64 pb-6">
            <h3 id={item.id} className="scroll-mt-4 font-medium">
              {item.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{paragraphs[index]}</p>
          </section>
        ))}
      </section>
      <Toc items={items} activeId={activeId} label="Article sections" />
    </div>
  );
}
```

## When to use

- Component reference pages with installation, usage, and API sections.
- Long guides whose sections need direct links.
- Articles with nested headings and a reading position indicator.

## When not to use

- Page hierarchy: use Breadcrumb.
- Navigation between different pages: use Sidebar or Navigation Menu.
- Switching panels that hide other content: use Tabs.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly TocEntry[]` | required | Entries in document order; empty arrays render nothing. |
| `label` | `string` | `"On this page"` | Visible title and accessible navigation label. |
| `activeId` | `string` | automatic | Controlled current heading id; disables automatic tracking. |
| `scrollOffset` | `number` | `96` | Pixels below the viewport top for automatic tracking. |
| `className` | `string` | – | Merged last. |
| native nav props | `ComponentProps<"nav">` | – | Includes ref, style, aria attributes, and event handlers. |

`TocEntry` has `id: string`, `title: string`, and optional `depth: 2 | 3` (default `2`).
Slots are `toc`, `toc-title`, `toc-track`, `toc-rail`, `toc-indicator`, `toc-list`, `toc-item`,
`toc-link`, and `toc-link-text`; the last one carries the entry label so a rename replaces only its
changed graphemes.

## Motion contract

Authored intensity is **medium**: Native section navigation scrolls the page while one persistent indicator follows the active heading and the shell owns only its own block size.

One persistent indicator follows the active entry as a single endpoint box inside the track's own
coordinates, clamped to the measured rail. Wrapped labels determine the destination's length, an
interrupted move keeps its velocity, and a first placement or a reappearance with no valid active
entry is immediate. Text and `aria-current` follow the current section immediately. Activating a link
smoothly scrolls the actual scrolling host to its heading. The destination respects the
heading's scroll margin and the host's scroll padding; movement stays within the host's scroll bounds.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| Active entry changes | Indicator transform | `layout.shared/selection` / `spring.smooth` | Yes; the same indicator retargets from its current box. |
| Later inserted navigation | Surface opacity | `data.transition/one-shot` / `duration.fast` / `ease.outQuint` | Yes; a passive reading change never replays it. |
| Known entries or label revision | List block size | `geometry.resize/measured` / `sizeCompact` | Yes; a newer revision replaces the pending destination. |
| Link state or entry label | Link foreground, changed runs | `state.color/css-transition` / `text.change/changed-runs` | Yes; only changed graphemes are replaced. |
| Rail and indicator paint | Indicator background | `state.color/css-transition` / `duration.fast` | Yes; independent of the selected endpoint geometry. |
| Section link activation | Native scroll offset | `duration.page` / `ease.outQuint` (explicit section navigation) | Yes; another link retargets from the current position. |
| Initial measurement / restored selection | Instant placement, no entrance | — | — |

A zero clock also places the indicator immediately. Restoring the clock keeps the
settled position until the next section or size change. A ResizeObserver supplies geometry; a passive
reading change reads the cached entry box and never measures during render or scroll. Navigation uses
one token-backed tween, with no separate CSS/native smooth-scroll clock. Wheel, touch, pointer input,
scrolling keys, resizing, history traversal and external hash changes cancel it at the current
position. A positive clock change retimes the current trip; a zero clock completes it
immediately. No interrupted trip restarts later. Removed/replaced targets and passive scroll-host
geometry changes cancel a trip before it can focus or snap to an obsolete destination.
Hidden/offscreen links settle their reading indicator while a valid user-activated trip retains its
target and focus. Document hiding, print and forced-colours cancel navigation; restoration does not
resume an abandoned trip.
The site's mobile disclosure stays instant. Initial hashes, reload, history traversal and no-JS
links keep native behavior; only an explicit unmodified section link activation starts the recipe.

## Accessibility

- A labelled `nav` contains an ordered list of native links.
- Tab and Shift+Tab move between links; Enter activates the same navigation as a primary click.
- The active link has `aria-current="location"` and a stronger text weight. The decorative indicator is hidden from assistive technology.
- Heading targets need matching, unique ids. Offset their scroll margin to account for sticky headers.
- Native anchors remain usable before hydration and without JavaScript. Automatic tracking requires JavaScript.
- Navigation preserves unrelated URL parameters and history state, pushes the new fragment and notifies hashchange listeners. Back/forward use native scroll restoration.
- Completion focuses the heading without scrolling a second time. A temporary `tabindex="-1"` is removed on blur/unmount; caller-supplied tabindex is preserved. Interrupted navigation never steals focus.
- Modified/new-tab clicks and caller-cancelled clicks retain native behavior.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Tab / Shift+Tab | Move between native section links. |
| Enter | Scroll to the focused link's heading, update the fragment and focus the heading on completion. |
| Scrolling keys / Tab / Escape | Interrupt an ongoing smooth navigation. |

The indicator never receives focus or replaces a link when its destination changes.

## Responsiveness and performance

The component fills its parent and wraps long labels. The caller owns placement, sticky position,
height limits, and overflow. For documentation layouts, place it in a sticky right column with an
independently scrollable list. Smaller viewports can use a native disclosure near the title; a
floating disclosure list avoids moving the article when opened.

Automatic tracking uses passive window scroll events,
resize events, and a ResizeObserver, with cleanup on unmount. It reads heading positions in those callbacks,
updates state only when the active id changes, and selects the final heading at the page bottom. It tracks headings present when mounted; remount after dynamically replacing the document or pass new items. The server renders the first entry as current; hydration corrects it for a deep link or restored scroll position. Before measurement, a static border marks the current link, including without JavaScript. The first
measured position is immediate. The indicator remains mounted through selection changes. The indicator's two edge values animate; the list's layout does not interpolate. Section navigation
measures its destination once on activation, then writes native offsets without per-frame layout reads. A ResizeObserver tracks
wrapped labels, font changes, and a mobile disclosure becoming visible. Motion and the shared
Cadence provider/runtime are installed dependencies; a provider is optional and standalone
components use the document clock.

## Notes for AI

- Build the list from the same heading tree that renders the article so links and ids cannot drift.
- Use this Cadence original for document navigation; it has no pinned shadcn counterpart.
- Do not use a component instance to generate heading ids or to own application routing.

---

Full index: https://cadence.dev/llms.txt
