# Date Picker

> Choose a single date or date range from an anchored calendar.

- Registry item: https://cadence.dev/r/date-picker.json
- Install: `npx shadcn@latest add @cadence/date-picker`
- Type: registry:block
- Since: 0.5.0
- Motion recipes: geometry.resize, state.color, popup.anchored, data.transition

## Installation

**Command**

```install
npx shadcn@latest add @cadence/date-picker
```

The block installs Button, Calendar, Popover, their shared libraries and date-fns
4.1.0. The Date input and Time compositions additionally use Input and Field;
install them with `npx shadcn@latest add @cadence/input @cadence/field` before
copying those examples. For manual installation copy `registry/cadence/date-picker/index.tsx` to
`components/cadence/date-picker/index.tsx`, install those registry items and
`date-fns@4.1.0` plus `lucide-react`. Keep the sibling tree and relative imports.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install date-fns@4.1.0 lucide-react motion clsx tailwind-merge @base-ui/react class-variance-authority react-day-picker@9.13.2
   ```

2. Copy and paste the following code into your project.

   [Source files: date-picker](https://cadence.dev/r/date-picker.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { DatePickerDemo } from "@/components/cadence/date-picker";

export function Appointment() {
  return <DatePickerDemo label="Appointment date" />;
}
```

An editable composition, using the [pinned Base example](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/date-picker-demo.tsx)
and [guide](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/components/base/date-picker.mdx),
with new-york-v4's calendar-icon treatment. There is no new date primitive.
The named `DatePickerDemo` export and initially empty single selection remain.
Selection leaves the popup open, including deselection of the selected day.

## Initial values

An omitted value starts empty. defaultValue seeds independent internal state; selecting the chosen day deselects it. A present value without onValueChange is read-only, so interacting with that calendar never changes its selection.

<ComponentExample name="initial-values" />

```tsx
"use client";
import { DatePickerDemo } from "@/components/cadence/date-picker";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function InitialValues() {
  return (
    <div className="flex flex-wrap gap-3">
      <DatePickerDemo label="Optional date" placeholder="Choose an optional date" calendarProps={calendar} />
      <DatePickerDemo label="Initial date" defaultValue={new Date(2026, 10, 12)} calendarProps={calendar} />
      <DatePickerDemo label="Read-only date" value={new Date(2026, 10, 20)} calendarProps={calendar} />
    </div>
  );
}
```

## Controlled date and clearing

A present value prop, including undefined, is controlled. Clear and Set November 20 update only this specimen. While the popup is open an external selection update preserves the displayed month and focus tree; selected dates do not key or replace the Calendar. Keep the ownership model stable.

<ComponentExample name="controlled-date-and-clearing" />

```tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { DatePickerDemo } from "@/components/cadence/date-picker";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function ControlledDate() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 10, 12));
  return (
    <div className="flex flex-col items-start gap-3">
      <DatePickerDemo label="Controlled appointment" value={date} onValueChange={setDate} calendarProps={calendar} />
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => setDate(undefined)}>
          Clear date
        </Button>
        <Button variant="outline" size="sm" onClick={() => setDate(new Date(2026, 10, 20))}>
          Set November 20
        </Button>
      </div>
      <output className="text-sm text-muted-foreground">
        {date ? `Selected day: ${date.getDate()}` : "No date selected"}
      </output>
    </div>
  );
}
```

## Range and presets

Range mode shows two months. Select a start and an end date, or apply the caller-owned preset. This example requires two to seven nights and excludes November 5; DayPicker owns the range rules, including incomplete ranges. Clear passes a controlled undefined value. The trigger stays open after selection.

<ComponentExample name="range-and-presets" />

```tsx
"use client";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { Button } from "@/components/cadence/button";
import { DatePickerDemo } from "@/components/cadence/date-picker";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function RangePresets() {
  const [range, setRange] = useState<DateRange | undefined>();
  return (
    <div className="flex flex-col items-start gap-3">
      <DatePickerDemo
        mode="range"
        label="Travel dates"
        value={range}
        onValueChange={setRange}
        calendarProps={{ ...calendar, min: 2, max: 7, excludeDisabled: true, disabled: new Date(2026, 10, 5) }}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setRange({ from: new Date(2026, 10, 10), to: new Date(2026, 10, 15) })}
        >
          Apply travel preset
        </Button>
        <Button variant="outline" size="sm" onClick={() => setRange(undefined)}>
          Clear travel dates
        </Button>
      </div>
      <output className="text-sm text-muted-foreground">
        {range?.to ? "Range complete" : range?.from ? "Choose an end date" : "No travel dates"}
      </output>
    </div>
  );
}
```

