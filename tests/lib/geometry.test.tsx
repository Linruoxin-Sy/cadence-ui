import { describe, expect, it } from "vitest";
import { clampMeasuredSize, measureOrigin, type OriginRect } from "@/registry/cadence/lib/geometry";
import { createMeasuredGeometry } from "@/registry/cadence/lib/measured-geometry";
import { createMotionTransaction } from "@/registry/cadence/lib/motion-transaction";

const rect = (left: number, top: number, width: number, height: number): OriginRect => ({
  left,
  top,
  width,
  height,
});

describe("measureOrigin", () => {
  it("returns the inverted transform that starts the handoff at its source", () => {
    expect(measureOrigin(rect(100, 50, 80, 20), rect(20, 100, 40, 20))).toEqual({
      x: 80,
      y: -50,
      scaleX: 2,
      scaleY: 1,
    });
  });

  it("falls back to scale 1 when the destination has not been laid out", () => {
    expect(measureOrigin(rect(0, 0, 10, 10), rect(0, 0, 0, 0))).toEqual({
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
    });
  });
});

describe("clampMeasuredSize", () => {
  it("never renders a measured size below the closed size", () => {
    expect(clampMeasuredSize(98.4, 100)).toBe(100);
    expect(clampMeasuredSize(140, 100)).toBe(140);
  });
});

describe("createMeasuredGeometry", () => {
  /** React's development remount releases a mount and runs it again on the same
   * instance, so a released scope must arm its next generation rather than stay
   * permanently unusable. */
  const adapter = (host: HTMLElement) => ({
    host: { current: host },
    content: host,
    axes: ["height"] as const,
    measure: () => null,
  });

  it("arms the next generation of a scope its owner instance released", () => {
    const host = document.createElement("div");
    document.body.append(host);
    const controller = createMeasuredGeometry(createMotionTransaction());
    controller.register(adapter(host))();
    controller.dispose();
    expect(() => controller.register(adapter(host))()).not.toThrow();
    expect(() => controller.settle()).not.toThrow();
    host.remove();
  });

  it("does no work while the released scope has no owner", () => {
    const host = document.createElement("div");
    document.body.append(host);
    const transaction = createMotionTransaction();
    const controller = createMeasuredGeometry(transaction);
    controller.register(adapter(host))();
    controller.dispose();
    expect(() => {
      controller.prepare();
      controller.settle();
      controller.commit(transaction.revision("content", "released"), { reduced: false, transition: { duration: 300 } });
    }).not.toThrow();
    host.remove();
  });
});
