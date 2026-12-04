# Tabs

> Switch between peer views with a shared selection indicator.

- Registry item: https://cadence.dev/r/tabs.json
- Install: `npx shadcn@latest add @cadence/tabs`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: layout.shared, data.transition, geometry.resize, layout.move, state.color, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/tabs
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: tabs](https://cadence.dev/r/tabs.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/cadence/tabs";

export function Example() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Project views">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project overview</TabsContent>
      <TabsContent value="activity">Recent activity</TabsContent>
    </Tabs>
  );
}
```

## Controlled

The caller owns `value` and `onValueChange`. Change selection updates this list externally while other examples keep their own selection. Values may be any Base UI tab value; `null` selects nothing. User change requests include cancellable event details.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/cadence/tabs";
import { Button } from "@/components/cadence/button";

function ProjectTabs({ orientation = "horizontal", variant = "default", wide = false, disabled = false, value, onValueChange }: {
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "line";
  wide?: boolean;
  disabled?: boolean;
  value?: string | null;
  onValueChange?: (value: string | null) => void;
}) {
  return (
    <Tabs defaultValue="overview" value={value} onValueChange={onValueChange} orientation={orientation} className="w-full max-w-md">
      <TabsList aria-label="Project views" variant={variant} className={wide ? "w-full" : undefined}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        {disabled && <TabsTrigger value="locked" disabled>Locked</TabsTrigger>}
      </TabsList>
      <TabsContent value="overview" className="rounded-lg border p-4 text-sm">Project overview. Peer views share one selection indicator.</TabsContent>
      <TabsContent value="activity" className="rounded-lg border p-4 text-sm">Recent activity.</TabsContent>
    </Tabs>
  );
}

export function Controlled() {
  const [value, setValue] = useState<string | null>("overview");
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Button variant="outline" size="sm" className="self-start" onClick={() => setValue(value === "overview" ? "activity" : "overview")}>Change selection</Button>
      <ProjectTabs value={value} onValueChange={setValue} />
      <output className="text-sm" aria-live="polite">Selected: {value}</output>
    </div>
  );
}
```

## Vertical

Vertical lists use Up/Down for focus. Both filled and line lists below have fixed vertical orientation and independent selection; the line list opts into activation on focus.

<ComponentExample name="vertical" />

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/cadence/tabs";

function ProjectTabs({ orientation = "horizontal", variant = "default", wide = false, disabled = false, value, onValueChange }: {
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "line";
  wide?: boolean;
  disabled?: boolean;
  value?: string | null;
  onValueChange?: (value: string | null) => void;
}) {
  return (
    <Tabs defaultValue="overview" value={value} onValueChange={onValueChange} orientation={orientation} className="w-full max-w-md">
      <TabsList aria-label="Project views" variant={variant} className={wide ? "w-full" : undefined}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        {disabled && <TabsTrigger value="locked" disabled>Locked</TabsTrigger>}
      </TabsList>
      <TabsContent value="overview" className="rounded-lg border p-4 text-sm">Project overview. Peer views share one selection indicator.</TabsContent>
      <TabsContent value="activity" className="rounded-lg border p-4 text-sm">Recent activity.</TabsContent>
    </Tabs>
  );
}

function SettingsTabs({ vertical = false }: { vertical?: boolean }) {
  return (
    <Tabs defaultValue="account" orientation={vertical ? "vertical" : "horizontal"} className="w-full max-w-md">
      <TabsList variant="line" aria-label="Settings views" activateOnFocus>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="p-4 text-sm">Account settings</TabsContent>
      <TabsContent value="notifications" className="p-4 text-sm" keepMounted>Notification preferences</TabsContent>
    </Tabs>
  );
}

export function Vertical() {
  return <div className="flex w-full flex-col gap-6"><ProjectTabs orientation="vertical" disabled /><SettingsTabs vertical /></div>;
}
```

## Line style

`variant="line"` moves the shared indicator to the edge. `activateOnFocus` selects on arrow focus; the default is manual activation with Enter or Space.

<ComponentExample name="line-style" />

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/cadence/tabs";

function SettingsTabs({ vertical = false }: { vertical?: boolean }) {
  return (
    <Tabs defaultValue="account" orientation={vertical ? "vertical" : "horizontal"} className="w-full max-w-md">
      <TabsList variant="line" aria-label="Settings views" activateOnFocus>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="p-4 text-sm">Account settings</TabsContent>
      <TabsContent value="notifications" className="p-4 text-sm" keepMounted>Notification preferences</TabsContent>
    </Tabs>
  );
}

export function LineStyle() {
  return <SettingsTabs />;
}
```

