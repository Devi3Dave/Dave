import { makeBackup } from "../shared/sync";
import { APP_PREFIX, isChunkLoadError, keysToReset, mayAutoReload } from "../shared/startupRecovery";
import { saveFile } from "./saveFile";

/**
 * Safety net for the start of ChartAI. Before, any error while starting (a saved state the app could not read, a script
 * part missing after an update, a sync that never answered) left only the dark background: a black screen without any
 * hint. Now the app shows what went wrong and offers to reload, to load the newest version or to reset the chart view.
 * Plain DOM, no React and no stores, so it also works when exactly those fail. Must not import the stores.
 */

const RELOAD_KEY = "chartai.startupReloadAt";
const PANEL_ID = "startup-error";

function lastAutoReload(): number {
  try {
    return Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
  } catch {
    return 0;
  }
}

/** Reloads once by itself (e.g. a script part from before an update is gone); returns false if that was just tried. */
export function tryAutoReload(): boolean {
  if (!mayAutoReload(lastAutoReload(), Date.now())) return false;
  try {
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return false;
  }
  void loadNewest();
  return true;
}

/** Throws away the offline copy of the app (service worker and its cache) and loads everything fresh from the server. */
export async function loadNewest() {
  try {
    const regs = (await navigator.serviceWorker?.getRegistrations()) ?? [];
    await Promise.all(regs.map((r) => r.unregister()));
  } catch {
    // no service worker
  }
  try {
    const names = (await globalThis.caches?.keys()) ?? [];
    await Promise.all(names.filter((n) => n.startsWith("chartai")).map((n) => caches.delete(n)));
  } catch {
    // no cache
  }
  location.reload();
}

function allEntries(): [string, string][] {
  const out: [string, string][] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(APP_PREFIX)) out.push([k, localStorage.getItem(k) ?? ""]);
    }
  } catch {
    // storage unavailable
  }
  return out;
}

function saveBackup() {
  const backup = makeBackup(Object.fromEntries(allEntries()), __APP_VERSION__, new Date());
  return saveFile(`ChartAI-Sicherung-${backup.exported.slice(0, 10)}.json`, JSON.stringify(backup), "application/json");
}

/** Removes only the chart view (charts, indicators, drawings, window layout) and caches; journal, demo, alerts stay. */
function resetView() {
  for (const k of keysToReset(allEntries().map(([k]) => k))) {
    try {
      localStorage.removeItem(k);
    } catch {
      // stays
    }
  }
  location.reload();
}

function describe(e: unknown): string {
  if (e instanceof Error) return `${e.name}: ${e.message}`;
  return String(e);
}

/** Shows the help panel instead of the black screen (once; later errors are added to the details). */
export function showStartupError(e: unknown, where: string) {
  console.error(`ChartAI start (${where})`, e);
  document.getElementById("boot-splash")?.remove();
  const existing = document.getElementById(PANEL_ID);
  const detail = `${where}: ${describe(e)}`;
  if (existing) {
    const pre = existing.querySelector("pre");
    if (pre && !pre.textContent?.includes(detail)) pre.textContent += `\n${detail}`;
    return;
  }
  const chunk = isChunkLoadError(e);
  const panel = document.createElement("div");
  panel.id = PANEL_ID;
  panel.setAttribute("role", "alert");
  panel.innerHTML = `
    <div class="startup-card">
      <h1>ChartAI konnte nicht starten</h1>
      <p class="startup-why"></p>
      <div class="startup-actions">
        <button type="button" data-act="newest" class="primary">Neueste Version laden</button>
        <button type="button" data-act="reload">Neu laden</button>
        <button type="button" data-act="backup">Sicherung speichern</button>
        <button type="button" data-act="reset">Ansicht zurücksetzen</button>
      </div>
      <p class="startup-hint">„Ansicht zurücksetzen“ setzt nur Charts, Indikatoren, Zeichnungen und Fensteraufteilung zurück. Journal, Demokonto, Alarme, Watchlists, Notizen und Schlüssel bleiben erhalten. Speichere vorher eine Sicherung, wenn du sicher gehen willst (später über ☁ → Datei importieren wiederherstellbar).</p>
      <details><summary>Technische Details</summary><pre></pre></details>
      <p class="startup-version"></p>
    </div>`;
  (panel.querySelector(".startup-why") as HTMLElement).textContent = chunk
    ? "Ein Teil der App ließ sich nicht laden. Meist liegt das an einem Update, während die App lange im Hintergrund lag, oder an fehlendem Netz. „Neueste Version laden“ behebt das in der Regel."
    : "Beim Start ist ein Fehler aufgetreten, oft wegen eines gespeicherten Zustands, den diese Version nicht lesen kann. Versuche zuerst „Neueste Version laden“, sonst „Ansicht zurücksetzen“.";
  (panel.querySelector("pre") as HTMLElement).textContent = detail;
  (panel.querySelector(".startup-version") as HTMLElement).textContent = `Version ${__APP_VERSION__}`;
  panel.addEventListener("click", (ev) => {
    const act = (ev.target as HTMLElement).closest("button")?.dataset.act;
    if (act === "newest") void loadNewest();
    else if (act === "reload") location.reload();
    else if (act === "backup") void saveBackup();
    else if (act === "reset") resetView();
  });
  document.body.appendChild(panel);
}

/** Note that the app is on screen: errors from now on are ordinary errors, not a failed start. */
export function markStarted() {
  document.getElementById("boot-splash")?.remove();
  (window as { __chartaiStarted?: boolean }).__chartaiStarted = true;
}
