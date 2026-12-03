# Collapsible

> Reveal optional detail with a standalone disclosure.

- Registry item: https://cadence.dev/r/collapsible.json
- Install: `npx shadcn@latest add @cadence/collapsible`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: data.transition, exit.fade, geometry.resize, state.color, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/collapsible
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: collapsible](https://cadence.dev/r/collapsible.json)

3. Update the import paths to match your project setup.

## Usage

A standalone disclosure starts open here. The trigger keeps its expanded state and keyboard semantics; no demo configuration is needed.

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/cadence/collapsible";

export function BasicExample() {
  const [open, setOpen] = useState(true);
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-semibold">Project details</h3>
        <CollapsibleTrigger render={<Button variant="outline" size="sm" />}>
          {open ? "Hide details" : "Show details"}
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <p className="mt-4 rounded-lg border p-4 text-sm">
          Components are copied into your project so you can make them your own.
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}
```

## Controlled

Own the boolean `open` state in the caller. The external buttons update this example only; the trigger reports requests through `onOpenChange`.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/cadence/collapsible";

export function ControlledExample() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open from outside
        </Button>
        <Button variant="outline" onClick={() => setOpen(false)}>
          Close from outside
        </Button>
      </div>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger>Account details</CollapsibleTrigger>
        <CollapsibleContent>Your account details stay with the caller.</CollapsibleContent>
      </Collapsible>
      <p role="status">Details: {open ? "open" : "closed"}</p>
    </div>
  );
}
```

## Custom trigger

Compose Button through `render` for a styled native trigger. When rendering a non-button element, set `nativeButton={false}` so Base UI supplies button role, focus and Enter/Space handling. The first disclosure starts open; the second starts closed.

<ComponentExample name="custom-trigger" />

```tsx
"use client";

import { Button } from "@/components/cadence/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/cadence/collapsible";

export function CustomTriggerExample() {
  return (
    <div className="grid gap-4">
      <Collapsible defaultOpen>
        <CollapsibleTrigger render={<Button variant="outline" />}>Button details</CollapsibleTrigger>
        <CollapsibleContent>Initially visible without an entrance animation.</CollapsibleContent>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger
          nativeButton={false}
          render={<div />}
          className="w-fit rounded border p-2 focus-visible:outline-2"
        >
          Non-native details
        </CollapsibleTrigger>
        <CollapsibleContent>A div receives the primitive's role, focus and keyboard handling.</CollapsibleContent>
      </Collapsible>
    </div>
  );
}
```

## Disabled

Disable the whole root or one trigger. A disabled, initially open summary stays readable; disabled triggers cannot toggle and are skipped by normal Tab navigation. Other disclosures remain independent.

<ComponentExample name="disabled" />

```tsx
"use client";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/cadence/collapsible";

export function DisabledExample() {
  return (
    <div className="grid gap-4">
      <Collapsible disabled defaultOpen>
        <CollapsibleTrigger>Locked project</CollapsibleTrigger>
        <CollapsibleContent>
          This initially open summary remains readable while the root is disabled.
        </CollapsibleContent>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger disabled>Unavailable details</CollapsibleTrigger>
        <CollapsibleContent>Not available yet.</CollapsibleContent>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger>Available details</CollapsibleTrigger>
        <CollapsibleContent>You can still open this independent section.</CollapsibleContent>
      </Collapsible>
      <a href="/docs/installation">Read the installation guide</a>
    </div>
  );
}
```

## Persistent content

Put `keepMounted` on Content to retain this native input and its draft when closed. Closed content leaves the focus order. Persistence lasts while the example is mounted; store durable drafts in the caller.

<ComponentExample name="persistent" />

```tsx
"use client";

import { useId } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/cadence/collapsible";
import { Input } from "@/components/cadence/input";
import { Label } from "@/components/cadence/label";

export function PersistentExample() {
  const id = useId();
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger>Workspace draft</CollapsibleTrigger>
      <CollapsibleContent keepMounted>
        <Label htmlFor={id}>Workspace note</Label>
        <Input id={id} defaultValue="Keep this draft" />
      </CollapsibleContent>
    </Collapsible>
  );
}
```

## Searchable content

Put `hiddenUntilFound` on Content to use `hidden="until-found"` while closed. Supporting browsers can reveal this reference through find-in-page; browser support varies. This option overrides `keepMounted`. It is not a search service or a promise of cross-browser Find UI support.

<ComponentExample name="searchable" />

```tsx
"use client";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/cadence/collapsible";

export function SearchableExample() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Reference notes</CollapsibleTrigger>
      <CollapsibleContent hiddenUntilFound>
        Cobalt delivery reference: use your order number when contacting support.
      </CollapsibleContent>
    </Collapsible>
  );
}
```

## Changing content

The button adds or removes local detail in this example. The inner body is the measured natural surface: a direct plain-string revision to the open body is followed by one clamped block-size transaction, while passive wrapping changes resolve immediately. A rich child insertion is observed as a passive layout change and resolves immediately; pass the body as a plain string when that committed revision should animate. Outer padding and borders remain supported; their box minimum persists during closing. Put decoration on a child when the closing endpoint must reach zero.

<ComponentExample name="changing-content" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/cadence/collapsible";

export function ChangingContentExample() {
  const [details, setDetails] = useState(false);
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger>Project information</CollapsibleTrigger>
      <CollapsibleContent className="mt-4 rounded-lg border p-4 text-sm">
        <p className="mb-4">Components are copied into your project so you can make them your own.</p>
        <Button variant="outline" size="sm" aria-expanded={details} onClick={() => setDetails(!details)}>
          Toggle extra detail
        </Button>
        {details && (
          <p className="mt-4">
            The disclosure measures its natural body and clamps the open shell to it. A plain-string body revision
            animates at the authored timing; a target that cannot be measured commits immediately.
          </p>
        )}
      </CollapsibleContent>
    </Collapsible>
  );
}
```

## Custom render

Render Root and Content as sections while preserving the supplied props and measurement children. Content has default div semantics; this example explicitly opts into a named region. Caller classes and styles remain applied to the outer panel.

<ComponentExample name="custom-render" />

```tsx
"use client";

