# Chart

> Responsive data charts with themed tooltips and legends.

- Registry item: https://cadence.dev/r/chart.json
- Install: `npx shadcn@latest add @cadence/chart`
- Type: registry:ui
- Since: 0.4.0
- Motion recipes: enter.pop, data.transition

## Installation

**Command**

```install
npx shadcn@latest add @cadence/chart
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install recharts@3.10.1 motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: chart](https://cadence.dev/r/chart.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Bar, BarChart, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/cadence/chart";

const config = { visits: { label: "Visits", color: "var(--primary)" } };
const data = [
  { month: "Jan", visits: 186 },
  { month: "Feb", visits: 305 },
];

export function Example() {
  return (
    <ChartContainer role="group" config={config} className="min-h-48 w-full" aria-label="Monthly visits">
      <BarChart accessibilityLayer data={data}>
        <XAxis dataKey="month" />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="visits" fill="var(--color-visits)" />
      </BarChart>
    </ChartContainer>
  );
}
```

## Bar chart

Use bars to compare categories. Each series shares labels and colours with the tooltip and legend; the data table preserves exact values without relying on colour.

<ComponentExample name="bar" />

```tsx
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/cadence/chart";

const config = {
  desktop: { label: "Desktop", color: "var(--foreground)" },
  mobile: { label: "Mobile", color: "var(--muted-foreground)" },
};
const baseline = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
];

function DataTable({ data }: { data: typeof baseline }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer">View data table</summary>
      <table className="mt-2 w-full text-left">
        <caption className="sr-only">Monthly visits</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Desktop</th>
            <th scope="col">Mobile</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.month}>
              <th scope="row">{row.month}</th>
              <td>{row.desktop}</td>
              <td>{row.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

export function BarExample() {
  const data = baseline;
  return (
    <figure className="grid w-full min-w-0 gap-3">
      <figcaption className="text-sm font-medium">Monthly visits · bar</figcaption>
      <ChartContainer role="group" config={config} className="h-64 w-full min-w-0" aria-label="Monthly visits, bar chart">
        <BarChart accessibilityLayer data={data}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent hideIcon={false} />} />
          <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} isAnimationActive />
          <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} isAnimationActive />
        </BarChart>
      </ChartContainer>
      <DataTable data={data} />
    </figure>
  );
}
```

## Line chart

A line emphasizes the trend across ordered months. The series and axis belong to Recharts; ChartContainer supplies theme and motion context.

<ComponentExample name="line" />

```tsx
import { Line, LineChart, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/cadence/chart";

const config = {
  desktop: { label: "Desktop", color: "var(--foreground)" },
  mobile: { label: "Mobile", color: "var(--muted-foreground)" },
};
const baseline = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
];

function DataTable({ data }: { data: typeof baseline }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer">View data table</summary>
      <table className="mt-2 w-full text-left">
        <caption className="sr-only">Monthly visits</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Desktop</th>
            <th scope="col">Mobile</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.month}>
              <th scope="row">{row.month}</th>
              <td>{row.desktop}</td>
              <td>{row.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

export function LineExample() {
  const data = baseline;
  return (
    <figure className="grid w-full min-w-0 gap-3">
      <figcaption className="text-sm font-medium">Monthly visits · line</figcaption>
      <ChartContainer role="group" config={config} className="h-64 w-full min-w-0" aria-label="Monthly visits, line chart">
        <LineChart accessibilityLayer data={data}>
          <XAxis dataKey="month" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Line dataKey="desktop" stroke="var(--color-desktop)" isAnimationActive />
        </LineChart>
      </ChartContainer>
      <DataTable data={data} />
    </figure>
  );
}
```

## Area chart

An area adds a filled region under a trend. Keep the fill and outline distinguishable in both themes and use the table for exact values.

<ComponentExample name="area" />

