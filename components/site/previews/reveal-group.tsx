"use client";

import { useState } from "react";
import { Reveal } from "@/registry/cadence/reveal";
import { RevealGroup } from "@/registry/cadence/reveal-group";
import { PreviewStack } from "./shell";

const CHAPTERS = [
  ["One reading order", "Each child keeps its own native host."],
  ["Two rhythm slots", "The second chapter waits half a beat."],
  ["Three slots, then zero", "Modulo three: the fourth would share the first."],
];

/**
 * The group owns the policy and the shared observer; the stage supplies the root.
 * Three children make `stagger="cycle"` visible: 0s, 55ms, 110ms. `repeat` is the
 * narrative the docs ask for — scroll back up and the chapters leave, scroll down and
 * they enter again on the same slots.
 */
export function RevealGroupPreview() {
  const [stage, setStage] = useState<HTMLDivElement | null>(null);
  return (
    <PreviewStack>
      <p className="max-w-sm text-center text-muted-foreground text-xs">
        One policy for all three chapters, one observer, one cycle of delays.
      </p>
      <div
        ref={setStage}
        className="h-64 w-full max-w-sm overflow-y-auto overscroll-contain rounded-lg border border-border bg-muted/30"
      >
        <p aria-hidden="true" className="pt-5 text-center text-muted-foreground/70 text-xs">
          Three chapters below ↓
        </p>
        {stage && (
          <RevealGroup root={stage} replay="repeat" stagger="cycle">
            <div aria-hidden="true" className="h-60" />
            {CHAPTERS.map(([title, body]) => (
              <Reveal key={title} className="mx-3 mb-3 rounded-md border border-border bg-background p-3">
                <p className="font-medium text-sm">{title}</p>
                <p className="text-muted-foreground text-xs">{body}</p>
              </Reveal>
            ))}
            <div aria-hidden="true" className="h-40" />
          </RevealGroup>
        )}
      </div>
    </PreviewStack>
  );
}