## Custom elements and persistent panels

`render` preserves the primitive semantics and refs on a custom element. Hidden panels unmount by default; `keepMounted` keeps the draft textarea and its value when History is selected. Render callbacks must spread merged props and retain children, including the indicator. A custom component render keeps primitive children so its own label, number and feedback owners continue to work; Tabs does not wrap that component's content again.

<ComponentExample name="persistent" />

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/cadence/tabs";

export function Persistent() {
  return (
    <Tabs defaultValue="draft" className="w-full max-w-md">
      <TabsList aria-label="Editor views">
        <TabsTrigger value="draft" render={<button type="button" />}>Draft</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
      </TabsList>
      <TabsContent value="draft" keepMounted render={<section />}>
        <textarea aria-label="Draft text" className="min-h-24 w-full rounded-md border bg-background p-3 text-sm" defaultValue="Work in progress" />
      </TabsContent>
      <TabsContent value="history" className="p-4 text-sm">Previous revisions</TabsContent>
    </Tabs>
  );
}
```

## List sizing

The caller sets the list width. Resize list switches between content width and full width; the selected indicator follows the same tab without resetting selection. A parent resize is also observed.

<ComponentExample name="list-sizing" />

```tsx
"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/cadence/tabs";
import { Button } from "@/components/cadence/button";

function ProjectTabs({ orientation = "horizontal", variant = "default", wide = false, disabled = false, value, onValueChange }: {
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "line";
  wide?: boolean;
  disabled?: boolean;
  value?: string | null;
  onValueChange?: (value: string | null) => void;
}) {
  return (
    <Tabs defaultValue="overview" value={value} onValueChange={onValueChange} orientation={orientation} className="w-full max-w-md">
      <TabsList aria-label="Project views" variant={variant} className={wide ? "w-full" : undefined}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        {disabled && <TabsTrigger value="locked" disabled>Locked</TabsTrigger>}
      </TabsList>
      <TabsContent value="overview" className="rounded-lg border p-4 text-sm">Project overview. Peer views share one selection indicator.</TabsContent>
      <TabsContent value="activity" className="rounded-lg border p-4 text-sm">Recent activity.</TabsContent>
    </Tabs>
  );
}

export function ListSizing() {
  const [wide, setWide] = useState(false);
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Button variant="outline" size="sm" className="self-start" onClick={() => setWide((value) => !value)}>Resize list</Button>
      <ProjectTabs wide={wide} />
    </div>
  );
}
```

## Disabled

Locked stays visible and cannot be selected. Base UI allows focus on this disabled tab; Enter and Space leave the current selection unchanged.

<ComponentExample name="disabled" />

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/cadence/tabs";

function ProjectTabs({ orientation = "horizontal", variant = "default", wide = false, disabled = false, value, onValueChange }: {
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "line";
  wide?: boolean;
  disabled?: boolean;
  value?: string | null;
  onValueChange?: (value: string | null) => void;
}) {
  return (
    <Tabs defaultValue="overview" value={value} onValueChange={onValueChange} orientation={orientation} className="w-full max-w-md">
      <TabsList aria-label="Project views" variant={variant} className={wide ? "w-full" : undefined}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        {disabled && <TabsTrigger value="locked" disabled>Locked</TabsTrigger>}
      </TabsList>
      <TabsContent value="overview" className="rounded-lg border p-4 text-sm">Project overview. Peer views share one selection indicator.</TabsContent>
      <TabsContent value="activity" className="rounded-lg border p-4 text-sm">Recent activity.</TabsContent>
    </Tabs>
  );
}

export function Disabled() {
  return <ProjectTabs disabled />;
}
```

## Changing content

Change the earlier label while Activity stays selected. The intrinsic strip and retained triggers
reflow together; the marker stays attached to Activity. Change panel content updates the same real
panel, with no hidden measurement copy or cross-panel height borrowing. A focused/captured trigger,
external width constraint, passive reflow or unsafe transform commits affected geometry immediately.