```tsx
import { Area, AreaChart, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/cadence/chart";

const config = {
  desktop: { label: "Desktop", color: "var(--foreground)" },
  mobile: { label: "Mobile", color: "var(--muted-foreground)" },
};
const baseline = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
];

function DataTable({ data }: { data: typeof baseline }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer">View data table</summary>
      <table className="mt-2 w-full text-left">
        <caption className="sr-only">Monthly visits</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Desktop</th>
            <th scope="col">Mobile</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.month}>
              <th scope="row">{row.month}</th>
              <td>{row.desktop}</td>
              <td>{row.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

export function AreaExample() {
  const data = baseline;
  return (
    <figure className="grid w-full min-w-0 gap-3">
      <figcaption className="text-sm font-medium">Monthly visits · area</figcaption>
      <ChartContainer role="group" config={config} className="h-64 w-full min-w-0" aria-label="Monthly visits, area chart">
        <AreaChart accessibilityLayer data={data}>
          <XAxis dataKey="month" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area dataKey="desktop" fill="var(--color-mobile)" stroke="var(--color-desktop)" isAnimationActive />
        </AreaChart>
      </ChartContainer>
      <DataTable data={data} />
    </figure>
  );
}
```

## Pie chart

A pie compares the Desktop contribution of each month. `nameKey="month"` gives the tooltip meaningful category names; the adjacent data table supplies exact values.

<ComponentExample name="pie" />

```tsx
import { Pie, PieChart } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/cadence/chart";

const config = {
  desktop: { label: "Desktop", color: "var(--foreground)" },
  mobile: { label: "Mobile", color: "var(--muted-foreground)" },
};
const baseline = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
];

function DataTable({ data }: { data: typeof baseline }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer">View data table</summary>
      <table className="mt-2 w-full text-left">
        <caption className="sr-only">Monthly visits</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Desktop</th>
            <th scope="col">Mobile</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.month}>
              <th scope="row">{row.month}</th>
              <td>{row.desktop}</td>
              <td>{row.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

export function PieExample() {
  const data = baseline;
  return (
    <figure className="grid w-full min-w-0 gap-3">
      <figcaption className="text-sm font-medium">Monthly visits · pie</figcaption>
      <ChartContainer role="group" config={config} className="h-64 w-full min-w-0" aria-label="Monthly visits, pie chart">
        <PieChart accessibilityLayer>
          <ChartTooltip content={<ChartTooltipContent nameKey="month" />} />
          <Pie data={data} dataKey="desktop" nameKey="month" fill="var(--color-desktop)" isAnimationActive />
        </PieChart>
      </ChartContainer>
      <DataTable data={data} />
    </figure>
  );
}
```

## Legends and theme colours

ChartStyle scopes the config colour variables to each chart. The first legend uses config icons; the second uses `hideIcon` to replace them with colour markers. Light and dark theme mappings apply independently of neighbouring examples.

<ComponentExample name="legends" />

```tsx
import { MonitorIcon, SmartphoneIcon } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/cadence/chart";

const baseline = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
];

function DataTable({ data }: { data: typeof baseline }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer">View data table</summary>
      <table className="mt-2 w-full text-left">
        <caption className="sr-only">Monthly visits</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Desktop</th>
            <th scope="col">Mobile</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.month}>
              <th scope="row">{row.month}</th>
              <td>{row.desktop}</td>
              <td>{row.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

const themeConfig = {
  desktop: { label: "Desktop", icon: MonitorIcon, theme: { light: "var(--chart-1)", dark: "var(--chart-2)" } },
  mobile: { label: "Mobile", icon: SmartphoneIcon, theme: { light: "var(--chart-3)", dark: "var(--chart-4)" } },
};
function ThemedChart({ hideLegendIcons = false }: { hideLegendIcons?: boolean }) {
  const data = baseline;
  return (
    <figure className="grid w-full min-w-0 gap-3">
      <figcaption className="text-sm font-medium">Monthly visits · bar</figcaption>
      <ChartContainer role="group" config={themeConfig} className="h-64 w-full min-w-0" aria-label="Monthly visits, bar chart">
        <BarChart accessibilityLayer data={data}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent hideIcon={hideLegendIcons} />} />
          <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} isAnimationActive animationDuration={5000} />
          <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} isAnimationActive animationBegin={5000} />
        </BarChart>
      </ChartContainer>
      <DataTable data={data} />
    </figure>
  );
}
export function Legends() {
  return (
    <div className="grid w-full min-w-0 gap-6">
      <ThemedChart />
      <ThemedChart hideLegendIcons />
    </div>
  );
}
```

## Tooltip indicators and formatting

Compare dot, line, dashed and hidden indicators directly. Each real tooltip starts at February and remains available from the chart keyboard surface. The last chart formats its heading and value rows; `hideLabel` removes the heading in the hidden-indicator example. A config icon takes precedence over a marker, and entries with `type="none"` are omitted.

