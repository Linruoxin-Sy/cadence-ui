"use client";

import { animateSingleValue, motionValue, type Transition } from "motion/react";
import { createContext } from "react";
import { motionLimits } from "./motion";
import { subscribeMotionEnvironment } from "./motion-environment";
import type { MotionHostRef } from "./motion-ref";
import {
  collectMotionVisuals,
  createMotionTransaction,
  type MotionLease,
  type MotionRevision,
  registerTextGeometry,
} from "./motion-transaction";

type Axis = "width" | "height";
/** A measured box is a layout fact, not an HTML-only one: an owned SVG icon
 * size is read and written through the same CSS geometry properties. */
type LayoutElement = HTMLElement | SVGElement;
/** Internal compound adapter boundary. The parent commits after children have
 * committed natural content; participating descendants share that transaction. */
export const GeometryScope = createContext<{
  controller: ReturnType<typeof createMeasuredGeometry>;
  transaction: ReturnType<typeof createMotionTransaction>;
  /** A compound adapter can coalesce descendant commits at its surviving owner. */
  request?: () => void;
} | null>(null);
export type GeometryTarget = {
  size: number;
  min?: number;
  max?: number;
  /** The adapter proves intermediate geometry preserves required content. */
  readable?: boolean;
  /** Known acyclic natural layout; percentage/ratio feedback uses native layout. */
  independent?: boolean;
  /** Only an adapter already owning a maintained native dimension supplies this. */
  resting?: string;
  /** Known intrinsic column-flex allocation; release with the height overlay. */
  flexBlock?: boolean;
  /** The measured frame this destination replaced: a flight with no in-progress
   * sample starts here instead of from an absent baseline. */
  origin?: number;
  /** A crossed axis that would natively follow the flown axis through an authored
   * ratio is overlaid at `size` for that flight, then released with it. */
  hold?: boolean;
};
export type GeometryDestination = Partial<Record<Axis, GeometryTarget>>;
export type GeometryPolicy = { reduced: boolean; transition: Transition; available?: boolean };
type Reason = "commit" | "passive" | "focus";
type PixelCheck = { doc: Document; axis: Axis; size: number; used: number; accept(valid: boolean): void };

/**
 * Batch CSS-pixel round trips in empty display probes, never caller content. The
 * probe declares the destination and reads back its used pixels, so the declaration
 * is accepted when it resolves exactly as written; comparing the read-back with the
 * element's current box would instead re-assert the no-change shortcut and delete
 * every declared destination that differs from the frame it replaces.
 */
function verifyPixels(checks: PixelCheck[]) {
  for (const doc of new Set(checks.map((check) => check.doc))) {
    const batch = checks.filter((check) => check.doc === doc),
      view = doc.defaultView;
    if (!doc.body || !view) {
      for (const check of batch) check.accept(false);
      continue;
    }
    const host = doc.createElement("div");
    host.setAttribute("data-cadence-geometry-probe", "");
    host.setAttribute("aria-hidden", "true");
    host.inert = true;
    host.style.cssText =
      "all:initial;position:fixed;top:0;left:0;width:0;height:0;overflow:clip;contain:strict;visibility:hidden;pointer-events:none";
    const root = host.attachShadow({ mode: "closed" });
    const probes = new Map<string, HTMLElement>();
    for (const check of batch) {
      const key = `${check.axis}/${check.size}`;
      if (probes.has(key)) continue;
      const probe = doc.createElement("div");
      probe.style.cssText = "all:initial;display:block;width:0;height:0;visibility:hidden";
      probe.style[check.axis] = `${check.size}px`;
      root.append(probe);
      probes.set(key, probe);
    }
    try {
      doc.body.append(host);
      const results = new Map([...probes].map(([key, probe]) => [key, view.getComputedStyle(probe)]));
      for (const check of batch)
        check.accept(Number.parseFloat(results.get(`${check.axis}/${check.size}`)?.[check.axis] ?? "") === check.size);
    } finally {
      host.remove();
    }
  }
}
type Adapter = {
  host: MotionHostRef<LayoutElement>;
  content: LayoutElement;
  axes: readonly Axis[];
  /** Native sizing adapter work is distinct from decorative participation. */
  maintained?: boolean;
  /** A real intrinsic content box keeps its destination width during shell resize. */
  destinationWidth?: boolean | (() => number | null);
  /** Explicit non-scaling final-width display adapter; current leases prove its text map. */
  textGeometry?: boolean;
  /** Wrapper-free hosts observe bounded real child boxes for passive reflow. */
  observeChildren?: boolean;
  /** Bounded identity of the committed content this owner follows. A change means
   * the observed box is a content revision the commit path measures, not passive
   * reflow, so the shell is never settled before that destination is known. */
  revision?: () => string;
  /** Exact adapter-owned, inert out-of-flow decoration; never caller content.
   * Its finite visual lifecycle cannot reclassify a semantic resize as passive. */
  decoration?: HTMLElement | null;
  /** A known compound can preserve an ordinary focused control on its safe layer.
   * Native editing/capture exclusions remain the adapter's explicit obligation. */
  focusSafe?: (active: Element | null) => boolean;
  /** Prove native allocation of an unowned axis from a currently leased child. */
  nativeEcho?: (source: HTMLElement, target: HTMLElement, axis: Axis) => boolean;
  /** Read natural layout only. The one real content tree must be independent of the written axis. */
  measure(reason: Reason): GeometryDestination | null;
};

