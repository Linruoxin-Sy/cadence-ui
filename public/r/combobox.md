# Combobox

> Picking from a long list you can filter by typing.

- Registry item: https://cadence.dev/r/combobox.json
- Install: `npx shadcn@latest add @cadence/combobox`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: data.transition, popup.anchored, state.color, state.morph

---

## Installation

**Command**

```install
npx shadcn@latest add @cadence/combobox
```

Combobox examples that use external actions also require `@cadence/button`.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react lucide-react motion clsx tailwind-merge class-variance-authority
   ```

2. Copy and paste the following code into your project.

   [Source files: combobox](https://cadence.dev/r/combobox.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
export function FrameworkPicker() {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput aria-label="Framework" placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
```

`items` is the catalogue. Typing filters it; selection commits a catalogue value.

## Groups and separators

Pass each group its own items so filtering can remove empty groups. Collection renders the filtered children; the separator belongs between the two catalogues, not between every row.

<ComponentExample name="groups" />

```tsx
"use client";

import * as React from "react";
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/cadence/combobox";

export function GroupedPicker() {
  const groups = [
    { value: "Frontend", items: ["React", "Vue", "Svelte"] },
    { value: "Backend", items: ["Go", "Rust", "Elixir"] },
  ];
  return (
    <Combobox items={groups}>
      <ComboboxInput className="w-56 max-w-full" aria-label="Stack" placeholder="Choose a stack" />
      <ComboboxContent>
        <ComboboxEmpty>No stack found.</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof groups)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxGroup items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            </React.Fragment>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
```

## Clear and trigger controls

The four fixed fields compare both flags independently. Clear removes a selected value; its presence hides the built-in chevron. Hiding the trigger does not disable keyboard opening or turn Enter into form submission.

<ComponentExample name="controls" />

```tsx
"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
function Options() {
  return (
    <>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}
function _Picker({
  label,
  side = "bottom",
  align = "start",
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
}) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56 max-w-full" aria-label={label} placeholder={label} />
      <ComboboxContent side={side} align={align}>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}

export function PickerControls() {
  return (
    <div className="flex flex-wrap gap-4">
      {[
        { label: "Trigger only", showTrigger: true, showClear: false },
        { label: "Clear and trigger", showTrigger: true, showClear: true },
        { label: "Clear only", showTrigger: false, showClear: true },
        { label: "Input only", showTrigger: false, showClear: false },
      ].map((props) => (
        <Combobox key={props.label} items={frameworks} defaultValue="Astro">
          <ComboboxInput
            className="w-48 max-w-full"
            aria-label={props.label}
            showTrigger={props.showTrigger}
            showClear={props.showClear}
          />
          <ComboboxContent>
            <Options />
          </ComboboxContent>
        </Combobox>
      ))}
    </div>
  );
}
```

## Multiple values

Each editor owns its selection and anchor. The first allows chip removal; the second hides remove buttons with showRemove=false. This is an affordance choice: Backspace can still remove a value. Use readOnly on the root when editing must be forbidden.

<ComponentExample name="multiple" />

```tsx
"use client";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/cadence/combobox";

function TopicEditor({ removable }: { removable: boolean }) {
  const anchor = useComboboxAnchor();
  const topics = ["Design", "Docs", "Testing", "Release"];
  return (
    <Combobox multiple items={topics} defaultValue={["Design", "Docs"]}>
      <ComboboxChips ref={anchor} className="w-64 max-w-full">
        <ComboboxValue>
          {(value: string[]) => (
            <>
              {value.map((topic) => (
                <ComboboxChip key={topic} showRemove={removable}>
                  {topic}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput
                aria-label={removable ? "Editable topics" : "Topics without remove buttons"}
                placeholder="Add topic"
              />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No topic found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
export function TopicPickers() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <TopicEditor removable />
      <TopicEditor removable={false} />
    </div>
  );
}
```

## Disabled, read-only and invalid

