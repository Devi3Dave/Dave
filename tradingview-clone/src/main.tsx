import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { isChunkLoadError } from "../shared/startupRecovery";
import { markStarted, showStartupError, tryAutoReload } from "./startupGuard";
import { markAppStarted, startSync } from "./sync";
import "./styles.css";

/** Longest wait for the sync before the app starts anyway (sync itself gives up after 4 s, this is the hard limit). */
const SYNC_WAIT_MS = 6_000;

/** A render error anywhere would otherwise unmount the whole app and leave a black screen (src/startupGuard.ts). */
class StartupBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    showStartupError(error, "Anzeige");
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

async function boot() {
  // The stores read localStorage when they load, so the newest state of the other device comes first (src/sync.ts).
  // A sync that fails or hangs must never keep the app from starting.
  await Promise.race([startSync().catch((e: unknown) => console.warn("Sync beim Start fehlgeschlagen", e)), new Promise((r) => setTimeout(r, SYNC_WAIT_MS))]);
  let App: (typeof import("./App"))["default"];
  try {
    App = (await import("./App")).default;
  } catch (e) {
    // Usually a script part of an older build that the server no longer has: load the newest build once by itself.
    if (isChunkLoadError(e) && tryAutoReload()) return;
    showStartupError(e, "Laden");
    return;
  }
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <StartupBoundary>
        <App />
      </StartupBoundary>
    </StrictMode>,
  );
  markStarted();
  markAppStarted();
}

boot().catch((e: unknown) => showStartupError(e, "Start"));

// Safari zooms the whole page on a pinch (iPad, Mac trackpad); the app zooms only inside the chart.
document.addEventListener("gesturestart", (e) => e.preventDefault(), { passive: false });

// The service worker only matters for the installed (standalone) web app.
if (import.meta.env.PROD && import.meta.env.VITE_STANDALONE === "true" && "serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => undefined));
}