/** Layout dimensions, never transformed viewport rectangles. Unknown layout is not zero. */
function measurable(element: LayoutElement) {
  if (
    !element.isConnected ||
    (element.checkVisibility && !element.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true })) ||
    !element.getClientRects().length
  )
    return false;
  return true;
}

export function naturalGeometry(element: LayoutElement): { width: number; height: number } | null {
  if (!measurable(element)) return null;
  const css = element.ownerDocument.defaultView?.getComputedStyle(element);
  if (!css) return null;
  const width = Number.parseFloat(css.width);
  const height = Number.parseFloat(css.height);
  return Number.isFinite(width) && Number.isFinite(height) ? { width, height } : null;
}

/** Unregistered work is immediate; a scope starts here and returns here on re-arm. */
const immediatePolicy = (): GeometryPolicy => ({ reduced: true, transition: { duration: 0 } });

/**
 * An explicitly registered, bounded compound scope. Commit only after a semantic
 * revision is accepted. Observers/environment/input never manufacture revisions.
 * One outer host owns each same-cause axis: descendants lay out at their native
 * destinations before the outer host is measured, not at child spring frames.
 * The scope lives with the component instance that created it, so releasing it
 * ends one generation of owners and the next registration arms an empty one.
 */
export function createMeasuredGeometry(transaction = createMotionTransaction()) {
  const owners = new Set<ReturnType<typeof makeOwner>>();
  const prepared = new Set<ReturnType<typeof makeOwner>>();
  let policy: GeometryPolicy = immediatePolicy();
  let closed = false;
  let flushing = false;
  let committed: { revision: MotionRevision; policy: string; instant: boolean } | null = null;
  const makeOwner = (adapter: Adapter) => {
    const { host, content } = adapter;
    const node = host.current;
    if (!node) throw new Error("Geometry registration requires its committed host");
    const identity = host.identity;
    const registration = transaction.register(node);
    const allocation = adapter.textGeometry && content !== node ? transaction.register(content) : null;
    const values = { width: motionValue(0), height: motionValue(0) };
    const effects: Partial<Record<Axis, Animation>> = {};
    let contentWidth: Animation | null = null;
    let contentLease: MotionLease | null = null;
    let flexBlock: Animation | null = null;
    let hold: Animation | null = null;
    const stops = new Set<() => void>();
    let baseline: GeometryDestination | null = null;
    let lease: MotionLease | null = null;
    let alive = true;
    let running = false;
    let restricted = false;
    let stamp = "";
    let contentRevision = adapter.revision?.() ?? "";
    let writingMode = "";
    let naturalWidth = 0;
    let naturalHeight = 0;
    const naturalChildren = new Map<Element, { width: number; height: number }>();
    let constraints = "";
    const constraintSignature = () =>
      JSON.stringify([
        // An SVG host's `className` is an animated object, not its class text.
        typeof node.className === "string" ? node.className : (node.getAttribute("class") ?? ""),
        ...[
          "width",
          "height",
          "min-width",
          "min-height",
          "max-width",
          "max-height",
          "overflow",
          "padding",
          "box-sizing",
          "display",
          "gap",
        ].map((property) => node.style.getPropertyValue(property)),
      ]);
    let sampled: Partial<Record<Axis, { size: number; velocity: number }>> = {};
    const current = () => alive && host.current === node && host.identity === identity && node.isConnected;
    const release = () => {
      contentWidth?.cancel();
      contentWidth = null;
      contentLease?.cancel();
      contentLease = null;
      flexBlock?.cancel();
      flexBlock = null;
      hold?.cancel();
      hold = null;
      for (const stop of stops) stop();
      stops.clear();
      for (const axis of ["width", "height"] as const) {
        values[axis].stop();
        effects[axis]?.cancel();
        delete effects[axis];
      }
    };
    const cancel = () => {
      lease?.cancel();
      release();
      running = false;
    };
    const owner = {
      adapter,
      node,
      current,
      baseline: () => baseline,
      restricted: () => restricted,
      emitting(axis: Axis) {
        const animation = effects[axis];
        const frames = (animation?.effect as KeyframeEffect | null)?.getKeyframes() ?? [];
        return (
          !!animation &&
          animation.playState !== "idle" &&
          !!lease?.current() &&
          !policy.reduced &&
          policy.available !== false &&
          policy.transition.duration !== 0 &&
          (animation.effect as KeyframeEffect | null)?.target === node &&
          frames.length > 0 &&
          frames.length <= motionLimits.collectionVisuals &&
          frames.some((frame) => axis in frame) &&
          frames.every((frame) =>
            Object.keys(frame).every(
              (key) => key === axis || ["offset", "computedOffset", "easing", "composite"].includes(key),
            ),
          ) &&
          safeEngines()
        );
      },
      capture() {
        sampled = {};
        if (!running || !current()) return;
        const box = naturalGeometry(node);
        if (!box) return;
        for (const axis of adapter.axes) {
          const size = box[axis],
            bounds = baseline?.[axis];
          let velocity = values[axis].getVelocity();
          if (
            (size <= (bounds?.min ?? 0) && velocity < 0) ||
            (size >= (bounds?.max ?? Number.POSITIVE_INFINITY) && velocity > 0)
          )
            velocity = 0;
          sampled[axis] = { size, velocity };
        }
      },
      read(reason: Reason) {
        if (!current() || !measurable(content)) {
          stamp = "";
          return null;
        }
        const result = adapter.measure(reason);
        // `offsetWidth` is an HTML layout shortcut. An SVG host reports the same
        // border box through its resolved geometry properties instead.
        const intrinsic =
          content instanceof HTMLElement
            ? { width: content.offsetWidth, height: content.offsetHeight }
            : (naturalGeometry(content) ?? { width: 0, height: 0 });
        naturalWidth = intrinsic.width;
        naturalHeight = intrinsic.height;
        if (adapter.observeChildren) {
          const children = Array.from(content.children)
            .filter((child) => child !== adapter.decoration)
            .slice(0, motionLimits.collectionVisuals);
          for (const child of naturalChildren.keys())
            if (!children.includes(child)) {
              observer.unobserve(child);
              naturalChildren.delete(child);
            }
          for (const child of children)
            if (child instanceof HTMLElement) {
              if (!naturalChildren.has(child)) observer.observe(child, { box: "border-box" });
              naturalChildren.set(child, { width: child.offsetWidth, height: child.offsetHeight });
            }
          constraints = constraintSignature();
          attributes.takeRecords();
        }
        // RO sizes are border-box layout units; rounding matches offset sizes.
        writingMode = content.ownerDocument.defaultView?.getComputedStyle(content).writingMode ?? "";
        const vertical = /^(vertical|sideways)/.test(writingMode);
        stamp = vertical
          ? `${Math.round(intrinsic.height)}/${Math.round(intrinsic.width)}`
          : `${Math.round(intrinsic.width)}/${Math.round(intrinsic.height)}`;
        contentRevision = adapter.revision?.() ?? "";
        return result;
      },
      release,
      cancel,
      verify(destination: GeometryDestination | null, checks: PixelCheck[]) {
        if (!destination) return null;
        const css = node.ownerDocument.defaultView?.getComputedStyle(node);
        const result = { ...destination };
        for (const axis of adapter.axes) {
          const target = result[axis];
          if (!target) continue;
          const used = Number.parseFloat(css?.[axis] ?? "");
          const min = Math.max(0, target.min ?? 0),
            max = target.max ?? Number.POSITIVE_INFINITY;
          const size = Math.min(max, Math.max(min, target.resting === "auto" ? used : target.size));
          if (!Number.isFinite(used) || !Number.isFinite(size) || max < min) {
            delete result[axis];
            continue;
          }
          const accept = (valid: boolean) => {
            if (!valid) delete result[axis];
            else result[axis] = { ...target, size, ...(target.max === target.size && size < max ? { max: size } : {}) };
          };
          if (used === size) accept(true);
          else checks.push({ doc: node.ownerDocument, axis, size, used, accept });
        }
        return result;
      },
      apply(destination: GeometryDestination | null, revision: MotionRevision | null, animated: Set<Axis>) {
        const previous = baseline;
        baseline = destination ? { ...destination } : null;
        if (!current() || !destination) {
          stamp = "";
          cancel();
          return;
        }
        const axes = (["width", "height"] as const).filter((axis) => destination[axis]);
        const active = running;
        running = false;
        if (revision)
          lease = registration.begin(revision, axes, { collectionVisuals: new Set([node]) }, () => {
            release();
            running = false;
          });
        else {
          cancel();
          lease = null;
        }
        let pending = 0;
        let held: { axis: Axis; size: number } | null = null;
        for (const axis of axes) {
          const target = destination[axis];
          if (!target) continue;
          const min = Math.max(0, target.min ?? 0);
          const max = target.max ?? Number.POSITIVE_INFINITY;
          const valid = Number.isFinite(target.size) && Number.isFinite(min) && max >= min;
          if (!valid) continue;
          const size = Math.min(max, Math.max(min, target.size));
          if (baseline) baseline[axis] = { ...target, size };
          // A crossed axis that would follow the flown axis natively is not a
          // second interpolation: it is held at its measured size for the flight.
          if (target.hold) {
            held = { axis, size };
            continue;
          }
          // This maintained dimension belongs to the adapter, never caller CSS.
          if (target.resting !== undefined) node.style[axis] = target.resting;
          const start = active ? sampled[axis]?.size : (target.origin ?? previous?.[axis]?.size);
          if (
            !lease?.current() ||
            !animated.has(axis) ||
            !target.readable ||
            !target.independent ||
            !Number.isFinite(start) ||
            // A box the writer already occupies is a settled size, not a flight:
            // installing a zero-length effect for a sub-pixel difference would
            // report a finished animation where nothing moved.
            Math.round(start as number) === Math.round(size) ||
            (target.flexBlock && Math.min(max, Math.max(min, start as number)) === size) ||
            typeof node.animate !== "function"
          ) {
            values[axis].jump(size);
            continue;
          }
          values[axis].jump(start as number);
          if (axis === "width" && adapter.destinationWidth && content !== node) {
            const natural = naturalGeometry(content);
            if (natural && typeof content.animate === "function") {
              const width = typeof adapter.destinationWidth === "function" ? adapter.destinationWidth() : natural.width;
              if (width === null || !Number.isFinite(width) || width < 0) continue;
              if (allocation && revision)
                contentLease = allocation.begin(revision, ["width", "min-width", "max-width"], {}, () => {
                  contentWidth?.cancel();
                  contentWidth = null;
                });
              if (!allocation || contentLease?.current())
                contentWidth = content.animate(
                  {
                    width: `${width}px`,
                    ...(allocation ? { minWidth: `${width}px`, maxWidth: `${width}px` } : {}),
                  },
                  { duration: 0, fill: "both" },
                );
              if (contentWidth && contentLease) registerTextGeometry(contentWidth, contentLease, "full");
            }
          }
          // A replace-effect overlays CSS without capturing/restoring caller
          // declarations. Cancelling exposes the latest auto/flex/grid policy.
          if (axis === "height" && target.flexBlock) {
            const naturalFlex = { flexBasis: "auto", flexGrow: "0", flexShrink: "0" };
            flexBlock = node.animate([naturalFlex, naturalFlex], { duration: 0, fill: "both" });
          }
          const initial = { [axis]: `${Math.min(max, Math.max(min, start as number))}px` };
          const effect = node.animate([initial, initial], { duration: 0, fill: "both" });
          effects[axis] = effect;
          if (adapter.textGeometry) registerTextGeometry(effect, lease, "full");
          const permit = lease;
          const write = (value: number) => {
            if (current() && permit.current() && !safeEngines()) {
              cancel();
              return;
            }
            if (current() && permit.current())
              (effect.effect as KeyframeEffect | null)?.setKeyframes({
                [axis]: `${Math.min(max, Math.max(min, value))}px`,
              });
          };
          const unsubscribe = values[axis].on("change", write);
          pending++;
          running = true;
          animateSingleValue(values[axis], size, {
            ...policy.transition,
            velocity: active ? sampled[axis]?.velocity : 0,
            onComplete: () => {
              unsubscribe();
              stops.delete(unsubscribe);
              if (!current() || !permit.current()) return;
              effect.cancel();
              if (effects[axis] === effect) delete effects[axis];
              if (!--pending) {
                running = false;
                contentWidth?.cancel();
                contentWidth = null;
                contentLease?.finish();
                contentLease = null;
                flexBlock?.cancel();
                flexBlock = null;
                hold?.cancel();
                hold = null;
                permit.finish();
              }
            },
          });
          stops.add(unsubscribe);
        }
        if (pending && held && lease?.current()) {
          const pinned = { [held.axis]: `${held.size}px` };
          hold = node.animate([pinned, pinned], { duration: 0, fill: "both" });
          if (adapter.textGeometry) registerTextGeometry(hold, lease, "full");
        }
        if (!pending) lease?.finish();
      },
      dispose() {
        if (!alive) return;
        alive = false;
        owners.delete(owner);
        prepared.delete(owner);
        registration.dispose();
        allocation?.dispose();
        release();
        for (const stop of stops) stop();
        observer.disconnect();
        attributes.disconnect();
        unsubscribeEnvironment();
        for (const event of ["focusin", "beforematch", "pointerdown", "beforeinput"])
          node.removeEventListener(event, input, true);
        view?.removeEventListener("resize", passive);
        view?.visualViewport?.removeEventListener("resize", passive);
        content.ownerDocument.fonts?.removeEventListener("loadingdone", passive);
        if (host.invalidate === owner.dispose) host.invalidate = undefined;
      },
    };
    // An adapter that can name its committed content distinguishes the two causes
    // behind the same box change. A new identity is the content revision the commit
    // path measures: the primitive still holds the box it is about to replace and
    // publishes this revision's destination afterwards, so settling here would jump
    // the shell and leave the commit nothing to animate. Every other box change
    // stays a passive reflow.
    const revisionPending = () => adapter.revision !== undefined && adapter.revision() !== contentRevision;
    const passive = () => {
      if (revisionPending()) return;
      flush(null, "passive");
    };
    const delegated = () =>
      !adapter.maintained &&
      adapter.axes.every((axis) =>
        [...owners].some(
          (parent) => parent !== owner && parent.adapter.axes.includes(axis) && parent.node.contains(node),
        ),
      );
    const input = () => flush(null, "focus");
    const view = node.ownerDocument.defaultView;
    const safeEngines = () => {
      const handles = node.getAnimations();
      return (
        handles.length <= motionLimits.collectionVisuals &&
        handles.every((handle) => {
          if (Object.values(effects).includes(handle) || handle === flexBlock || handle === hold) return true;
          const frames = (handle.effect as KeyframeEffect | null)?.getKeyframes() ?? [];
          return (
            frames.length <= motionLimits.collectionVisuals &&
            frames.every(
              (frame) =>
                !Object.keys(frame).some((key) =>
                  /^(?:width|height|minWidth|maxWidth|minHeight|maxHeight|flexBasis|transform|translate|scale|rotate|padding|gap)$/.test(
                    key,
                  ),
                ),
            )
          );
        })
      );
    };
    const emitted = (target: Element, axis: Axis) =>
      target instanceof HTMLElement &&
      safeEngines() &&
      [...owners].some(
        (other) =>
          other !== owner &&
          other.emitting(axis) &&
          (target === other.node ||
            (!adapter.axes.includes(axis) && adapter.nativeEcho?.(other.node as HTMLElement, target, axis))),
      );
    const observer = new ResizeObserver((entries) => {
      if (delegated()) return;
      // A descendant box that follows the owner's own in-flight geometry overlay
      // is that owner's write, not an independent passive cause: a child layer
      // that fills the animated axis necessarily shrinks and grows with it. A
      // genuine later reflow still reports through its own delivery once no
      // owned axis is emitting.
      const flying = () => (["width", "height"] as const).some((axis) => owner.emitting(axis));
      if (
        adapter.observeChildren &&
        entries.some(({ target }) => {
          const baseline = naturalChildren.get(target);
          if (!baseline || !(target instanceof HTMLElement)) return false;
          const changed =
            (baseline.width !== target.offsetWidth && !emitted(target, "width")) ||
            (baseline.height !== target.offsetHeight && !emitted(target, "height"));
          return changed && !flying();
        })
      ) {
        passive();
        return;
      }
      // A wrapper-free adapter may observe its own natural shell. Its owned
      // WAAPI axis is not a passive layout cause; an unowned axis still is.
      if (adapter.observeChildren && content === node && baseline) {
        const box = naturalGeometry(node);
        if (
          box &&
          (["width", "height"] as const).every(
            (axis) =>
              owner.emitting(axis) ||
              emitted(node, axis) ||
              Math.round(box[axis]) === Math.round(axis === "width" ? naturalWidth : naturalHeight),
          )
        )
          return;
      }
      const entry = entries.find((entry) => entry.target === content);
      const box = entry?.borderBoxSize?.[0];
      if (box && `${Math.round(box.inlineSize)}/${Math.round(box.blockSize)}` === stamp) return;
      passive();
    });
    observer.observe(content, { box: "border-box" });
    const attributes = new MutationObserver((records) => {
      if (
        !delegated() &&
        (view?.getComputedStyle(content).writingMode !== writingMode ||
          (adapter.observeChildren &&
            (constraintSignature() !== constraints ||
              records.some((record) => {
                const decoration = adapter.decoration;
                if (
                  decoration?.parentElement === content &&
                  decoration.inert &&
                  decoration.getAttribute("aria-hidden") === "true" &&
                  view?.getComputedStyle(decoration).position === "absolute" &&
                  decoration.contains(record.target)
                )
                  return false;
                if (decoration?.contains(record.target)) return true;
                if (record.type === "characterData") return record.oldValue !== record.target.nodeValue;
                if (record.type !== "childList") return false;
                // React may replace a textarea's default Text on an equal-value
                // rerender. No content/layout changed, so keep the current owner.
                return (
                  record.addedNodes.length !== record.removedNodes.length ||
                  Array.from(record.addedNodes).some((node, index) => {
                    const removed = record.removedNodes[index];
                    return node.nodeType !== 3 || removed?.nodeType !== 3 || node.nodeValue !== removed.nodeValue;
                  })
                );
              }))))
      )
        passive();
    });
    attributes.observe(content, {
      attributes: true,
      attributeFilter: ["style", "class"],
      ...(adapter.observeChildren
        ? { childList: true, characterData: true, characterDataOldValue: true, subtree: true }
        : {}),
    });
    const unsubscribeEnvironment = subscribeMotionEnvironment(node.ownerDocument, (state) => {
      restricted = state.hidden || state.immediate || state.reduced;
      if (restricted) passive();
    });
    for (const event of ["focusin", "beforematch", "pointerdown", "beforeinput"])
      node.addEventListener(event, input, true);
    view?.addEventListener("resize", passive);
    view?.visualViewport?.addEventListener("resize", passive);
    content.ownerDocument.fonts?.addEventListener("loadingdone", passive);
    host.invalidate = owner.dispose;
    return owner;
  };
  const flush = (revision: MotionRevision | null, reason: Reason) => {
    if (closed || flushing) return;
    flushing = true;
    try {
      const registered = [...owners];
      for (const owner of registered) if (!owner.current()) owner.apply(null, null, new Set());
      const group = registered.filter((owner) => owner.current());
      // Preflight before visible-box capture, then release and resolve native
      // destinations in batches. Scalar callbacks never measure layout.
      const delegated = (owner: (typeof group)[number], axis: Axis) =>
        group.some(
          (parent) => parent !== owner && parent.adapter.axes.includes(axis) && parent.node.contains(owner.node),
        );
      const participants = group.filter((owner) => owner.adapter.axes.some((axis) => !delegated(owner, axis)));
      if (!collectMotionVisuals(new Set(participants.map((owner) => owner.node)))) {
        for (const owner of group) owner.apply(null, null, new Set());
        return;
      }
      for (const owner of participants) if (!prepared.has(owner)) owner.capture();
      for (const owner of group) owner.release();
      const destinations = new Map<(typeof group)[number], GeometryDestination | null>();
      const maintained = group.filter((owner) => owner.adapter.maintained);
      const depth = (owner: (typeof group)[number]) =>
        group.filter((parent) => parent !== owner && parent.node.contains(owner.node)).length;
      // Native maintained dimensions resolve leaf-first in depth batches. This
      // is semantic layout work, never a collection of decorative child springs.
      for (const level of [...new Set(maintained.map(depth))].sort((a, b) => b - a)) {
        const batch = maintained.filter((owner) => depth(owner) === level);
        for (const owner of batch) destinations.set(owner, owner.read(reason));
        for (const owner of batch)
          for (const axis of owner.adapter.axes) {
            const resting = destinations.get(owner)?.[axis]?.resting;
            if (resting !== undefined) owner.node.style[axis] = resting;
          }
      }
      for (const owner of participants) if (!destinations.has(owner)) destinations.set(owner, owner.read(reason));
      const checks: PixelCheck[] = [];
      for (const [owner, destination] of destinations) destinations.set(owner, owner.verify(destination, checks));
      verifyPixels(checks);
      const immediate =
        policy.reduced || policy.available === false || policy.transition.duration === 0 || !revision?.current();
      for (const owner of group) {
        const active = owner.node.ownerDocument.activeElement;
        const focused = owner.node.contains(active) && !owner.adapter.focusSafe?.(active);
        const axes = new Set<Axis>();
        if (!immediate && !focused && !owner.restricted())
          for (const axis of owner.adapter.axes) if (!delegated(owner, axis)) axes.add(axis);
        owner.apply(destinations.get(owner) ?? null, revision, axes);
      }
    } catch (error) {
      for (const owner of owners) owner.apply(null, null, new Set());
      throw error;
    } finally {
      prepared.clear();
      flushing = false;
    }
  };
  return {
    /** Known accepted content/policy only. Descendant layout callbacks need
     * natural destination allocation, while the parent retains its true origin. */
    prepare() {
      if (closed || flushing) return;
      const group = [...owners].filter((owner) => owner.current());
      const participants = group.filter((owner) =>
        owner.adapter.axes.some(
          (axis) =>
            !group.some(
              (parent) => parent !== owner && parent.adapter.axes.includes(axis) && parent.node.contains(owner.node),
            ),
        ),
      );
      if (!collectMotionVisuals(new Set(participants.map((owner) => owner.node)))) {
        for (const owner of group) owner.apply(null, null, new Set());
        prepared.clear();
        return;
      }
      for (const owner of participants)
        if (!prepared.has(owner)) {
          owner.capture();
          prepared.add(owner);
        }
      for (const owner of group) owner.release();
    },
    /**
     * A scope belongs to a component instance, not to one commit: React's
     * development remount runs a mount whose cleanup has already released this
     * scope. Registration therefore arms the next generation of the same instance
     * instead of failing on a scope the instance still owns. `dispose` already
     * removed every owner, capture and committed revision, so this starts from the
     * same empty, immediate state a fresh controller starts in.
     */
    register(adapter: Adapter) {
      if (closed) {
        closed = false;
        policy = immediatePolicy();
        committed = null;
      }
      const owner = makeOwner(adapter);
      owners.add(owner);
      committed = null;
      return owner.dispose;
    },
    commit(revision: MotionRevision, next: GeometryPolicy) {
      policy = next;
      const signature = JSON.stringify(next);
      if (committed?.revision === revision && committed.policy === signature) return;
      const instant = next.reduced || next.available === false || next.transition.duration === 0;
      const restoring = committed?.revision === revision && committed.instant && !instant;
      committed = { revision, policy: signature, instant };
      flush(restoring ? null : revision, "commit");
    },
    settle() {
      flush(null, "passive");
    },
    /** Release every owner of this generation. A later registration re-arms it. */
    dispose() {
      closed = true;
      for (const owner of [...owners]) owner.dispose();
      owners.clear();
      prepared.clear();
      policy = immediatePolicy();
      committed = null;
    },
  };
}
