# Button

> Commands such as save, submit, and delete.

- Registry item: https://cadence.dev/r/button.json
- Install: `npx shadcn@latest add @cadence/button`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: feedback.press, data.transition, exit.fade, state.color, geometry.resize, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/button
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: button](https://cadence.dev/r/button.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Button } from "@/components/cadence/button";

export function Save() {
  return <Button>Save changes</Button>;
}
```

## Variants

`variant` sets the visual weight. There are six, and the default one is the primary action of
the surface it sits on; reach for a different weight only when the hierarchy asks for it.

| Variant | Use it for |
| --- | --- |
| `default` | The one primary action on the surface. |
| `secondary` | A supporting action next to the primary one. |
| `outline` | A neutral action that should not compete for attention. |
| `ghost` | Toolbar and icon-row actions, where the surface carries the shape. |
| `destructive` | An action that removes or overwrites data. |
| `link` | An in-flow action that reads as text. |

<ComponentExample name="variants" />

```tsx
import { Button } from "@/components/cadence/button";

export function Variants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}
```

## Sizes

`size` sets the height and padding. Four text sizes cover dense toolbars through page-level
calls to action; four square sizes cover icon-only buttons.

| Size | Height | Use it for |
| --- | --- | --- |
| `xs` | 24px | Dense toolbars and table rows. |
| `sm` | 32px | Secondary actions in compact layouts. |
| `default` | 36px | Most buttons. |
| `lg` | 40px | Page-level calls to action. |
| `icon-xs` | 24px | Icon only, dense. |
| `icon-sm` | 32px | Icon only, compact. |
| `icon` | 36px | Icon only, default. |
| `icon-lg` | 40px | Icon only, prominent. |

<ComponentExample name="sizes" />

```tsx
import { MoreHorizontalIcon, PlusIcon, SearchIcon, SettingsIcon } from "lucide-react";
import { Button } from "@/components/cadence/button";

export function Sizes() {
  return (
    <div className="grid justify-items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="icon-xs" variant="ghost" aria-label="More"><MoreHorizontalIcon /></Button>
        <Button size="icon-sm" variant="outline" aria-label="Search"><SearchIcon /></Button>
        <Button size="icon" variant="outline" aria-label="Add item"><PlusIcon /></Button>
        <Button size="icon-lg" aria-label="Open settings"><SettingsIcon /></Button>
      </div>
    </div>
  );
}
```

Icon-only buttons always need an `aria-label`: the glyph is not a name. The icons in this
example come from `lucide-react`, which Button itself does not require — install it when you
copy the icon sizes.

## Links

For navigation, keep the link and take the styles: this preserves link semantics and
middle-click.

<ComponentExample name="links" />

```tsx
import { buttonVariants } from "@/components/cadence/button";

export function Links() {
  return <a href="/components" className={buttonVariants({ variant: "outline" })}>Browse components</a>;
}
```

## Composition

`render` replaces the underlying element; use it for custom button components, not for links.

The default button forwards native React events, including CSS `onAnimationStart`
and HTML `onDrag` / `onDragStart` / `onDragEnd`. These handlers receive native
React events; press feedback does not call them as animation lifecycle hooks.

<ComponentExample name="composition" />

```tsx
"use client";

import { type ComponentProps, useState } from "react";
import { Button } from "@/components/cadence/button";

function CustomButton(props: ComponentProps<"button">) {
  return <button type="button" {...props} />;
}

export function Composition() {
  const [count, setCount] = useState(0);
  return (
    <Button render={<CustomButton />} onClick={() => setCount((value) => value + 1)}>
      Count: {count}
    </Button>
  );
}
```

## Disabled

Use `disabled` while an action is unavailable. Keep the reason or current task in the label;
the component does not manage loading or application state for you.

<ComponentExample name="disabled" />

```tsx
import { Button } from "@/components/cadence/button";

export function Disabled() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button disabled>Saving changes</Button>
      <Button variant="outline" disabled>Unavailable</Button>
    </div>
  );
}
```

## Changing content

Direct strings replace only changed text. A direct numeric child is an independent quantity and
uses compact place-value reels; numeric-looking strings remain text. Rich children keep their
existing structure: compose AnimatedText or AnimatedNumber explicitly for a known display slot.
No loading or request state is added.

The specimens below use plain monospace typography so the changed text and reels are visible.
Advanced font features, unsafe shaping, active press transforms and native selection use exact
immediate text. The controls revise a separate specimen without changing its native target.

<ComponentExample name="changing-content" />

```tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/cadence/button";

export function ChangingContent() {
  const [label, setLabel] = useState("Save changes");
  const [quantity, setQuantity] = useState(19);
  return <div className="flex flex-col items-center gap-3">
    <div className="flex flex-wrap gap-3">
      <Button style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}>{label}</Button>
      <Button variant="outline" style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}>{quantity}</Button>
    </div>
    <div className="flex flex-wrap gap-3">
      <Button variant="ghost" onClick={() => setLabel(label === "Save changes" ? "Saved" : "Save changes")}>Change label</Button>
      <Button variant="ghost" onClick={() => setQuantity(value => value + 1)}>Increase quantity</Button>
    </div>
  </div>;
}
```

## Dynamic presence

Initial server markup and hydration stay visible. Later independent insertion fades in.
A surviving Motion AnimatePresence boundary can retain removal; an exiting button is inert and
absent from the accessible tree. Without that parent boundary, removal is immediate.

<ComponentExample name="presence" />

```tsx
"use client";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/cadence/button";

