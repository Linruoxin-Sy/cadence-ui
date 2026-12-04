# Separator

> Dividing sections, menu groups, and toolbars.

- Registry item: https://cadence.dev/r/separator.json
- Install: `npx shadcn@latest add @cadence/separator`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, exit.fade, geometry.resize, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/separator
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: separator](https://cadence.dev/r/separator.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Separator } from "@/components/cadence/separator";

export function Account() {
  return (
    <div className="space-y-4">
      <p className="text-sm">Signed in as ada@example.com</p>
      <Separator />
      <p className="text-sm text-muted-foreground">Billing is handled by finance.</p>
    </div>
  );
}
```

## Horizontal

The default horizontal separator fills the available width and announces a
boundary between groups. Its parent controls the width and spacing.

<ComponentExample name="horizontal" />

```tsx
import { Separator } from "@/components/cadence/separator";

export function AccountBoundary() {
  return (
    <div className="grid w-full max-w-72 gap-3 text-sm">
      <span>Signed in as ada@example.com.</span>
      <Separator />
      <span className="text-muted-foreground">Billing is handled by finance.</span>
    </div>
  );
}
```

## Vertical

A vertical rule needs a height from its container. Here its full height comes
from the explicitly sized row; it keeps the vertical orientation in the accessibility tree.

<ComponentExample name="vertical" />

```tsx
import { Separator } from "@/components/cadence/separator";

export function DraftBoundary() {
  return (
    <div className="flex h-6 items-center gap-3 text-sm">
      <span>Draft</span>
      <Separator orientation="vertical" />
      <span className="text-muted-foreground">Edited 2 minutes ago</span>
    </div>
  );
}
```

## Decorative

Upstream's Base UI separator is always announced. Mark a purely visual rule as
decorative so screen readers skip it:

<ComponentExample name="decorative" />

```tsx
import { Separator } from "@/components/cadence/separator";

export function VisualRule() {
  return (
    <div className="grid w-full max-w-72 gap-3 text-sm">
      <span>Cadence UI</span>
      <Separator decorative />
      <span className="text-muted-foreground">Made for your next project.</span>
    </div>
  );
}
```

## Changing a boundary

Change orientation, definite length or colour on the same rule. An independently inserted rule fades;
a retained removal fades out. The current orientation and semantic role update immediately.

<ComponentExample name="changing" />

```tsx
import { Separator } from "@/components/cadence/separator";

export function SizedRule({ vertical, length }: { vertical: boolean; length: number }) {
  return <Separator orientation={vertical ? "vertical" : "horizontal"}
    style={{ [vertical ? "height" : "width"]: length }} />;
}
```

The demo uses Motion's AnimatePresence to retain exits. Parent removal without retention is immediate.
Initial server output and hydration remain visible. Parent stretch and percentage sizes follow native
layout immediately; a definite authored length receives measured interpolation when its native box is safe.

## When to use

- Between groups inside a menu, a card footer, or a settings list.
- Between a toolbar and its content, horizontally or vertically.
- Inside a stack of sections that would otherwise merge visually.

## When not to use

- To create space. Use padding or `gap`; a rule is a boundary, not a spacer.
- Between every list item. Repetition turns a boundary into noise — grouped
  spacing does the same job with less ink.
- As a decorative flourish in a hero. That is a background, not a separator.

## API

| Prop          | Type                         | Default          | Description                                                   |
| ------------- | ---------------------------- | ---------------- | ------------------------------------------------------------- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"`   | Direction of the rule.                                        |
| `decorative`  | `boolean`                    | `false`          | Renders `role="none"` and `aria-hidden`; additive to upstream. |
| `render`      | Base UI render prop          | –                | Composition, as on every Base UI primitive.                   |
| `className`   | string or state callback                     | –                | Merged last.                                                  |

`data-slot="separator"` and `data-orientation` are always set, so a consumer can
size the rule from CSS: `data-[orientation=vertical]:h-8`.

Base UI state callbacks for `className` are evaluated before merging caller classes last.
`style` accepts an object or a state callback and is forwarded to the primitive.
Explicit caller `role` and `aria-hidden` overrides remain authoritative on a present rule.
A retained exiting rule becomes inert and hidden from the accessibility tree immediately.

## Motion contract

Authored intensity is **subtle**: A single rule fades for independent presence and orientation replacement, interpolates definite owned lengths and transitions its scoped background.

| Recipe                       | Action                                                                                                                                                     |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data.transition/one-shot`   | Independent entry and orientation replacement share rule opacity.                                                                                          |
| `exit.fade/one-shot`         | Retained removal on the same opacity owner; re-entry reverses current paint.                                                                               |
| `geometry.resize/measured`   | Definite length on the current axis, spring.sizeCompact; old axis releases before orientation replacement. A coordinating parent consumes descendant axes. |
| `state.color/css-transition` | Scoped background-color, duration.fast and ease.outQuint; current theme/context wins.                                                                           |

One real rule keeps its DOM identity through orientation changes. Parent appearance is consumed once;
there are no text, number, hover, press or rotation effects. Passive reflow, unknown sizes, conflicting
caller engines and unsupported native geometry stay immediate. Temporary pixel overlays are released
on completion, cancellation, parent close and unmount, exposing the current caller CSS.

## Accessibility

- Base UI renders `role="separator"` with `aria-orientation`, which is the
  correct semantic for a group boundary.
- `decorative` removes it from the accessibility tree for rules that carry no
  meaning (a divider inside a visual layout).
- Focusable separators are not supported on purpose: a rule is not a control.

## Responsiveness and performance

Horizontal separators fill available width; vertical separators need a parent with a defined height.
Orientation is caller-owned, with no automatic breakpoint.

Separator uses the shared Motion geometry and opacity executors plus scoped CSS colour policy. Base UI behavior requires hydration; native
HTML behavior remains browser-owned. Server-rendered markup does not imply that every interaction
works without JavaScript. The registry enforces a 4 KiB gzip budget for this item's own shipped
source; dependencies and application bundles are measured separately.

## Notes for AI

- Prefer `gap` and `space-y` first; add a separator only when two groups need a
  visible boundary.
- Never place a separator between two items of the same list. Group the list
  instead.

---

Full index: https://cadence.dev/llms.txt
