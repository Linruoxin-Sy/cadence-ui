"use client";

import { useState } from "react";
import { Reveal } from "@/registry/cadence/reveal";
import { RevealGroup } from "@/registry/cadence/reveal-group";
import { PreviewStack } from "./shell";

/**
 * A docs card cannot push content off the window, so the specimen gives the shared
 * controller a *root* — the scrolling stage below — and the entrance is judged
 * against that frame instead. Everything else is the shipped behaviour: a native
 * host, one entrance, visible until it is registered as offstage.
 *
 * The stage is mounted through state, not a ref object, because the scope has to be
 * configured with a committed element: children that register against a `null` root
 * would be consumed by the window viewport and could never animate.
 */
export function RevealPreview() {
  const [stage, setStage] = useState<HTMLDivElement | null>(null);
  return (
    <PreviewStack>
      <p className="max-w-sm text-center text-muted-foreground text-xs">
        Scroll inside the frame. The section below starts outside the stage, so it enters when it crosses that edge.
      </p>
      <div
        ref={setStage}
        className="h-48 w-full max-w-sm overflow-y-auto overscroll-contain rounded-lg border border-border bg-muted/30"
      >
        {/* The hint is outside the group so the frame is never blank before hydration;
            the group itself only registers a committed root, so its children wait. */}
        <p aria-hidden="true" className="pt-5 text-center text-muted-foreground/70 text-xs">
          Scroll ↓
        </p>
        {stage && (
          <RevealGroup root={stage} replay="repeat">
            <div aria-hidden="true" className="h-64" />
            <Reveal render={<section />} className="mx-3 rounded-md border border-border bg-background p-4">
              <p className="font-medium">A new chapter</p>
              <p className="text-muted-foreground text-sm">It travelled 12px and faded in.</p>
            </Reveal>
            <div aria-hidden="true" className="h-40" />
          </RevealGroup>
        )}
      </div>
    </PreviewStack>
  );
}
