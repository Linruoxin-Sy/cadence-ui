# Alert

> Errors, warnings, and page-level status messages.

- Registry item: https://cadence.dev/r/alert.json
- Install: `npx shadcn@latest add @cadence/alert`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: enter.pop, exit.fade, state.color, geometry.resize, text.change, number.roll, data.transition

## Installation

**Command**

```install
npx shadcn@latest add @cadence/alert
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: alert](https://cadence.dev/r/alert.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/cadence/alert";

export function QuotaNotice() {
  return (
    <Alert>
      <CircleAlert />
      <AlertTitle>You are close to the build limit</AlertTitle>
      <AlertDescription>12 of 15 builds used this month.</AlertDescription>
    </Alert>
  );
}
```

## Changing messages

Message semantics update immediately in one live region. Only changed primitive title/description
text fades; direct numeric children are quantities and roll, while strings such as `ERR_042`
remain text. The original direct icon keeps the grid column. A keyed decorative replacement
can crossfade through one inert outgoing visual. Rich descriptions and action controls retain
their existing nodes and native behavior. The title keeps its one-line clamp and tracking. Change tone switches the palette while keeping the current message.

<ComponentExample name="changing" />

```tsx
"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { CircleAlertIcon, TriangleAlertIcon } from "lucide-react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/cadence/alert";
import { Button } from "@/components/cadence/button";

export function ChangingAlert() {
  const [failed, setFailed] = useState(false);
  const [destructive, setDestructive] = useState(false);
  const [count, setCount] = useState(19);
  const [show, setShow] = useState(true);
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => setFailed((value) => !value)}>
          Update message
        </Button>
        <Button size="sm" variant="outline" onClick={() => setCount((value) => value + 1)}>
          Add retry
        </Button>
        <Button size="sm" variant="outline" onClick={() => setDestructive((value) => !value)}>
          Change tone
        </Button>
        <Button size="sm" variant="outline" onClick={() => setShow((value) => !value)}>
          {show ? "Hide message" : "Show message"}
        </Button>
      </div>
      <AnimatePresence>
        {show && (
          <Alert
            key="message"
            variant={destructive ? "destructive" : "default"}
            style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}
          >
            {failed ? (
              <TriangleAlertIcon key="warning" aria-hidden="true" />
            ) : (
              <CircleAlertIcon key="info" aria-hidden="true" />
            )}
            <AlertTitle>{failed ? "Deploy failed" : "Deploy pending"}</AlertTitle>
            <AlertDescription>
              {failed ? "ERR_042: previous release live. Retry this build." : "Awaiting build result."}
            </AlertDescription>
            <AlertAction>
              <Button size="sm" variant="outline" onClick={() => setShow(false)}>
                Dismiss
              </Button>
            </AlertAction>
          </Alert>
        )}
      </AnimatePresence>
      <Alert style={{ fontFamily: '"Courier New", monospace', fontFeatureSettings: "normal" }}>
        <AlertTitle>Retries remaining</AlertTitle>
        <AlertDescription>{count}</AlertDescription>
      </Alert>
    </div>
  );
}
```

## With an action

`AlertAction` occupies a separate column spanning both text rows. Dismiss clears the caller-owned message; Show alert mounts it again. Alert does not own dismissal state or provide an `onClose` prop. The composed Button inherits the ambient Cadence settings.

<ComponentExample name="action" />

```tsx
"use client";

import { useState } from "react";
import { CircleAlertIcon, TriangleAlertIcon } from "lucide-react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/cadence/alert";
import { Button } from "@/components/cadence/button";

export function AlertWithAction() {
  const [visible, setVisible] = useState(true);
  if (!visible) return <Button variant="outline" size="sm" onClick={() => setVisible(true)}>Show alert</Button>;
  return (
    <Alert variant="destructive">
      <TriangleAlertIcon aria-hidden="true" />
      <AlertTitle>Deploy failed</AlertTitle>
      <AlertDescription>Build 42 exited with code 1. The previous release is still live.</AlertDescription>
      <AlertAction>
        <Button variant="outline" size="sm" onClick={() => setVisible(false)}>Dismiss</Button>
      </AlertAction>
    </Alert>
  );
}
```

## Without an icon

When there is no direct icon child, the icon column collapses to zero and the text uses the available width. The title and description still carry the complete message.

<ComponentExample name="without-icon" />

```tsx
import { Alert, AlertDescription, AlertTitle } from "@/components/cadence/alert";

export function AlertWithoutIcon() {
  return (
    <Alert>
      <AlertTitle>Read-only mode</AlertTitle>
      <AlertDescription>Billing needs attention before you can edit.</AlertDescription>
    </Alert>
  );
}
```

## Destructive

`variant="destructive"` changes the text and icon colour while retaining the card surface. Describe the failure in words so colour is not the only signal. The default neutral form appears in Usage and beside it in the top specimen.

<ComponentExample name="destructive" />

```tsx
import { TriangleAlertIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/cadence/alert";

export function DestructiveAlert() {
  return (
    <Alert variant="destructive">
      <TriangleAlertIcon aria-hidden="true" />
      <AlertTitle>Payment declined</AlertTitle>
      <AlertDescription>Update your payment method before the next invoice.</AlertDescription>
    </Alert>
  );
}
```

