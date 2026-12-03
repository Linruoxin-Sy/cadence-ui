# Accordion

> Reveal related sections while keeping their headings easy to scan.

- Registry item: https://cadence.dev/r/accordion.json
- Install: `npx shadcn@latest add @cadence/accordion`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: data.transition, exit.fade, state.morph, geometry.resize, state.color, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/accordion
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion lucide-react clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: accordion](https://cadence.dev/r/accordion.json)

3. Update the import paths to match your project setup.

## Usage

The trigger includes a level-three heading. Place the accordion under a meaningful level-two section heading, such as the component questions in the preview.

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/cadence/accordion";

export function Example() {
  return (
    <Accordion defaultValue={["shipping"]}>
      <AccordionItem value="shipping">
        <AccordionTrigger>When will my order arrive?</AccordionTrigger>
        <AccordionContent>Most orders arrive within five working days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

## Controlled

Base UI uses arrays for both single and multiple selection. The caller owns the value; these external actions open or close the account section without resetting other examples.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/cadence/accordion";

export function ControlledExample() {
  const [value, setValue] = useState<string[]>([]);
  return <div className="grid gap-4">
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => setValue(["account"])}>Open account from outside</Button>
      <Button variant="outline" onClick={() => setValue([])}>Close from outside</Button>
    </div>
    <Accordion value={value} onValueChange={setValue}>
      <AccordionItem value="account">
        <AccordionTrigger>Account settings</AccordionTrigger>
        <AccordionContent>Your account details stay with the caller.</AccordionContent>
      </AccordionItem>
    </Accordion>
    <p role="status">Open sections: {value.join(", ") || "none"}</p>
  </div>;
}
```

## Multiple sections

Set multiple to keep several answers open. Both start open here; closing Delivery leaves Returns unchanged.

<ComponentExample name="multiple" />

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/cadence/accordion";

export function MultipleExample() {
  return <Accordion multiple defaultValue={["delivery", "returns"]}>
    <AccordionItem value="delivery"><AccordionTrigger>Delivery</AccordionTrigger><AccordionContent>Track your delivery from your order history.</AccordionContent></AccordionItem>
    <AccordionItem value="returns"><AccordionTrigger>Returns</AccordionTrigger><AccordionContent>Start a return within thirty days.</AccordionContent></AccordionItem>
  </Accordion>;
}
```

## Disabled

An item can be unavailable while its neighbours remain usable. Root disabled applies to every trigger. Disabled triggers cannot activate and are skipped by Tab; initially open information can still be read.

<ComponentExample name="disabled" />

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/cadence/accordion";

export function DisabledExample() {
  return <div className="grid gap-4">
    <Accordion defaultValue={["available"]}>
      <AccordionItem value="available"><AccordionTrigger>Available settings</AccordionTrigger><AccordionContent>You can edit these settings.</AccordionContent></AccordionItem>
      <AccordionItem value="locked" disabled><AccordionTrigger>Unavailable section</AccordionTrigger><AccordionContent>Not available yet.</AccordionContent></AccordionItem>
      <AccordionItem value="help"><AccordionTrigger>Settings help</AccordionTrigger><AccordionContent>Contact the workspace owner.</AccordionContent></AccordionItem>
    </Accordion>
    <Accordion disabled defaultValue={["readable"]}>
      <AccordionItem value="readable"><AccordionTrigger>Read-only summary</AccordionTrigger><AccordionContent>The whole group is disabled; this initial summary remains readable.</AccordionContent></AccordionItem>
      <AccordionItem value="later"><AccordionTrigger>Locked next step</AccordionTrigger><AccordionContent>Unavailable.</AccordionContent></AccordionItem>
    </Accordion>
  </div>;
}
```

## Persistent content

Closed panels normally unmount. Root keepMounted preserves the native input and its draft while hidden; the second group applies keepMounted to one panel instead. Each input has an independent label and ID. Hidden controls leave the tab order.

<ComponentExample name="persistent" />

```tsx
"use client";

import { useId } from "react";
import { Input } from "@/components/cadence/input";
import { Label } from "@/components/cadence/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/cadence/accordion";

export function PersistentExample() {
  const rootId = useId();
  const panelId = useId();
  return <div className="grid gap-4">
    <Accordion keepMounted defaultValue={["draft"]}>
      <AccordionItem value="draft"><AccordionTrigger>Workspace draft</AccordionTrigger><AccordionContent>
        <Label htmlFor={rootId}>Workspace note</Label><Input id={rootId} defaultValue="Keep this draft" />
      </AccordionContent></AccordionItem>
    </Accordion>
    <Accordion defaultValue={["local"]}>
      <AccordionItem value="local"><AccordionTrigger>Panel draft</AccordionTrigger><AccordionContent keepMounted>
        <Label htmlFor={panelId}>Panel note</Label><Input id={panelId} defaultValue="Keep this panel" />
      </AccordionContent></AccordionItem>
    </Accordion>
  </div>;
}
```

## Searchable content

hiddenUntilFound keeps a closed panel in the DOM with hidden="until-found", overriding keepMounted. In supporting browsers, search for “Cobalt delivery reference” using the browser’s Find command to reveal it. The second group applies the same option to one panel. Browser support and native find behavior remain browser responsibilities.

<ComponentExample name="searchable" />

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/cadence/accordion";

export function SearchableExample() {
  return <div className="grid gap-4">
    <Accordion hiddenUntilFound>
      <AccordionItem value="reference"><AccordionTrigger>Delivery reference</AccordionTrigger><AccordionContent>Cobalt delivery reference: use your order number when contacting support.</AccordionContent></AccordionItem>
    </Accordion>
    <Accordion>
      <AccordionItem value="policy"><AccordionTrigger>Searchable policy</AccordionTrigger><AccordionContent hiddenUntilFound>Indigo returns reference: keep your receipt for a return.</AccordionContent></AccordionItem>
    </Accordion>
  </div>;
}
```

## Changing content

This caller-owned action inserts real detail into an open answer. The measured height follows the content and can reverse while opening or closing. The section’s own trigger still controls disclosure.

<ComponentExample name="changing-content" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/cadence/accordion";

export function ChangingContentExample() {
  const [expanded, setExpanded] = useState(false);
  return <Accordion defaultValue={["motion"]}>
    <AccordionItem value="motion">
      <AccordionTrigger>Can the open panel grow?</AccordionTrigger>
      <AccordionContent>
        <p>Yes. The panel follows its measured content height while it is open.</p>
        <Button variant="outline" size="sm" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>Toggle details</Button>
        {expanded && <p className="mt-4">The inserted detail remeasures the open panel once; a later revision retargets the same measured height.</p>}
      </AccordionContent>
    </AccordionItem>
  </Accordion>;
}
```

## Custom panel rendering

Use render to change the panel’s element while preserving the supplied children, props and ref. className styles the inner content; style applies to the outer measured panel. The existing trigger and heading remain native accessible controls.

<ComponentExample name="custom-render" />

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/cadence/accordion";

export function CustomRenderExample() {
  return <Accordion defaultValue={["support"]}>
    <AccordionItem value="support">
      <AccordionTrigger>Where can I get help?</AccordionTrigger>
      <AccordionContent render={<section />} className="text-muted-foreground" style={{ scrollMarginTop: "6rem" }}>
        <a href="/docs/installation">Read the installation guide</a> before adding your first component.
      </AccordionContent>
    </AccordionItem>
  </Accordion>;
}
```

## Legacy orientation

vertical and horizontal are deprecated Base UI state values, shown separately below. Cadence retains a vertical layout for both; these props and loopFocus do not enable arrow-key roving focus. Use Tab and Shift+Tab to move between triggers.

<ComponentExample name="orientation" />

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/cadence/accordion";

export function OrientationExample() {
  return <div className="grid gap-4">
    {(["vertical", "horizontal"] as const).map(orientation => <Accordion key={orientation} orientation={orientation} loopFocus defaultValue={["state"]}>
      <AccordionItem value="state"><AccordionTrigger>{orientation} state</AccordionTrigger><AccordionContent>Orientation is retained as state; keyboard navigation follows normal Tab order.</AccordionContent></AccordionItem>
      <AccordionItem value="next"><AccordionTrigger>Next {orientation} section</AccordionTrigger><AccordionContent>This is still a vertically stacked section.</AccordionContent></AccordionItem>
    </Accordion>)}
  </div>;
}
```

## When to use

- FAQ answers that readers scan by heading.
- Related settings sections with optional detail.
- Compact reference material with meaningful section titles.

## When not to use

- Use Collapsible for a single disclosure without grouped navigation.
- Use Tabs for peer views occupying one shared panel.
- Keep essential instructions visible rather than hiding them.

## API

### `Accordion`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `Value[]` | uncontrolled / `[]` | Expanded item values. |
| `onValueChange` | `(value, details) => void` | — | Caller-owned controlled state. |
| `multiple` | `boolean` | `false` | Permit several expanded items. |
| `disabled` | `boolean` | `false` | Disable all items. |
| `orientation` | `"vertical" | "horizontal"` | `"vertical"` | Deprecated; retained as state only. |
| `keepMounted` | `boolean` | `false` | Keep closed panels in the DOM. |
| `hiddenUntilFound` | `boolean` | `false` | Allow browser find-in-page to reveal content. |

### `AccordionItem`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `unknown` | generated | Stable identity for controlled state. |
| `disabled` | `boolean` | `false` | Disable this item's trigger. |

### `AccordionTrigger`

All Base UI Trigger props pass through, including `render`, `ref`, and `nativeButton`. A heading wraps
the trigger. Two decorative icons crossfade in place as `aria-expanded` changes; no rotation is animated.

### `AccordionContent`

All Base UI Panel props pass through, including `keepMounted`, `hiddenUntilFound`, `render`, `style`,
and `ref`. `className` styles the inner content, matching upstream; `style` applies to the panel.
Root and Item classes merge last.

## Motion contract

Authored intensity is **medium**: Each disclosure panel owns one measured block size, its retained content paint and an in-place glyph indicator; trigger and item paint stay local to their own region.

| Phase | Animated properties | Token | Interruptible |
| --- | --- | --- | --- |
| Open / close / content resize | Measured block size clamped at zero; the primitive owns the open/close endpoint pair | `geometry.resize/measured` (`spring.morph`) | Yes, native reversal from the current size |
| Open / close; retained inner content paint | Opacity on the inner body only | `data.transition/one-shot` / `exit.fade/one-shot` | Yes, re-entry reverses the current paint |
| Expanded state | Two existing glyphs crossfade in place; no rotation, scale or path morph | `state.morph/one-shot` | Yes, the latest expanded state wins |
| Trigger focus/hover/disabled paint | Scoped foreground and border colour; focus and an unprovable palette are immediate | `state.color/css-transition` | Yes, latest committed colour |
| Item border paint | Scoped border colour on the item only | `state.color/css-transition` | Yes, latest committed colour |
| Plain trigger/content text | Changed graphemes only, no stagger | `text.change/changed-runs` | Yes, the newest diff replaces the old target |
| Direct numeric trigger/content quantity | Changed place values only | `number.roll/reels` | Yes, retargets the current reel |
| Later item insertion | One opacity envelope on that item | `data.transition/one-shot` | Yes, a presenting parent suppresses it |
| Initially open, server-rendered or retained | Natural height and final paint, no entrance | `data.transition/one-shot` | Yes |

Base UI owns panel mounting, hidden state, the native disclosure endpoint pair, keyboard navigation, and
find-in-page behavior. The panel keeps one block-size owner: its native phase runs while the primitive opens or
closes, and the shared measured owner follows a direct plain-string content revision only while the panel is open
and idle. A closing body whose target cannot be measured commits at zero duration instead of holding
empty space. Rich caller children keep their native text identity.

## Accessibility

Triggers expose expanded state and control labelled regions. Focus stays on the trigger when a
panel toggles. Give each trigger a meaningful heading; do not place interactive controls inside it.
Disabled items are skipped in tab navigation. Content controls remain in normal tab order.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Enter / Space | Toggle the focused trigger. |
| Tab / Shift+Tab | Follow normal page order through triggers and open content. |

Base UI 1.6 follows the updated APG guidance without arrow-key roving focus. `orientation` and
`loopFocus` are deprecated passthrough props; neither changes keyboard focus behavior.

## Responsive behavior

The root fills its container. Long headings wrap and the icons retain their size. Content is
remeasured when wrapping changes; there is no fixed maximum height or breakpoint-specific state.

## Performance

One geometry
owner and one presence owner per mounted panel; closed panels unmount by default. Measurements run after commit
and on a direct plain-string content revision, never during render. No timers drive motion. Server-rendered initially open content keeps its natural size before hydration.

## Notes for AI

- Use the Base UI array value API, not Radix `type="single"` or `collapsible` props.
- Preserve all four exports and the trigger-icon slot when customising.
- Keep the measurement wrapper and the single measured owner when editing motion.
- Related: Collapsible for a standalone disclosure; Tabs for alternate views.

---

Full index: https://cadence.dev/llms.txt