<ComponentExample name="tooltips" />

```tsx
import { Bar, BarChart, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/cadence/chart";

const config = {
  desktop: { label: "Desktop", color: "var(--foreground)" },
  mobile: { label: "Mobile", color: "var(--muted-foreground)" },
};
const baseline = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
];

function DataTable({ data }: { data: typeof baseline }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer">View data table</summary>
      <table className="mt-2 w-full text-left">
        <caption className="sr-only">Monthly visits</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Desktop</th>
            <th scope="col">Mobile</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.month}>
              <th scope="row">{row.month}</th>
              <td>{row.desktop}</td>
              <td>{row.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

function TooltipExample({
  indicator = "dot",
  hidden = false,
  formatted = false,
}: {
  indicator?: "dot" | "line" | "dashed";
  hidden?: boolean;
  formatted?: boolean;
}) {
  return (
    <figure className="grid min-w-0 gap-2">
      <figcaption className="text-sm font-medium">
        {formatted ? "Formatted values" : hidden ? "Without an indicator or heading" : `${indicator} indicator`}
      </figcaption>
      <ChartContainer role="group"
        config={config}
        className="h-48 w-full min-w-0"
        aria-label={`Visits, ${formatted ? "formatted" : hidden ? "no indicator" : indicator} tooltip`}
      >
        <BarChart accessibilityLayer data={baseline}>
          <XAxis dataKey="month" />
          <ChartTooltip
            defaultIndex={1}
            active
            content={
              <ChartTooltipContent
                indicator={indicator}
                hideIndicator={hidden}
                hideLabel={hidden}
                labelFormatter={formatted ? (label) => `Month: ${label}` : undefined}
                formatter={
                  formatted
                    ? (value, name) => (
                        <span>
                          {name}: {Number(value).toLocaleString()} visits
                        </span>
                      )
                    : undefined
                }
              />
            }
          />
          <Bar dataKey="desktop" fill="var(--color-desktop)" />
        </BarChart>
      </ChartContainer>
    </figure>
  );
}

export function Tooltips() {
  return (
    <div className="grid w-full min-w-0 gap-6">
      <TooltipExample />
      <TooltipExample indicator="line" />
      <TooltipExample indicator="dashed" />
      <TooltipExample hidden />
      <TooltipExample formatted />
      <DataTable data={baseline} />
    </div>
  );
}
```

## Live data and motion ownership

Each Update action replaces only its own chart data. Recharts owns interpolation and the data model
through its own animation controller; Cadence supplies the `data.transition` clock and the
unknown-work settlement. The deliberately explicit series timing below cannot override the inherited clock.
`isAnimationActive={false}` opts a series out. An action that cannot prove its target settles geometry
immediately, including a running transition. Custom shapes, nested controllers and independent
CSS/WAAPI must honour the same policy. Tooltip position changes stay immediate; only the tooltip/legend
surface may take one short opacity entrance.

<ComponentExample name="live-data" />