## When to use

- The result of an action the user just took, where the outcome needs a sentence of
  explanation: a failed deploy, a partial import, a quota that is nearly full.
- A state of the page that is not an error but changes what is possible — degraded
  mode, read-only mode, a plan that expired yesterday.
- A warning attached to a region rather than to a control, so it survives scrolling
  away from the field it is about.

## When not to use

- A confirmation that needs no reading ("Saved"). Use `toast`: an alert stays in the
  layout, and stale success messages become noise.
- A decision that blocks progress. That is `alert-dialog`, which traps focus on
  purpose.
- Ordinary guidance or onboarding copy. An `alert` is a live region; using it for
  static text makes screen readers interrupt the user for nothing.

## API

| Part               | Props                    | Notes                                                          |
| ------------------ | ------------------------ | -------------------------------------------------------------- |
| `Alert`            | `variant`, native props  | `variant`: `"default" \| "destructive"`. Always `role="alert"`. |
| `AlertTitle`       | native div props         | One line, medium weight, second grid column.                    |
| `AlertDescription` | native div props         | Muted text; paragraphs inside keep relaxed leading.             |
| `AlertAction`      | native div props         | Third grid column, spans both rows.                            |

Every part sets `data-slot` (`alert`, `alert-title`, `alert-description`,
`alert-action`), so a consumer can restyle without new props:
`[&>[data-slot=alert-title]]:text-base`.

Destructive descriptions use the full destructive text token for readable contrast in both themes. An action has its own grid column so it cannot cover the title or description.

## Motion contract

Authored intensity is **medium**: One live alert surface coordinates opacity, readable height, changed message text, quantity reels and keyed decorative icon replacement; composed actions keep native ownership.

The surface coordinates its changed content without travel or child entrance cascades. The root has one combined surface/foreground paint owner;
explicit title and description colours have their own disjoint owners. The currentColor icon
inherits root paint once. Buttons retain their own interaction contract.

| Recipe / form                | Action                                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| `enter.pop/one-shot`         | Dynamic surface opacity entrance; no initial SSR/hydration replay                                      |
| `exit.fade/one-shot`         | Retained opacity exit; actions become inert and the outgoing region loses its role immediately         |
| `geometry.resize/measured`   | Clamped, readable message/action height at destination width                                           |
| `state.color/css-transition` | Scoped readable root and explicit foreground colour feedback                                           |
| `text.change/changed-runs`   | Primitive Title/Description string: changed-only opacity, no stagger; unchanged Text identity survives |
| `number.roll/reels`          | Direct numeric Title/Description quantity: compact place-value reels; semantic value immediate         |
| `data.transition/one-shot`   | Explicit keyed decorative SVG: bounded outgoing/incoming opacity; no SVG path morph                    |

Repeated updates replace the current target without queuing obsolete messages. A zero duration
settles geometry and reels before the next paint. Reopening a retained
surface uses the current message without remounting the live region. A parent entrance consumes
the same cause once; independent later message updates keep their own owners.

Height interpolation only exposes safe remaining space. If final content would clip, focus/editing
would drift, sizing is constrained, the map is unknown, or a native writer owns an axis, that axis
commits immediately. Icon retention requires an explicit key, aria-hidden SVG and bounded static
shapes. Unsupported SVG/style/transforms or native opacity ownership replace immediately. Rapid
icon replacement retires existing layers immediately. Arbitrary root children and rich descriptions
are never recursively tokenized. Unknown font features keep the native text/number fallback and
caller typography.

## Accessibility

- `role="alert"` makes the alert an assertive live region. Mount it when a meaningful state appears; update its committed message only when
  the status changes. Visual copies are inert and hidden; they add no live regions or names.
- The icon is decorative — mark it `aria-hidden` if it duplicates the title. An
  icon inside a link or a button is different: that one needs its own name.
- `variant="destructive"` is colour plus a title that says what happened. Never rely
  on the colour alone: the message has to be readable in greyscale.
- The action is a real control. If it is the only way forward, it must be reachable
  by keyboard and come after the message in DOM order (it does).

## Responsiveness and performance

Alerts fill their parent and reserve separate columns for icon, text and optional action. Keep
action labels short or adapt the composition for narrow containers; the caller owns long-content
wrapping.

Alert uses the shared motion runtime and bounded known-slot work. Passive wrapping and unsupported geometry settle natively; required content and
action focus rings remain visible. The initial SSR/no-JS message is visible; hydrated handlers
require JavaScript. The demo uses Courier New with normal font features to expose the supported
text path; consumers keep their existing typography and native fallback for unknown features.

This migration makes no performance acceptance
claim; separate performance governance remains pending.

## Notes for AI

- Use an alert for a state that persists; use `toast` for a moment.
- Keep exactly one `role="alert"` per message. Nesting parts does not add roles —
  only `Alert` sets one.
- Do not pass an `onClose` and hide it with opacity; that is a toast, not an alert.

---

Full index: https://cadence.dev/llms.txt
