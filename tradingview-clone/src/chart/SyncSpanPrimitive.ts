import type { IPrimitivePaneRenderer, IPrimitivePaneView, ISeriesPrimitive, SeriesAttachedParameter, Time } from "lightweight-charts";
import { withAlpha } from "./DrawingsPrimitive";

/**
 * What another chart's crosshair covers in this one: the time span of its hovered candle (a 15m candle
 * shaded over its 15 one-minute candles) or, when this chart has no candles for that moment, a short note.
 */
export class SyncSpanPrimitive implements ISeriesPrimitive<Time> {
  private requestUpdate: (() => void) | null = null;
  private span: { start: number; end: number } | null = null;
  private note: string | null = null;
  private color = "#787b86";
  private readonly view: IPrimitivePaneView;

  constructor(private readonly timeToX: (time: number) => number | null) {
    const renderer: IPrimitivePaneRenderer = {
      draw: (target) =>
        target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
          if (!this.note) return;
          ctx.save();
          ctx.font = "12px -apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, sans-serif";
          ctx.textBaseline = "middle";
          const w = ctx.measureText(this.note).width + 16;
          const x = Math.max(4, (mediaSize.width - w) / 2);
          const y = mediaSize.height / 2;
          ctx.fillStyle = withAlpha(this.color, 0.85);
          ctx.beginPath();
          ctx.roundRect(x, y - 12, w, 24, 4);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.fillText(this.note, x + 8, y);
          ctx.restore();
        }),
      drawBackground: (target) =>
        target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
          if (!this.span) return;
          const x1 = this.timeToX(this.span.start);
          const x2 = this.timeToX(this.span.end);
          if (x1 === null || x2 === null || x2 < 0 || x1 > mediaSize.width || x2 - x1 < 1) return;
          ctx.save();
          ctx.fillStyle = withAlpha(this.color, 0.14);
          ctx.fillRect(x1, 0, x2 - x1, mediaSize.height);
          ctx.restore();
        }),
    };
    this.view = { renderer: () => renderer, zOrder: () => "top" };
  }

  attached(param: SeriesAttachedParameter<Time>) {
    this.requestUpdate = param.requestUpdate;
  }

  detached() {
    this.requestUpdate = null;
  }

  paneViews() {
    return [this.view];
  }

  set(span: { start: number; end: number } | null, note: string | null, color: string) {
    if (this.span?.start === span?.start && this.span?.end === span?.end && this.note === note && this.color === color) return;
    this.span = span;
    this.note = note;
    this.color = color;
    this.requestUpdate?.();
  }
}
