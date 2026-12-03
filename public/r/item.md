# Item

> Rows in lists of files, members, and invoices.

- Registry item: https://cadence.dev/r/item.json
- Install: `npx shadcn@latest add @cadence/item`
- Type: registry:ui
- Since: 0.2.0
- Motion recipes: data.transition, exit.fade, geometry.resize, text.change, number.roll, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/item
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: item](https://cadence.dev/r/item.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { FileTextIcon } from "lucide-react";

import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/cadence/item";

export function Files() {
  return (
    <ItemGroup aria-label="Files">
      <Item>
        <ItemMedia variant="icon">
          <FileTextIcon aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>plan.md</ItemTitle>
          <ItemDescription>Project notes.</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  );
}
```

## A whole-row link

Base UI `render` makes the row one real anchor while keeping `data-slot="item"`. Do not nest other links or buttons inside it. This guide link has a real destination.

<ComponentExample name="whole-row-link" />

```tsx
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/cadence/item";

export function WholeRowLink() {
  return (
    <ItemGroup aria-label="Guides" className="w-full max-w-lg">
      <Item render={<a href="/docs/installation" />} variant="outline">
        <ItemContent>
          <ItemTitle>Installation guide</ItemTitle>
          <ItemDescription>Set up Cadence in your project.</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  );
}
```

## Variants

`default` is transparent, `muted` fills the surface, and `outline` draws the border. All three keep the same border width and padding; compare this axis independently from size.

<ComponentExample name="variants" />

```tsx
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/cadence/item";

export function ItemVariants() {
  return (
    <ItemGroup aria-label="Row variants" className="w-full max-w-lg gap-2">
      {(["default", "muted", "outline"] as const).map((variant) => (
        <Item key={variant} variant={variant}>
          <ItemContent>
            <ItemTitle>{variant}</ItemTitle>
            <ItemDescription>The same row at default density.</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}
```

## Sizes

`default`, `sm`, and `xs` change padding and gaps, not text hierarchy. These outline rows keep their content fixed so density is directly comparable.

<ComponentExample name="sizes" />

```tsx
import { FileTextIcon } from "lucide-react";

import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/cadence/item";

export function ItemSizes() {
  return (
    <ItemGroup aria-label="Row sizes" className="w-full max-w-lg gap-2">
      {(["default", "sm", "xs"] as const).map((size) => (
        <Item key={size} size={size} variant="outline">
          <ItemMedia variant="icon">
            <FileTextIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{size}</ItemTitle>
            <ItemDescription>Project notes.</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}
```

## Media

`default` leaves media unframed; `icon` adds a compact icon tile; `image` clips an image into a 40px square. The illustration is decorative because the adjacent title identifies the row.

<ComponentExample name="media" />

```tsx
import { FileTextIcon, FolderIcon } from "lucide-react";

import { Item, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@/components/cadence/item";

export function ItemMediaStyles() {
  const cover =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23334155'/%3E%3Cpath d='M10 10h20v20H10z' fill='%23e2e8f0'/%3E%3C/svg%3E";
  return (
    <ItemGroup aria-label="Media styles" className="w-full max-w-lg">
      <Item>
        <ItemMedia>
          <FileTextIcon aria-hidden="true" className="size-5" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Unframed icon</ItemTitle>
        </ItemContent>
      </Item>
      <Item>
        <ItemMedia variant="icon">
          <FolderIcon aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Icon tile</ItemTitle>
        </ItemContent>
      </Item>
      <Item>
        <ItemMedia variant="image">
          <img src={cover} alt="" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Cover image</ItemTitle>
        </ItemContent>
      </Item>
    </ItemGroup>
  );
}
```

## Separators

`ItemSeparator` is a horizontal Separator with no vertical margins, flush between two rows. The group remains a labelled group; it does not impose list-item roles on links.

<ComponentExample name="separators" />

```tsx
import { Item, ItemContent, ItemGroup, ItemSeparator, ItemTitle } from "@/components/cadence/item";

export function ItemRules() {
  return (
    <ItemGroup aria-label="Recent files" className="w-full max-w-lg">
      <Item>
        <ItemContent>
          <ItemTitle>plan.md</ItemTitle>
        </ItemContent>
      </Item>
      <ItemSeparator />
      <Item>
        <ItemContent>
          <ItemTitle>notes.md</ItemTitle>
        </ItemContent>
      </Item>
    </ItemGroup>
  );
}
```

## Header and footer

`ItemHeader` and `ItemFooter` occupy full rows. Place them as direct children of Item so metadata spans the row above and below the main content.

<ComponentExample name="header-footer" />

```tsx
import { FileTextIcon } from "lucide-react";

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "@/components/cadence/item";

export function ItemMetadata() {
  return (
    <ItemGroup aria-label="Reports" className="w-full max-w-lg">
      <Item variant="outline">
        <ItemHeader>
          <span className="text-xs text-muted-foreground">Quarterly report</span>
          <span className="text-xs">Draft</span>
        </ItemHeader>
        <ItemMedia variant="icon">
          <FileTextIcon aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Q4 project notes</ItemTitle>
          <ItemDescription>Ready for the next review.</ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-xs text-muted-foreground">Updated 2 hours ago</span>
          <span className="text-xs">2 pages</span>
        </ItemFooter>
      </Item>
    </ItemGroup>
  );
}
```

## When to use

- A list of comparable objects where each row carries a name, a line of supporting
  text, and an action: files, members, invoices, saved searches.
- A row that must become a link as a whole, without nesting a button inside an
  anchor.
- A dense list where three sizes (`default`, `sm`, `xs`) cover a panel, a card, and a
  sidebar strip respectively.

## When not to use

- Tabular data with columns that need to line up across rows. Use `table`: an item is
  a sentence, not a grid.
- A single object on its own page. Use `card`; the item's rhythm assumes siblings.
- A selectable row inside a menu or a listbox. Those have their own roles and
  keyboard model; use the menu or `command` component.

## API

| Part              | Props                                  | Notes                                                           |
| ----------------- | -------------------------------------- | --------------------------------------------------------------- |
| `Item`            | `variant`, `size`, `render`            | `variant`: `default \| outline \| muted`; `size`: `default \| sm \| xs`. |
| `ItemGroup`       | native div props                       | `role="group"`; wraps rows and separators.                      |
| `ItemMedia`       | `variant`                              | `default \| icon \| image`, exposed as `data-variant`.          |
| `ItemContent`     | native div props                       | Grows; a second content block stops growing.                    |
| `ItemTitle`       | native div props                       | One line, medium weight.                                        |
| `ItemDescription` | native props for `p`                   | Clamped to two lines, muted.                                    |
| `ItemActions`     | native div props                       | Right-aligned controls.                                         |
| `ItemHeader`      | native div props                       | Full-width row above the content.                               |
| `ItemFooter`      | native div props                       | Full-width row below the content.                               |
| `ItemSeparator`   | `Separator` props                      | Horizontal rule with `my-0`.                                    |

`Item` writes `data-slot="item"`, `data-variant`, and `data-size`; the other parts
write their own `data-slot` (`item-media`, `item-content`, `item-title`,
`item-description`, `item-actions`, `item-header`, `item-footer`,
`item-separator`). Every animated part reads the same authored clock, and a plain
display part wraps its own `item-text` or `item-number` span.

`ItemSeparator` accepts Base state callbacks for `className` and `style`; caller classes are merged last. `Item` render props use native string classes and style objects.

## Motion contract

Authored intensity is **medium**: Item coordinates one row's presence, content-driven block size, changed display text and scoped surface paint; ItemGroup places retained rows from committed boxes while composed controls keep their own owners.

| Cause / owner                                                | Recipe / form                                                                  | Action                                              |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------- |
| Row insert / retained removal, Item                          | `data.transition/one-shot`, `exit.fade/one-shot`                               | One row opacity entrance or fade                    |
| Header/footer/content or explicit size change, Item          | `geometry.resize/measured`                                                     | Measured block height                               |
| Group inserted, ItemGroup                                    | `data.transition/one-shot`                                                     | One group envelope                                  |
| Media or action region insert/remove                         | `data.transition/one-shot`, `exit.fade/one-shot`                               | That region only                                    |
| Supplied media visual replaced, ItemMedia                    | `data.transition/one-shot`                                                     | Local opacity replacement                           |
| Plain title, description, content, header and footer strings | `text.change/changed-runs`                                                     | Changed-only opacity, no stagger                    |
| Direct numeric children in those parts                       | `number.roll/reels`                                                            | Compact place-value reels                           |
| Row/media surfaces and explicit title/description foreground | `state.color/css-transition`                                                   | Scoped colour                                       |
| ItemSeparator rule insertion/removal and colour              | `data.transition/one-shot`, `exit.fade/one-shot`, `state.color/css-transition` | One rule opacity channel and scoped rule background |

Appearance, safe block height, surface/foreground, owned strings and quantities are
default capabilities. A row owns its own committed block height; ItemGroup writes no
row geometry, so a retained sibling follows that box instead of a second writer.
An explicitly rendered rule keeps one opacity channel and one rule background; its
length follows the group's layout instead of an authored size writer. Rich children,
links, inputs and controls retain their structure and their own motion owners.

Mount an Item inside `AnimatePresence` to retain its exit; without a surviving owner,
removal is immediate. An exiting row or region is inert and aria-hidden, keeps no
duplicate action in keyboard order, and never clones its child tree to fade. Rapid
record updates keep the same row identity and retarget its height. A zero duration
settles height interpolation and reels before the next paint, and
restoring the clock does not replay a settled action.

Media replacement tracks the direct supplied visual's type, key or image `src`. Give
same-type illustrations distinct keys when replacing them. Only the current media
host fades; title and actions do not re-enter, artwork is never cloned, and late image
readiness does not restore a removed region. Native editing, focused controls,
unsupported typography/paint and competing native property writers retain immediate
presentation.

The shared readout renderer requires stable foreground paint. When a known
`state.color` foreground change happens with a copy or quantity update, that colour
controller keeps its tween and the readout exposes the latest native text/number
immediately. Surface-only background/border changes do not cancel changed-text paint.

## Accessibility

- `ItemGroup` sets `role="group"`, not `role="list"`: a row may be a container or an
  anchor via `render`, and a list would require every child to be a `listitem` —
  which would strip that anchor of its link role. Give the group a label when it is
  not already under a heading: `aria-label="Files"`.
- A row that links nowhere is a container. If the whole row is clickable, render an
  anchor with `render` rather than adding `onClick` — the anchor is focusable,
  middle-clickable, and announced as a link.
- `ItemMedia variant="icon"` is decorative in most rows; add `aria-label` to the
  icon only when it carries information the title does not.
- Keep action buttons out of the tab order of a read-only list. Put them in
  `ItemActions` and reveal them on hover **and** focus, never hover alone.

## Responsiveness and performance

Items fill available width and allow wrapping. The caller owns text overflow and action placement in
narrow containers; large collections need application pagination or virtualization.

The row measures its own committed block height only, staying bounded by the shared
collection limit and falling back to native layout when a caller dimension engine,
unresolved constraint or oversized group makes the destination unprovable. Base UI behavior requires hydration; native
HTML behavior remains browser-owned. Composed controls retain their own dependencies and motion
contracts. Server-rendered markup does not imply that every interaction works without JavaScript.
The registry enforces a 4 KiB gzip budget for this item's own shipped source; dependencies and
application bundles are measured separately.

## Notes for AI

- Reach for `Item` when the row is a sentence about one object; reach for `table`
  when the columns are the point.
- `size="sm"` and `xs` do not change type: they change padding and gaps. Use them for
  density, not hierarchy.
- Use `ItemSeparator`, not `border-b` on the row: the separator keeps the variant
  border colour independent of the divider.

---

Full index: https://cadence.dev/llms.txt
