import { cleanup, render } from "@testing-library/react";
import { type ReactNode, StrictMode } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/cadence/accordion";
import { Avatar, AvatarFallback } from "@/registry/cadence/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/registry/cadence/breadcrumb";
import { Bubble, BubbleContent } from "@/registry/cadence/bubble";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/cadence/collapsible";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/cadence/input-group";
import { Item, ItemContent, ItemTitle } from "@/registry/cadence/item";
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/registry/cadence/pagination";
import { Switch } from "@/registry/cadence/switch";
import { Toc } from "@/registry/cadence/toc";

/**
 * A measured geometry scope belongs to the component instance, not to one commit.
 * React's development remount runs a committed mount twice — its cleanup releases
 * the scope's first owner set before the mount runs again — so every adapter that
 * keeps its coordinator in component state must be able to register again on the
 * same instance. These cases crashed on that second registration.
 */
const cases: Record<string, ReactNode> = {
  "accordion open panel": (
    <Accordion defaultValue={["shipping"]}>
      <AccordionItem value="shipping">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionContent>Two to five working days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  "avatar fallback": (
    <Avatar>
      <AvatarFallback>AB</AvatarFallback>
    </Avatar>
  ),
  "breadcrumb trail": (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Accordion</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  "bubble content": (
    <Bubble>
      <BubbleContent>Hello</BubbleContent>
    </Bubble>
  ),
  "collapsible panel": (
    <Collapsible open>
      <CollapsibleTrigger>Details</CollapsibleTrigger>
      <CollapsibleContent>Body</CollapsibleContent>
    </Collapsible>
  ),
  "input group": (
    <InputGroup>
      <InputGroupInput aria-label="Amount" />
      <InputGroupAddon>$</InputGroupAddon>
    </InputGroup>
  ),
  "item content": (
    <Item>
      <ItemContent>
        <ItemTitle>Title</ItemTitle>
      </ItemContent>
    </Item>
  ),
  "pagination trail": (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink href="#one">1</PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  switch: <Switch aria-label="Notifications" />,
  toc: <Toc items={[{ id: "installation", title: "Installation", depth: 2 }]} />,
};

afterEach(cleanup);

describe("measured geometry under React's development remount", () => {
  for (const [name, node] of Object.entries(cases)) {
    it(`re-registers ${name} on the second mount`, () => {
      const view = render(<StrictMode>{node}</StrictMode>);
      expect(view.container.firstElementChild).toBeTruthy();
    });
  }

  it("keeps the trail interactive after the released generation", () => {
    const view = render(
      <StrictMode>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </StrictMode>,
    );
    const link = view.container.querySelector("[data-slot=breadcrumb-link]");
    expect(link?.getAttribute("href")).toBe("/components");
    expect(link?.hasAttribute("inert")).toBe(false);
  });
});