## Disabled dates

disabled disables the entire trigger. calendarProps.disabled instead uses DayPicker matchers: this enabled calendar excludes weekends and November 5. Application rules decide acceptable dates; disabling UI does not validate submitted data.

<ComponentExample name="disabled-dates" />

```tsx
"use client";
import { DatePickerDemo } from "@/components/cadence/date-picker";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function DisabledDates() {
  return (
    <div className="flex flex-wrap gap-3">
      <DatePickerDemo label="Unavailable" disabled calendarProps={calendar} />
      <DatePickerDemo
        label="Weekday appointment"
        calendarProps={{ ...calendar, disabled: [{ dayOfWeek: [0, 6] }, new Date(2026, 10, 5)] }}
      />
    </div>
  );
}
```

## Birth dates

Dropdown captions provide a month and year route back to 1920. The final navigation year remains 2026, while days after November 1 are unavailable. The fixed today and defaultMonth keep the specimen deterministic without consulting the server clock.

<ComponentExample name="birth-dates" />

```tsx
"use client";
import { DatePickerDemo } from "@/components/cadence/date-picker";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function BirthDates() {
  return (
    <DatePickerDemo
      label="Birth date"
      calendarProps={{
        ...calendar,
        captionLayout: "dropdown",
        startMonth: new Date(1920, 0),
        endMonth: new Date(2026, 11),
        disabled: { after: new Date(2026, 10, 1) },
      }}
    />
  );
}
```

## Locale

This fixed French locale changes both the date-fns PPP trigger text and the Calendar labels; weeks start on Monday. Locale does not imply direction. For right-to-left applications, set dir on the host and calendarProps.dir on the calendar. Dates remain Date objects.

<ComponentExample name="locale" />

```tsx
"use client";
import { fr } from "date-fns/locale";
import { DatePickerDemo } from "@/components/cadence/date-picker";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function LocalizedDate() {
  return (
    <DatePickerDemo
      label="Rendez-vous"
      defaultValue={new Date(2026, 10, 12)}
      calendarProps={{ ...calendar, locale: fr, weekStartsOn: 1 }}
    />
  );
}
```

## Date input

Compose a labelled native date Input with the real picker. The caller owns the ISO civil-date draft, local year/month/day construction, empty state and synchronization. This example parses the complete value supplied by a native date input; it is not a free-text parser or a natural-language input.

<ComponentExample name="date-input" />

```tsx
"use client";
import { useId } from "react";
import { useState } from "react";
import { DatePickerDemo } from "@/components/cadence/date-picker";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function DateInput() {
  const id = useId();
  const [draft, setDraft] = useState("2026-11-12");
  // The native date input supplies a complete ISO civil date or an empty value.
  const [year = 0, month = 1, day = 1] = draft.split("-").map(Number);
  const date = draft ? new Date(year, month - 1, day) : undefined;
  return (
    <FieldGroup className="w-full max-w-xs">
      <Field>
        <FieldLabel htmlFor={id}>Appointment date input</FieldLabel>
        <Input id={id} type="date" value={draft} onChange={(event) => setDraft(event.target.value)} />
        <FieldDescription>Local calendar date; clearing the input clears the picker.</FieldDescription>
      </Field>
      <DatePickerDemo
        label="Date input calendar"
        value={date}
        onValueChange={(next) =>
          setDraft(
            next
              ? [
                  next.getFullYear(),
                  String(next.getMonth() + 1).padStart(2, "0"),
                  String(next.getDate()).padStart(2, "0"),
                ].join("-")
              : "",
          )
        }
        calendarProps={calendar}
      />
    </FieldGroup>
  );
}
```

## Time

A labelled native time Input owns a separate time string. Changing the day preserves the time. The application decides how to combine these values with a time zone, handle DST and serialize them. This block supplies no time picker primitive or automatic conversion.

<ComponentExample name="time" />

```tsx
"use client";
import { useId } from "react";
import { useState } from "react";
import { DatePickerDemo } from "@/components/cadence/date-picker";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/cadence/field";
import { Input } from "@/components/cadence/input";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function DateAndTime() {
  const id = useId();
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 10, 12));
  const [time, setTime] = useState("09:30");
  return (
    <FieldGroup className="w-full max-w-xs">
      <DatePickerDemo label="Meeting day" value={date} onValueChange={setDate} calendarProps={calendar} />
      <Field>
        <FieldLabel htmlFor={id}>Meeting time</FieldLabel>
        <Input id={id} type="time" value={time} onChange={(event) => setTime(event.target.value)} />
        <FieldDescription>Time is a separate caller-owned value; no zone conversion is applied.</FieldDescription>
      </Field>
    </FieldGroup>
  );
}
```

