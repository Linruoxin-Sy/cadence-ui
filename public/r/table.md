# Table

> Invoices, transaction histories, and small collections of structured records.

- Registry item: https://cadence.dev/r/table.json
- Install: `npx shadcn@latest add @cadence/table`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: enter.pop, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/table
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: table](https://cadence.dev/r/table.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/cadence/table";

export function Invoices() {
  return (
    <Table tabIndex={0} className="focus-visible:outline-2 focus-visible:outline-ring">
      <TableCaption>Recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col" className="text-right">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV-001</TableCell>
          <TableCell className="text-right">$250.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
```

## Footer totals

`TableFooter` renders a native `tfoot`. This example keeps a row header, spans the label across two columns and aligns the total with the amounts. The caller supplies both the records and the total; Table does no arithmetic.

<ComponentExample name="footer-totals" />

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/cadence/table";

const invoices = [
  { id: "INV-001", status: "Paid", method: "Credit card", amount: "$250.00" },
  { id: "INV-002", status: "Pending", method: "Bank transfer", amount: "$150.00" },
  { id: "INV-003", status: "Unpaid", method: "PayPal", amount: "$350.00" },
];

export function FooterTotalsExample() {
  return (
    <Table>
      <TableCaption>November invoice totals.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col">Status</TableHead>
          <TableHead scope="col" className="text-right">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableHead scope="row">{invoice.id}</TableHead>
            <TableCell>{invoice.status}</TableCell>
            <TableCell className="text-right tabular-nums">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row" colSpan={2}>
            Total
          </TableHead>
          <TableCell className="text-right tabular-nums">$750.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
```

## Selected rows

Selection belongs to the application. These named native checkboxes own their checked state and set `data-state="selected"` on the corresponding rows. The attribute only adds row colour: it does not turn a row into a control, add `aria-selected`, or introduce grid navigation. Space toggles the focused checkbox; the initial selection is independent of every other specimen.

<ComponentExample name="selected-rows" />

```tsx
"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/cadence/table";

const invoices = [
  { id: "INV-001", status: "Paid", method: "Credit card", amount: "$250.00" },
  { id: "INV-002", status: "Pending", method: "Bank transfer", amount: "$150.00" },
  { id: "INV-003", status: "Unpaid", method: "PayPal", amount: "$350.00" },
];

export function SelectedRowsExample() {
  const [selected, setSelected] = useState<string[]>(["INV-001"]);
  return (
    <div className="grid gap-4">
      <Table>
        <TableCaption>Choose invoices for your report.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Include</TableHead>
            <TableHead scope="col">Invoice</TableHead>
            <TableHead scope="col" className="text-right">
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id} data-state={selected.includes(invoice.id) ? "selected" : undefined}>
              <TableCell>
                <input
                  type="checkbox"
                  aria-label={`Include ${invoice.id}`}
                  checked={selected.includes(invoice.id)}
                  onChange={(event) =>
                    setSelected((current) =>
                      event.target.checked ? [...current, invoice.id] : current.filter((id) => id !== invoice.id),
                    )
                  }
                  className="size-4 accent-primary focus-visible:outline-2 focus-visible:outline-ring"
                />
              </TableCell>
              <TableHead scope="row">{invoice.id}</TableHead>
              <TableCell className="text-right tabular-nums">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p role="status">Selected invoices: {selected.length}</p>
    </div>
  );
}
```

## Density and alignment

Table has no size or density prop. Compare the default spacing with caller-supplied compact cell padding and header height. Left-aligned labels, centred counts and right-aligned amounts are fixed in both tables; `tabular-nums` helps compare numbers. These are CSS choices, not component variants.

<ComponentExample name="density-alignment" />

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/cadence/table";

export function DensityAlignmentExample() {
  return (
    <div className="grid gap-6">
      {[false, true].map((compact) => (
        <Table key={String(compact)} className={compact ? "[&_td]:p-1 [&_th]:h-8 [&_th]:px-1" : undefined}>
          <TableCaption>{compact ? "Compact spacing" : "Default spacing"} with numeric alignment.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Plan</TableHead>
              <TableHead scope="col" className="text-center">
                Seats
              </TableHead>
              <TableHead scope="col" className="text-right">
                Monthly
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableHead scope="row">Team</TableHead>
              <TableCell className="text-center tabular-nums">12</TableCell>
              <TableCell className="text-right tabular-nums">$240.00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ))}
    </div>
  );
}
```

## Row actions

Links and buttons inside cells keep their own keyboard behaviour. Tab reaches the invoice history link and then the payment action; Enter or Space activates the button. The local handler changes only this example and disables the completed action. In an application, the caller owns persistence, pending state and errors. Install `@cadence/button` alongside Table for this composition; the button inherits the surrounding motion settings.

<ComponentExample name="row-actions" />

```tsx
"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/cadence/table";
import { Button } from "@/components/cadence/button";

export function RowActionsExample() {
  const [paid, setPaid] = useState(false);
  return (
    <div className="grid gap-4">
      <Table>
        <TableCaption>Invoice actions owned by the application.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Invoice</TableHead>
            <TableHead scope="col">Status</TableHead>
            <TableHead scope="col">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead scope="row">
              <a href="/docs/changelog" className="underline underline-offset-4">
                INV-001 history
              </a>
            </TableHead>
            <TableCell>{paid ? "Paid" : "Pending"}</TableCell>
            <TableCell>
              <Button variant="outline" size="sm" disabled={paid} onClick={() => setPaid(true)}>
                Mark INV-001 paid
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <p role="status">{paid ? "INV-001 marked paid locally." : "No payment action yet."}</p>
    </div>
  );
}
```

## Horizontal overflow

The built-in container scrolls when the table needs more room. Constrain the surrounding layout with `min-w-0`; put the minimum width and a visible focus ring on Table itself. In this wide specimen, focus the named table and press horizontal arrow keys to scroll its ancestor. No columns are removed, and there is no grid arrow-key selection model. Check keyboard scrolling in your target browsers.

<ComponentExample name="horizontal-overflow" />

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/cadence/table";

export function HorizontalOverflowExample() {
  return (
    <Table
      tabIndex={0}
      className="min-w-[44rem] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
    >
      <TableCaption>Delivery records. Focus the table and use horizontal arrow keys to scroll.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col">Customer</TableHead>
          <TableHead scope="col">Delivery reference</TableHead>
          <TableHead scope="col" className="text-right">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">INV-001</TableHead>
          <TableCell>morgan@example.com</TableCell>
          <TableCell>November workspace delivery</TableCell>
          <TableCell className="text-right tabular-nums">$250.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
```

## Empty results

Keep the header relationships and place the empty message in one cell spanning every column. The caller decides that the result is empty and provides the message; Table does not fetch or filter records. `whitespace-normal` lets this message wrap at narrow widths.

<ComponentExample name="empty-results" />

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/cadence/table";

export function EmptyResultsExample() {
  return (
    <Table>
      <TableCaption>Invoices matching the application's current query.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col">Status</TableHead>
          <TableHead scope="col" className="text-right">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell colSpan={3} className="h-24 text-center whitespace-normal text-muted-foreground">
            No matching invoices. Try another query in your application.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
```

## When to use

- Invoice summaries with amounts and payment states.
- Transaction histories with a few consistent columns.
- Small record collections where column comparisons matter.

## When not to use

- For page layout: use CSS grid or flex.
- For large collections needing sorting, filtering, pagination, or virtualization:
  compose those behaviours in the application; Table only supplies markup and styles.
- For independent summaries with no column relationships: use cards or a list.

## API

All eight exports accept `React.ComponentProps` for their native element,
including `children`, `className`, `style`, event handlers, ARIA attributes and
React 19 `ref`. Classes merge last. No custom props or defaults are added.

| Export | Element |
| --- | --- |
| `Table` | `table` |
| `TableHeader` | `thead` |
| `TableBody` | `tbody` |
| `TableFooter` | `tfoot` |
| `TableRow` | `tr` |
| `TableHead` | `th` |
| `TableCell` | `td` |
| `TableCaption` | `caption` |

Each part's slot is its kebab-case name: `table`, `table-header`, `table-body`,
`table-footer`, `table-row`, `table-head`, `table-cell`, and `table-caption`.

Cell, head and caption children render exactly as given: a plain string or number
stays the caller's own native text node, and rich children, controls, editors and
formatted values are untouched. Table wraps no cell content in an internal display
element and adds no per-cell controller, so selection, copy, intrinsic sizing and
editing keep native semantics.

`Table` also creates a `div` with `data-slot="table-container"` and
`relative w-full overflow-x-auto`. Its props, classes and ref target the **table**,
not that wrapper. Size the surrounding layout to constrain the scrolling region.
`TableHead` and `TableCell` keep upstream's no-wrap and checkbox alignment styles.
Rows retain hover, `data-state="selected"` and descendant `aria-expanded` feedback.

## Motion contract

Authored intensity is **medium**: One table surface fades in once, and row/footer paint keeps a single scoped owner per host; cell content stays the caller's native readout.

Only a later-inserted whole table fades in; the first server/hydration paint stays
visible, and row insertion or removal belongs to the composition that owns the
records. One scoped colour owner sits on `TableRow` and one on `TableFooter`;
head, cell and caption keep their authored static colours so a large table gains
no per-cell clock. A caller-painted row or footer commits its colours
immediately, and focus or an invalid state inside that region settles its whole
paint. Changed cell text and quantities are the caller's own native content: Table
declares no text or number recipe, so a new value commits at once and
a virtualized cell carries no stale controller state.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| Independent late insertion of the table surface | container opacity; first SSR/hydration paint stays visible | `enter.pop/one-shot` | Yes, retargets the same host |
| Row hover/expanded/selected, footer surface, footer rule | scoped background, foreground and the footer's top rule at one owner per host | `state.color/css-transition` | Yes, latest paint wins |

Native table layout owns every column width, row height and wrap decision: Table
adds no measured size writer, no per-cell observer and no inferred sort. The
composition that owns the records declares its own layout or geometry binding
instead of asking the primitive to spring each cell.

## Accessibility

- Native table, row, header, cell and caption semantics remain intact. Provide a
  meaningful caption or an accessible name and use `scope` for header relationships.
- Static rows and cells stay out of the tab order. Links, buttons and checkboxes
  inside cells keep their native keyboard interaction; no grid arrow-key model is added.
- The wrapper scrolls horizontally on narrow screens; columns are not removed.
  If keyboard scrolling needs an explicit focus stop across your target browsers,
  pass `tabIndex={0}` to the named table with a visible focus ring, as in Usage.
  This supplies a focusable descendant of the scrolling container; arrow keys
  can scroll that ancestor without adding grid keyboard semantics.
- No layout measurement or data processing runs. Render large datasets through
  application-owned pagination or virtualization; the server markup remains native HTML.
- A zero duration commits every declared property, including colour, immediately;
  the entrance and the colour owners otherwise run at the authored timing.

## Responsiveness and performance

The table fills its container, which provides native horizontal scrolling when columns need more
width. The caller owns column sizing, wrapping and any sticky behavior. Rows are all rendered; large
datasets need application pagination or virtualization.

The surface envelope and the row/footer colour owners reuse the shared Cadence
runtime, so this item installs the provider, the surface-presence module and the
shared text module that decides whether an editable ancestor keeps the entrance
native. Table adds no measured size writer, no per-cell observer and no per-cell text
controller; each cell is the caller's own content. Interactive children and application
handlers still need their own client code, and server-rendered markup does not
imply that every interaction works without
JavaScript.

## Notes for AI

- Preserve the table hierarchy: caption, header, body and footer belong inside Table.
- Class names and refs on Table address the table; constrain its parent for overflow.
- Table does not fetch data, validate values, sort, filter, paginate or own selection.
- Do not add row entrance, reorder or resize motion here: row insertion belongs to the
  composition that owns the records. The only local envelope is the later-inserted table surface.

---

Full index: https://cadence.dev/llms.txt
