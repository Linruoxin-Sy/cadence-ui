"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { duration, ease, scale } from "@/registry/cadence/lib/motion";
import { useCadenceMotion } from "@/registry/cadence/lib/provider";

/** Site reveal travel in px: three Tailwind steps (`translate-x-3`, 0.75rem). */
const REVEAL_TRAVEL = 12;

/** First paint stays visible. A row revealed after scrolling gets one token-backed entrance. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const cm = useCadenceMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    if (box.bottom > 0 && box.top < window.innerHeight) return;
    setVisible(false);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const show = visible;
  const tween = cm.transition("reveal");
  const seconds = "duration" in tween ? Number(tween.duration ?? duration.base) : duration.base;
  return (
    <div
      ref={ref}
      onFocusCapture={() => setVisible(true)}
      className={className}
      data-site-reveal
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "none" : `translateX(${REVEAL_TRAVEL}px) scale(${scale.in})`,
        filter: show ? "none" : "blur(2px)",
        transition: show
          ? `${["opacity", "transform", "filter"]
              .map((property) => `${property} ${seconds}s cubic-bezier(${ease.outQuint.join(",")})`)
              .join(", ")}`
          : "none",
      }}
    >
      {children}
    </div>
  );
}
