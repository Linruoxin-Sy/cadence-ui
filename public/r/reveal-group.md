# Reveal Group

> Coordinates registered viewport entrances with bounded optional rhythm.

- Registry item: https://cadence.dev/r/reveal-group.json
- Install: `npx shadcn@latest add @cadence/reveal-group`
- Type: registry:ui
- Since: 0.6.0
- Motion recipes: reveal

## Installation

**Command**

```install
npx shadcn@latest add @cadence/reveal-group
```

The group installs Reveal as an explicit dependency.

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install motion clsx tailwind-merge @base-ui/react
   ```

2. Copy and paste the following code into your project.

   [Source files: reveal-group](https://cadence.dev/r/reveal-group.json)

3. Update the import paths to match your project setup.

## Usage

```tsx
import { Reveal } from "@/components/cadence/reveal";
import { RevealGroup } from "@/components/cadence/reveal-group";

export function Chapters() {
  return (
    <RevealGroup replay="repeat" stagger="cycle">
      <Reveal render={<section />}><h2>First chapter</h2><p>Native readable content.</p></Reveal>
      <Reveal render={<section />}><h2>Second chapter</h2><p>Another chapter.</p></Reveal>
    </RevealGroup>
  );
}
```

Initial server content, first-screen hydration and no-JS content are visible. Only successfully
registered offscreen targets may be enhanced. An unobservable target stays visible, with no hidden state or observer.
Default behavior is once with no stagger. Children remain one native semantic tree.

## Native composition

```tsx
import { Reveal } from "@/components/cadence/reveal";
import { Button } from "@/components/cadence/button";

export function Action() {
  return <Reveal><Button>Continue</Button></Reveal>;
}
```

The outer host owns entrance opacity/transform; the inner button owns its existing press behavior.
Keep measured geometry and layout on separate child hosts as well. A caller-owned transform,
transition, animation or editable host uses visible native fallback. Nested Reveal consumes the same containing entrance, including across nested groups. Later child
mounts after that envelope settles remain eligible; another parent entrance consumes active child entry.
The group adds no DOM and has no data-slot; each registered native target has data-slot="reveal".

## Changing the scope

Group root or policy changes immediately consume mounted entrances and cancel their current work.
Existing content is never re-hidden to apply a new policy. New keyed mounts use the new policy;
ordinary rerenders and keyed reorder preserve their mounted rhythm slots. Passing an equivalent
options object does not reset the group. Invalid/unavailable observation safely leaves content visible.
Use a state callback ref to provide a committed custom root; changing ref.current alone does not render.

## When to use

Use an explicit entrance for narrative sections or a small related group. The caller owns content,
keys, semantic state, focus and any application actions. Choose repeat only for an intentional narrative.

## When not to use

Do not hide essential first-screen information, animate native editors, wrap every catalogue component,
or place press/layout/reveal transform writers on the same host. This is decorative viewport policy,
not a disclosure, semantic open state, validation system or route transition.

## API

| Prop | Type | Default | Behavior |
| ---- | ---- | ------- | -------- |
| `children` | ReactNode | — | Explicit Reveal registrations; no wrapper DOM. |
| `replay` | once / repeat | once | Repeat rearms only after leaving its hysteresis threshold. |
| `amount` | number in [0, 1) | 0.08 | Target intersection ratio, adjusted for huge targets. |
| `insetTop` / `insetBottom` | number in [0, 1) | 0.03 / 0.08 | Fractions of root height; sum must be below 1. |
| `stagger` | none / cycle | none | Stable mounted slots, bounded 0/55/110ms cycle. |
| `root` | HTMLElement / null | null | Committed scroll root; null uses the viewport. |

No per-instance duration, easing, distance or spring props. Use shared recipe/token policy.

## Motion contract

Authored intensity is **medium**: An explicit scope coordinates registered Reveal hosts with optional bounded cycle stagger; it creates no animated wrapper.

| Phase | Properties | Recipe / tokens | Interruptible |
| ----- | ---------- | --------------- | ------------- |
| Explicit offscreen entrance | opacity, transform on registered Reveal host | `reveal/viewport` / `duration.base`, `ease.out`, 12 px rise at the owner | yes |
| Unobservable target / zero clock | Visible native endpoint, no observer, delay or hidden state | — | immediate |

The group coordinates the installed Reveal dependency; it creates no second animated part.
Restoring the clock does not revive bypassed or consumed entrances. A live restrictive edit, hidden document,
focus/hash, print or failure cancels existing native CSS handles and restores visibility. Positive
clock edits retain their finite captured entrance. Repeat leaves immediately, without exit stagger.
Appearance is explicit; native layout/foreground are inherited. There are no surface colour,
changed-text or numeric capabilities in this primitive. Child components retain their own contracts.

## Accessibility

The native tree remains available to assistive technology. Pending and entering targets reject
invisible pointer/click activation. Native focus-in and hash navigation immediately reveal the target;
repeat never hides a focused subtree. Tab, Enter, Space, editing, selection and form behavior belong
to the rendered element and its children. No aria-hidden, inert clone or extra tab stop is introduced.
Print and no-JS content stay visible. This does not make JavaScript-driven child widgets work without JS.

## Responsiveness and performance

Native layout and caller breakpoints determine size and overflow. ResizeObserver recomputes root-height
pixel insets and reachable huge-target thresholds. Matching native observers are shared. Cyclic rhythm
uses stable slots modulo three, with at most 20 active targets and 400ms aggregate outstanding delay;
overflow is visible immediately. No target queue, animation timer or per-frame layout polling.
Own-source and installed cost exclude different things; provider, dependency and page costs are
measured separately.

## Notes for AI

Install the actual primitive and its namespaced dependencies. Preserve relative sibling imports,
native props/ref/events and one writer per property. Keep content visible by default. Use a separate
host for child press/geometry and document repeat explicitly. Do not infer catalogue migration.

---

Full index: https://cadence.dev/llms.txt
