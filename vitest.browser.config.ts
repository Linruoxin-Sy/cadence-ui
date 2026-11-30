import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

/**
 * The fast lane (docs/testing.md). One pass, in a real browser, and nothing else.
 *
 * It exists because the full `vitest.config.ts` contract engine answers questions this
 * project no longer asks while it is in rapid iteration: per-property motion ownership,
 * budget evidence and installed-payload audits. Those lanes stay runnable by hand
 * (`pnpm test:full`, `pnpm test:e2e`) but they are not in `pnpm check` and not in CI.
 *
 * Browser mode is the whole point: jsdom needs mocked `getComputedStyle`, `offsetWidth`
 * and `PointerEvent`, and every one of those mocks is a place where a component can look
 * correct in a test and break in a browser. Chromium is already a Playwright dependency
 * of this repo, so the lane adds no new download on a working checkout.
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(process.cwd()) },
  },
  test: {
    include: ["tests/smoke/**/*.test.tsx"],
    testTimeout: 30_000,
    hookTimeout: 30_000,
    reporters: ["default"],
    browser: {
      enabled: true,
      provider: "playwright",
      headless: true,
      screenshotFailures: false,
      // One engine. Cross-browser proof is a release concern, not an iteration one.
      instances: [{ browser: "chromium" }],
    },
  },
});
