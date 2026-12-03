# Bubble

> Displays conversational content with variants, grouping, reactions, and polymorphic surfaces.

- Registry item: https://cadence.dev/r/bubble.json
- Install: `npx shadcn@latest add @cadence/bubble`
- Type: registry:ui
- Since: 0.5.0
- Motion recipes: data.transition, exit.fade, layout.move, geometry.resize, text.change, number.roll, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/bubble
```

These examples also use Button for caller-owned actions. Install it separately when copying those examples.

```install
npx shadcn@latest add @cadence/button
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: bubble](https://cadence.dev/r/bubble.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Bubble, BubbleContent, BubbleGroup } from "@/components/cadence/bubble";

export function Conversation() {
  return (
    <BubbleGroup>
      <Bubble variant="muted"><BubbleContent>The registry is ready.</BubbleContent></Bubble>
      <Bubble align="end"><BubbleContent>Ready for review.</BubbleContent></Bubble>
    </BubbleGroup>
  );
}
```

## Variants

Choose one of seven surfaces. Destructive content includes a readable failure message, so color is not the only signal. Bubbles cap at 80% of the container; ghost permits the full width.

<ComponentExample name="variants" />

```tsx
import { Bubble, BubbleContent, BubbleGroup } from "@/components/cadence/bubble";

export function Variants() {
  const variants = ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] as const;
  return (
    <BubbleGroup role="group" aria-label="Bubble variants" className="w-full max-w-lg gap-3">
      {variants.map((variant) => (
        <Bubble key={variant} variant={variant}>
          <BubbleContent>{variant === "destructive" ? "destructive: Message delivery failed." : variant}</BubbleContent>
        </Bubble>
      ))}
    </BubbleGroup>
  );
}
```

## Alignment

Start is the default. Set end on each outgoing Bubble; BubbleGroup supplies the column, without choosing a sender or message role.

<ComponentExample name="alignment" />

```tsx
import { Bubble, BubbleContent, BubbleGroup } from "@/components/cadence/bubble";

export function Alignment() {
  return (
    <BubbleGroup role="group" aria-label="Message alignment" className="w-full max-w-lg gap-4">
      <Bubble variant="muted" align="start"><BubbleContent>Incoming: aligned to the start.</BubbleContent></Bubble>
      <Bubble align="end"><BubbleContent>Outgoing: aligned to the end.</BubbleContent></Bubble>
    </BubbleGroup>
  );
}
```

## Consecutive messages

Group consecutive messages from the same sender. Keep sender names and conversation semantics in your surrounding UI. Long unbroken text wraps within the shrinking surface.

<ComponentExample name="consecutive-messages" />

```tsx
import { Bubble, BubbleContent, BubbleGroup } from "@/components/cadence/bubble";

export function ConsecutiveMessages() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <BubbleGroup role="group" aria-label="Alex's messages">
        <Bubble variant="muted"><BubbleContent>Alex: First thought.</BubbleContent></Bubble>
        <Bubble variant="muted"><BubbleContent>Long content wraps: extremely-long-continuous-conversation-content-that-must-fit-within-a-small-mobile-viewport-without-overflow.</BubbleContent></Bubble>
      </BubbleGroup>
      <BubbleGroup role="group" aria-label="Your reply">
        <Bubble align="end"><BubbleContent>You: I'll check both points.</BubbleContent></Bubble>
      </BubbleGroup>
    </div>
  );
}
```

## Links and buttons

BubbleContent accepts a Base UI render element. Use a real anchor with href or a button with an explicit type. The local link has its own useId target; the independent pressed reply keeps its native focus and keyboard behavior. Avoid nesting another interactive control inside these surfaces.

<ComponentExample name="links-and-buttons" />

```tsx
"use client";

import { useId, useState } from "react";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/cadence/bubble";

export function LinksAndButtons() {
  const [selected, setSelected] = useState(false);
  const detailsId = useId();
  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <BubbleGroup className="gap-4">
        <Bubble variant="outline"><BubbleContent render={<a href={`#${detailsId}`} />}>Read local message details</BubbleContent></Bubble>
        <Bubble>
          <BubbleContent render={<button type="button" />} aria-pressed={selected} onClick={() => setSelected((value) => !value)}>
            {selected ? "Review reply selected" : "Select review reply"}
          </BubbleContent>
        </Bubble>
      </BubbleGroup>
      <p id={detailsId} className="text-sm text-muted-foreground">Message details stay in this local example.</p>
    </div>
  );
}
```

## Reactions

Side defaults to bottom and align to end. These four positions are the resting placement of the overlapping row, so a side or align change settles there and is bounded by one displacement on the same node. Label decorative emoji rows as an image; interactive reactions use named buttons and caller-owned pressed state.

<ComponentExample name="reactions" />

```tsx
"use client";

import { useState } from "react";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/cadence/bubble";

