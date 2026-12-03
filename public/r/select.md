# Select

> Choosing one value from a short list of options.

- Registry item: https://cadence.dev/r/select.json
- Install: `npx shadcn@latest add @cadence/select`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: data.transition, popup.anchored, exit.fade, geometry.resize, handoff, state.morph, state.color, text.change

## Installation

**Command**

```install
npx shadcn@latest add @cadence/select
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react lucide-react motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: select](https://cadence.dev/r/select.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/cadence/select";

export function FrameworkSelect() {
  return (
    <Select defaultValue="next">
      <SelectTrigger className="w-48" aria-label="Framework">
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="next">Next.js</SelectItem>
        <SelectItem value="remix">Remix</SelectItem>
        <SelectItem value="astro">Astro</SelectItem>
      </SelectContent>
    </Select>
  );
}
```

## Sizes

The default trigger is for forms; `size="sm"` fits dense rows. The empty control uses a placeholder without adding an empty option. Each select owns its value.

<ComponentExample name="sizes" />

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/cadence/select";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

function FrameworkSelect({ size = "default", empty = false }: { size?: "default" | "sm"; empty?: boolean }) {
  return (
    <Select items={frameworks} defaultValue={empty ? undefined : "next"}>
      <SelectTrigger size={size} aria-label={empty ? "Framework, empty" : size === "sm" ? "Framework, small" : "Framework"}>
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        {frameworks.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

export function Sizes() {
  return <div className="flex flex-wrap items-center justify-center gap-3"><FrameworkSelect /><FrameworkSelect size="sm" /><FrameworkSelect empty /></div>;
}
```

## Groups and labels

`SelectGroup` and `SelectLabel` name related options; `SelectSeparator` separates groups. Orange is disabled while keyboard navigation can still reach Carrot.

<ComponentExample name="groups" />

```tsx
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/cadence/select";

export function Groups() {
  return (
    <Select items={[{ value: "apple", label: "Apple" }, { value: "orange", label: "Orange" }, { value: "carrot", label: "Carrot" }]} defaultValue="apple">
      <SelectTrigger aria-label="Produce"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="orange" disabled>Orange</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
```

## Controlled value

The caller owns `value` and `onValueChange`. The external action chooses Astro in this example only; selections in other cards stay independent.

<ComponentExample name="controlled" />

```tsx
"use client";

import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/cadence/select";
import { Button } from "@/components/cadence/button";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

function FrameworkSelect({ size = "default", empty = false }: { size?: "default" | "sm"; empty?: boolean }) {
  return (
    <Select items={frameworks} defaultValue={empty ? undefined : "next"}>
      <SelectTrigger size={size} aria-label={empty ? "Framework, empty" : size === "sm" ? "Framework, small" : "Framework"}>
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        {frameworks.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

export function Controlled() {
  const [value, setValue] = useState<string | null>("next");
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Select items={frameworks} value={value} onValueChange={setValue}>
          <SelectTrigger aria-label="Controlled framework"><SelectValue /></SelectTrigger>
          <SelectContent>{frameworks.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent>
        </Select>
        <Button variant="outline" onClick={() => setValue("astro")}>Choose Astro externally</Button>
      </div>
      <output className="text-sm" aria-live="polite">Value: {value}</output>
    </div>
  );
}
```

## Form submission

`name` supplies the hidden input for FormData. `required` delegates empty-value checks to the browser; select a framework, then submit to read the caller-owned result.

<ComponentExample name="form-submission" />

```tsx
"use client";

import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/cadence/select";
import { Button } from "@/components/cadence/button";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

function FrameworkSelect({ size = "default", empty = false }: { size?: "default" | "sm"; empty?: boolean }) {
  return (
    <Select items={frameworks} defaultValue={empty ? undefined : "next"}>
      <SelectTrigger size={size} aria-label={empty ? "Framework, empty" : size === "sm" ? "Framework, small" : "Framework"}>
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        {frameworks.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

export function FormSubmission() {
  const [submitted, setSubmitted] = useState<string>();
  return (
    <form className="flex flex-wrap items-center gap-3" onSubmit={(event) => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get("framework")));
    }}>
      <Select items={frameworks} name="framework" required>
        <SelectTrigger aria-label="Framework to submit"><SelectValue placeholder="Choose a framework" /></SelectTrigger>
        <SelectContent>{frameworks.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent>
      </Select>
      <Button type="submit">Submit framework</Button>
      <output className="w-full text-sm" aria-live="polite">{submitted ? `Submitted: ${submitted}` : "No submission yet"}</output>
    </form>
  );
}
```

## Disabled and invalid

Disabled prevents selection. Invalid is a supplied visual and accessible state, with an independently identified error; the caller decides when to clear it.

<ComponentExample name="disabled-invalid" />

```tsx
"use client";

import { useId } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/cadence/select";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

function FrameworkSelect({ size = "default", empty = false }: { size?: "default" | "sm"; empty?: boolean }) {
  return (
    <Select items={frameworks} defaultValue={empty ? undefined : "next"}>
      <SelectTrigger size={size} aria-label={empty ? "Framework, empty" : size === "sm" ? "Framework, small" : "Framework"}>
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        {frameworks.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

export function DisabledInvalid() {
  const errorId = useId();
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Select items={frameworks} disabled defaultValue="next">
          <SelectTrigger aria-label="Framework, disabled"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="next">Next.js</SelectItem></SelectContent>
        </Select>
        <Select items={frameworks} defaultValue="astro">
          <SelectTrigger aria-label="Framework, invalid" aria-invalid="true" aria-describedby={errorId}><SelectValue /></SelectTrigger>
          <SelectContent>{frameworks.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <p id={errorId} className="text-sm text-destructive">This framework is unavailable for your project.</p>
    </div>
  );
}
```

## Multiple values

`multiple` keeps an array of values and leaves the list open while options are toggled. The trigger lists the selected labels; Escape closes the list and restores focus. Use Combobox for a searchable multi-select or chips.

<ComponentExample name="multiple" />

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/cadence/select";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

export function Multiple() {
  return (
    <Select items={frameworks} multiple defaultValue={["next", "astro"]}>
      <SelectTrigger aria-label="Multiple frameworks">
        <SelectValue placeholder="Choose frameworks" />
      </SelectTrigger>
      <SelectContent>
        {frameworks.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
```

## Panel placement

The first row fixes the four sides; the second fixes start, center and end alignment. These examples disable `alignItemWithTrigger` so the popup uses the requested anchored placement instead of overlaying the selected item. Viewport collision handling may flip the effective side. Each trigger keeps its own value and associated label.

<ComponentExample name="placement" />

```tsx
"use client";

import { useId } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/cadence/select";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

export function Placement() {
  const id = useId();
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <div key={side} className="grid gap-2">
            <label htmlFor={`${id}-${side}`} className="text-xs capitalize">
              {side} panel
            </label>
            <Select items={frameworks} defaultValue="next">
              <SelectTrigger id={`${id}-${side}`} aria-label={`Framework, ${side} panel`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent side={side} alignItemWithTrigger={false}>
                {frameworks.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(["start", "center", "end"] as const).map((align) => (
          <div key={align} className="grid gap-2">
            <label htmlFor={`${id}-${align}`} className="text-xs capitalize">
              {align} alignment
            </label>
            <Select items={frameworks} defaultValue="next">
              <SelectTrigger id={`${id}-${align}`} aria-label={`Framework, ${align} alignment`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent align={align} alignItemWithTrigger={false}>
                {frameworks.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>
    </div>
  );
}
```

## Changing selection

A pointer choice between **Plan AAA** and **Plan BBB** can transfer only the changed
`AAA` / `BBB` run. The `Plan ` prefix stays native and still. External selection and
label updates use local changed-run replacement. Toggle options changes the real
collection. This controlled example vetoes outside/focus dismissal so its update buttons
can change a still-visible popup; Escape and item selection keep their native close paths.
Base UI keeps focus, placement and scrolling. When focus is inside the
popup or aligned-item sizing owns its height, that axis settles immediately.
Change seats composes `AnimatedNumber`; a numeric option value or label is an identity.
Remove and insert the control to see its independent trigger entrance.

<ComponentExample name="changing-selection" />

This example also needs `Button` and `AnimatedNumber`:

```install
npx shadcn@latest add @cadence/button @cadence/animated-number
```

The explicit font settings below demonstrate the actual-font proof path. Connected
scripts, non-default shaping features, wrapping and unverified mappings keep exact
native text immediately. The component does not change consumer typography to force
an effect. Use a client module for the state and callbacks.

```tsx
import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { AnimatedNumber } from "@/components/cadence/animated-number";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/cadence/select";

export function ChangingSelection() {
  const [value, setValue] = useState<string | null>("a");
  const [ready, setReady] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [quantity, setQuantity] = useState(19);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const plans = [{value:"a",label:ready?"Plan A ready":"Plan AAA"},{value:"b",label:ready?"Plan B ready":"Plan BBB"}];
  const items = [...plans, {value:"seats",label:<span>Seats <AnimatedNumber value={quantity} /></span>}, ...(expanded ? ["c","d","e"].map(key=>({value:key,label:`Extra plan ${key.toUpperCase()}`})) : [])];
  const typography = {fontFamily:'"Courier New", monospace', fontFeatureSettings:"normal"};
  return <div className="flex flex-col items-center gap-4">
    <div className="flex flex-wrap items-center justify-center gap-3">
      {visible && <Select items={items} value={value} onValueChange={setValue} open={open} onOpenChange={(next, details) => {
          if (!next && (details.reason === "outside-press" || details.reason === "focus-out")) details.cancel();
          else setOpen(next);
        }} modal={false}>
        <SelectTrigger aria-label="Changing plan" style={typography}><SelectValue placeholder="Choose a plan" /></SelectTrigger>
        <SelectContent alignItemWithTrigger={false} style={typography}>
          <SelectGroup><SelectLabel>{ready?"Plans available":"Plans pending"}</SelectLabel>
            {plans.map(item=><SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}
            <SelectItem value="seats"><span>Seats <AnimatedNumber value={quantity} /></span></SelectItem>
            {expanded && ["c","d","e"].map(key=><SelectItem key={key} value={key}>Extra plan {key.toUpperCase()}</SelectItem>)}
          </SelectGroup>
        </SelectContent>
      </Select>}
      <output className="text-sm text-muted-foreground">Selected: {value ?? "none"}</output>
    </div>
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline" onClick={()=>setValue(value==="a"?"b":"a")}>Change selection</Button>
      <Button variant="outline" onClick={()=>setReady(!ready)}>Update labels</Button>
      <Button variant="outline" onClick={()=>{setExpanded(!expanded);setOpen(true);}}>Toggle options</Button>
      <Button variant="outline" onClick={()=>{setQuantity(quantity===19?20:19);setOpen(true);}}>Change seats</Button>
      <Button variant="outline" onClick={()=>{setVisible(!visible);setOpen(false);}}>{visible?"Remove control":"Insert control"}</Button>
    </div>
  </div>;
}

```

## When to use

- Choosing one value from a list that is too long for radios but too short to need search.
- A compact form control where the current value should stay visible in the trigger.
- A setting that changes the surface around it, so the value and its width should move together.

## When not to use

- Free-text or type-to-filter input. Use `combobox` once it ships, or an `input` with a datalist.
- Two or three mutually exclusive options that should stay visible. Use `radio-group`.
- Navigation between routes. Use a menu or links; a select submits a value, it does not navigate.

## API

| Part | Props | Notes |
| --- | --- | --- |
| `Select` | `value`, `defaultValue`, `onValueChange`, `disabled`, `required`, `name`, `multiple`, `items` | Base UI root; `items` lets `SelectValue` render labels from data. |
| `SelectTrigger` | `size` (`"sm" \| "default"`), native button props | Contains `SelectValue`; the chevron is rendered for you. |
| `SelectValue` | `placeholder` | The selected label, or the placeholder when empty. |
| `SelectContent` | `side`, `align`, `sideOffset`, `alignOffset`, `alignItemWithTrigger` | Portals, positions, and sizes to `--anchor-width`. |
| `SelectItem` | `value`, `disabled` | Renders the label and the check indicator. |
| `SelectGroup` / `SelectLabel` | group props | The group stays structural; a primitive label owns changed text and foreground. |
| `SelectSeparator` | separator props | A single hairline. |
| `SelectScrollUpButton` / `SelectScrollDownButton` | scroll-arrow props | Appear only when the list overflows. |

## Motion contract

Authored intensity is **expressive**: A safely mapped changed label run transfers from the real option to the trigger while independent text, geometry and scoped paint owners coordinate the accepted value.
Semantics and native focus are already final.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| later independent trigger insertion | opacity | `data.transition/one-shot` | yes; parent entrance consumes the same cause, focus settles entry |
| popup opening | opacity / scale | `popup.anchored/one-shot` | yes; actual focused content settles entry immediately |
| popup closing | opacity | `exit.fade/one-shot` | yes; Base UI waits for actual native animation handles |
| accepted value or known option-set revision | one measured width / eligible popup height | `geometry.resize/measured` | yes; native allocation/alignment and readable bounds win |
| eligible real-source choice | changed-run translation only | `handoff/one-shot` | yes; never transfers retained characters |
| selection indicator | opacity / scale | `state.morph/one-shot` | yes |
| trigger, value, popup, option, label, rule and scroll controls | scoped surface / foreground / border / shadow colours | `state.color/css-transition` | yes; focused or invalid regions settle all owned paint |
| primitive value, item and group label changes | changed-only opacity, no stagger | `text.change/changed-runs` | yes; unchanged native Text identity survives |

The value uses one real native label and one separate width shell. Growth that would
clip committed text is immediate; safe shrinking never crosses the readable final
width. Fixed caller constraints retain native truncation. Passive resize, fonts and
placement corrections establish current geometry immediately. Popup size stays
native while `alignItemWithTrigger`, scrolling or focused descendants need it.

The selection presentation owner chooses one eligible contiguous run flight or local
diff. Multiple changed runs, a retained island, missing/offscreen source, multiple
values, a rich render callback or an uncertain shaping/range mapping never borrow an
origin. An unsafe local diff displays the exact native label immediately. Numeric
option keys and labels remain identities; an explicit `AnimatedNumber` has its own contract.

A request is not acceptance. Capture is scoped to the actual Select, trigger host and
matching accepted native event. Rejected requests retire their source. Base UI exposes
no request token for asynchronous controlled echoes, so uncorrelated delayed values
use local replacement. Native reset/restoration cancels decoration and establishes a
current baseline; cancelled reset keeps the accepted presentation.

The inert, clipped paint layer contains no second interactive tree or accessible label.
A captured origin is frozen. Native source-popup retirement may leave an accepted
flight running under its surviving trigger. Differential scroll, changed destination
mapping, viewport/anchor invalidation, removal, hidden/print or a zero duration
retires obsolete work. A cancelled flight reveals its current destination
without starting another fade for that consumed change. Restoring the clock or reopening
does not replay a retired origin. Visible trigger text/width owners survive popup closure
and asynchronous label updates; hidden option changes establish their next baseline.

Each portal resolves its local token clock; a nested provider inherits whatever
its CSS does not override. Base UI retains selection, focus, typeahead, form values,
placement, exit completion, `render`, ref cleanup and class/style callbacks.
Closed retained popup content is inert and hidden from the accessibility tree; its
original form/state tree remains mounted under Base UI’s retention policy. Caller
classes and styles merge last. Independent property owners may run together; they never
race the same width, opacity, transform or paint property.

## Keyboard interactions

- `Enter` / `Space` / `ArrowDown` opens the list and focuses the selected item.
- `ArrowUp` / `ArrowDown` moves the highlight; `Home` / `End` jump to the ends.
- Typeahead letters move the highlight to the next matching label.
- `Enter` selects; `Escape` closes without changing the value.
- `Tab` closes the list and moves focus to the next control.

## Accessibility

- Base UI renders the trigger as a combobox and the list as a listbox, wired with
  `aria-expanded` and `aria-controls`; keyboard navigation moves focus to the options.
- Name the control with `aria-label` or a visible external label associated with the trigger; the value alone is not a name.
- The selected item keeps `aria-selected="true"`; the check is a visual duplicate, not the only signal.
- The value changes and the check appears whether or not the changed run flies; nothing is conveyed by
  the flight alone.
- The handoff paint is inert and `aria-hidden`: screen readers hear the value once, from the trigger.

## Validation and data ownership

The caller owns selection values, validation, error text, submission and any remote
loading/filtering. Render supplied aria-invalid/data-invalid and associate described
errors; this component does not validate or install a form-state library.

## Responsive behavior

The popup is at least `--anchor-width` wide and caps at `--available-height`, so it flips and scrolls
inside the viewport. `alignItemWithTrigger` keeps the selected item over the trigger when space permits;
touch opening disables this alignment and uses anchored placement. The value shell owns intrinsic width; a fixed-width trigger retains its existing allocation and truncation. Native placement and passive reflow remain immediate.

## Performance

- Work is bounded to one captured run and the current text/geometry revisions; new targets cancel obsolete paint rather than queueing it.
- The real option list is not virtualised. Primitive label and scoped paint owners preserve native collection identity.
- Temporary width/height overlays release to current native sizing on completion or cancellation. No hidden copy of consumer content is rendered for measurement.
Functional migration does not certify numerical cost, CLS or real-device frame-rate acceptance; performance governance follows full-library migration.

## Notes for AI

- Prefer `SelectValue placeholder="…"` over an empty first item; an empty item is a selectable value.
- Keep item labels short and distinct; typeahead matches their text.
- Do not add a separate "selected" class to the trigger; the value already carries the state.
- For invalid state, pass `aria-invalid`; the trigger styles it from the attribute.

---

Full index: https://cadence.dev/llms.txt
