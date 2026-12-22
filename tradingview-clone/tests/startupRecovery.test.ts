import { describe, expect, it } from "vitest";
import { AUTO_RELOAD_GAP_MS, isChunkLoadError, keysToReset, mayAutoReload } from "../shared/startupRecovery";

describe("startup recovery", () => {
  it("resets only the chart view and caches, never journal, demo, alerts or keys", () => {
    const keys = [
      "chartai.layout.v1",
      "chartai.layout.v1.chart2",
      "chartai.workspace.v1",
      "chartai.currentLayout.v1",
      "chartai.binanceSymbols.v1",
      "chartai.venueMarkets.v1.kraken",
      "chartai.journal.v1",
      "chartai.demo.v1",
      "chartai.alerts.v1",
      "chartai.notes.v1",
      "chartai.watchlists.v1",
      "chartai.claude.v1",
      "chartai.sync.v1",
      "other.app",
    ];
    expect(keysToReset(keys)).toEqual([
      "chartai.layout.v1",
      "chartai.layout.v1.chart2",
      "chartai.workspace.v1",
      "chartai.currentLayout.v1",
      "chartai.binanceSymbols.v1",
      "chartai.venueMarkets.v1.kraken",
    ]);
  });

  it("recognises missing script parts in Safari, Chrome and Firefox", () => {
    expect(isChunkLoadError(new TypeError("Importing a module script failed."))).toBe(true);
    expect(isChunkLoadError(new TypeError("Failed to fetch dynamically imported module: https://x/assets/App-1.js"))).toBe(true);
    expect(isChunkLoadError(new TypeError("error loading dynamically imported module"))).toBe(true);
    expect(isChunkLoadError(new TypeError("Cannot read properties of null (reading 'symbol')"))).toBe(false);
  });

  it("reloads by itself at most once a minute", () => {
    expect(mayAutoReload(0, 1_000_000)).toBe(true);
    expect(mayAutoReload(1_000_000, 1_000_000 + AUTO_RELOAD_GAP_MS - 1)).toBe(false);
    expect(mayAutoReload(1_000_000, 1_000_000 + AUTO_RELOAD_GAP_MS)).toBe(true);
  });
});
