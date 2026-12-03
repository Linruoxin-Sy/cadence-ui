# Spinner

> Short waits such as saving, sending, or publishing.

- Registry item: https://cadence.dev/r/spinner.json
- Install: `npx shadcn@latest add @cadence/spinner`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: enter.pop, exit.fade, data.transition, geometry.resize, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/spinner
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install lucide-react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: spinner](https://cadence.dev/r/spinner.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Spinner } from "@/components/cadence/spinner";

export function LoadingRegistry() {
  return (
    <div className="flex items-center gap-3 text-sm">
      <Spinner />
      <span className="text-muted-foreground">Loading the registry…</span>
    </div>
  );
}
```

## Inside a button

Keep the button’s written label and disable it while work is pending. `aria-busy` names the
button’s busy state; hide the redundant spinner glyph from assistive technology here so it does
not duplicate that label. This fixed pending state does not start a request or own its lifetime.
If switching from an idle label changes the width, reserve that width in the caller’s layout.

<ComponentExample name="button" />

```tsx
import { Button } from "@/components/cadence/button";
import { Spinner } from "@/components/cadence/spinner";

export function SavingButton() {
  return (
    <Button disabled size="sm" aria-busy="true">
      <Spinner aria-hidden="true" />
      Saving
    </Button>
  );
}
```

## Sized by the caller

The icon is `size-4` by default and inherits `currentColor`. The fixed 12, 16, 24 and 32 pixel
specimens show caller classes rather than a finite `size` prop. Muted text colour belongs to the
first specimen only; each glyph keeps its own accessible loading status.

<ComponentExample name="sizes" />

```tsx
import { Spinner } from "@/components/cadence/spinner";

export function SpinnerSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Spinner className="size-3 text-muted-foreground" />
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  );
}
```

## A specific label

“Loading” is the default accessible name. Say what is loading when surrounding text does not: this
standalone status announces “Saving invoice” without adding a focus stop. The caller decides when
to mount it and must expose completion or an error through its own result UI.

<ComponentExample name="label" />

```tsx
import { Spinner } from "@/components/cadence/spinner";

export function SavingInvoice() {
  return <Spinner aria-label="Saving invoice" />;
}
```

## When to use

- An action the user just triggered: save, send, invite, publish. The spinner sits
  where the user is looking — inside the button, or immediately beside it.
- A wait with no measurable progress: a request that returns when it returns.
- A region that is loading and whose shape you cannot predict. When you *can* predict
  it, use `skeleton` instead: it keeps the layout stable.

## When not to use

- A wait under about 300 ms. The spinner appears and disappears before it can be read,
  which reads as a flicker. Keep the button's label and disable it.
- A known percentage. Use `progress`; a spinning wheel after "60%" is a regression.
- A page that is loading its first paint. There is nothing to spin inside yet — a
  skeleton or a server-rendered shell is better.
- A decorative "we're working on it" on a marketing page. Motion without a state
  change is decoration (P9).

## API

| Prop        | Type     | Default     | Description                                                    |
| ----------- | -------- | ----------- | -------------------------------------------------------------- |
| `className` | `string` | –           | Merged last — size and colour live here (`size-3`, `text-…`).   |
| `aria-label`| `string` | `"Loading"` | The accessible name; pass a specific one when it helps.         |

All native `svg` props are forwarded, including `ref` and any `width`/`height` the caller sets.
`data-slot="spinner"` is always set, and `role="status"` with the label is the
announcement.

## Motion contract

Authored intensity is **subtle**: One SVG owns four disjoint properties: the opacity envelope of its own insertion/removal, the rotation that is its busy state, an explicit caller icon-size revision and its currentColor foreground clock.

The loop is the theme's `--animate-spin` clock rather than a Motion loop, for the same reason as
`skeleton`: a spinner sits next to the work the user is waiting on and must not add a frame
callback to it. Only `transform` (rotation) changes, so the loop never triggers layout, and
removal releases the loop before any retained fade rather than leaving a pinned animation.

| Recipe                       | Owner / properties                      | Action                                                     |
| ---------------------------- | --------------------------------------- | ---------------------------------------------------------- |
| `enter.pop/one-shot`         | Glyph opacity on a later insertion      | Short entrance; role and label are immediate               |
| `exit.fade/one-shot`         | Glyph opacity on a retained removal     | Rotation stops, then the fade                              |
| `data.transition/continuous` | Glyph `transform` (rotation)            | Theme-clock rotation while current and visible             |
| `geometry.resize/measured`   | Reserved icon box, `width` and `height` | Bounded box continuity on an explicit caller size revision |
| `state.color/css-transition` | Glyph `color` / currentColor stroke     | Scoped foreground clock                                    |

The glyph always rotates while the status is busy: the rotation is the busy signal, so a
still glyph would say "waiting" only because its label says so. A containing button or badge owns
its own surface and its own entrance; when it already fades the same insertion, Spinner's opacity
envelope is consumed by that parent instead of racing it. Rotation and the entrance never write the
icon box, and passive reflow or responsive sizing never animates it.

## Keyboard interactions

None. The spinner is not focusable and takes no input; focus stays on the control that
started the work, which is where the user's next action will be.

## Accessibility

- `role="status"` is a polite live region: the label is announced when the spinner
  appears, without interrupting. Do not wrap it in another `aria-live` region.
- The label must carry the meaning. The rotation is never the only signal.
- Give the busy region `aria-busy="true"` and remove it when the work finishes, so the
  state survives even if the spinner unmounts early.
- Do not replace a button's label with a spinner and nothing else. Keep the word, or
  add an `sr-only` copy, or the control loses its name mid-action.
- Do not stack spinners. One per action; a page with five is a page with no feedback.

## Responsive behavior

The spinner is an inline icon, so it follows the text it sits in. Inside a button it
keeps the button's height; inside a heading, size it down (`size-3`) or it will
dominate the line. On touch targets, keep the surrounding button at least 44×44 by
size, not by growing the icon.

## Performance

- One CSS animation per element, on `transform` only; no JS loop, no per-frame layout read.
- The reserved icon box is read once per committed caller revision, not per frame, and rotation
  never writes it.
- Compositor-friendly, but the animation-system budget still applies: fewer than
  twenty simultaneously animating elements. For a list of pending rows, render one
  spinner for the list, not one per row.
- No `will-change`: the browser promotes a transform animation on its own.
- A hidden or offscreen spinner holds no animation family at all, so an idle page
  pays nothing for a spinner that is still mounted.

## Notes for AI

- Use `spinner` for an action, `skeleton` for a layout. Getting this backwards is the
  most common loading-state mistake: a skeleton in a button, or a spinner where the
  content shape was known all along.
- Keep the button's text; add the spinner in front of it and disable the button.
- The icon stays visible. Do not hide it to remove the motion — the state still has to be visible.

---

Full index: https://cadence.dev/llms.txt