## Controlled month and open state

Control month and onMonthChange together when navigation belongs to the application. Open December changes this specimen's month and open state; its own navigation remains usable. Close calendar demonstrates caller-owned dismissal. open/onOpenChange follow Base UI Popover semantics; defaultOpen initializes an uncontrolled popup when needed.

<ComponentExample name="controlled-month-and-open" />

```tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { DatePickerDemo } from "@/components/cadence/date-picker";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function ControlledMonthAndOpen() {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(new Date(2026, 10, 1));
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 10, 12));
  return (
    <div className="flex flex-col items-start gap-3">
      <DatePickerDemo
        label="Controlled calendar"
        open={open}
        onOpenChange={setOpen}
        value={date}
        onValueChange={setDate}
        calendarProps={{ ...calendar, month, onMonthChange: setMonth }}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setMonth(new Date(2026, 11, 1));
            setOpen(true);
          }}
        >
          Open December
        </Button>
        <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
          Close calendar
        </Button>
      </div>
      <output className="text-sm text-muted-foreground">
        {open ? "Open" : "Closed"}; displayed month: {month.getMonth() + 1}
      </output>
    </div>
  );
}
```

## Caller-owned errors

A caller-supplied error reaches the real trigger through aria-invalid and aria-describedby. Its unique description belongs to this specimen. This read-only empty value represents an error already determined by the application; no validation callback or schema is introduced.

<ComponentExample name="caller-errors" />

```tsx
"use client";
import { useId } from "react";
import { DatePickerDemo } from "@/components/cadence/date-picker";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function CallerErrors() {
  const id = useId();
  return (
    <div className="flex flex-col items-start gap-3">
      <DatePickerDemo
        label="Required appointment"
        value={undefined}
        triggerProps={{ "aria-invalid": true, "aria-describedby": id }}
        calendarProps={calendar}
      />
      <p id={id} className="text-sm text-destructive">
        Choose an appointment before submitting.
      </p>
    </div>
  );
}
```

## Custom parts and native props

Native div props, styles and React 19 refs pass to the root. triggerProps customizes the actual Button and preserves its click handler and focus ref; contentProps aligns and styles the real popup. The focus action demonstrates that ref and the count observes actual trigger activations. Custom render elements must remain focusable buttons and retain supplied props.

<ComponentExample name="custom-parts" />

```tsx
"use client";
import { useRef } from "react";
import { useState } from "react";
import { Button } from "@/components/cadence/button";
import { DatePickerDemo } from "@/components/cadence/date-picker";

const calendar = { defaultMonth: new Date(2026, 10, 1), today: new Date(2026, 10, 1) };

export function CustomParts() {
  const trigger = useRef<HTMLButtonElement>(null);
  const [presses, setPresses] = useState(0);
  return (
    <div className="flex flex-col items-start gap-3">
      <DatePickerDemo
        label="Custom appointment"
        className="rounded-md border border-dashed p-2"
        style={{ maxWidth: "100%" }}
        triggerProps={{ ref: trigger, variant: "secondary", onClick: () => setPresses((value) => value + 1) }}
        contentProps={{ align: "end", className: "border-dashed" }}
        calendarProps={calendar}
      />
      <Button variant="outline" size="sm" onClick={() => trigger.current?.focus()}>
        Focus date trigger
      </Button>
      <output className="text-sm text-muted-foreground">Trigger activations: {presses}</output>
    </div>
  );
}
```

## When to use

- Appointment dates and optional calendar selection.
- Travel ranges, with application-owned presets and constraints.
- A starting composition to edit for your application's form.

## When not to use

- An always-visible date grid: use [Calendar](/components/calendar).
- Time-only entry: use a labelled [Input](/components/input) with `type="time"`.
- Free-form language parsing: supply your application's parser and draft state.

## API

`DatePickerDemoProps` is a discriminated union; range values require `mode="range"`.
Native div props, React 19 ref/cleanup, classes and styles go to `data-slot="date-picker"`.

| Prop | Type | Default / behaviour |
| --- | --- | --- |
| `mode` | `"single" \| "range"` | `"single"` |
| `value` / `defaultValue` | `Date` or `DateRange` | initially empty; present value is controlled |
| `onValueChange` | `(value: Date \| undefined) => void`, range equivalent | observes selection/deselection |
| `label` | `string` | `"Choose date"`; accessible trigger prefix and popup title |
| `placeholder` | `string` | `"Pick a date"` |
| `disabled` | `boolean` | `false`, disables trigger |
| `open` / `defaultOpen` / `onOpenChange` | Popover props | Base UI ownership and event details |
| `calendarProps` | corresponding optional-selection Calendar props | autoFocus, selected default month; range two months |
| `triggerProps` | `ButtonProps` | outline button; caller classes/styles/callbacks last |
| `contentProps` | `PopoverContent` props | start-aligned, available-size constrained, scrollable |