```tsx
"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, XAxis } from "recharts";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/cadence/chart";
import { Button } from "@/components/cadence/button";

type ChartKind = "bar" | "line" | "area" | "pie";
const config = {
  desktop: { label: "Desktop", color: "var(--foreground)" },
  mobile: { label: "Mobile", color: "var(--muted-foreground)" },
};
const baseline = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
];

function DataTable({ data }: { data: typeof baseline }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer">View data table</summary>
      <table className="mt-2 w-full text-left">
        <caption className="sr-only">Monthly visits</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Desktop</th>
            <th scope="col">Mobile</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.month}>
              <th scope="row">{row.month}</th>
              <td>{row.desktop}</td>
              <td>{row.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

function VisitChart({
  kind = "bar",
  data = baseline,
  chartConfig = config,
  hideLegendIcons = false,
}: {
  kind?: ChartKind;
  data?: typeof baseline;
  chartConfig?: ChartConfig;
  hideLegendIcons?: boolean;
}) {
  return (
    <figure className="grid w-full min-w-0 gap-3">
      <figcaption className="text-sm font-medium">Monthly visits · {kind}</figcaption>
      <ChartContainer role="group" config={chartConfig} className="h-64 w-full min-w-0" aria-label={`Monthly visits, ${kind} chart`}>
        {kind === "bar" ? (
          <BarChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent hideIcon={hideLegendIcons} />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} isAnimationActive animationDuration={5000} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} isAnimationActive animationBegin={5000} />
          </BarChart>
        ) : kind === "line" ? (
          <LineChart accessibilityLayer data={data}>
            <XAxis dataKey="month" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dataKey="desktop" stroke="var(--color-desktop)" isAnimationActive animationDuration={5000} />
          </LineChart>
        ) : kind === "area" ? (
          <AreaChart accessibilityLayer data={data}>
            <XAxis dataKey="month" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area dataKey="desktop" fill="var(--color-mobile)" stroke="var(--color-desktop)" isAnimationActive />
          </AreaChart>
        ) : (
          <PieChart accessibilityLayer>
            <ChartTooltip content={<ChartTooltipContent nameKey="month" />} />
            <Pie data={data} dataKey="desktop" nameKey="month" fill="var(--color-desktop)" isAnimationActive />
          </PieChart>
        )}
      </ChartContainer>
      <DataTable data={data} />
    </figure>
  );
}

function UpdatingChart({ kind }: { kind: ChartKind }) {
  const [updated, setUpdated] = useState(false);
  const data = updated
    ? baseline.map((row) => ({ ...row, desktop: 350 - row.desktop, mobile: row.mobile + 40 }))
    : baseline;
  return (
    <div className="grid min-w-0 gap-3">
      <Button variant="outline" className="justify-self-start" onClick={() => setUpdated((value) => !value)}>
        Update {kind} data
      </Button>
      <output className="text-sm" aria-live="polite">
        {updated ? "Updated" : "Baseline"}
      </output>
      <VisitChart kind={kind} data={data} />
    </div>
  );
}

export function LiveData() {
  return (
    <div className="grid w-full min-w-0 gap-8">
      <UpdatingChart kind="bar" />
      <UpdatingChart kind="line" />
      <UpdatingChart kind="area" />
      <UpdatingChart kind="pie" />
    </div>
  );
}
```

## Later insertion

A chart added after the page has painted owns one short opacity entrance on its own surface. The first render, server output and hydration stay at their final paint, and a clock change while the entrance runs settles it immediately.

<ComponentExample name="later-insertion" />

```tsx
import { useState } from "react";
import { Bar, BarChart, XAxis } from "recharts";
import { Button } from "@/components/cadence/button";
import { ChartContainer } from "@/components/cadence/chart";

const config = {
  desktop: { label: "Desktop", color: "var(--foreground)" },
};
const baseline = [
  { month: "Jan", desktop: 186 },
  { month: "Feb", desktop: 305 },
  { month: "Mar", desktop: 237 },
  { month: "Apr", desktop: 73 },
];

export function LaterInsertion() {
  const [shown, setShown] = useState(false);
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Button variant="outline" className="justify-self-start" onClick={() => setShown(true)}>
        Add chart
      </Button>
      {shown ? (
        <ChartContainer role="group" config={config} className="h-64 w-full min-w-0" aria-label="Monthly desktop visits">
          <BarChart accessibilityLayer data={baseline}>
            <XAxis dataKey="month" />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} isAnimationActive />
          </BarChart>
        </ChartContainer>
      ) : (
        <p className="text-sm text-muted-foreground">No chart yet.</p>
      )}
    </div>
  );
}
```

## When to use

- Comparing categories with a bar chart.
- Showing trends with Recharts Line/Area series.
- Sharing labels, colours and formatting between series, tooltip and legend.

## When not to use

- Exact values without a visual comparison: use Table.
- A single completion value: use Progress.
- Large datasets requiring canvas/WebGL: choose a dedicated rendering engine.

## API

### `ChartContainer`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| config | ChartConfig | required | Per-series label, icon, color or light/dark theme. |
| children | ResponsiveContainer children | required | Recharts chart composition. |
| initialDimension | `{ width: number; height: number }` | 320 × 200 | Initial SSR/responsive fallback. |
| id | string | React useId | Scoped data-chart suffix; upstream does not forward id as a DOM id. |
| className / style / ref | div props | — | Applied to outer div; classes merged last. |

### `ChartTooltip` and `ChartTooltipContent`