import { useId } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/cadence/collapsible";

export function CustomRenderExample() {
  const id = useId();
  return (
    <Collapsible defaultOpen render={<section />}>
      <CollapsibleTrigger id={id}>Support resources</CollapsibleTrigger>
      <CollapsibleContent
        render={<section />}
        role="region"
        aria-labelledby={id}
        className="text-muted-foreground"
        style={{ scrollMarginTop: "6rem" }}
      >
        <a href="/docs/installation">Read the installation guide</a> before adding your first component.
      </CollapsibleContent>
    </Collapsible>
  );
}
```

## When to use

- Optional details for one independent section.
- Advanced settings beside a visible summary.
- Supporting reference notes that users may reveal on demand.

## When not to use

- Use Accordion for a group of labelled sections.
- Use Tabs for peer views sharing one panel.
- Keep essential instructions visible.

## API

### `Collapsible`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | `boolean` | uncontrolled / `false` | Controlled or initial expanded state. |
| `onOpenChange` | `(open, details) => void` | — | State change request; details support cancellation. |
| `disabled` | `boolean` | `false` | Ignore trigger interaction. |
| `className`, `style`, `render`, `ref` | Base UI Root props | — | Forwarded unchanged, including state callbacks. |

### `CollapsibleTrigger`

All Base UI Trigger props pass through, including `disabled`, `nativeButton`, `render`, `ref`, and
state-based classes/styles. Use `render`, not `asChild`, for a custom element. Supply an accessible name.
A plain string or number child is rendered inside the trigger's own `collapsible-trigger-label` or
`collapsible-trigger-value` display slot so changed text replaces only its changed graphemes and a changed
quantity rolls only its changed places; rich element children render untouched.

### `CollapsibleContent`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `keepMounted` | `boolean` | `false` | Keep closed content in the DOM. |
| `hiddenUntilFound` | `boolean` | `false` | Reveal via browser find-in-page; overrides keepMounted. |
| `className`, `style`, `render`, `ref` | Base UI Panel props | — | Applied to the outer panel; classes merge last. |

All primitive props remain available. A custom render must preserve supplied children and props,
including the content-inner child slot. Caller classes and styles stay on the outer panel, and the added
`collapsible-content-inner` slot is the structural natural-size surface that also owns the content paint;
a plain string or number body is rendered inside its own `collapsible-content-label` or
`collapsible-content-value` display slot there. Outer padding and borders are supported in both
`border-box` and `content-box`; expanded content retains its natural height, and the measured block-size
target includes that shell contribution. During closing, the primitive keeps the outer padding/border
minimum until it hides or unmounts the panel. To reach a visually zero-height endpoint before hiding,
put that decoration on a content child. Caller styles are preserved; padding and borders are never
animated.

## Motion contract

Authored intensity is **medium**: Each disclosure shell owns one measured block size while its retained inner body owns the content paint; the trigger keeps its own colour and display owners.

| Phase | Animated properties | Token | Interruptible |
| --- | --- | --- | --- |
| Open / close / content update | Measured block size clamped at zero; the primitive owns the open/close endpoint pair | `geometry.resize/measured` (`spring.sizeCompact`) | Yes, native reversal from the current size |
| Open / close; retained inner body paint | Opacity on the inner body only | `data.transition/one-shot` / `exit.fade/one-shot` | Yes, re-entry reverses the current paint |
| Trigger focus/hover/disabled paint | Scoped surface and text colour; focus and an unprovable palette are immediate | `state.color/css-transition` | Yes, latest committed colour |
| Plain trigger/body text | Changed graphemes only, no stagger | `text.change/changed-runs` | Yes, the newest diff replaces the old target |
| Direct numeric trigger/body quantity | Changed place values only | `number.roll/reels` | Yes, retargets the current reel |
| Initially open | Natural height and final paint, no entrance | `data.transition/one-shot` | Yes |

Base UI owns panel mounting, hidden state, the native disclosure endpoint pair, and find-in-page behavior. The
panel keeps one block-size owner: its native phase runs while the primitive opens or closes, and the shared
measured owner follows a direct plain-string content revision only while the panel is open and idle. A closing body whose
target cannot be measured commits at zero duration instead of holding empty space.
The inner body is the only content paint owner; a plain trigger or body string keeps its own changed-run host, and
a direct numeric quantity keeps its own reel host. Rich caller children keep their native text identity.

## Accessibility

The trigger exposes `aria-expanded` and `aria-controls`. Content retains Base UI's default div semantics;
add a named region only when the content warrants one. Focus stays on the trigger when toggled.
Disabled controls are skipped in normal tab navigation. Keep interactive content outside the trigger.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Enter / Space | Toggle the focused trigger. |
| Tab / Shift+Tab | Follow normal page order through the trigger and visible content. |

## Responsive behavior

No fixed dimensions or breakpoint-driven state. Natural content is remeasured when wrapping changes.
The root and trigger are unstyled; use caller classes or compose Button for visual feedback.

## Performance

One ResizeObserver per mounted content panel, disconnected on unmount. Closed content unmounts by default. Initially open server content uses natural height before hydration. No timers or render-time measurements drive animation.

## Notes for AI

- Use boolean `open`, not Accordion's array value API.
- Keep content lifecycle props on Content and preserve the content-inner child slot.
- Preserve all three exports and the measured block-size path.
- A plain string/number child gets its own display host; arbitrary rich children are not rewritten.
- Related: Accordion for grouped sections; Tabs for alternate views.

---

Full index: https://cadence.dev/llms.txt
