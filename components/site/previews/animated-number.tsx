"use client";

import { useState } from "react";
import { AnimatedNumber } from "@/registry/cadence/animated-number";
import { Button } from "@/registry/cadence/button";
import { PreviewRow } from "./shell";

/**
 * Same opt-out as the text specimen: the site's stylistic type features cannot be
 * proven against canvas paint, and a reel that cannot place its own glyphs is not
 * drawn at all. `font-feature-settings: normal` on the host keeps the animation
 * provable; nothing about the value, the format or the layout changes.
 */
export function AnimatedNumberPreview() {
  const [value, setValue] = useState(19);
  return (
    <PreviewRow className="flex-col">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="outline" onClick={() => setValue(value === 19 ? 20 : 19)}>
          Update quantity
        </Button>
        <AnimatedNumber style={{ fontFeatureSettings: "normal" }} value={value} />
        <AnimatedNumber
          style={{ fontFeatureSettings: "normal" }}
          value={value}
          locales="en-US"
          format={{ style: "currency", currency: "USD" }}
        />
      </div>
      <p className="text-center text-muted-foreground text-xs">
        Changed columns roll; unchanged digits keep their native ink. Scaled displays show the value immediately.
      </p>
    </PreviewRow>
  );
}