ChartTooltip accepts Recharts Tooltip props; positional CSS animation is always disabled.
ChartTooltipContent retains upstream Recharts Tooltip, default content and div prop types.
Native div attributes, styles, events and refs apply to the content root. Engine placement and
animation metadata is not emitted as DOM attributes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| indicator | dot / line / dashed | dot | Series marker. |
| hideLabel / hideIndicator | boolean | false | Suppress heading / marker. |
| nameKey / labelKey | string | — | Resolve config keys from payload. |
| formatter / labelFormatter | Recharts callbacks | — | Custom row / heading. |
| color / labelClassName / className | string | — | Marker / heading / root styles. |
| active / payload / label | Recharts content props | — | Usually injected by Tooltip. |

### `ChartLegend`, `ChartLegendContent`, `ChartStyle`, `ChartConfig`

ChartLegend is Recharts Legend. ChartLegendContent accepts default legend content + div prop
types; consumes className, payload, nameKey, hideIcon=false, verticalAlign="bottom". Top alignment
adds bottom padding. Native div attributes, styles, events and refs apply to the content root.
Legend formatter receives the resolved label, entry and index; onClick/onMouseEnter/onMouseLeave
receive entry, index and event. Clickable entries support Tab, Enter and Space. Engine placement
and animation options belong on ChartLegend/ChartTooltip. ChartStyle accepts id
and config and emits nothing without configured colours. ChartConfig is a record of label/icon
plus either color or a complete light/dark theme map. Helpers require ChartContainer context.

## Motion contract

Authored intensity is **medium**: Recharts interpolates the plotted geometry; Cadence does not add a second data-geometry writer.

| Phase | Properties | Recipe / form | Interruptible |
| --- | --- | --- | --- |
| Later chart surface insertion | Opacity on the chart root only | `enter.pop/one-shot` | A caller interaction settles it early |
| Tooltip / legend appearing after the baseline | Opacity on the owned annotation root | `data.transition/one-shot` | Replacement settles and re-commits |
| Series data update | SVG data geometry written by Recharts | Recharts animation controller | Recharts retargets from its series state |

The initial chart and its first tooltip/legend paint present final content without an entrance. Geometry
uses duration.base / ease.outQuint at the authored timing. Annotation opacity uses the same
local tokens. An action that cannot measure its target commits the final data immediately.
Static SVG coordinate transforms are retained. This is not a DOM layout animation. A
clock change does not remount the chart.

Local tokens supply the clock and easing. Positive clock edits preserve each series' data action,
including when ordinary callbacks or custom paint props are created inline. Restoring the clock
after immediate presentation keeps the same data still; the next data revision can animate.
Supported completion callbacks use the latest committed function. Callback availability, render
functions, shapes, children and refs otherwise follow the pinned Recharts API.
Hidden/offscreen, print and forced-colours settle owned work without replaying missed updates.
Participating samples across active series share a 200-sample bound; overflow commits the
complete current data geometry immediately. Stable series keep their own action when another
series is inserted. Opted-out series and explicit nested caller controllers retain native ownership.

## Accessibility

Give the chart an accessible name, keep Recharts accessibilityLayer enabled, and provide a
text summary or data table for exact values. Tooltips are supplemental. Labels and values must
convey meaning independently of colour. Use a visible focus ring on the chart surface when needed.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Tab / Shift+Tab | Enter / leave the Recharts chart surface. |
| ArrowLeft / ArrowRight | Move the active data point and tooltip in Cartesian charts. |

Legend content is descriptive, not a toggle control. Add native buttons for series filtering.

## Responsive behavior

Give ChartContainer a nonzero height or min-height. ResponsiveContainer measures available
space through ResizeObserver; the initialDimension fallback is 320 × 200. Use fewer ticks and
short labels on narrow screens; a caption and data table remain available without pointer input.

## Performance

Recharts is an explicit dependency, loaded only on chart pages in this site. Limit plotted data
and series rather than animating thousands of marks. Cadence uses one rAF per active series,
cancels on cleanup, and completes immediately at a zero duration. No render-time DOM measurement
or wrapper entrance is added. Browser evidence covers data updates, resize and a clock change.

## Notes for AI

Keep the upstream composition: ChartContainer wraps a Recharts chart; it does not accept data.
Import series and axes from Recharts. Never erase SVG coordinate transforms to satisfy a motion
assertion. Related: Table for values, Progress for one completion value, Calendar for dates.

---

Full index: https://cadence.dev/llms.txt