Selection props (`mode`, `selected`, `onSelect`, `required`) are owned by the
composition. Use Calendar directly for required/multiple selection. Other
calendar overrides remain caller-owned, including month, locale, focus and
components. A custom render must retain a focusable button and the supplied props.

## Motion contract

Authored intensity is **medium**: Installed Button, Popover and Calendar own the trigger size and paint, the panel presence and size, and the month-grid and day paint; this block composes them and swaps the formatted label natively.

No date label animation, layout tween,
selection-keyed remount, new recipe or runtime is added. Every declared form
below belongs to the dependency that renders the physical host; the block
declares inherited ownership rather than a second writer. The trigger declares no
press action: Button creates its independent press layer only for a known plain
label, so this icon-and-label trigger renders its children directly with no
`button-feedback` host and activation stays native.

| Recipe / form                                                          | Cause                                                    | Action                                                                                                               |
| ---------------------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `geometry.resize/measured` / trigger label, panel content, month shell | Button inline size, Popover shell, Calendar month shell  | clamped measured transition                                                                                          |
| `state.color/css-transition` / trigger, panel, calendar paint          | Button state paint, Popover surface, Calendar navigation | eligible colour under each actual-owner gate                                                                         |
| `popup.anchored/one-shot` / open                                       | the mounted Popover panel                                | settled entry: the composed Calendar focuses a day inside the panel, and a focused surface is never faded or delayed |
| `data.transition/month-grid` / displayed month                         | the retained Calendar table                              | token direction travel and opacity once focus has left the grid                                                      |

One inherited boundary applies to both appearance rows. Calendar's `autoFocus` puts
a real day inside the panel and inside the month table, and the anchored presence
and the month-grid paint both refuse to animate a surface that already contains
focus, because a focused surface must be readable at the semantic target. A
keyboard-driven month change therefore paints natively, while a mouse-driven
change — which moves focus to the navigation button — travels and fades. The
gate does not assert this boundary; the figures below come from a browser run on
the production build.

Popover resolves its own `duration.fast` token clock inside the portal. A nested
provider inherits whatever its CSS does not override.
A live clock change cancels its writers immediately. Calendar
cancels its WAAPI effect on clock changes without replacing the grid or focused day.
The popup's close exit stays Popover's own installed form: this block mounts no
Button that is removed, so it declares no exit of its own.

## Keyboard and accessibility

Tab reaches the named trigger; Space/Enter opens the dialog. Calendar focuses the
selected enabled day or its initial focus target. Arrow keys move days, Home/End
move within the week, PageUp/PageDown navigate months. Escape dismisses and returns
focus to the trigger. Selecting a day keeps the popup open. Screen readers hear
the popup title, grid month, day labels and selected states. Range selection retains
DayPicker's grid model. Button names include the label and formatted selection.

## Validation and data ownership

The caller owns validation, parsing, submission, storage, fetching and time-zone
policy. Use `triggerProps` for `aria-invalid` or `aria-describedby`. No schema,
resolver, validation callback or hidden form input is added. Serialize selected
values explicitly in the application.

## Responsiveness and performance

The trigger truncates long labels within the available width. The popup is bounded
by Base UI's available width/height and scrolls; range months stack on small screens
and sit side by side on desktop. No document overflow is required. Deterministic
example dates are SSR-compatible; empty uncontrolled selection renders without
reading the clock. DayPicker's current-month fallback depends on the host clock;
pass `defaultMonth` and `today` for deterministic server/client calendars.

Use local civil dates such as new Date(year, monthIndex, day). A date-only ISO string parses as UTC and can display the previous local day. For DayPicker timeZone, construct dates for that zone (for example TZDate) so trigger and calendar share civil fields. The caller owns persistence, UTC conversion and DST policy. These examples deliberately use fixed local dates.

## Notes for AI

- Keep this a registry block with namespaced dependencies and relative imports.
- Keep value presence semantics so controlled undefined clears correctly.
- Preserve stable Calendar identities and Base UI focus/render/event semantics.
- Keep locale and civil-date/time-zone policy explicit in the caller.
- Related: [Calendar](/components/calendar), [Popover](/components/popover), [Button](/components/button).

---

Full index: https://cadence.dev/llms.txt
