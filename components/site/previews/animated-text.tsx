"use client";

import { useState } from "react";
import { AnimatedText } from "@/registry/cadence/animated-text";
import { Button } from "@/registry/cadence/button";
import { PreviewRow } from "./shell";

/**
 * The site sets `font-feature-settings: "cv02"…` on `body` for its type. Canvas
 * paint cannot prove correspondence with that shaping, so `proveTextLayout()`
 * rejects it and the component falls back to exact native text — correct, but it
 * makes this specimen look like the animation is missing. The host opts out of the
 * stylistic sets, which is the only thing that changes: the string, the layout and
 * the accessibility stay native.
 */
export function AnimatedTextPreview() {
  const [saved, setSaved] = useState(false);
  return (
    <PreviewRow className="flex-col">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="outline" onClick={() => setSaved(!saved)}>
          Rename display
        </Button>
        <AnimatedText style={{ fontFeatureSettings: "normal" }} value={saved ? "Saved" : "Save"} />
        <AnimatedText
          style={{ fontFeatureSettings: "normal" }}
          value={saved ? "Changes saved" : "Save changes"}
          granularity="word"
        />
      </div>
      <p className="text-center text-muted-foreground text-xs">
        Only the changed glyphs fade, 12ms apart. Scaled displays fall back to instant native text.
      </p>
    </PreviewRow>
  );
}
