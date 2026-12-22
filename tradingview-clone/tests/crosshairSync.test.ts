import { describe, expect, it } from "vitest";
import { candleSpan, syncTarget } from "../shared/crosshairSync";
import type { Bar } from "../shared/math";

const bar = (time: number): Bar => ({ time, open: 1, high: 1, low: 1, close: 1, volume: 1 });
// 1m candles from 10:00 (36000) for 3 hours, the chart showing only the last 60.
const minutes = Array.from({ length: 180 }, (_, i) => bar(36000 + i * 60));
const lastHour = { from: 120, to: 179 };

describe("syncTarget (15m crosshair in a 1m chart)", () => {
  it("lands on the first minute of the hovered 15m candle and shades its 15 minutes", () => {
    const t = syncTarget(minutes, 36000 + 150 * 60, 900, 60, lastHour)!;
    expect(t.index).toBe(150);
    expect(t.band).toEqual({ start: 36000 + 150 * 60, end: 36000 + 165 * 60 });
    expect(t.scrollTo).toBeNull();
  });

  it("scrolls a candle that is out of view to the middle, keeping the zoom", () => {
    const t = syncTarget(minutes, 36000 + 30 * 60, 900, 60, lastHour)!;
    expect(t.index).toBe(30);
    // Centre of the 15 minutes 30..44, same width (59 candles) as before.
    expect(t.scrollTo).toEqual({ from: 37 - 29.5, to: 37 + 29.5 });
  });

  it("has no candle for a time before the loaded history or after the last candle", () => {
    expect(syncTarget(minutes, 36000 - 3600, 900, 60, lastHour)).toBeNull();
    expect(syncTarget(minutes, 36000 + 200 * 60, 900, 60, lastHour)).toBeNull();
  });

  it("takes the first candle when the other candle reaches into the loaded history", () => {
    const t = syncTarget(minutes, 36000 - 300, 900, 60, lastHour)!;
    expect(t.index).toBe(0);
    expect(t.band).toEqual({ start: 36000, end: 36000 + 600 });
  });

  it("does not shade anything for a finer chart's crosshair (1m in a 15m chart)", () => {
    const quarters = Array.from({ length: 20 }, (_, i) => bar(36000 + i * 900));
    const t = syncTarget(quarters, 36000 + 3 * 900 + 8 * 60, 60, 900, { from: 0, to: 19 })!;
    expect(t.index).toBe(3);
    expect(t.band).toBeNull();
    expect(t.scrollTo).toBeNull();
  });
});

describe("candleSpan", () => {
  it("is one interval, but not across a gap such as the weekend", () => {
    const bars = [bar(0), bar(900), bar(900 + 2 * 86400)];
    expect(candleSpan(bars, 0, 900, false)).toBe(900);
    expect(candleSpan(bars, 1, 900, false)).toBe(900);
    expect(candleSpan(bars, 2, 900, false)).toBe(900);
  });

  it("is the distance to the next candle for candles without fixed length (ticks, Renko)", () => {
    const bars = [bar(0), bar(37), bar(400)];
    expect(candleSpan(bars, 0, 1, true)).toBe(37);
    expect(candleSpan(bars, 1, 1, true)).toBe(363);
  });
});
