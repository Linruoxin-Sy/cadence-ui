import { readFile } from "node:fs/promises";
import path from "node:path";
import { installationPlan } from "@/scripts/installation.mjs";

interface Payload {
  files?: Array<{ target: string; content: string }>;
}

async function readPayload(id: string): Promise<Payload> {
  return JSON.parse(await readFile(path.join(process.cwd(), "public", "r", `${id}.json`), "utf8")) as Payload;
}

/**
 * Every file the Manual step copies, in the order its tabs show them.
 *
 * The registry payload of one item carries only that item's files, and a component
 * imports shared helpers from six other items, so the list comes from the same
 * dependency-first closure the manual instructions were generated from. The
 * component's own files come first — that is what the reader came for — and the
 * shared runtime follows in dependency order. Targets are deduplicated by the plan.
 */
export async function getInstallationFiles(id: string) {
  const registry = JSON.parse(await readFile(path.join(process.cwd(), "registry.json"), "utf8")) as {
    items: Array<{ name: string }>;
  };
  const run = installationPlan(registry.items, id);
  // The plan is dependency-first, so the requested item is its last entry.
  const component = run.items.at(-1)?.name ?? id;
  const ordered = [component, ...run.items.map((item) => item.name).filter((name) => name !== component)];
  const payloads = await Promise.all([...new Set(ordered)].map((name) => readPayload(name)));
  return payloads.flatMap((payload) => payload.files ?? []);
}