Disabled fields cannot be edited or opened. Read-only keeps a selected value available for focus and submission; the popup can still be opened and browsed, but choosing another row does not change that value. The caller supplies the invalid attribute and associated error; an unavailable item stays visible but cannot be selected.

<ComponentExample name="states" />

```tsx
"use client";

import * as React from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
function Options() {
  return (
    <>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}
function _Picker({
  label,
  side = "bottom",
  align = "start",
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
}) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56 max-w-full" aria-label={label} placeholder={label} />
      <ComboboxContent side={side} align={align}>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}

export function PickerStates() {
  const error = React.useId();
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Combobox items={frameworks} disabled defaultValue="Remix">
        <ComboboxInput className="w-48 max-w-full" disabled aria-label="Disabled framework" />
        <ComboboxContent>
          <Options />
        </ComboboxContent>
      </Combobox>
      <Combobox items={frameworks} readOnly defaultValue="Astro">
        <ComboboxInput className="w-48 max-w-full" aria-label="Read-only framework" />
        <ComboboxContent>
          <Options />
        </ComboboxContent>
      </Combobox>
      <div className="grid gap-2">
        <Combobox items={frameworks}>
          <ComboboxInput
            className="w-56 max-w-full"
            aria-label="Required framework"
            aria-invalid="true"
            aria-describedby={error}
            placeholder="Choose an available framework"
          />
          <ComboboxContent>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item} disabled={item === "Nuxt.js"}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <p id={error} className="text-sm text-destructive">
          Choose an available framework.
        </p>
      </div>
    </div>
  );
}
```

## Controlled values and submission

The caller owns the selected value, input query, open state and submitted result. Use the external action to set Astro, then edit independently. The native FormData entry comes from name; typing a query alone does not commit it as a selection. This example uses noValidate so validation remains with the caller.

<ComponentExample name="controlled" />

```tsx
"use client";

import * as React from "react";
import { Button } from "@/components/cadence/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
function Options() {
  return (
    <>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}
function _Picker({
  label,
  side = "bottom",
  align = "start",
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
}) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56 max-w-full" aria-label={label} placeholder={label} />
      <ComboboxContent side={side} align={align}>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}

export function ControlledPicker() {
  const [value, setValue] = React.useState<string | null>("Remix");
  const [query, setQuery] = React.useState("Remix");
  const [open, setOpen] = React.useState(false);
  const [submitted, setSubmitted] = React.useState("Not submitted");
  return (
    <form
      noValidate
      className="grid justify-items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("framework") ?? ""));
      }}
    >
      <Combobox
        items={frameworks}
        name="framework"
        value={value}
        onValueChange={setValue}
        inputValue={query}
        onInputValueChange={setQuery}
        open={open}
        onOpenChange={setOpen}
      >
        <ComboboxInput className="w-56 max-w-full" aria-label="Controlled framework" showClear />
        <ComboboxContent>
          <Options />
        </ComboboxContent>
      </Combobox>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setValue("Astro");
            setQuery("Astro");
          }}
        >
          Set Astro externally
        </Button>
        <Button type="submit">Submit selection</Button>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        Selected: {value ?? "none"}; submitted: {submitted}
      </p>
    </form>
  );
}
```

## Object values

Convert object labels and submitted values explicitly. Compare stable ids when an application recreates option objects; object identity need not be the selection identity.

<ComponentExample name="objects" />

```tsx
"use client";

import * as React from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

export function ObjectPicker() {
  const people = [
    { id: "ada", name: "Ada Lovelace" },
    { id: "grace", name: "Grace Hopper" },
    { id: "margaret", name: "Margaret Hamilton" },
  ];
  const [value, setValue] = React.useState<(typeof people)[number] | null>({ id: "ada", name: "Ada Lovelace" });
  return (
    <div className="grid gap-3">
      <Combobox
        items={people}
        value={value}
        onValueChange={setValue}
        itemToStringLabel={(person) => person.name}
        itemToStringValue={(person) => person.id}
        isItemEqualToValue={(a, b) => a.id === b.id}
      >
        <ComboboxInput className="w-64 max-w-full" aria-label="Assignee" showClear />
        <ComboboxContent>
          <ComboboxEmpty>No person found.</ComboboxEmpty>
          <ComboboxList>
            {(person: (typeof people)[number]) => (
              <ComboboxItem key={person.id} value={person}>
                {person.name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <p role="status" className="text-sm text-muted-foreground">
        Assignee id: {value?.id ?? "none"}
      </p>
    </div>
  );
}
```

