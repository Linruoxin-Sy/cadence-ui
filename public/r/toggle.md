# Toggle

> Bold, italic, preview, and other on/off modes.

- Registry item: https://cadence.dev/r/toggle.json
- Install: `npx shadcn@latest add @cadence/toggle`
- Type: registry:ui
- Since: 0.3.0
- Motion recipes: feedback.press, data.transition, exit.fade, state.color, geometry.resize, text.change

## Installation

**Command**

```install
npx shadcn@latest add @cadence/toggle
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: toggle](https://cadence.dev/r/toggle.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Bold } from "lucide-react";
import { Toggle } from "@/components/cadence/toggle";

export function BoldToggle() {
  return (
    <Toggle aria-label="Bold" defaultPressed>
      <Bold />
    </Toggle>
  );
}
```

An icon-only toggle needs `aria-label`; the glyph is not a name.

## Variants

Default and outline each show an off and an initially pressed button. Outline adds a border on busy toolbar surfaces; every button still toggles independently.

<ComponentExample name="variants" />

```tsx
import { Toggle } from "@/components/cadence/toggle";

export function ToggleVariants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Toggle>Default</Toggle>
      <Toggle defaultPressed>Default on</Toggle>
      <Toggle variant="outline">Outline</Toggle>
      <Toggle variant="outline" defaultPressed>
        Outline on
      </Toggle>
    </div>
  );
}
```

## Sizes

Small, default and large use fixed 32, 36 and 40px heights. Choose one for the surrounding toolbar rather than scaling its hit target.

<ComponentExample name="sizes" />

```tsx
import { Toggle } from "@/components/cadence/toggle";

export function ToggleSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle variant="outline" size="sm">
        Small
      </Toggle>
      <Toggle variant="outline" size="default">
        Default
      </Toggle>
      <Toggle variant="outline" size="lg">
        Large
      </Toggle>
    </div>
  );
}
```

## With a label

Text supplies the accessible name; the icon is decorative. An icon-only toggle, as in Usage, needs its own aria-label.

<ComponentExample name="label" />

```tsx
import { BoldIcon } from "lucide-react";
import { Toggle } from "@/components/cadence/toggle";

export function LabelledToggle() {
  return (
    <Toggle variant="outline">
      <BoldIcon />
      Bold
    </Toggle>
  );
}
```

## Controlled

The caller owns the italic command. Clear italic updates this instance externally; it leaves all other examples alone.

<ComponentExample name="controlled" />

```tsx
"use client";

import { ItalicIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Toggle } from "@/components/cadence/toggle";

export function ControlledToggle() {
  const [on, setOn] = useState(false);
  return (
    <div className="grid justify-items-start gap-3">
      <Toggle pressed={on} onPressedChange={setOn}>
        <ItalicIcon />
        Italic
      </Toggle>
      <p role="status" className="text-sm text-muted-foreground">
        {on ? "Italic enabled" : "Italic disabled"}
      </p>
      <Button variant="outline" size="sm" onClick={() => setOn(false)}>
        Clear italic
      </Button>
    </div>
  );
}
```

## Disabled

Disabled off and on commands retain their pressed state and ignore pointer and keyboard input.

<ComponentExample name="disabled" />

```tsx
import { Toggle } from "@/components/cadence/toggle";

export function DisabledToggles() {
  return (
    <div className="flex flex-wrap gap-3">
      <Toggle disabled>Unavailable off</Toggle>
      <Toggle disabled defaultPressed variant="outline">
        Unavailable on
      </Toggle>
    </div>
  );
}
```

## Inside a form

Toggle renders a type="button", so its pressed state does not submit a form field. The caller explicitly maps state to a hidden input here; Save formatting reads real FormData. Use Checkbox for a native checked form value.

<ComponentExample name="form-submission" />

```tsx
"use client";

import { BoldIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Toggle } from "@/components/cadence/toggle";

export function ToggleForm() {
  const [bold, setBold] = useState(false);
  const [result, setResult] = useState("Not submitted");
  return (
    <form
      className="grid justify-items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setResult(`Submitted bold: ${new FormData(event.currentTarget).get("bold") ?? "absent"}`);
      }}
    >
      <Toggle pressed={bold} onPressedChange={setBold}>
        <BoldIcon />
        Bold
      </Toggle>
      {bold && <input type="hidden" name="bold" value="enabled" />}
      <Button type="submit" size="sm">
        Save formatting
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {result}
      </p>
    </form>
  );
}
```

## Changing label

<ComponentExample name="changing-label" />

```tsx
import { useState } from "react"
import { Toggle } from "@/components/cadence/toggle"
import { Button } from "@/components/cadence/button"

export function ChangingToggle() {
  const [expanded, setExpanded] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [large, setLarge] = useState(false)
  return <div className="grid w-full justify-items-start gap-3">
    <Toggle style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}
      pressed={pressed} onPressedChange={setPressed} size={large ? "lg" : "sm"}>
      {expanded ? "Preview with formatting" : "Preview"}
    </Toggle>
    <Button variant="outline" onClick={() => setExpanded(value => !value)}>Change label</Button>
    <Button variant="outline" onClick={() => setLarge(value => !value)}>Change size</Button>
  </div>
}
```

