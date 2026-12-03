# Kbd

> Keyboard shortcuts in tooltips, menus, and command lists.

- Registry item: https://cadence.dev/r/kbd.json
- Install: `npx shadcn@latest add @cadence/kbd`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, exit.fade, layout.move, geometry.resize, state.color, text.change

## Installation

**Command**

```install
npx shadcn@latest add @cadence/kbd
```

The Inside a tooltip example also needs Button and Tooltip:

```install
npx shadcn@latest add @cadence/button @cadence/tooltip
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: kbd](https://cadence.dev/r/kbd.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Kbd, KbdGroup } from "@/components/cadence/kbd";

export function ShortcutHint() {
  return (
    <span className="text-sm text-muted-foreground">
      Search <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
    </span>
  );
}
```

## Single key

Use one `Kbd` for one physical key. It is a hint, with no focus stop or keyboard handler.

<ComponentExample name="single" />

```tsx
import { Kbd } from "@/components/cadence/kbd";

export function EscapeHint() {
  return <Kbd>Esc</Kbd>;
}
```

## A combination

`KbdGroup` renders the keys with one gap between them and keeps the sequence
together for screen readers.

<ComponentExample name="combination" />

```tsx
import { Kbd, KbdGroup } from "@/components/cadence/kbd";

export function CommandHint() {
  return (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
  );
}
```

## Inside a tooltip

A `Kbd` inside `data-slot="tooltip-content"` inverts its colours automatically, so
the hint stays legible on the tooltip surface.
Focus or hover the trigger to see it. Install `@cadence/tooltip` and `@cadence/button`
for this composition; the application owns any save action or shortcut handler.
Tooltip and Button keep their own motion contracts and read the same document clock.

<ComponentExample name="tooltip" />

```tsx
import { Button } from "@/components/cadence/button";
import { Kbd, KbdGroup } from "@/components/cadence/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/cadence/tooltip";

export function SaveHint() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Save changes</TooltipTrigger>
      <TooltipContent>
        Save <KbdGroup><Kbd>⌘</Kbd><Kbd>S</Kbd></KbdGroup>
      </TooltipContent>
    </Tooltip>
  );
}
```

## Changing shortcuts

Keep stable React keys for physical chord members. Primitive labels replace only changed runs;
numeric key names remain text. The app owns platform selection and shortcut handlers.

<ComponentExample name="changing" />

```tsx
import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { Kbd, KbdGroup } from "@/components/cadence/kbd";

export function PlatformHint() {
  const [windows, setWindows] = useState(false);
  return <>
    <Button onClick={() => setWindows(value => !value)}>Change platform</Button>
    <KbdGroup><Kbd key="modifier">{windows ? "Ctrl" : "⌘"}</Kbd><Kbd key="key">K</Kbd></KbdGroup>
  </>;
}
```

## When to use

- A shortcut hinted next to a command: search, save, new item.
- A key the user should press in a flow: `Tab`, `Esc`, `↑ ↓`.
- Inside a `tooltip` or a `dropdown-menu` item, where space is short.

## When not to use

- A key that is part of running text. Write it in prose; a pill interrupts the
  sentence.
- A button that runs a command. A `kbd` is a label, not a control — it has no
  keyboard path and no press state.
- Long sequences of more than three keys. Put the shortcut in a table instead.

## API

| Part       | Props                        | Notes                                            |
| ---------- | ---------------------------- | ------------------------------------------------ |
| `Kbd`      | native `kbd` props           | One key. `data-slot="kbd"`.                      |
| `KbdGroup` | native `div` props           | Wraps several keys with `data-slot="kbd-group"`. |

KbdGroup keeps the pinned native div prop type while rendering a `kbd` element.

## Motion contract

Authored intensity is **medium**: Short key opacity and changed label runs accompany bounded key sizing and identity-preserving chord reflow. Initial SSR/hydration content stays readable and does not replay an entrance.

| Recipe                       | Owner / properties                            | Action                                      |
| ---------------------------- | --------------------------------------------- | ------------------------------------------- |
| `data.transition/one-shot`   | Group or independently inserted key; opacity  | Short entrance, consumed once by the parent |
| `exit.fade/one-shot`         | Retained removed key; opacity                 | Fade before lifecycle removal               |
| `geometry.resize/measured`   | Measured key and group width, separate owners | Clamped width continuity where readable     |
| `layout.move/one-shot`       | Surviving key position                        | Stable identity and bounded reflow          |
| `text.change/changed-runs`   | Primitive key label; changed-runs opacity     | Changed runs only, no stagger               |
| `state.color/css-transition` | Key background, foreground and border         | Scoped colour feedback                      |

A live clock change cancels spatial writers; a zero duration cancels one-shot work without changing the shortcut. New revisions replace pending targets. Caller keys preserve surviving native key and Text identity. Group removal consumes child exits. Rich JSX keeps its own structure and can compose AnimatedText explicitly. A numeric shortcut such as 9 → 10 never becomes a counter.

The group measures committed destination boxes rather than following animated key widths. Unsafe overlapping labels, clipping, unsupported coordinate maps and native focus/editing commit geometry immediately. Passive viewport/font reflow stays native. Tooltip retains popup placement and its own presence contract. Its intrinsic popup consumes the chord’s final allocation immediately; internal key widths/reflow can continue without a second popup size spring. Parent closure cancels the chord’s local envelope. Unknown palettes commit colour immediately.

## Accessibility

- Renders a real `<kbd>` element, which assistive technology reports as keyboard
  input — the same information a sighted user reads from the key shape.
- The shortcut is text, so it survives any motion clock change and every colour
  theme.
- If a hint is icon-only, put the key name in `aria-label` on the `Kbd`.
- Do not attach `tabIndex`; a shortcut hint is not focusable.

## Responsiveness and performance

Keys and key groups use intrinsic inline sizes. The caller owns wrapping or scrolling long shortcut
descriptions; these labels do not register keyboard shortcuts.

Functional migration does not certify page/runtime, CLS or device FPS budgets. Server/no-JS markup stays readable; application actions and enhanced changes need hydration. Long descriptions wrap outside the single-line chord; the caller owns constrained overflow.

## Notes for AI

- Use the platform's own glyphs (`⌘`, `⇧`, `↵`) rather than words, and keep one
  `Kbd` per physical key.
- If the shortcut is a live command, render a `button` and put the `Kbd` inside it.

---

Full index: https://cadence.dev/llms.txt