## Caller-owned results

The caller filters this local catalogue asynchronously and passes filter=null to avoid a second client filter. The microtask stands in for an application search function, not a network request. Replace it with your own service; keep cancellation, pending/error feedback and result ordering in the caller. Cleanup rejects stale completions; an empty result and a pending request are different states.

<ComponentExample name="results" />

```tsx
"use client";

import * as React from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

export function ResultPicker() {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<string[]>(["London", "Paris", "Tokyo"]);
  const [pending, setPending] = React.useState(false);
  React.useEffect(() => {
    let active = true;
    setPending(true);
    Promise.resolve(
      ["London", "Paris", "Tokyo"].filter((city) => city.toLowerCase().includes(query.toLowerCase())),
    ).then((next) => {
      if (active) {
        setResults(next);
        setPending(false);
      }
    });
    return () => {
      active = false;
    };
  }, [query]);
  return (
    <div className="grid gap-2">
      <Combobox items={results} filter={null} onInputValueChange={setQuery}>
        <ComboboxInput className="w-56 max-w-full" aria-label="City" placeholder="Search a city" />
        <ComboboxContent>
          {pending ? (
            <p role="status" className="p-2 text-sm">
              Searching cities…
            </p>
          ) : (
            <ComboboxEmpty>No city found.</ComboboxEmpty>
          )}
          <ComboboxList>
            {(city: string) => (
              <ComboboxItem key={city} value={city}>
                {city}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <p role="status" className="text-sm text-muted-foreground">
        {pending ? "Searching" : `${results.length} cities returned`}
      </p>
    </div>
  );
}
```

## Highlight and loop boundaries

Compare the default manual highlight and wrapping navigation with autoHighlight and loopFocus=false. Filtering updates rows immediately; autoHighlight chooses a highlighted suggestion, while Enter commits it. Moving the highlight alone does not change the selected value.

<ComponentExample name="highlight" />

```tsx
"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
function Options() {
  return (
    <>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}
function _Picker({
  label,
  side = "bottom",
  align = "start",
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
}) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56 max-w-full" aria-label={label} placeholder={label} />
      <ComboboxContent side={side} align={align}>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}

export function HighlightPickers() {
  return (
    <div className="flex flex-wrap gap-4">
      {[false, true].map((automatic) => (
        <Combobox key={String(automatic)} items={frameworks} autoHighlight={automatic} loopFocus={!automatic}>
          <ComboboxInput
            className="w-56 max-w-full"
            aria-label={automatic ? "Automatic bounded highlight" : "Manual looping highlight"}
            placeholder={automatic ? "Automatic, bounded" : "Manual, looping"}
          />
          <ComboboxContent>
            <Options />
          </ComboboxContent>
        </Combobox>
      ))}
    </div>
  );
}
```

## Physical sides

These fixed fields request top, bottom, left and right independently. Base UI can flip or shift a popup to keep it inside the viewport; a requested side is not a guarantee on narrow screens.

<ComponentExample name="sides" />

```tsx
"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
function Options() {
  return (
    <>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}
function Picker({
  label,
  side = "bottom",
  align = "start",
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
}) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56 max-w-full" aria-label={label} placeholder={label} />
      <ComboboxContent side={side} align={align}>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}

export function PickerSides() {
  return (
    <div className="flex flex-wrap gap-4">
      {(["top", "bottom", "left", "right"] as const).map((side) => (
        <Picker key={side} label={`Side ${side}`} side={side} />
      ))}
    </div>
  );
}
```

## Alignment

