# Cadence UI

Animation-first React components for [shadcn](https://ui.shadcn.com): Base UI for behaviour, Tailwind CSS v4 for styling, Motion for animation. Every component mirrors shadcn's API, ships its source, and documents a motion contract with a reduced-motion branch.

```bash
npx shadcn@latest add @cadence/button
```

> Scope and conventions: [docs/parity-plan.md](docs/parity-plan.md). Cost is measured by a
> release sweep, not by the commit gate.

The [motion design](docs/animation-system.md) gives every component the appearance, size, colour, text,
number and interaction motion its content actually has. Ownership is explicit: one writer per property,
shared recipes and tokens, and a full/reduced/none contract that is part of the component rather than an
opt-in switch.

The [individual motion catalogue](docs/motion/README.md) gives every component its own choreography.
Global style guides it; semantics, modes, ownership and accessibility remain mandatory.
[Preset assignments](docs/motion/presets.md) centralise parameters so components share a rhythm without
sharing one effect.

## Install

Register the registry once in `components.json`:

```json
{
  "registries": {
    "@cadence": "https://cadence.dev/r/{name}.json"
  }
}
```

Install the theme once, then any component:

```bash
npx shadcn@latest add @cadence/cadence-theme
npx shadcn@latest add @cadence/button
```

Files land in `components/cadence/` (`src/components/cadence/` in a `src/` project) and use relative imports, so no `tsconfig` change is needed. Wrapping the app in `CadenceProvider` is optional and gives one place to switch motion mode:

```tsx
import { CadenceProvider } from "@/components/cadence/lib/provider";

<CadenceProvider mode="full">{children}</CadenceProvider>;
```

## Components

The table records each component's shipped recipe declarations; capability ownership and choreography are
in its [motion contract](docs/motion/README.md).

| Component                             | Motion                                                              |
| ------------------------------------- | ------------------------------------------------------------------- |
| `animated-number` — quantities        | `number.roll`                                                       |
| `animated-text` — changed text        | `text.change`                                                       |
| `button` — action trigger             | [7 recipes](content/components/button.mdx#motion-contract)          |
| `badge` — status label                | [6 recipes](content/components/badge.mdx#motion-contract)           |
| `kbd` — key or shortcut hint          | [6 recipes](content/components/kbd.mdx#motion-contract)             |
| `separator` — group boundary          | [4 recipes](content/components/separator.mdx#motion-contract)       |
| `label` — control name                | [5 recipes](content/components/label.mdx#motion-contract)           |
| `input` — single-line field           | [3 recipes](content/components/input.mdx#motion-contract)           |
| `textarea` — multi-line field         | none                                                                |
| `card` — grouped surface              | [6 recipes](content/components/card.mdx#motion-contract)            |
| `toc` — document section navigation   | `layout.shared`, `scroll.navigate`                                  |
| `aspect-ratio` — reserved media box   | [4 recipes](content/components/aspect-ratio.mdx#motion-contract)    |
| `avatar` — image with fallback        | [6 recipes](content/components/avatar.mdx#motion-contract)          |
| `skeleton` — loading placeholder      | `data.transition`                                                   |
| `dialog` — modal window               | `popup.anchored`, `exit.fade`                                       |
| `alert-dialog` — confirmation         | `popup.anchored`, `exit.fade`                                       |
| `popover` — anchored panel            | `popup.anchored`, `exit.fade`                                       |
| `tooltip` — hint on hover             | `popup.anchored`, `exit.fade`                                       |
| `hover-card` — preview panel          | `popup.anchored`, `exit.fade`                                       |
| `sheet` — edge panel                  | `popup.anchored`, `exit.fade`                                       |
| `drawer` — bottom sheet               | `popup.anchored`, `exit.fade`                                       |
| `select` — single choice              | [8 recipes](content/components/select.mdx#motion-contract)          |
| `combobox` — searchable choice        | [3 recipes](content/components/combobox.mdx#motion-contract)        |
| `dropdown-menu` — actions menu        | [3 recipes](content/components/dropdown-menu.mdx#motion-contract)   |
| `context-menu` — right-click menu     | [3 recipes](content/components/context-menu.mdx#motion-contract)    |
| `menubar` — application menu          | [3 recipes](content/components/menubar.mdx#motion-contract)         |
| `command` - searchable actions        | `popup.anchored`, `exit.fade`                                       |
| `alert` — state message               | [7 recipes](content/components/alert.mdx#motion-contract)           |
| `empty` — resting state               | [7 recipes](content/components/empty.mdx#motion-contract)           |
| `item` — list row                     | [6 recipes](content/components/item.mdx#motion-contract)            |
| `field` — labelled control            | none                                                                |
| `button-group` — joined controls      | [7 recipes](content/components/button-group.mdx#motion-contract)    |
| `input-group` — framed field          | none                                                                |
| `breadcrumb` — trail                  | none                                                                |
| `pagination` — page navigation        | none                                                                |
| `spinner` — indeterminate wait        | `data.transition`                                                   |
| `checkbox` — binary choice            | `state.morph`                                                       |
| `radio-group` — exclusive choice      | `state.morph`                                                       |
| `switch` — on/off control             | `state.morph`                                                       |
| `slider` — range control              | `feedback.press`                                                    |
| `toggle` — pressed state              | [6 recipes](content/components/toggle.mdx#motion-contract)          |
| `toggle-group` — toolbar and segments | [8 recipes](content/components/toggle-group.mdx#motion-contract)    |
| `input-otp` — one-time code           | `state.morph`                                                       |
| `progress` — determinate completion   | `data.transition`                                                   |
| `code-block` — code surface           | [4 recipes](content/components/code-block.mdx#motion-contract)      |
| `chart` — data visualisation          | `data.transition`                                                   |
| `calendar` — date selection           | `data.transition`                                                   |
| `resizable` — adjustable split panels | none                                                                |
| `sidebar` — workspace navigation      | [3 recipes](content/components/sidebar.mdx#motion-contract)         |
| `data-table` — payments composition   | [4 recipes](content/components/data-table.mdx#motion-contract)      |
| `date-picker` — calendar composition  | [4 recipes](content/components/date-picker.mdx#motion-contract)     |
| `navigation-menu` — site navigation   | [3 recipes](content/components/navigation-menu.mdx#motion-contract) |

Component scope, batches and catalogue conventions are listed in
[docs/parity-plan.md](docs/parity-plan.md).

## Rules

- **Same API as shadcn.** Exports, props, and `data-slot` values match upstream; additions are allowed, renames are not.
- **UI only.** Components render invalid state from `aria-invalid`; they never validate a value, own a schema, or hold form state. See [Field](content/components/field.mdx).
- **Motion has a contract.** Assess each component's applicable capabilities, preserve semantic behaviour,
  and give every animated property one owner. Shipped recipes must match their implementation and user docs.
- **Reduced motion is a branch, not a patch.** Preserve full/reduced/none behaviour and test live mode
  changes; [the motion design](docs/animation-system.md#6-modes) defines what each mode keeps.

## Development

```bash
pnpm install
pnpm dev              # docs site at http://localhost:3000
pnpm lint             # Biome: lint + formatting + import order
pnpm format           # rewrite files with Biome
pnpm registry:build   # rebuild public/r from registry.json + content
pnpm upstream:sync    # re-pin shadcn's source and refresh upstream/manifest.json
pnpm parity:check     # compare exports and data-slot values with that pin
pnpm check            # the gate: typecheck + lint shipped source + browser smoke (~17s)
node scripts/new-item.mjs --name tooltip --batch B4  # scaffold a component
```

Run `pnpm registry:build` before `pnpm check` after touching `registry.json`, `content/`, or shipped source. Requires the Node version in `.nvmrc` and pnpm through `corepack enable`; `packageManager` pins the exact pnpm. [docs/onboarding.md](docs/onboarding.md) walks the whole setup.

Upstream source is fetched into `.cache/shadcn/` (gitignored) and summarised in the committed `upstream/manifest.json`, so `parity:check` runs offline. Re-pin deliberately with `pnpm upstream:sync --latest`, then bump every `meta.upstream.version` and rebuild.

## Documentation

- Site: `/docs/installation`, `/docs/theming`, `/docs/motion`, `/docs/motion-modes`, plus a page per component.
- Machine-readable: `/llms.txt`, `/llms-full.txt`, `/r/registry.json`, `/r/catalog.json`, `/r/<id>.md`.
- Design record: [overall design](docs/overall-design.md), [motion design](docs/animation-system.md), [individual motion contracts](docs/motion/README.md), [presets](docs/motion/presets.md), [documentation site and distribution](docs/documentation-site-and-distribution.md), [scope](docs/parity-plan.md), [ADRs](docs/adr.md).
- Contributing: [CONTRIBUTING.md](CONTRIBUTING.md), first-change walkthrough in [docs/onboarding.md](docs/onboarding.md); agent notes: [AGENTS.md](AGENTS.md).
- Work in progress: the [issue tracker](https://github.com/Linruoxin-Sy/cadence-ui/issues) holds the schedule, dependencies and acceptance for every open task.

## License

MIT. See [LICENSE](LICENSE).

### Registry distribution

Current `/r` resources revalidate with exact-byte ETags. Explicit retained content snapshots
provide immutable installs; see [Registry](content/docs/registry.mdx) for local hosting,
namespace pinning and the freeze command. Snapshot paths are content identities, not releases.
See [Accessibility](content/docs/accessibility.mdx), [AI usage](content/docs/ai.mdx) and
[Unreleased changes](content/docs/changelog.mdx) for current responsibilities and boundaries.