<ComponentExample name="changing-content" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/cadence/tabs";

export function ChangingContent() {
  const [long, setLong] = useState(true);
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="flex w-full max-w-lg flex-col items-start gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => setLong((v) => !v)}>Change label</Button>
        <Button variant="outline" size="sm" onClick={() => setExpanded((v) => !v)}>Change panel content</Button>
      </div>
      <Tabs defaultValue="activity" className="w-full p-2 font-mono [font-feature-settings:normal]">
        <TabsList variant="line" aria-label="Changing project views">
          <TabsTrigger value="overview">{long ? "Project overview" : "Overview"}</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="rounded-md border p-4 text-sm">Project overview</TabsContent>
        <TabsContent value="activity" className="whitespace-pre-line rounded-md border p-4 text-sm">{expanded ? "Release ready\nReview complete\nReady for the next milestone" : "Release pending"}</TabsContent>
      </Tabs>
    </div>
  );
}
```

## Quantities

Direct numeric children are display quantities. Their native formatted text updates immediately while
changed places roll at the authored timing. String identifiers such as `"0019"` remain text, and tab `value`
never becomes a counter. Rich numeric badges keep their own owner.

<ComponentExample name="quantities" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/cadence/tabs";

export function Quantities() {
  const [count, setCount] = useState(19);
  return <div className="flex w-full max-w-md flex-col items-start gap-4">
    <Button variant="outline" size="sm" onClick={() => setCount((n) => n === 19 ? 20 : 19)}>Update count</Button>
    <Tabs defaultValue="count" className="font-mono [font-feature-settings:normal]">
      <TabsList aria-label="Open requests"><TabsTrigger value="count">{count}</TabsTrigger></TabsList>
      <TabsContent value="count" className="p-4 text-2xl tabular-nums">{count}</TabsContent>
    </Tabs>
  </div>;
}
```

## When to use

- Peer views of the same project.
- Settings categories that share a local context.
- Editors with preview and history panels.

## When not to use

- Use links and Breadcrumb for separate destinations.
- Use Accordion for sections that can remain open together.
- Use ToggleGroup for a set of independent formatting actions.

## API

### `Tabs`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | Base UI tab value | uncontrolled / `0` | Controlled or initial selection; null means none. |
| `onValueChange` | `(value, details) => void` | — | Change request with reason, activation direction and cancellation. |
| `orientation` | `horizontal` / `vertical` | `horizontal` | Layout and keyboard axis. |
| `className`, `style`, `render`, `ref` | Base UI Root props | — | Forwarded, including state callbacks. |

### `TabsList`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `default` / `line` | `default` | Filled surface or edge indicator. |
| `activateOnFocus` | `boolean` | `false` | Select on arrow focus. |
| `loopFocus` | `boolean` | `true` | Wrap focus at either end. |

All Base UI List props pass through. `tabsListVariants` is exported for composing styles.

### `TabsTrigger`

`value` identifies the corresponding panel. `disabled` defaults to false. All Base UI Tab props pass
through, including `nativeButton`, `render`, `ref`, events and state-based classes/styles. User classes
merge last. The added `tabs-indicator` slot is decorative and aria-hidden.

### `TabsContent`

`value` links to the corresponding trigger. `keepMounted` defaults to false. All Base UI Panel props,
render/ref and state callbacks remain available. Semantic activation is immediate. Eligible incoming paint uses the content phase; known content changes in the same host use its own measured height. Independently mounted panels start at their native size. Plain direct strings/numbers are display owners; rich children retain their own content ownership and mount policy.

## Motion contract