Start, center and end align the popup against the field. The single-value popup is anchored to the native input, with a minimum width 28px larger than that input (not the surrounding input-group frame). This makes the three alignments visible. Chips use the container width instead.

<ComponentExample name="alignments" />

```tsx
"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
function Options() {
  return (
    <>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}
function Picker({
  label,
  side = "bottom",
  align = "start",
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
}) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56 max-w-full" aria-label={label} placeholder={label} />
      <ComboboxContent side={side} align={align}>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}

export function PickerAlignments() {
  return (
    <div className="flex flex-wrap gap-4">
      {(["start", "center", "end"] as const).map((align) => (
        <Picker key={align} label={`Align ${align}`} align={align} />
      ))}
    </div>
  );
}
```

## Logical sides

Logical inline-start and inline-end follow the reading direction. This fixed RTL scope supplies both Base UI direction and the DOM dir attribute; the rest of the page stays independent.

<ComponentExample name="logical-sides" />

```tsx
"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
function Options() {
  return (
    <>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}
function Picker({
  label,
  side = "bottom",
  align = "start",
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
}) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56 max-w-full" aria-label={label} placeholder={label} />
      <ComboboxContent side={side} align={align}>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}

export function LogicalPickers() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-wrap gap-4">
        {(["inline-start", "inline-end"] as const).map((side) => (
          <Picker key={side} label={`RTL ${side}`} side={side} />
        ))}
      </div>
    </DirectionProvider>
  );
}
```

## Modal and non-modal fields

The default modal=false permits outside pointer interaction. modal=true limits outside interaction while open and locks desktop document scrolling. Both use the same typeable input and native Tab dismissal; modal does not turn a combobox into a dialog.

<ComponentExample name="modality" />

```tsx
"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
function Options() {
  return (
    <>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}
function _Picker({
  label,
  side = "bottom",
  align = "start",
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
}) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56 max-w-full" aria-label={label} placeholder={label} />
      <ComboboxContent side={side} align={align}>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}

export function PickerModality() {
  return (
    <div className="flex flex-wrap gap-4">
      {[false, true].map((modal) => (
        <Combobox key={String(modal)} items={frameworks} modal={modal}>
          <ComboboxInput
            className="w-56 max-w-full"
            aria-label={modal ? "Modal framework" : "Non-modal framework"}
            placeholder={modal ? "Modal" : "Non-modal"}
          />
          <ComboboxContent>
            <Options />
          </ComboboxContent>
        </Combobox>
      ))}
    </div>
  );
}
```

## Separate trigger

A separate named ComboboxTrigger can open the same input. Hide the built-in chevron to avoid duplicating it. This is still a typeable field; the button does not replace the input or its accessible name.

<ComponentExample name="custom-trigger" />

```tsx
"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/cadence/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
function Options() {
  return (
    <>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
}
function _Picker({
  label,
  side = "bottom",
  align = "start",
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
}) {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56 max-w-full" aria-label={label} placeholder={label} />
      <ComboboxContent side={side} align={align}>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}

export function SeparateTrigger() {
  return (
    <Combobox items={frameworks}>
      <div className="flex items-center gap-2">
        <ComboboxInput
          className="w-48 max-w-full"
          aria-label="Separate-trigger framework"
          showTrigger={false}
          placeholder="Choose a framework"
        />
        <ComboboxTrigger aria-label="Browse frameworks" />
      </div>
      <ComboboxContent>
        <Options />
      </ComboboxContent>
    </Combobox>
  );
}
```

## When to use

- Choosing one value from a list too long to scan: countries, assignees, repositories.
- A search field that filters a catalogue while keeping typed queries separate from committed values.
- Several values from the same catalogue, where each choice should stay visible as a chip.
- A picker whose options arrive from a search endpoint rather than from a constant.

## When not to use

- Fewer than about eight fixed options. Use `select`; a popup that has to be opened to show three items is
  slower than three radios.