export function Presence() {
  const [visible, setVisible] = useState(false);
  return <div className="flex flex-wrap items-center gap-3">
    <Button variant="outline" onClick={() => setVisible(value => !value)}>Toggle action</Button>
    <AnimatePresence>{visible && <Button key="action">Optional action</Button>}</AnimatePresence>
  </div>;
}
```

## When to use

- The primary action of a form, dialog, or toolbar.
- A single, clearly labelled command: save, delete, invite.
- Anywhere the user expects a physical press response.

## When not to use

- Navigation between routes; use a link styled with `buttonVariants`.
- Toggling a persistent state; use `toggle` or `switch`.
- Submitting a long-running job that needs its own progress surface; pair the button with a
  spinner and a `disabled` state, or use `toast` for the result.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"default"` | Visual weight. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "icon" \| "icon-xs" \| "icon-sm" \| "icon-lg"` | `"default"` | Height and padding. |
| `render` | `ReactElement \| (props, state) => ReactElement` | – | Base UI composition; replaces `asChild`. |
| `className` | string or state callback | – | Merged last. |

All native button props are forwarded.

Base UI state callbacks for `className` are evaluated before merging caller classes last.
`style` accepts an object or a state callback and is forwarded to the primitive.

The default press button preserves native React `onAnimationStart`, `onDrag`,
`onDragStart` and `onDragEnd` events, including capture and cancellation. Callback
and object refs follow the same button; replacing a callback runs its React 19
cleanup before assigning the next ref. A caller `render` owns spreading its supplied native props. It retains its original event/ref target
and direct SVG layout; its geometry and press transform remain caller-owned.

## Motion contract

Authored intensity is **subtle**: The native target stays stable while owned label, quantity, paint, dimensions and independent presence respond to their causes.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| Later independent insertion | root opacity; initial markup stays visible | `data.transition/one-shot` / presence.inline | yes |
| Parent-retained removal | root opacity; obsolete action is inert | `exit.fade/one-shot` / presence.exit | yes, reverses on re-entry |
| Native press and release | safe plain-label visual scale; root hit/focus/anchor stays stable | `feedback.press/one-shot` / `spring.press` | yes |
| State feedback | background, foreground, individual border colours and scoped shadow | `state.color/css-transition` | yes; focus/invalid paint is immediate |
| Label/icon or size revision | owned measured width/height, clamped to readable bounds | `geometry.resize/measured` / geometry.compact | yes |
| Direct string revision | changed-run opacity, no stagger | `text.change/changed-runs` / text.replace | yes |
| Direct quantity revision | changed place-value reels; exact raw React number output | `number.roll/reels` / number.compact | yes |

Every accepted action plays its authored recipe at the authored timing. A zero duration keeps
an accepted held press at its token pose immediately; release returns it immediately. A live token
change cancels existing writers rather than queueing a second pass; a restored clock does not replay
missed revisions.

| Capability | Delivered relationship and boundary |
| --- | --- |
| Appearance | Default independent entry; inherited when a known parent owns the same entrance. Exit needs a surviving parent presence boundary. |
| Size | Default intrinsic dimensions and explicit size changes. Fixed/externally constrained axes, passive reflow, custom render geometry and unsafe measurements use immediate native layout. Growth that would crop the current label is immediate. |
| Surface and text colour | One root owner; text and currentColor icons inherit. Focus-within and invalid state settle all owned paint immediately. Caller transition families retain their own authority. |
| Changed text | Default direct string, with retained native text identity. Rich JSX remains caller composition. |
| Changed numbers | Default direct numeric quantity, preserving its exact display. Strings are never parsed. Rich quantity/affix JSX uses explicit composition. |

Only an ordinary plain label provides the independent internal press visual. Icon-only, rich children
and custom render targets use colour feedback without inserting a wrapper around caller content or
scaling their hit/anchor geometry. Pointer cancellation, lost capture, blur, disable and native target
replacement release press. Fresh inline refs, click handlers or render callbacks on a retained host
do not create a new action identity. Native target/key replacement retires obsolete content work.

## Accessibility

- Renders a real `<button>` through Base UI, so Enter and Space activate it natively.
- Focus is visible through the ring tokens; disabled buttons are not focusable and keep
  `aria-disabled` semantics from Base UI.
- `aria-invalid` drives the destructive border and ring. The component does not validate
  anything — rules, schemas, and error copy stay in your form code; [Field](/components/field)
  shows the pairing.

## Responsiveness and performance

Buttons size to their label and selected size; the caller owns wrapping or stacking
an action row on small screens. Icon-only buttons need an accessible name. Base UI
activation and Motion press feedback require hydration; native button/link semantics
remain browser-owned in server markup. Press feedback transforms only its safe internal label visual. Owned size changes use measured geometry;
passive reflow, focus and unsafe constraints settle immediately. Text/reel work is bounded by the shared
limits and introduces one current selectable native value, with decorative paint outside layout.

## Notes for AI

- Keep the label specific ("Delete project", not "OK").
- Do not add a `loading` boolean that hides the label; pass `disabled` and render a spinner
  next to the text so the action stays readable.

---

Full index: https://cadence.dev/llms.txt