Authored intensity is **medium**: Selection projection and directional content phases coordinate the selected tab and its panel.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| Selection | One persistent marker transform follows the selected trigger box on both list variants; unsafe or coordinated paths place it immediately | `layout.shared/selection`, layout.selection | Current geometry and velocity |
| Panel activation | Incoming opacity and travel only inside an existing safe corridor | `data.transition/directional-content`, content.switch, 4 px offset | Latest accepted panel |
| Same-panel / intrinsic list content revision | Clamped owned height / width; native content lays out at destination width | `geometry.resize/measured`, geometry.compact | Latest committed content |
| Retained trigger reflow | Trigger position and attached marker use the same list-local projection | `layout.move/one-shot`, layout.compact, target layout.move/position | Latest target; no intermediate queue |
| Track / marker / trigger state paint | Disjoint explicit background, foreground, border and scoped shadow properties | `state.color/css-transition`, state.color | Focus/invalid owner settles its entire paint |
| Direct string revision | Changed-only opacity with one retained native Text node; no stagger | `text.change/changed-runs`, text.replace | Latest exact text |
| Direct quantity revision | Changed place-value reels; no independent helper width spring | `number.roll/reels`, number.compact | Latest exact quantity |
| Initial SSR / hydration | Current native selection and content | — | No entry replay |

The strip's natural content is its one real trigger tree. Its size clock owns the shell; retained
positions and the marker attachment use one shared reflow projection, without per-frame DOM reads. A zero duration settles running travel before paint.
An actual selection during that projection settles the affected list/marker transaction immediately.
A label revision alone never starts a second selection spring. Final native label boxes must fit
throughout the position path: a growth that would overlap labels places those positions immediately,
while safe empty-space shell resizing can continue. A clipped shell cannot hide the new label.
Unknown custom List render and constrained
axes keep immediate native geometry. Caller transforms, scroll offsets, refs and native focus remain authoritative.

Panels preserve Base UI keepMounted/unmount policy and use their original content once. There is
no outgoing copy, speculative inactive measurement or cross-panel height interpolation. Default
panels separate their natural content from their owned shell; custom renders keep native geometry
when this separation is unavailable. Passive size changes settle immediately. Panel activation
consumes same-cause text entry; later independent direct content changes remain eligible.

Track, nonfocusable marker and trigger paint have separate owners. Filled marker travel uses immediate
placement to preserve label readability over track/fill across independent clocks. Known neutral
palettes permit scoped colour; unknown custom palettes use the exact final cascade immediately.
Focus/focus-within or an owner's invalid state cancels that region's whole colour clock. The marker's
independent eligible colour may continue. Unchanged labels never fade to disguise marker travel.

Native editing, selection/copy, unsupported rich text, font/paint correspondence and shared finite-work
limits retain their native safety boundaries. Known background, border-colour and box-shadow
transitions remain independent of changed text. Foreground, opacity, geometry and unknown transitions
keep native text or cancel its paint. Reels retain the stricter stable-ancestor-paint boundary. Changing a primitive string to a number keeps the same native span/Text identity.

## Accessibility

Base UI provides tablist/tab/tabpanel roles, linked IDs and roving focus. Supply a list label. Selection
is exposed through aria-selected; focus remains on the operated tab. Disabled tabs remain arrow-focusable for discoverability but cannot activate. A custom
render must preserve supplied semantics, refs and children. Persistent hidden panels leave the focus order.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Left / Right | Move horizontal tab focus; direction follows the surrounding DirectionProvider. |
| Up / Down | Move vertical tab focus. |
| Home / End | Focus the first / last tab, including disabled tabs. |
| Enter / Space | Select the focused tab in default manual activation mode. |
| Tab / Shift+Tab | Leave the list for the panel or surrounding page. |

## Responsive behavior

No breakpoint changes selection or orientation. The caller chooses layout and may constrain or scroll
long lists. Passive reflow uses current native selected paint until the next safe committed placement. No decorative marker creates extra scroll extent.

## Performance

Only bounded registered triggers and the active natural panel are measured; bounded style ancestry
checks avoid guessing transformed coordinates. Resize/mutation observations invalidate passive work. The marker has one writer at a time: selection or the coordinated strip projection. Panel opacity and translation share one finite scalar phase. The native selected background/underline remains readable in SSR without JavaScript. The aggregate
50-visual transaction limit includes marker and content participants, with immediate fallback.

## Notes for AI

- Preserve all five exports and the four upstream slots.
- Use value/defaultValue, not the retired animated-tabs items API.
- Keep each list scoped and resolve every marker and panel from the shared token clock.
- Related: Accordion, Collapsible, ToggleGroup.

---

Full index: https://cadence.dev/llms.txt