export function Reactions() {
  const [liked, setLiked] = useState(false);
  const positions = [{ side: "top", align: "start" }, { side: "top", align: "end" }, { side: "bottom", align: "start" }, { side: "bottom", align: "end" }] as const;
  return (
    <BubbleGroup role="group" aria-label="Reaction positions" className="w-full max-w-lg gap-10 py-6">
      {positions.map(({ side, align }) => (
        <Bubble key={`${side}-${align}`} variant="muted">
          <BubbleContent>Reactions at {side} / {align}.</BubbleContent>
          <BubbleReactions side={side} align={align} role="img" aria-label="Reaction: fire">🔥</BubbleReactions>
        </Bubble>
      ))}
      <Bubble variant="outline">
        <BubbleContent>Was this answer helpful?</BubbleContent>
        <BubbleReactions>
          <button type="button" className="rounded-full px-2 py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-pressed={liked} aria-label={`👍 ${liked ? 1 : 0} thumbs up`} onClick={() => setLiked((value) => !value)}>👍 {liked ? 1 : 0}</button>
        </BubbleReactions>
      </Bubble>
    </BubbleGroup>
  );
}
```

## Updating text

Keep stable message IDs when adding text. Add reply inserts a new Bubble; Append text updates the first existing node without replaying entry, keeps the unchanged prefix and grows the measured block height once. The first message also handles F2 so you can append while preserving its focus. Updates and announcements are local to this example; no transport or streaming runtime runs. The application owns chunking, IDs, cancellation, retry, history limits and scroll anchoring.

<ComponentExample name="updating-text" />

```tsx
"use client";

import { useId, useState } from "react";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/cadence/bubble";
import { Button } from "@/components/cadence/button";

export function UpdatingText() {
  const [messages, setMessages] = useState([{ id: "initial", text: "The registry is ready." }]);
  const [notice, setNotice] = useState("Local message updates only.");
  const helpId = useId();
  const append = () => setMessages((items) => items.map((item, index) => index === 0 ? { ...item, text: `${item.text} Another local chunk.` } : item));
  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => {
          setMessages((items) => [...items, { id: `reply-${items.length}`, text: `Reply ${items.length + 1}: ready for review.` }]);
          setNotice("A local reply was added.");
        }}>Add reply</Button>
        <Button variant="outline" onClick={append}>Append text</Button>
      </div>
      <p id={helpId} className="text-sm text-muted-foreground">Focus the first message and press F2 to append without moving focus.</p>
      <BubbleGroup role="group" aria-label="Updating conversation" className="gap-4">
        {messages.map((message, index) => (
          <Bubble key={message.id} variant="muted" data-message-id={message.id}>
            <BubbleContent render={<button type="button" />} aria-describedby={index === 0 ? helpId : undefined} onClick={() => setNotice(`Selected ${message.id}.`)} onKeyDown={(event) => {
              if (index === 0 && event.key === "F2") { event.preventDefault(); append(); }
            }}>{message.text}</BubbleContent>
          </Bubble>
        ))}
      </BubbleGroup>
      <p role="status" className="text-sm text-muted-foreground">{notice}</p>
    </div>
  );
}
```

## Custom parts

BubbleGroup and Bubble forward native props. BubbleContent forwards its ref and merges native handlers, className and style with a render function. Focus custom reply uses the real button ref. Enter/Space update its count; F2 bubbles to the root and changes alignment without replacing the button or moving focus. The render function receives the bubble-content slot. React 19 callback refs may return cleanup functions.

<ComponentExample name="custom-parts" />

```tsx
"use client";

import { useId, useRef, useState } from "react";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/cadence/bubble";
import { Button } from "@/components/cadence/button";

