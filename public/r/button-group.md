# Button Group

> Toolbars and related actions on the same object.

- Registry item: https://cadence.dev/r/button-group.json
- Install: `npx shadcn@latest add @cadence/button-group`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, exit.fade, layout.move, geometry.resize, state.color, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/button-group
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: button-group](https://cadence.dev/r/button-group.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/cadence/button";
import { ButtonGroup, ButtonGroupText } from "@/components/cadence/button-group";

export function ZoomControls() {
  const [zoom, setZoom] = useState(100);
  return (
    <ButtonGroup aria-label="Zoom">
      <Button
        variant="outline"
        size="icon-sm"
        aria-label="Zoom out"
        onClick={() => setZoom((value) => Math.max(25, value - 25))}
      >
        <MinusIcon aria-hidden="true" />
      </Button>
      <ButtonGroupText render={<output aria-live="polite" />}>{zoom}%</ButtonGroupText>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label="Zoom in"
        onClick={() => setZoom((value) => Math.min(200, value + 25))}
      >
        <PlusIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  );
}
```

## Vertical

The vertical group stacks controls and keeps only the outer corners rounded. It does not create a toolbar keyboard model: Tab still follows DOM order. This zoom value is owned by this instance.

<ComponentExample name="vertical" />

```tsx
"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/cadence/button";
import { ButtonGroup, ButtonGroupText } from "@/components/cadence/button-group";

export function VerticalControls() {
  const [zoom, setZoom] = useState(100);
  return (
    <ButtonGroup orientation="vertical" aria-label="Vertical zoom" className="w-16 [&>*]:w-full">
      <Button
        variant="outline"
        size="icon-sm"
        aria-label="Zoom out"
        onClick={() => setZoom((value) => Math.max(25, value - 25))}
      >
        <MinusIcon aria-hidden="true" />
      </Button>
      <ButtonGroupText render={<output aria-live="polite" />}>{zoom}%</ButtonGroupText>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label="Zoom in"
        onClick={() => setZoom((value) => Math.min(200, value + 25))}
      >
        <PlusIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  );
}
```

## Static text inside the group

ButtonGroupText joins a non-interactive label or readout to controls. `render` changes its element without extra wrappers. This label is a span, and the adjacent link opens the actual registry guide.

<ComponentExample name="static-text" />

```tsx
import { buttonVariants } from "@/components/cadence/button";
import { ButtonGroup, ButtonGroupText } from "@/components/cadence/button-group";

export function GroupWithText() {
  return (
    <ButtonGroup aria-label="Registry reference">
      <ButtonGroupText render={<span />}>Guide</ButtonGroupText>
      <a className={buttonVariants({ variant: "outline", size: "sm" })} href="/docs/registry">
        Registry
      </a>
    </ButtonGroup>
  );
}
```

## A rule between two controls

Specify the separator orientation separately from the group: a horizontal group needs a vertical rule; a vertical group needs a horizontal rule. Each separator stretches across the group, and the real navigation links keep their native link semantics.

<ComponentExample name="separator" />

```tsx
import { buttonVariants } from "@/components/cadence/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/components/cadence/button-group";

export function GroupRules() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <ButtonGroup aria-label="Setup guides">
        <a className={buttonVariants({ size: "sm" })} href="/docs/installation">
          Install
        </a>
        <ButtonGroupSeparator />
        <a className={buttonVariants({ size: "sm" })} href="/docs/theming">
          Theme
        </a>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Motion guides">
        <a className={buttonVariants({ size: "sm" })} href="/docs/motion">
          Motion
        </a>
        <ButtonGroupSeparator orientation="horizontal" />
        <a className={buttonVariants({ size: "sm" })} href="/docs/accessibility">
          Accessibility
        </a>
      </ButtonGroup>
    </div>
  );
}
```

## Changing joined actions

Stable keys keep existing controls and their native refs intact when a middle action arrives or leaves.
Save changes only its owned label; More/ Less changes membership; Copy increments the directly owned
page quantity. The output's native live region announces the final value immediately.

<ComponentExample name="changing" />

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { ButtonGroup, ButtonGroupText } from "@/components/cadence/button-group";

export function ChangingActions() {
  const [more, setMore] = useState(false);
  const [saved, setSaved] = useState(false);
  const [pages, setPages] = useState(99);
  return (
    <ButtonGroup aria-label="Document actions" style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}>
      <Button key="save" variant="outline" size="sm" onClick={() => setSaved(value => !value)}>
        {saved ? "Saved" : "Save"}
      </Button>
      {more && <Button key="duplicate" variant="outline" size="sm" onClick={() => setPages(value => value + 1)}>Copy</Button>}
      <ButtonGroupText key="pages" render={<output aria-label="Pages" aria-live="polite" />} className="px-2">{pages}</ButtonGroupText>
      <ButtonGroupText key="status" render={<output aria-label="Document status" />} className="px-2">{saved ? "Saved" : "Ready"}</ButtonGroupText>
      <Button key="more" variant="outline" size="sm" onClick={() => setMore(value => !value)}>{more ? "Less" : "More"}</Button>
    </ButtonGroup>
  );
}
```

