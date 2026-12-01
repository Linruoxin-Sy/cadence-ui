import "./smoke.css";
import { page } from "@vitest/browser/context";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/cadence/accordion";
import { Button } from "@/registry/cadence/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/registry/cadence/dialog";
import { Input } from "@/registry/cadence/input";
import { Switch } from "@/registry/cadence/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/cadence/tabs";

/**
 * Six primitives that own the shared plumbing (focus, portals, disclosure state,
 * form state). If these work in Chromium, a component built on the same Base UI
 * primitives is assumed to work too — that is the trade this lane makes.
 *
 * Nothing here asserts a transform, an intermediate frame or a recipe timing. That is
 * the motion contract, and `pnpm registry:check` still holds it.
 */
test("button fires a click", async () => {
  let clicks = 0;
  const screen = render(<Button onClick={() => clicks++}>Save</Button>);
  await screen.getByRole("button", { name: "Save" }).click();
  expect(clicks).toBe(1);
  await expect.element(screen.getByRole("button", { name: "Save" })).toBeVisible();
});

test("input holds typed text", async () => {
  const screen = render(<Input aria-label="Email" placeholder="you@example.com" />);
  const field = screen.getByRole("textbox", { name: "Email" });
  await field.fill("hello@cadence.dev");
  await expect.element(field).toHaveValue("hello@cadence.dev");
});

test("switch toggles", async () => {
  let checked = false;
  const screen = render(
    <Switch
      aria-label="Notifications"
      onCheckedChange={(next) => {
        checked = next;
      }}
    />,
  );
  const control = screen.getByRole("switch", { name: "Notifications" });
  await control.click();
  expect(checked).toBe(true);
  await expect.element(control).toHaveAttribute("aria-checked", "true");
});

test("tabs switch panel", async () => {
  const screen = render(
    <Tabs defaultValue="a">
      <TabsList aria-label="Views">
        <TabsTrigger value="a">Alpha</TabsTrigger>
        <TabsTrigger value="b">Beta</TabsTrigger>
      </TabsList>
      <TabsContent value="a">First panel</TabsContent>
      <TabsContent value="b">Second panel</TabsContent>
    </Tabs>,
  );
  await screen.getByRole("tab", { name: "Beta" }).click();
  await expect.element(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute("aria-selected", "true");
  await expect.element(page.getByText("Second panel")).toBeVisible();
  await expect.element(page.getByText("First panel")).not.toBeInTheDocument();
});

test("accordion expands an item", async () => {
  const screen = render(
    <Accordion>
      <AccordionItem value="one">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionContent>Ships in two days.</AccordionContent>
      </AccordionItem>
    </Accordion>,
  );
  await screen.getByRole("button", { name: "Shipping" }).click();
  await expect.element(page.getByText("Ships in two days.")).toBeVisible();
  await expect.element(screen.getByRole("button", { name: "Shipping" })).toHaveAttribute("aria-expanded", "true");
});

test("dialog opens and closes", async () => {
  const screen = render(
    <Dialog>
      <DialogTrigger render={<Button>Open</Button>} />
      <DialogContent>
        <DialogTitle>Rename project</DialogTitle>
        <DialogDescription>The URL stays the same.</DialogDescription>
      </DialogContent>
    </Dialog>,
  );
  await screen.getByRole("button", { name: "Open" }).click();
  await expect.element(page.getByRole("dialog")).toBeVisible();
  await expect.element(page.getByText("Rename project")).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
});