export function CustomParts() {
  const [count, setCount] = useState(0);
  const [align, setAlign] = useState<"start" | "end">("start");
  const content = useRef<HTMLElement>(null);
  const helpId = useId();
  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <Button variant="outline" onClick={() => content.current?.focus()}>Focus custom reply</Button>
      <BubbleGroup role="group" aria-label="Custom reply" className="gap-4">
        <Bubble variant="outline" align={align} className="max-w-full" style={{ borderRadius: "var(--radius)" }} onKeyDown={(event) => {
          if (event.key === "F2") { event.preventDefault(); setAlign((value) => value === "start" ? "end" : "start"); }
        }}>
          <BubbleContent ref={(node) => { content.current = node; }} className="px-4" style={{ fontWeight: 500 }} aria-describedby={helpId} onClick={() => setCount((value) => value + 1)} render={(props, state) => <button {...props} type="button" data-render-slot={(state as { slot?: string }).slot} />}>Custom reply · {count}</BubbleContent>
        </Bubble>
      </BubbleGroup>
      <p id={helpId} className="text-sm text-muted-foreground">Enter or Space counts an activation. F2 changes alignment on the same node.</p>
    </div>
  );
}
```

## When to use

Use for conversational text, quoted replies, suggestion buttons and short
structured output; combine surfaces into a caller-owned conversation layout.

## When not to use

Use Attachment for file metadata, Code Block for syntax-highlighted source, and
Alert for a page-level notice. Bubble supplies a surface rather than a complete
chat, message scroller, composer or streaming runtime.

## API

| Part | Props and defaults |
| --- | --- |
| `Bubble` | Native div props; variant default/secondary/muted/tinted/outline/ghost/destructive (default: default), align start/end (default: start) |
| `BubbleGroup` | Native div props; groups consecutive bubbles |
| `BubbleContent` | Base UI useRender div props; render element or function |
| `BubbleReactions` | Native div props; side top/bottom (default: bottom), align start/end (default: end) |

All four parts retain upstream bubble-* slots (root: bubble), native styles,
refs and events. Classes merge last; Bubble styles merge after its local clock.
Bubble exposes data-variant and data-align; reactions expose data-side
and data-align. No additional message-state or validation API is introduced.

## Motion contract

Authored intensity is **subtle**: One message introduces itself and then limits motion to the fragments, own box, overlay anchors and reactions that actually change.

| Cause / owner                                               | Recipe / form                                    | Action                                                              |
| ----------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------- |
| Message insertion, Bubble                                   | `data.transition/one-shot`, `exit.fade/one-shot` | One message opacity entrance; a retained reaction overlay fades out |
| Initial group insertion, BubbleGroup                        | `data.transition/one-shot`                       | One opacity envelope; member entrances are suppressed               |
| Plain message string, BubbleContent display span            | `text.change/changed-runs`                       | Changed runs only, no stagger, prefix kept                          |
| Direct numeric message value, BubbleContent display span    | `number.roll/reels`                              | Compact place-value reels                                           |
| Content block size, BubbleContent                           | `geometry.resize/measured`                       | Measured block growth at the final text width                       |
| Reaction overlay presence, BubbleReactions                  | `data.transition/one-shot`, `exit.fade/one-shot` | One overlay opacity entrance or retained exit                       |
| Reaction overlay size, BubbleReactions                      | `geometry.resize/measured`                       | Independent overlay box                                             |
| Reaction side or align, BubbleReactions                     | `layout.move/one-shot`                           | One bounded displacement from the safe position                     |
| Message align, Bubble                                       | `layout.move/one-shot`                           | One bounded message-box reflow                                      |
| Plain reaction string, reaction display span                | `text.change/changed-runs`                       | Changed runs only on the retained span                              |
| Direct numeric reaction value, reaction display span        | `number.roll/reels`                              | Compact place-value reels                                           |
| Variant or surface state, BubbleContent and BubbleReactions | `state.color/css-transition`                     | Scoped background and border transition                             |
| Display foreground, message and reaction display spans      | `state.color/css-transition`                     | Scoped text-colour transition                                       |

Message, group and reaction presence, the content block size, the overlay box,
both changed-text owners and both quantity owners are default capabilities, and
each host writes only its own properties: the root owns opacity and its own
placement, the content host owns surface paint and block size, the display span
owns foreground, changed text or the quantity, and the overlay owns its
envelope, surface, box and position. Rich children are never decomposed, so a
caller's Markdown, links and embedded media keep their own owners. A caller
palette that cannot be verified settles its colour immediately instead of
passing through unreadable paint.

Mount a message inside `AnimatePresence` to retain its exit; without a surviving
owner, removal is immediate. A zero duration settles the pending entrance,
measured height, placement and quantity on the same nodes, including colour.
Cycling a plain message between text and a direct number establishes the current
display as the baseline instead of inventing a quantity source, and a focused,
selected or composing message cancels presentation that would disturb the caret
or copy.

## Keyboard interactions

Presentational surfaces add no tab stops. Tab reaches rendered buttons, links and
reaction buttons. Enter activates buttons/links; Space activates buttons. Interactive
BubbleContent has a visible focus ring. Appending text preserves the same focused
node. The application owns focus after removing a message.

## Accessibility

Keep conversation-level semantics on a surrounding labelled region. Supply readable
sender/error context and label reactions. Avoid nested interactive content inside
button/link bubbles. Announce meaningful completed updates in a separate polite
status region when needed; announcing every chunk can overwhelm assistive technology.

## Responsiveness and performance

Long words wrap within a shrinking container. Reactions overlap vertically; give
rows sufficient space and keep reaction collections compact. Rich content can use
ghost with its own overflow treatment. Entry changes only opacity; a text revision
reads one final-width content box and the current reaction box, never the full history,
and nothing runs per frame, on a timer or in a forced remount. Application pagination or
virtualization owns very large histories. No @shadcn/react dependency is needed for this
pinned API.

## AI usage notes

Compose the four parts with stable message IDs. Text and reaction state remain in
your application. Use Collapsible for optional show-more UI and Tooltip/Popover for
metadata; those components keep their own motion contracts. Do not invent streaming,
validation or networking props on Bubble.

## Related components

[Attachment](/components/attachment), [Code Block](/components/code-block),
[Collapsible](/components/collapsible), [Tooltip](/components/tooltip),
[Popover](/components/popover).

---

Full index: https://cadence.dev/llms.txt