This motion specimen uses the verified Courier New / normal feature configuration. Components keep
caller typography; unknown font features use the native immediate text/number fallback.
Direct strings use changed-run text; direct numbers are quantities with compact reels. Mixed JSX,
including `{zoom}%` in the zoom examples, retains its caller-owned structure. Native render elements
such as this output keep their actual host. Render callbacks, editable content and unknown member
layouts keep immediate native presentation.

## When to use

- Two to five controls that act on the same object: bold/italic/underline, cut/copy,
  approve/reject, a zoom stepper.
- A segmented control where the current option is a button state (`variant="default"`
  vs `"ghost"`), not a radio group.
- A label plus an action, where the label should read as part of the control — use
  `ButtonGroupText` for the static half.

## When not to use

- More than about five options. Beyond that the shape stops helping and a `select` or
  a menu is faster.
- Mutually exclusive choices that need arrow-key navigation and a form value. That is
  `toggle-group`, or a `radio-group` inside a `field`.
- A single button. The group adds nothing; use `button`.

## API

| Part                    | Props                     | Notes                                                          |
| ----------------------- | ------------------------- | -------------------------------------------------------------- |
| `ButtonGroup`           | `orientation`, native div | `horizontal \| vertical`; `role="group"`, `data-orientation`.  |
| `ButtonGroupText`       | `render`, native div      | Label/readout; direct strings and quantities enhance their retained native host. |
| `ButtonGroupSeparator`  | `Separator` props         | Vertical by default; `self-stretch`, `bg-input`.               |
| `buttonGroupVariants`   | `orientation`             | Exported for composing a custom group root.                    |

Joining applies to direct controls and internal safe segment layers. Control `data-slot` values,
native refs and events stay on their original hosts. Stable React keys enable membership/reorder
motion. Rich/render-callback controls, native editors and unknown layouts keep native structure
and immediate collection geometry. No toolbar arrow-key model is added.

`ButtonGroupSeparator` accepts Base state callbacks for `className` and `style`, merged after defaults. `ButtonGroupText` uses native string classes and style objects.

## Motion contract

Authored intensity is **medium**: A single joined-group destination coordinates segment opacity, compact reflow, changed labels and quantity reels without selection state or duplicate child press feedback.

| Recipe / form | Properties | Preset | Interruptible |
| --- | --- | --- | --- |
| `data.transition/one-shot` | Independent group/new segment opacity; inherited rule entry/orientation replacement | `presence.inline` | Yes; initial SSR/hydration stays visible |
| `exit.fade/one-shot` | Paint-only removed segment opacity; inherited rule exit | `presence.exit` | Yes; the removed control unregisters immediately |
| `layout.move/one-shot` | Stable keyed segment-layer position on the orientation axis | `layout.compact` | Yes; independent of child press |
| `geometry.resize/measured` | One bounded natural group axis; inherited definite rule length | `geometry.compact` | Yes; no chasing child spring frames |
| `state.color/css-transition` | Text surface, border, shadow and foreground; inherited rule background | `state.color` | Yes; unknown/unreadable paint paths stay immediate |
| `text.change/changed-runs` | Only changed runs in direct plain ButtonGroupText | `text.replace`, stagger none | Yes; retained text stays retained |
| `number.roll/reels` | Direct numeric quantities in ButtonGroupText | `number.compact` | Yes; exact semantic value commits immediately |
| zero duration | Current content and native geometry immediately; zero presentation delay | Immediate policy | Existing one-shot writers cancel |

An independent group entrance includes its initial controls once. Composed Button and Separator
retain their own later actions and token scopes. Removed controls leave their tab, form and ref
registrations immediately; only a bounded inert plain-text visual may finish its exit. Unavailable
identities/layers, clipping, native size engines and dependent geometry use the affected immediate
fallback. Parent removal cancels subordinate work. Ordinary focused controls can follow safe member
layers; focused/composing editors and captured pointers settle affected geometry without replay on
blur/release. Orientation and responsive reflow commit natively.

## Accessibility

- `role="group"` needs a name: pass `aria-label` (or `aria-labelledby`) when there is
  no visible heading. Without one, a screen reader says "group" and nothing else.
- Tab order follows DOM order, not visual order. In `vertical`, keep the DOM order the
  same as the visual stack.
- Icon-only buttons inside a group must each carry an `aria-label`; the group label
  does not name them.
- Do not mark the active segment with colour alone — use `aria-pressed` on a toggle
  button, or a `data-state` attribute your CSS keys off.

## Responsiveness and performance

Groups use intrinsic width and a caller-selected orientation; no breakpoint switches it
automatically. Stack or constrain long groups at the application level rather than hiding focused
controls.

SSR, first hydration and no-JavaScript markup expose final content; hydrated state changes use
the shared controllers. Automatic collection work is bounded before member measurement, includes
retained outgoing visuals and the group shell, and keeps only the latest target. Rich content,
editing and dependent geometry preserve native layout rather than measurement clones.

Functional migration does not establish performance acceptance. Composed controls retain their own dependencies; complete installation files are required.

## Notes for AI

- Use `ButtonGroup` for actions on one object, `toggle-group` for a value the form
  reads. They look alike and behave differently.
- Do not add gaps between children: the rounded/border collapse is what makes the
  group read as one control.
- `ButtonGroupSeparator` is already `self-stretch`; do not set a height.

---

Full index: https://cadence.dev/llms.txt
