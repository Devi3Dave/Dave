/**
 * What ChartAI does when it cannot start (src/startupGuard.ts): which saved keys a "reset view" removes and what a
 * reload loop guard allows. Pure, so it can be tested without a browser.
 */

/** Saved state of ChartAI: every localStorage key with this prefix. */
export const APP_PREFIX = "chartai.";

/**
 * Keys that "Ansicht zurücksetzen" removes: the charts (symbol, interval, indicators, drawings, settings) and the
 * window layout. Journal, demo account, alerts, watchlists, notes, API keys and sync settings stay.
 */
export function isViewKey(key: string): boolean {
  return key === "chartai.workspace.v1" || key === "chartai.currentLayout.v1" || key === "chartai.layout.v1" || key.startsWith("chartai.layout.v1.");
}

/** Keys that are rebuilt by themselves (market lists, caches): safe to drop when the app is stuck. */
export function isCacheKey(key: string): boolean {
  return key.startsWith("chartai.binanceSymbols.") || key.startsWith("chartai.venueMarkets.");
}

/** The keys a reset removes, from all keys of the device. */
export function keysToReset(keys: string[]): string[] {
  return keys.filter((k) => isViewKey(k) || isCacheKey(k));
}

/** A loaded script part (chunk) that the server no longer has, usually after an update while the app was asleep. */
export function isChunkLoadError(e: unknown): boolean {
  const msg = String((e as Error)?.message ?? e);
  return /dynamically imported module|Importing a module script failed|error loading dynamically imported|Failed to fetch|Load failed|ChunkLoadError/i.test(msg);
}

/** At most one automatic reload in this time, so a broken build cannot reload forever. */
export const AUTO_RELOAD_GAP_MS = 60_000;

export function mayAutoReload(lastReloadAt: number, now: number): boolean {
  return !(now - lastReloadAt < AUTO_RELOAD_GAP_MS);
}