- Commands rather than values — navigation, actions, "go to file". Use `command`.
- Free text with no catalogue behind it. Use `input`.
- A control that must not accept typing, such as a language picker in a settings form. Use `select`.

## API

| Part | Props | Notes |
| --- | --- | --- |
| `Combobox` | `items`, `value`, `defaultValue`, `onValueChange`, `multiple`, `disabled`, `name`, `required`, `onInputValueChange`, `itemToStringLabel` | Base UI root. `items` drives what the popup filters and what the render callbacks receive. |
| `ComboboxInput` | `showTrigger` (`true`), `showClear` (`false`), `disabled`, native input props | The field: a bare input inside an input-group frame, with the chevron and the optional clear button. |
| `ComboboxTrigger` | native button props | The chevron on its own, for a field built by hand. |
| `ComboboxValue` | render callback or children | The selected label; in the chips layout it renders the chips. |
| `ComboboxContent` | `side` (`"bottom"`), `sideOffset` (`6`), `align` (`"start"`), `alignOffset` (`0`), `anchor` | Portals, positions, and sizes to `--anchor-width`. |
| `ComboboxList` | children or render function `(item, index) => ReactNode` | Scrolls, and takes the height the popup has left. |
| `ComboboxItem` | `value`, `disabled` | Renders the label and the tick. |
| `ComboboxGroup` / `ComboboxLabel` | `items` on the group | Structural; the group's `items` let filtering drop it whole. |
| `ComboboxEmpty` | children | Shown when the filter matches nothing. |
| `ComboboxSeparator` | separator props | A hairline between unrelated groups. |
| `ComboboxChips` / `ComboboxChip` / `ComboboxChipsInput` | `showRemove` (`true`) on the chip | The multi-value layout. |
| `ComboboxCollection` | collection props | Escape hatch for virtualised lists. |
| `useComboboxAnchor` | – | A ref to anchor the popup to the chips frame. |

`ComboboxClear` is internal on purpose: it belongs to `ComboboxInput`'s layout, and a component that owns
an undo affordance should not also hand out half of one.

## Motion contract

Authored intensity is **medium**: The popup owns one anchored envelope and one scoped surface paint, each chip, standalone trigger and chips frame keeps its own insertion and paint, and the item tick morphs on a retained host without moving rows.

| Phase | Animated properties | Token | Interruptible |
| --- | --- | --- | --- |
| open | popup `opacity` 0→1 with the anchored `scale.in` pose | `popup.anchored/one-shot` | yes: the current entrance retargets from the displayed opacity |
| close | popup `opacity` 1→0 with the anchored ending pose | `popup.anchored/one-shot` | yes: Base UI completes its own native unmount after the ending |
| insert | later chips frame, chip or standalone trigger `opacity` 0→1 | `data.transition/one-shot` | yes: a presenting parent keeps the control's native paint |
| select | retained tick `opacity` 0→1 and `scale.in`→1 | `state.morph/one-shot` | yes: the spring retargets from the current value |
| paint | scoped `background-color`, `color`, border colours, `box-shadow` and the separator rule | `state.color/css-transition` | yes: focus/focus-within, invalid state or an unknown palette settles at once |

The popup entrance grows from `--transform-origin`, which Base UI writes from the positioner, so the panel
opens from the field rather than from its own centre. Base UI still owns the open/close decision, the
portal, positioning, dismissal and the native unmount; Cadence only writes the short entrance and the
anchored ending on the surface it is given. The list itself never animates: a filter runs on every
keystroke, and a row that is still travelling when the next character arrives is a list the reader has to
chase.

Every animated part reads the same authored clock: the popup entrance, insertion
envelopes, colour and tick run their declared recipes at that timing. An action
that cannot prove its target paints the semantic state first; Base UI's native
close path still completes. A retained surface renders its final state rather
than replaying an entrance. Each portal resolves its own subtree's tokens, and a
nested provider inherits whatever its CSS does not override. Ordinary examples
share the document clock on the same component tree.

