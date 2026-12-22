// Where the crosshair of another chart lands in this one (multi-chart layouts, e.g. 15m left and 1m right).
//
// The time is the start of the hovered candle in the other chart, `span` how long that candle lasts.
// Like TradingView's crosshair sync, the line stands at the candle containing that time. On a finer
// time frame (1m next to 15m) the whole span of the other candle is marked, so the 15 one-minute
// candles that make up the hovered 15-minute candle can be seen at a glance.

import type { Bar } from "./math";
import { barIndexAt } from "./replay";

export interface SyncTarget {
  /** Candle the vertical line goes to. */
  index: number;
  /** The other chart's candle covers several candles here: its time span, to be shaded. */
  band: { start: number; end: number } | null;
  /** The candle is scrolled out of view: the logical range that brings it to the middle (same zoom). */
  scrollTo: { from: number; to: number } | null;
}

/**
 * How long candle `i` lasts: up to the next candle, at most one interval (a weekend gap is not part of
 * Friday's last candle). Charts whose candles have no fixed length (ticks, Renko, range bars) use the
 * distance to the next candle.
 */
export function candleSpan(bars: Bar[], i: number, intervalSec: number, irregular: boolean): number {
  if (i < 0 || i >= bars.length) return 0;
  const next = bars[i + 1];
  const gap = next ? next.time - bars[i].time : intervalSec;
  return irregular ? Math.max(1, gap) : Math.max(1, Math.min(gap, intervalSec));
}

/**
 * Where another chart's crosshair (`time`, lasting `span` seconds) lands in `bars`, or null when this
 * chart has no candle for it (before the loaded history, after the last candle).
 */
export function syncTarget(
  bars: Bar[],
  time: number,
  span: number,
  intervalSec: number,
  visible: { from: number; to: number } | null,
): SyncTarget | null {
  const n = bars.length;
  if (n === 0 || !Number.isFinite(time)) return null;
  let index = barIndexAt(bars, time);
  // The other candle started before our first loaded one but reaches into it.
  if (index < 0) {
    if (time + span <= bars[0].time) return null;
    index = 0;
  }
  // A time after the last candle (empty space on the right of the other chart) has no candle here.
  const step = n > 1 ? bars[n - 1].time - bars[n - 2].time : intervalSec;
  if (index === n - 1 && time >= bars[n - 1].time + step) return null;

  const band = span > intervalSec * 1.5 ? { start: Math.max(time, bars[0].time), end: time + span } : null;
  let scrollTo: SyncTarget["scrollTo"] = null;
  if (visible && (index < visible.from || index > visible.to)) {
    // Centre on the middle of the other candle's span, so all of it is in view where the zoom allows.
    const last = band ? Math.max(index, barIndexAt(bars, band.end - 1)) : index;
    const centre = (index + last) / 2;
    const width = Math.max(20, visible.to - visible.from);
    scrollTo = { from: centre - width / 2, to: centre + width / 2 };
  }
  return { index, band, scrollTo };
}
