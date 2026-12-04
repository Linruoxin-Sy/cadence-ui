"use client";

import { animateSingleValue, motionValue, type Transition } from "motion/react";
import { subscribeMotionEnvironment } from "./motion-environment";
import type { MotionHostRef } from "./motion-ref";
import { createMotionTransaction, type MotionLease, type MotionRevision } from "./motion-transaction";

export type SelectionBox = { x: number; y: number; width: number; height: number };

/**
 * A persistent decoration moved with FLIP. The marker keeps its destination box
 * and one transform carries the inverted first box back to identity, so a single
 * clock writes one property and every edge of the surface reads the same curve.
 * Never projects the interactive target's transform.
 */
export function createSelectionProjection(
  host: MotionHostRef<HTMLElement>,
  transaction = createMotionTransaction(),
  carried: SelectionBox | null = null,
) {
  const node = host.current;
  if (!node) throw new Error("Selection registration requires a committed host");
  const registration = transaction.register(node);
  const phase = motionValue(1);
  let previous: MotionRevision | null = null;
  /** Last box; the node's left/top/width/height stay here for the whole flight. */
  let target: SelectionBox | null = carried;
  /** First box of the running flight, in the same coordinates as `target`. */
  let first: SelectionBox | null = null;
  let effect: Animation | null = null;
  let lease: MotionLease | null = null;
  let alive = true;
  let restricted = false;
  let running = false;
  let stale = carried !== null;
  let clock = "";
  let limits = { left: 0, top: 0, right: 0, bottom: 0 };
  const current = () => alive && host.current === node && node.isConnected;
  const mix = (from: number, to: number) => from + (to - from) * phase.get();

  /** Current visual box, clamped to the flight's own extent; no layout read. */
  const view = (): SelectionBox | null => {
    if (!target) return null;
    if (!first || !running) return { ...target };
    const x = Math.max(limits.left, Math.min(limits.right, mix(first.x, target.x))),
      y = Math.max(limits.top, Math.min(limits.bottom, mix(first.y, target.y)));
    const right = Math.max(x, Math.min(limits.right, mix(first.x + first.width, target.x + target.width))),
      bottom = Math.max(y, Math.min(limits.bottom, mix(first.y + first.height, target.y + target.height)));
    return { x, y, width: right - x, height: bottom - y };
  };
  const write = () => {
    if (!current() || !lease?.current() || !target || !effect) return;
    const box = view();
    if (!box) return;
    (effect.effect as KeyframeEffect | null)?.setKeyframes({
      transform: `translate(${box.x - target.x}px,${box.y - target.y}px) scale(${target.width ? box.width / target.width : 1},${target.height ? box.height / target.height : 1})`,
    });
  };
  const cancel = () => {
    running = false;
    phase.stop();
    effect?.cancel();
    effect = null;
    lease?.cancel();
  };
  const offPhase = phase.on("change", write);
  const unsubscribe = subscribeMotionEnvironment(node.ownerDocument, (environment) => {
    restricted = environment.hidden || environment.immediate;
    if (restricted) {
      cancel();
      target = null;
      first = null;
      stale = false;
    }
  });
  return {
    /** Current visual coordinates, without measuring a projected DOM rectangle. */
    sample(): SelectionBox | null {
      if (!current()) return null;
      return view();
    },
    commit(revision: MotionRevision, destination: SelectionBox | null, transition: Transition, immediate: boolean) {
      if (!current()) {
        cancel();
        return;
      }
      const same = previous === revision;
      const signature = JSON.stringify(transition);
      const retime = running && signature !== clock;
      clock = signature;
      const equal =
        destination &&
        target &&
        (Object.keys(destination) as (keyof SelectionBox)[]).every((key) => destination[key] === target?.[key]);
      if (same && equal && !retime && !stale) {
        if (immediate || transition.duration === 0 || restricted) cancel();
        return;
      }
      // First: where the decoration is painted right now, not its stored endpoint.
      const rendered = view();
      const wasRunning = running;
      const carriedVelocity = wasRunning ? phase.getVelocity() : 0;
      cancel();
      previous = revision;
      const origin = rendered ?? (stale ? target : null);
      target = destination;
      stale = false;
      node.hidden = !destination;
      first = null;
      if (!destination) return;
      const { x, y, width, height } = destination;
      Object.assign(node.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` });
      const moved =
        origin &&
        origin.width > 0 &&
        origin.height > 0 &&
        (origin.x !== x || origin.y !== y || origin.width !== width || origin.height !== height || wasRunning);
      if (
        !origin ||
        !moved ||
        (same && !retime) ||
        immediate ||
        restricted ||
        transition.duration === 0 ||
        width <= 0 ||
        height <= 0 ||
        !node.animate
      ) {
        phase.jump(1);
        return;
      }
      lease = registration.begin(revision, ["transform"], { collectionVisuals: new Set([node]) }, () => {
        effect?.cancel();
        phase.stop();
        running = false;
      });
      if (!lease) {
        phase.jump(1);
        return;
      }
      const permit = lease;
      first = origin;
      limits = {
        left: Math.min(origin.x, x),
        top: Math.min(origin.y, y),
        right: Math.max(origin.x + origin.width, x + width),
        bottom: Math.max(origin.y + origin.height, y + height),
      };
      effect = node.animate({}, { duration: 0, fill: "both" });
      phase.jump(0);
      running = true;
      write();
      animateSingleValue(phase, 1, {
        ...transition,
        velocity: carriedVelocity,
        onComplete() {
          if (!current() || !permit.current()) return;
          running = false;
          effect?.cancel();
          effect = null;
          first = null;
          permit.finish();
        },
      });
    },
    cancel,
    invalidate() {
      if (!current()) return;
      // Keep the last painted box visible and use it as the next flight's First:
      // a passive reflow must not hand the selection back to a static fallback,
      // because that fallback sits at the destination while this marker travels.
      const rendered = view();
      cancel();
      if (rendered) {
        target = rendered;
        first = null;
        stale = true;
        Object.assign(node.style, {
          left: `${rendered.x}px`,
          top: `${rendered.y}px`,
          width: `${rendered.width}px`,
          height: `${rendered.height}px`,
        });
        node.hidden = false;
      } else {
        target = null;
        first = null;
        stale = false;
        node.hidden = true;
      }
    },
    dispose() {
      alive = false;
      registration.dispose();
      cancel();
      unsubscribe();
      offPhase();
    },
  };
}