The composed Input Group frame and Button keep their own migrated owners inside this composition: the frame
owns its border, background and shadow, the composed button owns its surface and foreground, and the native
editor keeps Base UI's paint and editing. Combobox installs no second writer on those nodes. A caller
palette that cannot be proven readable settles its whole colour family immediately. Base UI
`className(state)` and `style(state)` callbacks are evaluated before merging; caller utilities and styles
win. Native `render`, events and ref cleanup remain owned by the primitive. Base UI 1.9's typeable focus
manager hides background nodes from assistive technology while leaving their tab stops enabled. Cadence adds
native temporary negative tab indices only to newly hidden focus stops, preserving outside pointer
activation; Tab releases them before normal focus navigation and Base UI's blur dismissal. Existing
hidden/inert nodes and parent dialogs keep their owners; cleanup preserves caller tabindex changes.
`ComboboxInput` string classes style the field frame and the native editor.

## Keyboard interactions

- `ArrowDown` or `Alt+ArrowDown` opens the popup; with it open, `ArrowDown`/`ArrowUp` move the highlight.
- Typing filters the list. `autoHighlight` (default `false`) optionally highlights the first match.
- `Enter` selects the highlighted item and closes the popup.
- With the popup open, `Escape` dismisses it. With it already closed, `Escape` clears the query and selected values.
- `Tab` closes the popup and moves focus to the next control.
- `Backspace` in the chips layout deletes the last chip when the input is empty.

## Accessibility

- Base UI renders the input as a `combobox` with `aria-expanded`, `aria-controls`, and
  `aria-activedescendant`, and the list as a `listbox` whose rows are `option`s.
- Name the field: `aria-label` on `ComboboxInput`, or a `Field`/`Label` pair around it. The placeholder is
  not a name.
- The selected row keeps `aria-selected="true"`; the tick is a visual duplicate, never the only signal.
- The empty state is a sibling of the list inside the popup; it is readable feedback, not a selectable option.
- Nothing is conveyed by the panel's scale: the list is there, the tick is at full
  size, and `aria-selected` carries the state.

## Validation and data ownership

The caller owns selection values, validation, error text, submission and any remote
loading/filtering. Render supplied aria-invalid/data-invalid and associate described
errors; this component does not validate or install a form-state library.

## Responsive behavior

The single-value popup anchors to the native input, not the input-group frame, and has a minimum width
`--spacing(7)` larger than that input. Its maximum width follows available space, but the minimum can
override it in narrow inline-side placements and let the popup extend outside the viewport. Prefer
top/bottom placement there, or explicitly reduce the content's minimum width and check the result. It flips above the field near the viewport edge, and the list — not the
popup — scrolls inside `--available-height`. In the chips layout the frame wraps to a second line instead
of scrolling horizontally, and the popup widens to the chips container.

## Performance

- One anchored WAAPI entrance and one anchored ending per popup; one local entrance per later-inserted chip,
  trigger or chips frame. There is no animation loop and no layout read in the component.
- Each mounted row keeps its retained indicator and uses the shared indicator spring. Filtering replaces
  rendered rows immediately instead of animating the list layout.
- The popup width and height remain Base UI's anchor/available-space owners; Combobox writes no independent
  box, so no measurement transaction competes with the positioner.
- The filter is synchronous over whatever `items` holds; a remote list is a debounce in the caller, not a
  behaviour of this component.

## Notes for AI

- Always pass `items` to `Combobox`; it drives filtering and is what the `ComboboxList` render callback
  receives. Without it the list renders nothing.
- Use `value`/`onValueChange` for a controlled picker, `defaultValue` otherwise — same contract as `select`.
- `multiple` requires the chips layout; do not pair `multiple` with a plain `ComboboxInput`.
- Do not add a "loading" prop: async feedback is the caller's state, and `ComboboxEmpty` is for an empty
  result, not for a pending one.
- For invalid state pass `aria-invalid` on `ComboboxInput`; the frame styles the border and the ring from
  the attribute.

---

Full index: https://cadence.dev/llms.txt
