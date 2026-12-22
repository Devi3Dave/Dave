import { afterEach, describe, expect, it, vi } from "vitest";
import { loadMarketData, standInFor } from "../shared/marketData";
import { setProxyBase } from "../shared/proxy";
import { parseVenueSymbol } from "../shared/venues";

const T0 = Date.parse("2026-12-22T08:00:00Z") / 1000;

afterEach(() => {
  vi.unstubAllGlobals();
  setProxyBase("");
});

/** Answers like Devi's relay on 2026-12-22: Kraken Futures 526, Kraken spot normal OHLC. */
function fakeFetch(futuresStatus: number) {
  return async (input: string) => {
    const url = String(input);
    if (url.includes("futures.kraken.com")) return new Response("error code: 526", { status: futuresStatus });
    if (url.includes("api.kraken.com/0/public/OHLC")) {
      return new Response(JSON.stringify({ error: [], result: { XXBTZUSD: [[T0, "100", "110", "90", "105", "104", "7", 3], [T0 + 900, "105", "106", "101", "102", "103", "4", 2]], last: T0 + 900 } }), { status: 200 });
    }
    throw new TypeError("Load failed");
  };
}

describe("Kraken Futures stand-in", () => {
  it("maps a Kraken perpetual to Kraken spot of the same coin", () => {
    expect(standInFor(parseVenueSymbol("KRAKEN:BTCUSD.P")!)).toMatchObject({ kind: "spot", pair: { base: "BTC", quote: "USD" } });
    expect(standInFor(parseVenueSymbol("KRAKEN:PF_ETHUSD")!)).toMatchObject({ kind: "spot", pair: { base: "ETH", quote: "USD" } });
    expect(standInFor(parseVenueSymbol("KRAKEN:BTCUSD")!)).toBeNull();
    expect(standInFor(parseVenueSymbol("BYBIT:BTCUSDT.P")!)).toBeNull();
  });

  it("shows Kraken spot candles with a notice when the relay gets HTTP 526", async () => {
    setProxyBase("https://chartai-proxy.example.workers.dev");
    vi.stubGlobal("fetch", fakeFetch(526));
    const data = await loadMarketData("KRAKEN:BTCUSD.P", "15m", 100);
    expect(data.symbol).toBe("KRAKEN:BTCUSD.P");
    expect(data.source).toBe("venue");
    expect(data.bars.map((b) => b.close)).toEqual([105, 102]);
    expect(data.notice).toContain("HTTP 526");
    expect(data.notice).toContain("Kraken Spot BTC/USD");
  });

  it("keeps the error when the stand-in has no candles either", async () => {
    vi.stubGlobal("fetch", async () => {
      throw new TypeError("Load failed");
    });
    vi.stubGlobal("WebSocket", undefined);
    await expect(loadMarketData("KRAKEN:BTCUSD.P", "15m", 100)).rejects.toThrow(/Kraken/);
  });
});
