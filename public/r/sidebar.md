# Sidebar

> Workspace navigation for dashboards and application shells.

- Registry item: https://cadence.dev/r/sidebar.json
- Install: `npx shadcn@latest add @cadence/sidebar`
- Type: registry:ui
- Since: 0.5.0
- Motion recipes: layout.move, geometry.resize, data.transition, state.color, exit.fade, text.change, number.roll

## Installation

**Command**

```install
npx shadcn@latest add @cadence/sidebar
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react motion class-variance-authority lucide-react clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: sidebar](https://cadence.dev/r/sidebar.json)

3. Update the import paths to match your project setup.

## Usage

A minimal embedded application shell with real search and links. At the application root, use the default main semantics of SidebarInset. For an embedded shell, use Cadence's additive `render` prop to render a uniquely named section. The default element remains main.

```tsx
"use client";

import { Home, Inbox, Settings } from "lucide-react";
import { type CSSProperties, type ReactNode, useId, useState } from "react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function Navigation({ label }: { label: string }) {
  const target = useId();
  const [query, setQuery] = useState("");
  return (
    <>
      <SidebarHeader>
        <strong className="truncate text-sm group-data-[collapsible=icon]:hidden">Acme workspace</strong>
        <SidebarInput
          className="group-data-[collapsible=icon]:hidden" aria-label={`Search ${label}`}
          placeholder="Search workspace"
          value={query}
          onValueChange={setQuery}
        />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label={label}>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {(
                  [
                    [Home, "Overview"],
                    [Inbox, "Inbox"],
                    [Settings, "Settings"],
                  ] as const
                )
                  .filter(([, text]) => text.toLowerCase().includes(query.toLowerCase()))
                  .map(([Icon, text]) => (
                    <SidebarMenuItem key={text}>
                      <SidebarMenuButton
                        render={<a href={`#${target}`} aria-current={text === "Overview" ? "page" : undefined} />}
                        isActive={text === "Overview"}
                        tooltip={text}
                      >
                        <Icon aria-hidden="true" />
                        <span>{text}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
            <p id={target} className="sr-only">
              Workspace navigation destination
            </p>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <span className="truncate text-xs group-data-[collapsible=icon]:hidden">Acme team</span>
      </SidebarFooter>
      <SidebarRail />
    </>
  );
}

function Workspace({
  label,
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  defaultOpen = true,
}: {
  label: string;
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  defaultOpen?: boolean;
}) {
  return (
    <Frame label={label} side={side} defaultOpen={defaultOpen}>
      <Sidebar side={side} variant={variant} collapsible={collapsible} className="md:absolute md:h-full">
        <Navigation label={label} />
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <Workspace label="Workspace navigation" />;
}
```

## Icon navigation

The fixed icon rail starts collapsed on desktop. Keep icon and text in each button; the text still names the link, and the string tooltip appears on focus or hover. Rail and container widths share one size owner. Supported plain labels wait for actual expansion completion before fading in; unsupported label layouts expand immediately. Search remains a real filter when expanded; the compact rail hides its header text, search and footer text.

<ComponentExample name="icon-navigation" />

```tsx
"use client";

import { Home, Inbox, Settings } from "lucide-react";
import { type CSSProperties, type ReactNode, useId, useState } from "react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function Navigation({ label }: { label: string }) {
  const target = useId();
  const [query, setQuery] = useState("");
  return (
    <>
      <SidebarHeader>
        <strong className="truncate text-sm group-data-[collapsible=icon]:hidden">Acme workspace</strong>
        <SidebarInput
          className="group-data-[collapsible=icon]:hidden" aria-label={`Search ${label}`}
          placeholder="Search workspace"
          value={query}
          onValueChange={setQuery}
        />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label={label}>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {(
                  [
                    [Home, "Overview"],
                    [Inbox, "Inbox"],
                    [Settings, "Settings"],
                  ] as const
                )
                  .filter(([, text]) => text.toLowerCase().includes(query.toLowerCase()))
                  .map(([Icon, text]) => (
                    <SidebarMenuItem key={text}>
                      <SidebarMenuButton
                        render={<a href={`#${target}`} aria-current={text === "Overview" ? "page" : undefined} />}
                        isActive={text === "Overview"}
                        tooltip={text}
                      >
                        <Icon aria-hidden="true" />
                        <span>{text}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
            <p id={target} className="sr-only">
              Workspace navigation destination
            </p>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <span className="truncate text-xs group-data-[collapsible=icon]:hidden">Acme team</span>
      </SidebarFooter>
      <SidebarRail />
    </>
  );
}

function Workspace({
  label,
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  defaultOpen = true,
}: {
  label: string;
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  defaultOpen?: boolean;
}) {
  return (
    <Frame label={label} side={side} defaultOpen={defaultOpen}>
      <Sidebar side={side} variant={variant} collapsible={collapsible} className="md:absolute md:h-full">
        <Navigation label={label} />
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <Workspace label="Icon navigation" collapsible="icon" defaultOpen={false} />;
}
```

## Controlled navigation

The caller owns desktop open and observes every requested change. Only this behavior example adds external controls. useSidebar exposes state, open, setOpen, openMobile, setOpenMobile, isMobile and toggleSidebar. Desktop open does not control the mobile Sheet; opening mobile while on desktop only records that separate state. The setter writes sidebar_state for seven days at path / but never reads it. Read a cookie on the server and supply defaultOpen to restore an uncontrolled shell.

<ComponentExample name="controlled-navigation" />

```tsx
"use client";

import { Home, Inbox, Settings } from "lucide-react";
import { type CSSProperties, type ReactNode, useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger, useSidebar } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function Navigation({ label }: { label: string }) {
  const target = useId();
  const [query, setQuery] = useState("");
  return (
    <>
      <SidebarHeader>
        <strong className="truncate text-sm group-data-[collapsible=icon]:hidden">Acme workspace</strong>
        <SidebarInput
          className="group-data-[collapsible=icon]:hidden" aria-label={`Search ${label}`}
          placeholder="Search workspace"
          value={query}
          onValueChange={setQuery}
        />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label={label}>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {(
                  [
                    [Home, "Overview"],
                    [Inbox, "Inbox"],
                    [Settings, "Settings"],
                  ] as const
                )
                  .filter(([, text]) => text.toLowerCase().includes(query.toLowerCase()))
                  .map(([Icon, text]) => (
                    <SidebarMenuItem key={text}>
                      <SidebarMenuButton
                        render={<a href={`#${target}`} aria-current={text === "Overview" ? "page" : undefined} />}
                        isActive={text === "Overview"}
                        tooltip={text}
                      >
                        <Icon aria-hidden="true" />
                        <span>{text}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
            <p id={target} className="sr-only">
              Workspace navigation destination
            </p>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <span className="truncate text-xs group-data-[collapsible=icon]:hidden">Acme team</span>
      </SidebarFooter>
      <SidebarRail />
    </>
  );
}

function Workspace({
  label,
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  defaultOpen = true,
}: {
  label: string;
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  defaultOpen?: boolean;
}) {
  return (
    <Frame label={label} side={side} defaultOpen={defaultOpen}>
      <Sidebar side={side} variant={variant} collapsible={collapsible} className="md:absolute md:h-full">
        <Navigation label={label} />
      </Sidebar>
    </Frame>
  );
}

function HookControls() {
  const { state, openMobile, isMobile, setOpen, setOpenMobile, toggleSidebar } = useSidebar();
  return (
    <div className="flex flex-col items-start gap-2 text-xs">
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        Expand desktop
      </Button>
      <Button size="sm" variant="outline" onClick={() => setOpen(false)}>
        Collapse desktop
      </Button>
      <Button size="sm" variant="outline" onClick={toggleSidebar}>
        Toggle navigation
      </Button>
      <Button size="sm" variant="outline" onClick={() => setOpenMobile(true)}>
        Open mobile
      </Button>
      <Button size="sm" variant="outline" onClick={() => setOpenMobile(false)}>
        Close mobile
      </Button>
      <output data-sidebar-state>
        {state} / {openMobile ? "mobile open" : "mobile closed"} / {isMobile ? "mobile" : "desktop"}
      </output>
    </div>
  );
}

function ControlledNavigation() {
  const [open, setOpen] = useState(true);
  const [changes, setChanges] = useState(0);
  return (
    <Frame
      label="Controlled navigation"
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setChanges((n) => n + 1);
      }}
      content={
        <>
          <HookControls />
          <output aria-label="Desktop changes">Desktop changes: {changes}</output>
        </>
      }
    >
      <Sidebar className="md:absolute md:h-full">
        <Navigation label="Controlled navigation" />
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <ControlledNavigation />;
}
```

## Variants

These fixed shells compare sidebar, floating and inset separately. Floating adds a padded rounded panel; inset styles its sibling SidebarInset. In this embedded documentation each inset uses `render={<section />}` with a unique accessible name because the page already has a main; use its default main landmark at your application root. The containing transform and absolute panel keep each desktop specimen inside its own card. The local 12rem desktop width is an embedding choice, not a library default.

<ComponentExample name="variants" />

```tsx
"use client";

import { Home, Inbox, Settings } from "lucide-react";
import { type CSSProperties, type ReactNode, useId, useState } from "react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function Navigation({ label }: { label: string }) {
  const target = useId();
  const [query, setQuery] = useState("");
  return (
    <>
      <SidebarHeader>
        <strong className="truncate text-sm group-data-[collapsible=icon]:hidden">Acme workspace</strong>
        <SidebarInput
          className="group-data-[collapsible=icon]:hidden" aria-label={`Search ${label}`}
          placeholder="Search workspace"
          value={query}
          onValueChange={setQuery}
        />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label={label}>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {(
                  [
                    [Home, "Overview"],
                    [Inbox, "Inbox"],
                    [Settings, "Settings"],
                  ] as const
                )
                  .filter(([, text]) => text.toLowerCase().includes(query.toLowerCase()))
                  .map(([Icon, text]) => (
                    <SidebarMenuItem key={text}>
                      <SidebarMenuButton
                        render={<a href={`#${target}`} aria-current={text === "Overview" ? "page" : undefined} />}
                        isActive={text === "Overview"}
                        tooltip={text}
                      >
                        <Icon aria-hidden="true" />
                        <span>{text}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
            <p id={target} className="sr-only">
              Workspace navigation destination
            </p>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <span className="truncate text-xs group-data-[collapsible=icon]:hidden">Acme team</span>
      </SidebarFooter>
      <SidebarRail />
    </>
  );
}

function Workspace({
  label,
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  defaultOpen = true,
}: {
  label: string;
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  defaultOpen?: boolean;
}) {
  return (
    <Frame label={label} side={side} defaultOpen={defaultOpen}>
      <Sidebar side={side} variant={variant} collapsible={collapsible} className="md:absolute md:h-full">
        <Navigation label={label} />
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <div className="grid gap-5">{(["sidebar", "floating", "inset"] as const).map(variant => <Workspace key={variant} label={`${variant} navigation`} variant={variant} />)}</div>;
}
```

## Right side

side="right" chooses the physical desktop and mobile edge. Reverse the provider row so its gap and application content match that edge. This fixed example does not change the document reading direction.

<ComponentExample name="right-side" />

```tsx
"use client";

import { Home, Inbox, Settings } from "lucide-react";
import { type CSSProperties, type ReactNode, useId, useState } from "react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function Navigation({ label }: { label: string }) {
  const target = useId();
  const [query, setQuery] = useState("");
  return (
    <>
      <SidebarHeader>
        <strong className="truncate text-sm group-data-[collapsible=icon]:hidden">Acme workspace</strong>
        <SidebarInput
          className="group-data-[collapsible=icon]:hidden" aria-label={`Search ${label}`}
          placeholder="Search workspace"
          value={query}
          onValueChange={setQuery}
        />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label={label}>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {(
                  [
                    [Home, "Overview"],
                    [Inbox, "Inbox"],
                    [Settings, "Settings"],
                  ] as const
                )
                  .filter(([, text]) => text.toLowerCase().includes(query.toLowerCase()))
                  .map(([Icon, text]) => (
                    <SidebarMenuItem key={text}>
                      <SidebarMenuButton
                        render={<a href={`#${target}`} aria-current={text === "Overview" ? "page" : undefined} />}
                        isActive={text === "Overview"}
                        tooltip={text}
                      >
                        <Icon aria-hidden="true" />
                        <span>{text}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
            <p id={target} className="sr-only">
              Workspace navigation destination
            </p>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <span className="truncate text-xs group-data-[collapsible=icon]:hidden">Acme team</span>
      </SidebarFooter>
      <SidebarRail />
    </>
  );
}

function Workspace({
  label,
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  defaultOpen = true,
}: {
  label: string;
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  defaultOpen?: boolean;
}) {
  return (
    <Frame label={label} side={side} defaultOpen={defaultOpen}>
      <Sidebar side={side} variant={variant} collapsible={collapsible} className="md:absolute md:h-full">
        <Navigation label={label} />
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <Workspace label="Right navigation" side="right" />;
}
```

## Collapse modes

The three shells start with desktop defaultOpen=false. Offcanvas removes its gap and makes hidden navigation inert; icon retains a compact rail; none stays static and visible on every viewport. A none sidebar still receives provider state, but its trigger cannot visually hide it. On small screens offcanvas and icon both become a Sheet; none remains in the document.

<ComponentExample name="collapse-modes" />

```tsx
"use client";

import { Home, Inbox, Settings } from "lucide-react";
import { type CSSProperties, type ReactNode, useId, useState } from "react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function Navigation({ label }: { label: string }) {
  const target = useId();
  const [query, setQuery] = useState("");
  return (
    <>
      <SidebarHeader>
        <strong className="truncate text-sm group-data-[collapsible=icon]:hidden">Acme workspace</strong>
        <SidebarInput
          className="group-data-[collapsible=icon]:hidden" aria-label={`Search ${label}`}
          placeholder="Search workspace"
          value={query}
          onValueChange={setQuery}
        />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label={label}>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {(
                  [
                    [Home, "Overview"],
                    [Inbox, "Inbox"],
                    [Settings, "Settings"],
                  ] as const
                )
                  .filter(([, text]) => text.toLowerCase().includes(query.toLowerCase()))
                  .map(([Icon, text]) => (
                    <SidebarMenuItem key={text}>
                      <SidebarMenuButton
                        render={<a href={`#${target}`} aria-current={text === "Overview" ? "page" : undefined} />}
                        isActive={text === "Overview"}
                        tooltip={text}
                      >
                        <Icon aria-hidden="true" />
                        <span>{text}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
            <p id={target} className="sr-only">
              Workspace navigation destination
            </p>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <span className="truncate text-xs group-data-[collapsible=icon]:hidden">Acme team</span>
      </SidebarFooter>
      <SidebarRail />
    </>
  );
}

function Workspace({
  label,
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  defaultOpen = true,
}: {
  label: string;
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  defaultOpen?: boolean;
}) {
  return (
    <Frame label={label} side={side} defaultOpen={defaultOpen}>
      <Sidebar side={side} variant={variant} collapsible={collapsible} className="md:absolute md:h-full">
        <Navigation label={label} />
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <div className="grid gap-5">{(["offcanvas", "icon", "none"] as const).map(collapsible => <Workspace key={collapsible} label={`${collapsible} collapse navigation`} collapsible={collapsible} defaultOpen={false} />)}</div>;
}
```

## Mobile behavior

Below 768px the real trigger opens a right-edge Sheet. The explicit close control calls setOpenMobile(false); Escape and backdrop dismissal also close it. Desktop and mobile trees can remount, and closing the default Sheet unmounts its children. Keep a draft above Sidebar, as here, to survive close/reopen and viewport changes. Search inside Navigation is intentionally local and resets when its tree remounts.

<ComponentExample name="mobile-behavior" />

```tsx
"use client";

import { Home, Inbox, Settings, X } from "lucide-react";
import { type CSSProperties, type ReactNode, useId, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger, useSidebar } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function Navigation({ label }: { label: string }) {
  const target = useId();
  const [query, setQuery] = useState("");
  return (
    <>
      <SidebarHeader>
        <strong className="truncate text-sm group-data-[collapsible=icon]:hidden">Acme workspace</strong>
        <SidebarInput
          className="group-data-[collapsible=icon]:hidden" aria-label={`Search ${label}`}
          placeholder="Search workspace"
          value={query}
          onValueChange={setQuery}
        />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label={label}>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {(
                  [
                    [Home, "Overview"],
                    [Inbox, "Inbox"],
                    [Settings, "Settings"],
                  ] as const
                )
                  .filter(([, text]) => text.toLowerCase().includes(query.toLowerCase()))
                  .map(([Icon, text]) => (
                    <SidebarMenuItem key={text}>
                      <SidebarMenuButton
                        render={<a href={`#${target}`} aria-current={text === "Overview" ? "page" : undefined} />}
                        isActive={text === "Overview"}
                        tooltip={text}
                      >
                        <Icon aria-hidden="true" />
                        <span>{text}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
            <p id={target} className="sr-only">
              Workspace navigation destination
            </p>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <span className="truncate text-xs group-data-[collapsible=icon]:hidden">Acme team</span>
      </SidebarFooter>
      <SidebarRail />
    </>
  );
}

function Workspace({
  label,
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  defaultOpen = true,
}: {
  label: string;
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  defaultOpen?: boolean;
}) {
  return (
    <Frame label={label} side={side} defaultOpen={defaultOpen}>
      <Sidebar side={side} variant={variant} collapsible={collapsible} className="md:absolute md:h-full">
        <Navigation label={label} />
      </Sidebar>
    </Frame>
  );
}

function MobileClose() {
  const { isMobile, setOpenMobile } = useSidebar();
  return isMobile ? (
    <Button variant="ghost" size="sm" onClick={() => setOpenMobile(false)}>
      <X aria-hidden="true" />
      Close navigation
    </Button>
  ) : null;
}

function MobileBehavior() {
  const [draft, setDraft] = useState("");
  return (
    <Frame label="Mobile workspace" side="right" content={<p className="text-xs">Navigation becomes a Sheet below 768px.</p>}>
      <Sidebar side="right" className="md:absolute md:h-full">
        <SidebarHeader>
          <MobileClose />
          <SidebarInput
            aria-label="Persistent mobile draft"
            placeholder="Caller-owned draft"
            value={draft}
            onValueChange={setDraft}
          />
        </SidebarHeader>
        <SidebarContent>
          <Navigation label="Mobile workspace" />
        </SidebarContent>
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <MobileBehavior />;
}
```

## Menu styles

Compare the default and outline menu-button variants and the sm/default/lg size axis without multiplying every combination. isActive controls styling; aria-pressed belongs to the caller for a command. Use aria-current on a real navigation link. Native disabled prevents command activation. These are ordinary controls and links, with normal Tab order rather than menu arrow navigation.

<ComponentExample name="menu-styles" />

```tsx
"use client";

import { Home, Inbox } from "lucide-react";
import { type CSSProperties, type ReactNode } from "react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function MenuStyles() {
  return (
    <Frame label="Menu styles">
      <Sidebar collapsible="none" className="h-full">
        <SidebarContent>
          <nav aria-label="Menu styles">
            <SidebarGroup>
              <SidebarGroupLabel>Commands</SidebarGroupLabel>
              <SidebarMenu>
                {(["sm", "default", "lg"] as const).map((size) => (
                  <SidebarMenuItem key={size}>
                    <SidebarMenuButton size={size}>
                      <Home aria-hidden="true" />
                      <span>{size} command</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
                <SidebarMenuItem>
                  <SidebarMenuButton variant="outline">
                    <Inbox aria-hidden="true" />
                    <span>Outline command</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive aria-pressed="true">
                    Active command
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton disabled>Disabled command</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </nav>
        </SidebarContent>
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <MenuStyles />;
}
```

## Groups and actions

Header, footer, separator, group label and group content organize navigation. Add project is a real caller-owned action; each new stable name receives its own menu action. The badge is a non-interactive count. The fixed footer action is always visible, while showOnHover reveals row actions on hover or keyboard focus. Icon collapse hides group labels, badges and actions. A group label may render as a heading.

<ComponentExample name="groups-and-actions" />

```tsx
"use client";

import { Home, MoreHorizontal, Plus, Settings } from "lucide-react";
import { type CSSProperties, type ReactNode, useState } from "react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function GroupsAndActions() {
  const [projects, setProjects] = useState(["Website"]);
  const [action, setAction] = useState("No project action");
  return (
    <Frame label="Project actions" content={<output>{action}</output>}>
      <Sidebar className="md:absolute md:h-full" collapsible="icon">
        <SidebarHeader>
          <span className="truncate text-sm font-medium">Acme projects</span>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <nav aria-label="Project actions">
            <SidebarGroup>
              <SidebarGroupLabel render={<h3 aria-label="Projects" />}>Projects</SidebarGroupLabel>
              <SidebarGroupAction
                aria-label="Add project"
                onClick={() => setProjects((rows) => [...rows, `Project ${rows.length + 1}`])}
              >
                <Plus aria-hidden="true" />
              </SidebarGroupAction>
              <SidebarGroupContent>
                <SidebarMenu>
                  {projects.map((name, i) => (
                    <SidebarMenuItem key={name}>
                      <SidebarMenuButton onClick={() => setAction(`Opened ${name}`)}>
                        <Home aria-hidden="true" />
                        <span>{name}</span>
                      </SidebarMenuButton>
                      {i === 0 ? (
                        <SidebarMenuBadge aria-label="3 updates">3</SidebarMenuBadge>
                      ) : (
                        <SidebarMenuAction
                          showOnHover
                          aria-label={`Options for ${name}`}
                          onClick={() => setAction(`Options for ${name}`)}
                        >
                          <MoreHorizontal aria-hidden="true" />
                        </SidebarMenuAction>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </nav>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setAction("Opened settings")}>
                <Settings aria-hidden="true" />
                <span>Settings</span>
              </SidebarMenuButton>
              <SidebarMenuAction aria-label="Settings options" onClick={() => setAction("Settings options")}>
                <MoreHorizontal aria-hidden="true" />
              </SidebarMenuAction>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <GroupsAndActions />;
}
```

## Sub-navigation

Sub lists remain semantic ul/li navigation. Compare md and sm sub-buttons; the active link supplies aria-current. The unavailable link has no href and leaves the Tab order. Icon collapse hides the sublist immediately. Compose Collapsible separately when disclosure behavior is needed; this list does not invent a disclosure or animate its height.

<ComponentExample name="sub-navigation" />

```tsx
"use client";

import { Home } from "lucide-react";
import { type CSSProperties, type ReactNode, useId } from "react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function SubNavigation() {
  const id = useId();
  return (
    <Frame label="Nested navigation">
      <Sidebar collapsible="icon" className="md:absolute md:h-full">
        <SidebarContent>
          <nav aria-label="Nested navigation">
            <SidebarGroup>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Home aria-hidden="true" />
                    <span>Projects</span>
                  </SidebarMenuButton>
                  <SidebarMenuSub>
                    {(["md", "sm"] as const).map((size) => (
                      <SidebarMenuSubItem key={size}>
                        <SidebarMenuSubButton
                          size={size}
                          href={`#${id}`}
                          isActive={size === "md"}
                          aria-current={size === "md" ? "page" : undefined}
                        >
                          {size} project
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton aria-disabled="true" tabIndex={-1}>
                        Unavailable project
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </nav>
          <span id={id} className="sr-only">
            Project destination
          </span>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <SubNavigation />;
}
```

## Loading navigation

The caller swaps two deterministic skeleton rows for a real navigation row. showIcon adds a skeleton glyph. The loading status supplies an accessible label; skeleton widths are stable between server and client. Pulse follows Skeleton's own inherited motion contract.

<ComponentExample name="loading-navigation" />

```tsx
"use client";

import { type CSSProperties, type ReactNode, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Sidebar, SidebarContent, SidebarGroup, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarProvider, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function LoadingNavigation() {
  const [ready, setReady] = useState(false);
  return (
    <Frame
      label="Loading navigation"
      content={
        <Button size="sm" variant="outline" onClick={() => setReady((value) => !value)}>
          {ready ? "Reload navigation" : "Show navigation"}
        </Button>
      }
    >
      <Sidebar className="md:absolute md:h-full">
        <SidebarContent>
          <SidebarGroup>
            {ready ? (
              <nav aria-label="Loaded projects">
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>Website</SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </nav>
            ) : (
              <div role="status" aria-label="Loading projects">
                <SidebarMenuSkeleton />
                <SidebarMenuSkeleton showIcon />
              </div>
            )}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <LoadingNavigation />;
}
```

## Caller updates

Only this named behavior example adds and removes application data. Stable keys preserve surviving menu nodes. The input value lives above Sidebar and survives desktop toggles and mobile remounts. Sidebar does not fetch data, own permissions, validate the draft or animate row insertion.

<ComponentExample name="caller-updates" />

```tsx
"use client";

import { type CSSProperties, type ReactNode, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Sidebar, SidebarContent, SidebarGroup, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function CallerUpdates() {
  const [projects, setProjects] = useState(["Website", "Mobile app"]);
  const [draft, setDraft] = useState("");
  return (
    <Frame
      label="Caller updates"
      content={
        <Button
          size="sm"
          variant="outline"
          onClick={() => setProjects((rows) => (rows.length === 2 ? [...rows, "Desktop app"] : rows.slice(0, 2)))}
        >
          {projects.length === 2 ? "Add project" : "Remove project"}
        </Button>
      }
    >
      <Sidebar className="md:absolute md:h-full">
        <SidebarHeader>
          <SidebarInput
            aria-label="Project draft"
            value={draft}
            onValueChange={setDraft}
            placeholder="Caller-owned draft"
          />
        </SidebarHeader>
        <SidebarContent>
          <nav aria-label="Caller updates">
            <SidebarGroup>
              <SidebarMenu>
                {projects.map((name) => (
                  <SidebarMenuItem key={name}>
                    <SidebarMenuButton>{name}</SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </nav>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <CallerUpdates />;
}
```

## Changing labels and counts

A changed plain label replaces its changed graphemes in place, so an untouched word keeps its identity
while the rest of the row stays still. A plain numeric badge rolls only the digit places that
changed, and a string badge is text, never a parsed count. A label update while the lane is hidden
—a collapsed panel, or a closed mobile Sheet—establishes the current value without starting visual
work, so nothing fades behind clip. The changed-run opacity keeps its authored short fade; an unprovable count
settles at once. A formatted or rich badge needs an explicit composed numeric
owner, and a MenuButton whose children are a link, ref or extra sibling keeps native text.

Both bindings run only where the shared text engine proves the actual font: this example scopes a
monospaced, feature-free face, because proportional kerning or OpenType feature settings keep exact
native text. Tabular figures are measured rather than overridden, so a `tabular-nums` count still
rolls; small caps, proportional and old-style figures do not.

<ComponentExample name="changing-labels" />

```tsx
"use client";

import { Home, Inbox } from "lucide-react";
import { type CSSProperties, type ReactNode, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
}) {
  return (
    <SidebarProvider
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className="relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)]"
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        {content ?? <p className="text-sm font-medium">Project overview</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function ChangingLabels() {
  const [scope, setScope] = useState<"mine" | "all">("mine");
  const [inbox, setInbox] = useState(3);
  return (
    <Frame
      label="Changing labels"
      content={
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => setScope((value) => (value === "mine" ? "all" : "mine"))}>
            Switch scope
          </Button>
          <Button size="sm" variant="outline" onClick={() => setInbox((value) => (value + 1) % 4)}>
            Receive item
          </Button>
        </div>
      }
    >
      <Sidebar className="md:absolute md:h-full font-mono [font-feature-settings:normal]">
        <SidebarContent>
          <nav aria-label="Changing labels">
            <SidebarGroup>
              <SidebarGroupLabel>{scope === "mine" ? "My projects" : "All projects"}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>
                      <Inbox aria-hidden="true" />
                      <span>Inbox</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge aria-label={`${inbox} unread`}>{inbox}</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Home aria-hidden="true" />
                      <span>{scope === "mine" ? "Website" : "Website archive"}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </nav>
        </SidebarContent>
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <ChangingLabels />;
}
```

## Custom parts

Base UI render accepts a native element; the anchor ref, native event and hash destination stay usable. The external focus action is desktop-only, where the link stays mounted. dir="rtl" follows the panel through its mobile portal. A tooltip props object configures the collapsed tooltip. This example deliberately supplies style.transform="none": caller ownership suppresses desktop offcanvas travel, so collapsing makes content inert without moving that caller-positioned surface. Manage its position yourself or omit transform for standard offcanvas behavior.

<ComponentExample name="custom-parts" />

```tsx
"use client";

import { Home } from "lucide-react";
import { type CSSProperties, type ReactNode, useId, useRef, useState } from "react";
import { Button } from "@/components/cadence/button";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/cadence/sidebar";

function Frame({
  label,
  children,
  content,
  side = "left",
  defaultOpen = true,
  open,
  onOpenChange,
}: {
  label: string;
  children: ReactNode;
  content?: ReactNode;
  side?: "left" | "right";
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      style={{ "--sidebar-width": "12rem" } as CSSProperties}
      className={`relative isolate h-96 min-h-96 overflow-hidden rounded-lg border [transform:translateZ(0)] ${side === "right" ? "flex-row-reverse" : ""}`}
    >
      {children}
      <SidebarInset render={<section />} aria-label={`${label} content`} className="min-w-0 gap-3 p-3">
        <SidebarTrigger aria-label={`Toggle ${label}`} />
        <p className="text-sm font-medium">Project overview</p>
        {content ?? <p className="text-xs text-muted-foreground">Your workspace content.</p>}
      </SidebarInset>
    </SidebarProvider>
  );
}

function CustomParts() {
  const link = useRef<HTMLAnchorElement>(null);
  const id = useId();
  const [clicks, setClicks] = useState(0);
  return (
    <Frame
      label="Custom parts"
      side="right"
      content={
        <>
          <Button className="hidden md:inline-flex" size="sm" variant="outline" onClick={() => link.current?.focus()}>
            Focus project link
          </Button>
          <output>Native clicks: {clicks}</output>
        </>
      }
    >
      <Sidebar side="right" dir="rtl" style={{ transform: "none" }} className="md:absolute md:h-full">
        <SidebarContent>
          <nav aria-label="Custom parts">
            <SidebarGroup>
              <SidebarGroupLabel render={<h3 aria-label="Projects" />}>المشاريع</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<a ref={link} href={`#${id}`} lang="ar" />}
                    onClick={() => setClicks((n) => n + 1)}
                    tooltip={{ children: "Website", side: "left" }}
                  >
                    <Home aria-hidden="true" />
                    <span>الموقع</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </nav>
          <span id={id} className="sr-only">
            Custom project destination
          </span>
        </SidebarContent>
      </Sidebar>
    </Frame>
  );
}

export function Example() {
  return <CustomParts />;
}
```

## When to use

- Persistent workspace navigation in dashboards.
- Application shells with a compact icon rail.
- Navigation that becomes a modal panel on narrow screens.

## When not to use

Use Navigation Menu for short top-level menus and Sheet for a task panel. This component does not
provide routing, permissions, or application state.

## API

### `SidebarProvider`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| defaultOpen | boolean | true | Initial desktop state. |
| open / onOpenChange | boolean / callback | — | Controlled desktop state. |
| style | CSSProperties | — | Overrides `--sidebar-width` (16rem) and `--sidebar-width-icon` (3rem). |
| native div props / ref | native | — | Forwarded to wrapper. |

### `Sidebar`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| side | left / right | left | Physical panel edge. |
| variant | sidebar / floating / inset | sidebar | Surface treatment. |
| collapsible | offcanvas / icon / none | offcanvas | Hide, compact, or remain visible. |
| dir | string | — | Native panel direction in desktop, static and mobile layouts. |
| className / style / ref | native | — | Desktop container; static sidebar or mobile popup respectively. |

`SidebarTrigger` accepts Button props and calls caller `onClick` before toggling. `SidebarRail`
accepts native button props and is excluded from Tab order; the trigger is the keyboard control.
`SidebarInset` defaults to a main landmark and accepts native main props/ref. Cadence adds the Base UI `render` prop (an element or render function) so embedded shells can use a uniquely named section, as above. This preserves the sidebar-inset slot and peer-dependent styling without nesting main landmarks or overriding a main element's role.
`SidebarInput` and `SidebarSeparator` accept their corresponding component props.

`SidebarHeader`, `SidebarFooter`, `SidebarContent`, `SidebarGroup`, `SidebarGroupContent`,
`SidebarMenuBadge`, and `SidebarMenuSkeleton` accept div props. Skeleton supports `showIcon=false`;
its deterministic text width avoids hydration mismatch. `SidebarMenu`/`SidebarMenuSub` render ul;
`SidebarMenuItem`/`SidebarMenuSubItem` render li.

`SidebarGroupLabel`, `SidebarGroupAction`, `SidebarMenuAction`, `SidebarMenuButton`, and
`SidebarMenuSubButton` accept Base UI `render` (element or state callback), native props and refs.
MenuButton supports `isActive=false`, `variant="default"|"outline"`, `size="default"|"sm"|"lg"`,
and `tooltip` (string or TooltipContent props). MenuAction supports `showOnHover=false`.
SubButton supports `size="md"|"sm"` and `isActive=false`. Classes merge caller last; native events
and useRender event merging remain available. `useSidebar` requires a provider.

## Motion contract

Authored intensity is **medium**: The reserved gap and panel position share a size-linked owner while destination-width labels stay readable, and plain labels and numeric badges change in place without travel.

| Phase | Properties | Token | Interruptible |
| --- | --- | --- | --- |
| Desktop offcanvas position | transform projected from actual occupied width | `layout.move/size-linked` | Yes, one shared size scalar. |
| Desktop offcanvas gap and icon gap/container | measured, clamped widths | `geometry.resize/measured` | Yes, one scalar maps both icon endpoints. |
| Safe icon label reveal | opacity after actual size completion | `data.transition/one-shot` | Yes, cancelled on reversal, input or invalidation. |
| Item and surface paint | explicit background, text, border and shadow properties | `state.color/css-transition` | Yes, actual focus or invalid state settles that region; disjoint regions stay eligible. |
| Pointer reveal and hide of a menu action | opacity on the action host | `data.transition/one-shot`, `exit.fade/one-shot` | Yes, one channel; focus/open settle it and collapse retires a pending reveal. |
| Changed plain label or string badge | changed-run opacity on that label host | `text.change/changed-runs` | Yes, a newer value retargets the run and a hidden lane settles it. |
| Changed plain numeric badge | place-value translation of changed digits | `number.roll/reels` | Yes, a newer count retargets the same places. |

The gap and panel position follow one clamped size spring. Initial state is native;
there is no mounting reveal. A target that cannot be measured reaches its destination immediately.
Icon gap/container widths use the same scalar, including floating/inset endpoint differences. Plain
GroupLabel text and a MenuButton with an icon and a final plain text span use destination-width label
layout. The label stays hidden until the size owner actually completes, then may fade in. Collapse
establishes compact visibility immediately and never waits for paint. Rich or interactive label
layouts and known composed submenus use immediate geometry. Labels keep their accessible names
and controls are never copied. Native CSS supplies the resting widths and
positions; temporary effects are released on completion or cancellation. Caller `style.transform`
owns panel placement and suppresses this coupled animation. Unsupported or unavailable geometry
uses immediate native layout. Focused editing in the Sidebar/Inset, native pointer capture, passive
width/viewport changes and a live clock change settle both dependent properties. The same desktop
panel and input nodes survive toggles.

Two disjoint paint regions each own one short colour clock, and their properties never overlap.
The item region covers the menu button, menu action, submenu button, group action and the rail,
including the rail's visible line, so its background, text and outline shadow move together. The
surface region covers the shell, the inset, the submenu rule and the non-item group label and badge
paint. Hovering, an active route and a selected row are ordinary state paint; DOM focus
(including focus-within) or the region's own invalid state cancels that region's clock and lands
its declared paint at once, including the shell that contains the focused control. A focus in one
region leaves an unrelated region eligible, and an active route is not treated as focus. An unprovable
palette reaches every declared value immediately.

A menu action with `showOnHover` has one opacity owner: a pointer reveal fades in and a pointer hide
fades out on that same host, while focus or an open popup exposes it immediately. Collapse stays
authoritative, so collapsing to the icon rail retires a pending reveal instead of completing or
replaying it. The pointer opacity keeps its authored short fade in both directions.
Caller `style.opacity` and caller `transition` declarations revoke the channel instead of competing
with it.

SidebarTrigger, SidebarInput, SidebarSeparator and SidebarMenuSkeleton keep the paint and presence
of their installed Button, Input, Separator and Skeleton owners; the sidebar adds no second writer
to those parts. SidebarSeparator delegates definite-length geometry and its other independent rule
effects to Separator. Passive stretch remains native; these inherited effects do not migrate the
remaining Sidebar contract.

A plain group label, a MenuButton label that is a direct string or its final plain span, and a string
badge own one changed-run channel each: only changed graphemes are replaced, an unchanged word keeps
its identity, and rapid updates retarget instead of queueing. A caller-authored span keeps its
element, props and ref. A direct numeric badge rolls only the digit places that changed, with carry
and sign handled by the shared number semantics; a formatted or rich badge keeps its caller's numeric
owner, and a badge string stays text. The changed-run opacity keeps its authored short fade; an
unprovable count settles immediately. While the label lane is hidden — the desktop panel collapsed,
or the mobile Sheet closed — a changed label or count establishes the current value without starting
its own visual work, and a later expansion reveals the established value.

Mobile delegates `popup.anchored` / `exit.fade` to Sheet. Button press, tooltip popup and Skeleton pulse
are owned by those dependencies, not extra Sidebar recipes. Their effective clock follows the document or provider scope.

SidebarSeparator inherits Separator’s independent `data.transition/one-shot` rule entrance.
Native stretching stays immediate. This records the existing dependency owner; Sidebar retains
its legacy migration state.

## Accessibility

Wrap navigation links in a named nav landmark. `isActive` styles the item; add `aria-current="page"`
to the active link yourself. Offcanvas desktop contents are inert while closed. The mobile Sheet
has a hidden title and description, traps focus, dismisses with Escape/outside click and restores
focus. Place a visible close control inside long mobile navigation when needed. Each example here has a separate provider and unique targets. The window shortcut broadcasts to every mounted provider, so use the individual triggers when comparing several shells on one page.

## Keyboard interactions

| Keys | Action |
| --- | --- |
| Ctrl+B / Cmd+B | Toggle desktop state or mobile sheet. Also applies inside inputs, matching upstream. Every mounted provider listens on window; multiple independent shells all respond. |
| Tab / Shift+Tab | Normal links and controls; no menu-style arrow navigation. |
| Enter / Space | Activate the trigger. |
| Escape | Dismiss the mobile sheet. |

## Responsive behavior

Below 768px, collapsible navigation uses an 18rem Sheet. `collapsible="none"` remains static on all
widths. Left/right and all three variants remain supported. Desktop toggles retain child state;
switching between desktop and mobile uses upstream's separate trees and can remount children.
Default mobile closing unmounts content. Store drafts outside Sidebar if they must survive that.

## Performance

Desktop offcanvas uses one measured size scalar for its gap and panel projection. Reads occur at
committed changes and invalidation, never on animation frames; no interactive content is cloned.
Icon labels use explicit part registrations and bounded destination reads. Their known paint and
viewport regions join the shared 50-visual preflight before measurement. There is no persistent
will-change or animation timer. Child input
values survive desktop state and token updates. Render only the navigation items the application needs.

## Notes for AI

Keep the provider, navigation landmark and main content together. Use `render`, never `asChild`. Do not assume the cookie is read or desktop `open` controls the mobile sheet. Use an icon plus a plain final span for MenuButton labels to enable the safe expansion envelope and changed runs; a changed label settles while that lane is hidden. Rich labels and rich badges retain immediate native expansion and a caller-owned numeric owner.

---

Full index: https://cadence.dev/llms.txt