Selection, label replacement, shell sizing and release can run together. This example
uses a font with proven native/canvas correspondence; unsupported shaping keeps exact native text. Rich icon
labels keep their exact JSX and an icon-only button still needs an accessible name.

## When to use

- A formatting or mode command that stays on until it is turned off: bold,
  italic, a preview pane, a grid/list switch.
- A compact toolbar button whose pressed state is visible next to its neighbours.
- A setting the user toggles repeatedly while working.

## When not to use

- The action is one-shot (save, delete, open); use `button`.
- A setting that takes effect immediately and permanently, like a preference; use
  `switch`.
- A group of related toggles that should read as one control; use `toggle-group`.

## API

| Prop               | Type                          | Default     | Description                              |
| ------------------ | ----------------------------- | ----------- | ---------------------------------------- |
| `pressed`          | `boolean`                     | –           | Controlled state.                        |
| `defaultPressed`   | `boolean`                     | `false`     | Uncontrolled initial state.              |
| `onPressedChange`  | `(pressed, details) => void`  | –           | Fired on click and on Space/Enter.       |
| `variant`          | `"default" \| "outline"`      | `"default"` | Visual weight.                           |
| `size`             | `"sm" \| "default" \| "lg"`   | `"default"` | Height and minimum width.                |
| `disabled`         | `boolean`                     | `false`     | Ignores interaction.                     |
| `className`        | `string` / state callback                      | –           | Merged last.                             |

`toggleVariants` is exported, so a custom part can share the same classes.

The default button preserves native React `onAnimationStart`, `onDrag`,
`onDragStart` and `onDragEnd` events, including capture and cancellation. Callback
and object refs follow the same button; replacing a callback runs its React 19
cleanup before assigning the next ref. A caller `render` replaces the default
renderer and owns spreading its supplied props.

## Motion contract

Authored intensity is **subtle**: Independent opacity, content sizing and changed label runs accompany scoped selection colours and an inner press layer.

| Phase | Properties | Recipe | Interruptible |
| ----- | ---------- | ------ | ------------- |
| Independent insertion | opacity; parent presentation takes precedence | `data.transition/one-shot` | yes |
| Parent-retained removal | opacity | `exit.fade/one-shot` | yes |
| Pointer/keyboard hold and release | inner scale; native hit target stays stable | `feedback.press/one-shot` | yes |
| Selection, hover, focus, disabled | scoped background, foreground, border, shadow | `state.color/css-transition` | yes |
| Label/size revision | measured width/height on unconstrained safe axes | `geometry.resize/measured` | yes |
| Primitive label revision | retained graphemes, changed-run opacity | `text.change/changed-runs` | yes |

Every part performs its authored recipe at the authored timing. An action that cannot
prove its target commits its semantic result immediately at zero duration and retains
the native held state, without playing a quieter variant.
Selected state follows Base UI immediately and survives release and timing changes.

Direct string and number children are option labels, including numeric-looking text:
they use changed runs, never implicit numeric reels. Rich JSX and custom render
structures retain caller ownership. A safe inner press layer is supplied for primitive
labels with the default renderer; other structures receive colour feedback. Caller
paint/unknown backgrounds settle text immediately when a readable transition cannot
be established. Explicitly constrained axes and passive viewport/font reflow stay immediate.

## Keyboard interactions

| Keys    | Action                          |
| ------- | ------------------------------- |
| `Tab`   | Moves focus to the toggle.      |
| `Space` | Toggles the pressed state.      |
| `Enter` | Toggles the pressed state.      |

## Accessibility

- Base UI renders a real `<button type="button">` with `aria-pressed`, so assistive
  technology announces it as a toggle button, not a plain button.
- Icon-only toggles need `aria-label`; the pressed state is announced separately.
- The pressed state is never colour-only: the fill and `aria-pressed` change
  together, and the press scale is never the only feedback.
- Avoid toggles in a navigation bar; a link that changes style is still a link.

## Validation and data ownership

| The component does                            | You do                                     |
| --------------------------------------------- | ------------------------------------------ |
| Forwards native button props and `disabled`          | Deciding what a pressed toggle means       |
| Exposes `aria-invalid` styling                | Validation and error text                  |
| Keeps the pressed state in `aria-pressed`     | Persisting it                              |

[Field](/components/field) shows how the invalid state and its message are wired.

## Responsive behavior

Sizes are fixed; in a toolbar that must shrink, drop to `size="sm"` rather than
scaling the button with a transform, which would blur the icon.

## Performance

One bounded label transaction and one measured shell; no recursive rich-child rewriting.

## Notes for AI

- Use `toggle` for a command that stays on; use `switch` for a preference that
  saves itself.
- Always provide `aria-label` for icon-only toggles.
- Preserve option identity: direct numbers are labels, not counters.

---

Full index: https://cadence.dev/llms.txt
