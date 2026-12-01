import { describe, expect, test } from "vitest";

/**
 * The cheapest useful assertion a registry-first library can make: every id in
 * `registry.json` resolves through the shipped source, and every entry still exports at
 * least one component. A broken import, a circular dependency or a file deleted without
 * its registry entry fails here in milliseconds instead of in an installed-payload audit.
 *
 * It deliberately asserts nothing about what the component renders. The interaction file
 * covers behaviour for the primitives that own the shared plumbing; the per-component
 * appearance contracts in `docs/motion/components/` are manual acceptance, not a lane.
 */
const entries = import.meta.glob<Record<string, unknown>>("../../registry/cadence/*/index.tsx");

const ids = Object.keys(entries)
  .map((file) => file.match(/cadence\/([^/]+)\/index\.tsx$/)?.[1])
  .filter((id): id is string => Boolean(id))
  .sort();

describe("registry entries", () => {
  test("the catalogue is not empty", () => {
    expect(ids.length).toBeGreaterThan(40);
  });

  test.each(ids)("%s resolves and exports a component", async (id) => {
    const load = entries[`../../registry/cadence/${id}/index.tsx`];
    if (!load) throw new Error(`no module registered for ${id}`);
    const module = await load();
    const components = Object.values(module).filter((value) => typeof value === "function");
    expect(components.length, `${id} exports no component`).toBeGreaterThan(0);
  });
});
