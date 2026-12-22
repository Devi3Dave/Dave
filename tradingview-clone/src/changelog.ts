/** One released version of ChartAI. */
export interface Release {
  version: string;
  /** Release day, YYYY-MM-DD. */
  date: string;
  title: string;
  changes: string[];
}

/**
 * Version history shown in the app (version badge → Versionshistorie), newest first.
 * Every version bump adds an entry on top; a test checks the first one matches package.json.
 * Written from the commit messages of each version.
 */
export const CHANGELOG: Release[] = [
  {
    version: "0.74.1",
    date: "2026-12-22",
    title: "Fadenkreuz landet im 1m-Chart an der richtigen Stelle",
    changes: [
      "Fährst du im 15m-Chart über eine Kerze, springt der 1m-Chart daneben zu dieser Zeit, wenn sie gerade nicht zu sehen ist (der Zoom bleibt), und zeigt dort das Fadenkreuz",
      "Die ganze Zeitspanne der Kerze (z. B. die 15 Minuten einer 15m-Kerze) wird im feineren Chart grau hinterlegt",
      "Liegt die Zeit vor den geladenen Kerzen des anderen Charts, steht dort „Keine Kerzen vor … geladen“, statt dass das Fadenkreuz einfach fehlt",
    ],
  },
  {
    version: "0.74.0",
    date: "2026-12-22",
    title: "Kraken Futures lädt wieder (Ersatzverlauf von Kraken Spot)",
    changes: [
      "Liefert Kraken Futures keine Kerzen (im Browser gesperrt, oder über den eigenen Proxy z. B. „HTTP 526“), zeigt der Chart den Verlauf von Kraken Spot derselben Münze (z. B. BTC/USD) statt einer roten Fehlermeldung",
      "Der Live-Kurs kommt weiter direkt von Kraken Futures; ein gelber Hinweis über dem Chart und im Aktualitäts-Nachweis sagt, dass der Verlauf Ersatz ist",
      "Aktualitäts-Nachweis: Bei einem Ladefehler steht unter „Datenquelle“ jetzt der Fehler statt dauerhaft „lädt …“",
    ],
  },
  {
    version: "0.73.0",
    date: "2026-12-22",
    title: "Kein schwarzer Bildschirm mehr beim Start",
    changes: [
      "Beim Öffnen erscheint sofort „ChartAI wird geladen …“ statt eines leeren dunklen Fensters",
      "Kann die App nicht starten, zeigt sie jetzt den Grund und Knöpfe: „Neueste Version laden“, „Neu laden“, „Sicherung speichern“ und „Ansicht zurücksetzen“ (setzt nur Charts, Indikatoren, Zeichnungen und Fensteraufteilung zurück; Journal, Demokonto, Alarme und Notizen bleiben)",
      "Fehlt nach einem Update ein Teil der alten App-Version, lädt ChartAI einmal selbst die neueste Version",
      "Dauert der Start länger als 15 Sekunden, bietet der Ladebildschirm „Neueste Version laden“ an",
      "Hängt das Netz, startet die installierte App nach 4 Sekunden aus ihrer Offline-Kopie; die Synchronisierung hält den Start höchstens 6 Sekunden auf",
      "Ein gespeicherter Chart- oder Fensterzustand, den die App nicht lesen kann, wird übergangen statt den Start abzubrechen",
    ],
  },
  {
    version: "0.72.0",
    date: "2026-11-03",
    title: "Heller Hintergrund und Kerzenfarben nach TradingView",
    changes: [
      "Chart-Einstellungen → „Hintergrund & Kerzen“: Chart dunkel oder hell (weiß) wie bei TradingView",
      "Kerzenfarben für steigend und fallend wählbar, nur aus TradingViews eigener Farbpalette (Rot, Orange, Gelb, Grün, Mint, Cyan, Blau, Violett, Lila, Pink in je 10 Abstufungen)",
      "Je Hintergrund werden nur Farben angeboten, die darauf gut lesbar sind (mindestens 3:1 Kontrast nach WCAG 2.1); dunkel und hell speichern ihre Farben getrennt",
      "Vorlagen: „TradingView“ (#089981 / #F23645) und „Klassisch“ (#26A69A / #EF5350, bisherige ChartAI-Farben, nur auf dunkel)",
      "Gilt für Kerzen, Hohlkerzen, Balken, Heikin Ashi, Baseline, Kagi und die übrigen Kerzen-Charttypen sowie für die OHLC-Werte in der Legende",
    ],
  },
  {
    version: "0.71.0",
    date: "2026-11-02",
    title: "Achsen einstellen: Zeitraum und Preisbereich",
    changes: [
      "Neuer Knopf ⇔ unten an der Preisachse öffnet „Achsen einstellen“",
      "Zeitachse (X): sichtbaren Zeitraum wählen, z. B. 15 Min, 2 Std, 2 Tage, 1 Monat oder 1 Jahr, oder frei mit Zahl und Einheit (Minuten bis Jahre). Der Zeitraum bleibt beim Wechsel von Symbol oder Zeiteinheit und bei ⟲ erhalten; „Standard“ zeigt wieder die letzten rund 160 Kerzen",
      "Zeitachse „Von – Bis“: einen festen Ausschnitt mit Datum und Uhrzeit anzeigen",
      "Preisachse (Y): Auto oder manuell mit Min und Max; ⤓ übernimmt den gerade sichtbaren Bereich. „A“ schaltet wieder auf Auto",
      "Hinweise, wenn der Zeitraum kürzer als wenige Kerzen ist oder mehr Verlauf verlangt, als geladen ist",
    ],
  },
  {
    version: "0.70.0",
    date: "2026-11-01",
    title: "Seitenleisten-Knopf fest am rechten Rand",
    changes: [
      "Der Knopf ✦ zum Ein- und Ausblenden der rechten Seitenleiste sitzt jetzt fest am rechten Bildschirmrand und scrollt nicht mehr mit der oberen Leiste mit. Kein Scrollen bis ganz nach rechts mehr nötig, auf Mac und iPad",
    ],
  },
  {
    version: "0.69.0",
    date: "2026-10-30",
    title: "Feste Skalen und eigene Achsen",
    changes: [
      "Indikatoren mit festem Wertebereich zeigen immer ihre ganze Skala: RSI, MFI, Stochastik, Stoch RSI, ADX, Aroon, Ultimate Oscillator, Connors RSI, STC und Choppiness 0 bis 100, Williams %R −100 bis 0, CMF −1 bis 1. Ihre typischen Grenzlinien (z. B. 30/70 oder 20/80) sind dabei. CVD, Volumen, MACD & Co. skalieren weiter automatisch",
      "Liegen mehrere Indikatoren in einem Fenster, bekommt jeder automatisch seine eigene Achse: z. B. RSI rechts, CVD links. Indikatoren mit derselben festen Skala (RSI und Stochastik) teilen sich eine Achse. Ab der dritten Skala in einem Fenster skaliert der Indikator ohne sichtbare Achse",
      "Der Schalter „Skala mit dem Fenster teilen“ entfällt, das passiert jetzt von selbst",
    ],
  },
  {
    version: "0.68.0",
    date: "2026-10-30",
    title: "Journal: Strategie oder Ausführung?",
    changes: [
      "Neue Karte im Journal-Dashboard: regelkonforme Trades (alle Playbook-Regeln abgehakt, kein Fehler) gegen Trades mit gebrochener Regel oder Fehler – Trefferquote, Erwartungswert in R, Profit-Faktor, Netto. So siehst du, ob die Strategie oder die Ausführung das Problem ist",
      "Take-Profit pro Trade eintragen; das Journal zeigt das geplante Chance-Risiko-Verhältnis",
      "Erwartungswert wahlweise in R (Schalter $/R), max. Drawdown jetzt auch in R, dazu die längste Gewinnserie",
      "Hinweis bei zu wenig Daten: Playbooks und Berichte markieren alles unter 30 Trades (Faustregel), beim Ändern der Regeln eines benutzten Playbooks kommt eine Warnung",
      "Neuer Bericht „Regeltreue“",
    ],
  },
  {
    version: "0.67.0",
    date: "2026-10-30",
    title: "Indikatoren in ein Fenster verschieben",
    changes: [
      "⇅ in der Legende jedes Indikators verschiebt ihn wie bei TradingView: ins Fenster darüber oder darunter, in ein neues Fenster oder ins Hauptchart. So liegen z. B. RSI und CVD zusammen in einem Fenster",
      "Im gemeinsamen Fenster skaliert jeder weitere Indikator auf seine eigenen Werte, damit RSI (0–100) und CVD (Millionen) beide lesbar bleiben. Bei ähnlichen Werten (z. B. RSI und Stoch RSI) schaltest du „Skala mit dem Fenster teilen“ ein",
      "Die Fenster-Aufteilung wird mit dem Layout, in Vorlagen und mit ☁ Sync gespeichert. Claude kann Indikatoren ebenfalls zusammenlegen („leg CVD zum RSI“)",
    ],
  },
  {
    version: "0.66.0",
    date: "2026-10-30",
    title: "Screenshots im Journal",
    changes: [
      "📷 An jeden Trade kannst du jetzt Screenshots anhängen: beim Eintragen oder in der Trade-Ansicht über „＋ Bild“ (Dateien oder Fotos), „📈 Chart aufnehmen“ für den aktuellen Chart, am Mac auch per Hineinziehen oder ⌘V",
      "Tippen auf ein Bild zeigt es groß, mit ‹ › blätterst du, 🗑 löscht es. In der Trade-Liste zeigt 📷, welche Trades Bilder haben",
      "Die Bilder werden verkleinert und im Browser gespeichert. Sie reisen nicht mit ☁ Sync (dafür wären sie zu groß), aber mit „⤓ Backup“: das Backup enthält jetzt auch die Screenshots",
    ],
  },
  {
    version: "0.65.0",
    date: "2026-10-30",
    title: "Journal neu: Dashboard, Kalender, Tagebuch, Playbooks",
    changes: [
      "📒 Das Journal ist umgebaut nach dem Vorbild von TradeZella: oben Tabs für Dashboard, Tagebuch, Trades, Berichte, Playbooks und Notizbuch, dazu ein Zeitraum-, Symbol- und Playbook-Filter für alle Seiten",
      "Dashboard: Netto-Ergebnis, Erwartungswert, Profit-Faktor, Trefferquote, Tage im Plus und Ø Gewinn/Verlust als Kacheln, ein Journal-Score von 0–100 (aufgebaut wie der Zella Score), kumulierte Kurve und Ergebnis je Tag",
      "Kalender: jeder Handelstag grün oder rot mit Ergebnis und Anzahl Trades, rechts die Summe jeder Woche; ein Tipp öffnet den Tag",
      "Tagebuch: jeder Tag mit Kurve, Kennzahlen, seinen Trades und einer Tagesnotiz",
      "Trade-Ansicht: Tippen auf einen Trade zeigt alle Werte, Playbook-Regeln zum Abhaken, Tags, Fehler, Sterne-Bewertung und Notiz; „Im Chart öffnen“ springt zum Symbol",
      "Berichte nach Wochentag, Uhrzeit, Monat, Symbol, Long/Short, Playbook, Setup, Tags, Fehlern, Haltedauer, R und Bewertung",
      "Playbooks: eigene Strategien mit Regeln, je Playbook Ergebnis, Trefferquote und Regeltreue. Die bisherige Percoco-Checkliste ist jetzt das erste Playbook, deine alten Häkchen bleiben erhalten",
      "Notizbuch mit Ordnern und Vorlagen (Plan vor Handelsbeginn, Tages- und Wochenrückblick, Trading-Plan)",
      "Import einer CSV-Datei deiner Börse oder deines Brokers; das Backup sichert jetzt auch Playbooks und Notizen. Alle bisherigen Trades bleiben unverändert",
    ],
  },
  {
    version: "0.64.0",
    date: "2026-10-29",
    title: "Heatmap auch für andere Börsen",
    changes: [
      "Die Liquidations-Heatmap lädt jetzt auch Paare anderer Börsen wie KRAKEN:BTCUSD.P; bisher blieb sie bei „Lade Heatmap …“ hängen",
      "Kraken-Perps kommen dabei wie im Chart über deinen eigenen Proxy. Open Interest gibt es nur von Binance, deshalb rechnet die Heatmap dort mit dem Volumen („nur Volumen“)",
    ],
  },
  {
    version: "0.63.0",
    date: "2026-10-29",
    title: "Sync einfacher: über GitHub oder als Datei",
    changes: [
      "☁ Sync geht jetzt auch ohne Cloudflare: einen GitHub-Schlüssel erstellen (der Link füllt alles vor), einfügen, Verbinden. Der Stand liegt in einem geheimen Gist in deinem GitHub-Konto",
      "Das iPad verbindest du wie bisher mit dem Kopplungslink; der Weg über den eigenen Cloudflare Worker bleibt wählbar",
      "Neu im ☁-Fenster: Exportieren und Importieren als Datei, ohne Einrichtung über iCloud Drive oder AirDrop, auch als Sicherung",
    ],
  },
  {
    version: "0.62.0",
    date: "2026-10-28",
    title: "Sync zwischen Mac und iPad",
    changes: [
      "Neu oben: ☁ Sync. Charts, Indikatoren, Zeichnungen, Layouts, Vorlagen, Alarme, Watchlisten, Journal, Demo-Konto und Einstellungen gleichen sich automatisch zwischen deinen Geräten ab",
      "Läuft über deinen eigenen Cloudflare Worker mit einem kleinen Speicher (KV) und einem geheimen Schlüssel; Anleitung Schritt für Schritt in proxy/README.md. Den neuen worker.js-Code dafür einmal in Cloudflare einfügen",
      "Beim Öffnen holt ChartAI zuerst den neuesten Stand; ein neuer Stand vom anderen Gerät wird übernommen, sobald du ChartAI nach vorne holst oder kurz nichts tippst",
      "Abgleich Eintrag für Eintrag, die spätere Änderung gewinnt: eine Zeichnung am Mac und ein Alarm am iPad bleiben beide erhalten",
      "Das iPad verbindest du mit einem Kopplungslink (AirDrop oder Notizen); API-Schlüssel für Claude und Twelve Data bleiben auf dem jeweiligen Gerät",
    ],
  },
  {
    version: "0.61.1",
    date: "2026-10-28",
    title: "EU-Schalter wirkt sofort",
    changes: [
      "⚙ → EUR- und USDC-Paare stellt jetzt auch den geladenen Chart um: aus BTC/USDT wird z. B. BTC/EUR, beim Ausschalten wieder BTC/USDT. Bisher galt der Schalter nur für das nächste Asset, das du auswählst",
      "Unter dem Schalter steht, was passiert ist oder warum nicht: z. B. dass Perps und Futures keine EUR-Paare haben oder dass die Börse für die Münze kein EUR- oder USDC-Paar führt",
      "Bei Binance findet der EU-Modus die Euro-Paare auch dann, wenn die vollständige Marktliste nicht lädt",
    ],
  },
  {
    version: "0.61.0",
    date: "2026-10-28",
    title: "Aufgeräumte Asset-Suche",
    changes: [
      "Asset-Auswahl ruhiger wie die Symbolsuche von TradingView: oben ein Suchfeld, darunter die Rubriken und für Krypto nur noch eine Zeile mit Börse (Auswahlliste) und Spot / Perp",
      "Selten Gebrauchtes steckt im ⚙ neben den Rubriken: EUR- und USDC-Paare (EU-Modus), MiCA-Info, Verbindungstest mit eigenem Proxy und Demo-Assets zeigen",
      "Was auf dem iPad keine echten Kurse hat (Demo-Daten), ist ausgeblendet, auch ganze Rubriken wie Forex; mit einem Twelve-Data-Schlüssel oder ⚙ → Demo-Assets zeigen erscheinen sie wieder. Börsen, die der Browser sperrt, bleiben ohne funktionierenden Proxy weiter ausgeblendet",
      "Das gewählte Asset ist markiert (✓ und hinterlegt) und steht oben in der Suche mit Börse und Form",
      "Der lange Hilfetext der Suche ist unter „Suchtipps“ zusammengeklappt, die MiCA-Punkte an den Börsen sind in die MiCA-Info gewandert",
    ],
  },
  {
    version: "0.60.1",
    date: "2026-10-28",
    title: "Proxy: Startseite statt Fehler 403",
    changes: [
      "Öffnest du die Adresse deines Proxys im Browser, zeigt er „✓ ChartAI-Proxy läuft“ und wie es weitergeht, statt „origin not allowed“ (403). Dafür den neuen worker.js-Code einmal in Cloudflare einfügen und Deploy tippen",
    ],
  },
  {
    version: "0.60.0",
    date: "2026-10-28",
    title: "Gesperrte Börsen über deinen eigenen Proxy",
    changes: [
      "Eigener Proxy (kostenloser Cloudflare Worker, Anleitung unter 🩺 Test): damit laden auch KuCoin, BitMEX, die Kraken-Perps und die Binance-Optionen, die der Browser sonst sperrt",
      "Der Proxy reicht nur öffentliche Kurse weiter: nur Lesen, nur die Börsen-Adressen, nur von deiner ChartAI-Seite, ohne Login und ohne Schlüssel",
      "Mit Proxy erscheinen KuCoin und BitMEX wieder in der Börsenauswahl, bei Kraken lässt sich Perp wählen; Bitfinex und Bitstamp laden ihre Marktlisten über den Proxy, wenn der direkte Abruf scheitert",
      "🩺 Test zeigt, ob der Proxy läuft, und markiert, was „über Proxy“ kommt",
    ],
  },
  {
    version: "0.59.0",
    date: "2026-10-28",
    title: "Übersichtlichere Börsenauswahl",
    changes: [
      "Was der Browser nicht laden kann, ist aus der Auswahl verschwunden: KuCoin und BitMEX, die Perpetuals von Kraken und die Binance-Optionen; auch die Suche zeigt sie nicht mehr",
      "Klar sichtbar, was geladen ist: der Asset-Knopf zeigt Börse und Form (z. B. Kraken · Spot), die Chart-Legende Börse, Form und Paar (Kraken · Spot · BTC/USD)",
      "War KuCoin oder BitMEX gewählt, startet die Auswahl wieder bei Binance",
    ],
  },
  {
    version: "0.58.0",
    date: "2026-10-28",
    title: "Binance-Perps wieder live",
    changes: [
      "Binance hat die Futures-Streams aufgeteilt: Trades, Kerzen und Liquidationen kommen nur noch über fstream.binance.com/market, das Orderbuch über /public. Live-Kurse der Binance-Perps (auch Gold, Öl und Aktien-Perps) laufen damit wieder",
      "Binance-Optionen (eapi.binance.com) sperrt der Browser (CORS); sie sind jetzt als gesperrt markiert",
    ],
  },
  {
    version: "0.57.0",
    date: "2026-10-28",
    title: "Börsen nach dem Verbindungstest: Bitfinex über WebSocket, Sperren markiert",
    changes: [
      "Bitfinex lädt die Kerzen über den WebSocket, wenn der Browser den Abruf sperrt (nur die neuesten Kerzen)",
      "⛔ an der Börse in der Asset-Auswahl: KuCoin und BitMEX lassen sich im Browser nicht laden, bei Kraken die Perpetuals nicht (CORS-Sperre der Börse, laut Verbindungstest in Safari)",
      "Deribit ohne Spot: Deribit leitet Spot an Coinbase weiter und liefert dafür keine Kerzen, die Auswahl lädt bei Deribit die Perpetuals",
      "🩺 Test bricht einen hängenden Schritt nach 30 Sekunden ab, statt bei „Teste …“ stehen zu bleiben",
    ],
  },
  {
    version: "0.56.0",
    date: "2026-10-28",
    title: "„Load failed“ bei manchen Börsen: WebSocket-Ausweg und Verbindungstest",
    changes: [
      "Sperrt der Browser den Kerzen-Abruf einer Börse (CORS, in Safari „Load failed“), laden Kraken Spot, Bitget und Deribit die Kerzen über ihren WebSocket; Kraken und Bitget liefern so nur die neuesten Kerzen",
      "Statt „Load failed“ nennt der Fehler jetzt die Börse: „… lässt den Abruf aus dem Browser nicht zu (CORS) oder ist gerade nicht erreichbar“",
      "🩺 Test in der Asset-Auswahl: prüft pro Börse mit BTC die Kerzen (REST und WebSocket), die Live-Kurse und die Marktliste und zeigt, ob Charts laden",
    ],
  },
  {
    version: "0.55.0",
    date: "2026-10-28",
    title: "EU-Modus, Länderfilter und MiCA-Info",
    changes: [
      "EU-Modus (🇪🇺 EUR/USDC in der Asset-Auswahl): Krypto lädt bei der gewählten Börse das Euro-Paar statt USDT, z. B. KRAKEN:BTCEUR, sonst USDC, EURC oder USD; die Suche zeigt diese Paare zuerst",
      "MiCA-Info: pro Börse Lizenzstatus (✓ lizenziert, ⏳ beantragt, ✕ keine), Gesellschaft, Land, Aufsicht, Datum, Dienste, Derivate nach MiFID II und Quellen, Stand 28.10.2026",
      "Wohnsitzland wählen: zeigt pro Börse, ob Spot und Derivate dort erlaubt sind; auf Wunsch blendet die Börsenzeile nicht erlaubte Börsen aus. Ein EU-Land schaltet beim ersten Mal den EU-Modus ein",
      "Lizenziert laut Recherche: Coinbase (CSSF), Kraken (Central Bank of Ireland), OKX (MFSA), Bybit (FMA), Bitstamp (CSSF), KuCoin (FMA, Betrieb unklar); Bitget beantragt; Binance, Bitfinex, Deribit und BitMEX ohne Lizenz. Nur ein Hinweis, keine Rechtsberatung",
    ],
  },
  {
    version: "0.54.0",
    date: "2026-10-28",
    title: "Bitget, KuCoin, Deribit, BitMEX und Krypto-Optionen",
    changes: [
      "Neue Börsen: Bitget (Spot, USDT-/USDC-/Coin-Perpetuals, Coin-Futures), KuCoin (Spot, Perpetuals, Futures), Deribit (Spot, Perpetuals, Futures), BitMEX (Spot, Perpetuals wie XBTUSD, Futures)",
      "Optionen als Chart: Deribit (DERIBIT:BTC-27MAR26-100000-C), OKX (OKX:BTC-USD-260327-100000-C) und Binance (BINANCE:BTC-260327-100000-C); Bybit bietet keine öffentlichen Options-Kerzen",
      "Suche nach Optionen mit „btc call 100000“, „eth put“ oder „btc option“; ohne solche Wörter bleiben die tausenden Optionen ausgeblendet",
      "KuCoin streamt öffentlich nur mit Anmelde-Token, darum laden KuCoin-Charts jede Minute neu statt live",
    ],
  },
  {
    version: "0.53.0",
    date: "2026-10-28",
    title: "Krypto: alle Handelspaare, Perpetuals und Futures",
    changes: [
      "Perpetuals wie bei TradingView mit „.P“: BINANCE:BTCUSDT.P (USDⓈ-M), BINANCE:BTCUSD.P (COIN-M), BYBIT, OKX, KRAKEN (PF_), BITFINEX (F0)",
      "Futures mit Laufzeit unter dem Namen der Börse, z. B. BINANCE:BTCUSDT_260327, OKX:BTC-USD-260327, BYBIT:BTCUSDT-27MAR26, KRAKEN:FF_XBTUSD_260327",
      "Asset-Auswahl: neben der Börse jetzt „Spot“ oder „Perp“; Coinbase und Bitstamp haben keine öffentlichen Perpetuals",
      "Suche zeigt alle Märkte der gewählten Börse (Spot-Paare aller Quoten, Perpetuals, Futures), z. B. „btc perp“ oder „eth futures“",
      "Kerzen und Live-Trades kommen direkt von der jeweiligen Börse; Markt-Listen werden 12 Stunden zwischengespeichert",
    ],
  },
  {
    version: "0.52.0",
    date: "2026-10-28",
    title: "FVG im Stil von Nephew_Sam_",
    changes: [
      "Neuer Indikator „FVG (Nephew_Sam_)“ unter Muster, zusätzlich zum bisherigen FVG",
      "Nachbau nach der öffentlichen Beschreibung des TradingView-Indikators, da dessen Code nicht öffentlich ist (Quelle: Annäherung)",
      "Einfache Drei-Kerzen-Lücke ohne Zusatzfilter, Chart-Zeitrahmen plus bis zu drei höhere Zeitrahmen",
      "Gefüllt per Docht oder Schlusskurs an der fernen Kante; gefüllte Lücken löschen oder grau stehen lassen",
      "Feste Länge in Kerzen, „Auf Kerzenschluss warten“ für höhere Zeitrahmen, Labels ein- und ausblendbar, Alarm bei neuer Lücke",
    ],
  },
  {
    version: "0.51.2",
    date: "2026-10-27",
    title: "Fadenkreuz-Sync mit dem Finger",
    changes: [
      "Fadenkreuz-Sync folgt jetzt dem Chart, in dem du zuletzt mit Finger oder Maus warst, statt dem „Hover“-Zustand",
      "Auf dem iPad blieb dieser am zuletzt angetippten Chart hängen: Bewegungen im anderen Chart kamen nicht an, und bei Live-Kursen sprang das Fadenkreuz zwischen beiden Zeitpunkten hin und her",
      "Nach dem Loslassen des Fingers bleibt das Fadenkreuz in allen Charts stehen, wie im berührten Chart",
    ],
  },
  {
    version: "0.51.1",
    date: "2026-10-27",
    title: "Versionshistorie passt aufs iPad",
    changes: [
      "Das Fenster der Versionshistorie wird nicht mehr abgeschnitten und liegt sauber über allen anderen Inhalten (auch über Hinweisen und Werkzeug-Menüs)",
      "Titel und Suche bleiben stehen, nur die Liste der Versionen scrollt",
      "Auf dem iPad und in kleinen Fenstern nutzt das Fenster die sichtbare Höhe und hält Abstand zu Home-Leiste und Rand",
    ],
  },
  {
    version: "0.51.0",
    date: "2026-10-27",
    title: "Krypto-Rankings wie CoinMarketCap",
    changes: [
      "Neue Vollbild-Seite 🏆 Rankings: alle Coins nach Marktkapitalisierung mit Rang, Kurs, 1 h, 24 h, 7 T, 30 T, Marktkapitalisierung, Volumen, Volumen/Marktkap., Umlauf und 7-Tage-Verlauf",
      "Oben der Gesamtmarkt: Marktkapitalisierung mit 24-h-Veränderung, Volumen, BTC- und ETH-Dominanz, Anzahl Coins",
      "Gewinner und Verlierer (ohne Stablecoins und Kleinst-Volumen), Suche, Sortieren per Spaltenkopf, Watchlist-Stern, USD oder EUR, Top 250 bis 1000",
      "Klick auf den Namen zeigt Umlauf, Maximalmenge, FDV, 24-h-Hoch/-Tief und Allzeithoch, Klick aufs Kürzel öffnet das Binance-USDT-Paar im Chart",
      "Quelle: CoinGecko API ohne Schlüssel (optional eigener Demo-Schlüssel), bei Ausfall CoinPaprika; CoinMarketCap selbst erlaubt keine Abfragen aus dem Browser",
      "Ohne erreichbare Quelle zeigt die Seite deutlich markierte Beispieldaten",
      "Fehlerzeile im Krypto-Screener steht wieder ganz lesbar über der Tabelle",
    ],
  },
  {
    version: "0.50.3",
    date: "2026-10-27",
    title: "Vollbild bleibt bei Esc",
    changes: [
      "Esc beendet in Safari auf dem Mac kein Vollbild-Fenster mehr, sondern bricht nur noch in ChartAI ab (Zeichnen, Auswahl, Menüs, Dialoge)",
      "Vollbild verlassen geht weiter über ⌃⌘F oder den grünen Fensterknopf",
    ],
  },
  {
    version: "0.50.2",
    date: "2026-10-27",
    title: "Fadenkreuz-Sync bei mehreren Charts",
    changes: [
      "Liegt der Zeitpunkt in einem anderen Chart außerhalb des sichtbaren Bereichs, verschwindet dort das Fadenkreuz, statt am Rand zu kleben und eine falsche Zeit anzuzeigen",
      "Zeigt der Cursor in den leeren Bereich rechts von der letzten Kerze, bleibt das Fadenkreuz in den anderen Charts nicht mehr auf deren letzter Kerze stehen",
    ],
  },
  {
    version: "0.50.1",
    date: "2026-10-27",
    title: "Ruhiges Fadenkreuz in Nachbarcharts",
    changes: [
      "Fadenkreuz-Sync: In den anderen Charts erscheint nur noch die senkrechte Zeitlinie, wie bei TradingView",
      "Die waagrechte Linie und das Preisschild sprangen dort bisher bei jeder Kerze auf deren Schlusskurs und zappelten",
      "Sobald der Zeiger in einen Chart kommt, hat er dort wieder das volle Fadenkreuz",
    ],
  },
  {
    version: "0.50.0",
    date: "2026-10-27",
    title: "Risiko-Rechner",
    changes: [
      "Neuer Risiko-Rechner im Rechner: Trading-Budget und Risiko in % eintragen, ergibt den möglichen Verlust pro Trade",
      "Betrag lässt sich mit einem Tipp als 1 R für alle anderen Rechner übernehmen",
      "Tabelle 0,5–10 % mit Verlust pro Trade und Verlusten in Folge bis −50 %, Grafik Kontostand nach Verlustserien",
    ],
  },
  {
    version: "0.49.1",
    date: "2026-10-27",
    title: "Rechner: Fib-Extension nachvollziehbarer",
    changes: ["Fibonacci-Extension zeigt zusätzlich die Spalte „Faktor × Spanne“ (1,618 / 2,618 / 3,618 × Impulsspanne) neben dem Kursziel ab C"],
  },
  {
    version: "0.49.0",
    date: "2026-10-27",
    title: "Notizen",
    changes: [
      "Notizen-Panel in der Seitenleiste: Ideen und Setups pro Symbol oder allgemein festhalten",
      "Anheften, bearbeiten, löschen und durchsuchen; Tipp auf ein anderes Symbol öffnet es im Chart",
      "Claude kann Notizen speichern und lesen (add_note, list_notes)",
    ],
  },
  {
    version: "0.48.0",
    date: "2026-10-27",
    title: "Strategietester und Limit-/Stop-Orders",
    changes: [
      "Strategietester in der Seitenleiste: MA-Kreuzung, RSI, MACD, Bollinger, Supertrend und Kanal-Ausbruch",
      "Bericht mit Nettogewinn, Profitfaktor, max. Drawdown, Equity-Kurve, Trade-Liste und Pfeilen im Chart",
      "Claude kann Strategien selbst testen (backtest_strategy)",
      "Demo-Konto: Limit- und Stop-Orders mit verschiebbarer Linie im Chart, Liste wartender Orders",
      "Positionen zu 25 % oder 50 % teilweise schließen",
    ],
  },
  {
    version: "0.47.0",
    date: "2026-10-27",
    title: "Versionen und Historie in der App",
    changes: [
      "Tipp auf die Versionsnummer öffnet ein Menü: aktuelle Version, Build, nach Updates suchen",
      "Versionshistorie mit Datum und Änderungen jeder Version, durchsuchbar",
    ],
  },
  {
    version: "0.46.0",
    date: "2026-10-27",
    title: "Benannte Chart-Layouts",
    changes: [
      "Layout speichern (⌘/Strg+S), als Kopie speichern, umbenennen, neu anlegen und wechseln",
      "Automatisches Speichern nach 1,5 s, sonst Punkt für ungespeicherte Änderungen",
      "Jedes Layout merkt sich alle Charts mit Symbol, Zeiteinheit, Charttyp, Indikatoren und Zeichnungen",
    ],
  },
  {
    version: "0.45.0",
    date: "2026-10-27",
    title: "Tick- und Bereichs-Charts, Objektbaum, Gehe zu",
    changes: [
      "Zeiteinheiten-Menü mit den Gruppen Ticks, Sekunden, Minuten, Stunden, Tage und Bereiche wie in TradingView",
      "1/10/100/1000 Ticks und 1/10/100/1000 Bereiche aus Binance-Trades, eigene wie 50T oder 25R",
      "Objektbaum und Datenfenster in der Seitenleiste: alle Indikatoren und Zeichnungen, Werte unter dem Fadenkreuz",
      "Gehe zu Datum (Alt+G oder Kalender-Knopf unter dem Chart)",
    ],
  },
  {
    version: "0.44.0",
    date: "2026-10-27",
    title: "37 weitere Zeichenwerkzeuge",
    changes: [
      "Pitchforks, Regressionstrend, Fibonacci-Kanal und -Zeitzonen, Gann-Box und -Fächer",
      "Harmonische und Chartmuster (XABCD, Cypher, ABCD, Kopf-Schulter, Dreieck), Elliott-Wellen",
      "Preis- und Datumsbereich, Anchored VWAP, Formen, Notizen, Preislabel und Emojis",
      "Werkzeugleiste gruppiert wie in TradingView, mit verschiebbarer Favoritenleiste",
    ],
  },
  {
    version: "0.43.0",
    date: "2026-10-27",
    title: "Alle 21 Charttypen aus dem TradingView-Menü",
    changes: [
      "Neu: Volumenkerzen, Linie mit Markierungen, HLC-Fläche, Säulen, Hoch-Tief, Volumen-Footprint, TPO, Session-Volumenprofil, Kagi, Point & Figure und Range",
      "Deutsche Namen und Gruppen wie in TradingView",
      "Kagi nach Nison, Point & Figure nach du Plessis/Dorsey, Range-Bars nach Nicolellis; Größen per ATR oder fest in den Chart-Einstellungen",
    ],
  },
  {
    version: "0.42.0",
    date: "2026-10-27",
    title: "Quelle hinter jedem Indikator",
    changes: [
      "Jeder Indikator zeigt in der Liste und in seinen Einstellungen, woher seine Formel stammt",
      "Kennzeichen: TA-Lib geprüft, Original-Formel, Börsendaten, Annäherung oder Schätzung",
      "Die Suche findet Indikatoren auch über ihre Quelle",
    ],
  },
  {
    version: "0.41.1",
    date: "2026-10-27",
    title: "Tastenkürzel-Liste nutzt die ganze Bildschirmhöhe",
    changes: ["Liste füllt die sichtbare Höhe, auf breiten Bildschirmen zweispaltig", "Gruppen-Knöpfe springen zum jeweiligen Abschnitt"],
  },
  {
    version: "0.41.0",
    date: "2026-10-27",
    title: "TradingView-Tastenkürzel",
    changes: [
      "Die gängigen Kürzel aus der TradingView-Dokumentation, mit Mac-Varianten",
      "Liste (⌘/ oder ⌨) durchsuchbar; Kürzel hinzufügen, verschieben, entfernen und zurücksetzen",
      "Wiederholen (Redo) für Zeichnungen",
    ],
  },
  {
    version: "0.40.0",
    date: "2026-10-26",
    title: "Krypto von Coinbase, Kraken, Bybit, OKX, Bitstamp und Bitfinex",
    changes: [
      "Symbole wie COINBASE:BTCUSD oder KRAKEN:ETHEUR mit Kerzen und Live-Trades der jeweiligen Börse, ohne Schlüssel",
      "Börsen-Auswahl für Krypto in der Asset-Auswahl",
      "Spreads auch über verschiedene Börsen",
    ],
  },
  {
    version: "0.39.1",
    date: "2026-10-26",
    title: "Dialoge und Menüs passen auf den Bildschirm",
    changes: ["Safaris Scrollbalken verdeckt die Favoriten-Sterne nicht mehr", "Alle Dialoge und Menüs bleiben in der sichtbaren Höhe und scrollen"],
  },
  {
    version: "0.39.0",
    date: "2026-10-26",
    title: "Percoco-Workflow",
    changes: [
      "FVG eines höheren Zeitrahmens im kleineren Chart (z. B. 15m-FVGs im 1m-Chart)",
      "Eingebauter Arbeitsbereich „Percoco 15m + 1m“",
      "Long/Short-Werkzeug mit festem Risikobetrag statt Prozent",
      "Alarme auf neuen CHoCH/BOS und neue FVG",
      "Journal-Checkliste: 15m-FVG-Reaktion, CHoCH 1m, FVG 1m",
    ],
  },
  {
    version: "0.38.1",
    date: "2026-10-26",
    title: "Chart-Einstellungen passen auf den Bildschirm",
    changes: ["Titel und Knöpfe bleiben stehen, nur der Inhalt scrollt", "Auf breiten Bildschirmen zweispaltig"],
  },
  {
    version: "0.38.0",
    date: "2026-10-26",
    title: "Footprint-Chart",
    changes: ["Kauf- und Verkaufsvolumen je Preisstufe in jeder Kerze"],
  },
  {
    version: "0.37.0",
    date: "2026-10-26",
    title: "Indikator auf Indikator",
    changes: ["Indikatoren wie gleitende Durchschnitte, Bollinger, RSI oder MACD lassen sich auf die Linie eines anderen Indikators anwenden"],
  },
  {
    version: "0.36.0",
    date: "2026-10-26",
    title: "Watchlists und Krypto-Screener",
    changes: [
      "Mehrere Watchlists in der Seitenleiste mit Kurs und 24-h-Änderung",
      "Vollbild-Screener über alle Binance-USDT-Paare, sortier- und filterbar, mit RSI und Abstand zu SMA 50/200",
    ],
  },
  {
    version: "0.35.0",
    date: "2026-10-26",
    title: "Intrabar-Replay",
    changes: ["Das Replay baut jede Kerze aus einem kleineren Zeitrahmen Stück für Stück auf (z. B. 1m im 1h-Chart)"],
  },
  {
    version: "0.34.0",
    date: "2026-10-26",
    title: "Volumenprofile und TPO",
    changes: ["Volumenprofil für den sichtbaren Bereich", "Session-Volumenprofil je Tag, Woche oder Monat", "Market Profile (TPO), alle mit POC und Value Area"],
  },
  {
    version: "0.33.0",
    date: "2026-10-26",
    title: "Symbole vergleichen und Spread-Charts",
    changes: ["Bis zu fünf weitere Symbole als Linie über dem Chart, Preisachse in Prozent", "Spread-Charts wie BTCUSDT/ETHUSDT oder BTCUSDT - ETHUSDT"],
  },
  {
    version: "0.32.0",
    date: "2026-10-26",
    title: "Chartdaten als CSV exportieren",
    changes: ["Zeit, OHLC, Volumen und jede sichtbare Indikatorlinie, aus dem Kontextmenü oder den Chart-Einstellungen"],
  },
  {
    version: "0.31.0",
    date: "2026-10-26",
    title: "Bis zu acht Charts pro Layout",
    changes: ["Neue Layouts: drei nebeneinander, 3 × 2 und 4 × 2", "Synchron: Symbol, Zeiteinheit, Fadenkreuz und Zeitbereich"],
  },
  {
    version: "0.30.0",
    date: "2026-10-26",
    title: "Sekunden-Charts und eigene Zeiteinheiten",
    changes: ["1s, 5s, 15s und 30s für Binance-Krypto", "Neu: 3m, 45m, 2h, 3h, 6h, 8h, 12h und 3D", "Eigene Zeiteinheiten bis eine Woche (z. B. 7m, 90s, 2D)"],
  },
  {
    version: "0.29.0",
    date: "2026-10-26",
    title: "Hohle Kerzen, Stufenlinie, Basislinie, Renko und Line Break",
    changes: ["Renko und Line Break nach Steve Nison", "Indikatoren und Zeichnungen arbeiten auf den Bricks"],
  },
  {
    version: "0.28.0",
    date: "2026-10-26",
    title: "Alarme und Börsenkurse",
    changes: ["Alarme auf Preis, Indikatoren, Linien und Zonen, mit Ton und Hinweis", "Aktien, Indizes und Forex über einen eigenen Twelve-Data-Schlüssel"],
  },
  {
    version: "0.27.0",
    date: "2026-10-26",
    title: "Aktualisieren-Knopf und automatische Wiederverbindung",
    changes: ["Live-Daten verbinden sich nach Abbruch, Ruhezustand oder Netzwechsel neu", "Aktualisieren-Knopf in der Kopfleiste und im Aktualitäts-Nachweis"],
  },
  {
    version: "0.26.0",
    date: "2026-10-26",
    title: "Craig-Percoco-Setup komplett",
    changes: ["Sessions Tokio/London/New York und Linie bei 9:30 New York", "RSI mit Wolken und Divergenzen", "FVG mit optionaler 50-%-Linie, Fib-Extension mit Level 3,618"],
  },
  {
    version: "0.25.0",
    date: "2026-10-26",
    title: "Marktstruktur (CHoCH / BOS)",
    changes: ["Indikator nach smart-money-concepts, gegen dessen Referenzwerte geprüft"],
  },
  {
    version: "0.24.0",
    date: "2026-10-26",
    title: "Vorlage „Craig Percoco“",
    changes: ["15m-FVG und RSI 14, nur öffentlich belegte Elemente"],
  },
  {
    version: "0.23.0",
    date: "2026-10-26",
    title: "Indikatoren gegen TA-Lib und Originalquellen geprüft",
    changes: ["Korrekturen an Parabolic SAR, Hull MA, McGinley Dynamic und Fisher Transform", "Referenztest mit 33 Reihen aus TA-Lib"],
  },
  {
    version: "0.22.1",
    date: "2026-10-26",
    title: "Asset-Auswahl: Sterne frei",
    changes: ["Hinweise verdecken die Favoriten-Sterne nicht mehr"],
  },
  {
    version: "0.22.0",
    date: "2026-10-26",
    title: "Fair Value Gaps",
    changes: ["Neuer Indikator Fair Value Gaps (FVG)", "Chandelier Exit und Klinger an die Originaldefinition angepasst"],
  },
  {
    version: "0.21.0",
    date: "2026-10-26",
    title: "Aktualitäts-Nachweis für Chartdaten und Uhr",
    changes: ["Statuslicht in jeder Chart-Legende", "Nachweis: Geräteuhr gegen Serverzeit, letzte Kerze, Alter des letzten Live-Ticks"],
  },
  {
    version: "0.20.0",
    date: "2026-10-26",
    title: "Kontextmenü für Zeichnungen",
    changes: ["Farbe, Linienstil, Kopieren, Einfügen, Sperren, Ausblenden, Löschen", "Zeichnungen mit Maus oder Finger verschieben"],
  },
  {
    version: "0.19.0",
    date: "2026-10-26",
    title: "Kopfleiste passt auf iPad und Mac",
    changes: ["Zeiteinheiten als Auswahl und nur Symbole auf schmalen Bildschirmen", "Pinch-Zoom nur noch im Chart"],
  },
  {
    version: "0.18.2",
    date: "2026-10-25",
    title: "Vorlage „Nur Chart“",
    changes: ["Entfernt alle Indikatoren aus dem aktiven Chart"],
  },
  {
    version: "0.18.1",
    date: "2026-10-25",
    title: "Replay zurückspulen",
    changes: ["Zurückspulen zu einer früheren Kerze und Schritt zurück (⏮, Shift+←)"],
  },
  {
    version: "0.18.0",
    date: "2026-10-25",
    title: "Bar-Replay",
    changes: ["Chart ab einer Startkerze Kerze für Kerze abspielen", "Eigenes Replay-Konto zum Üben"],
  },
  {
    version: "0.17.0",
    date: "2026-10-25",
    title: "Stop-Loss und Take-Profit im Chart ziehen",
    changes: ["SL- und TP-Linien offener Demo-Positionen mit Finger oder Maus verschieben"],
  },
  {
    version: "0.16.0",
    date: "2026-10-25",
    title: "Demo-Trading mit Spielgeld",
    changes: ["Long/Short mit Hebel, Stop-Loss und Take-Profit", "Offene Positionen, Historie und Hinweise bei erreichten Levels"],
  },
  {
    version: "0.15.0",
    date: "2026-10-25",
    title: "Asset-Auswahl",
    changes: ["Krypto, Aktien, Indizes, Edelmetalle, Rohstoffe und Forex nach Rubriken", "Suche über alle Binance-Märkte, mit Favoriten"],
  },
  {
    version: "0.14.0",
    date: "2026-10-25",
    title: "Wochenenden und Börsenfeiertage",
    changes: ["Feiertagskalender für jede Börse, geschlossene Tage ohne Session im Chart"],
  },
  {
    version: "0.13.0",
    date: "2026-10-25",
    title: "Monat, Quartal, Jahr und gesamte Historie",
    changes: ["Neue Zeiteinheiten 1M, 3M, 1J und „alles“"],
  },
  {
    version: "0.12.0",
    date: "2026-10-25",
    title: "Börsenzeiten",
    changes: ["Seite 🕐 Börsen mit 16 großen Börsen in deiner Zeitzone", "Ausgewählte Börsen als Sessions im Chart"],
  },
  {
    version: "0.11.0",
    date: "2026-10-25",
    title: "Trading-Journal",
    changes: ["Seite 📒 Journal: Trades eintragen, Equity-Kurve, Trefferquote, Profit-Faktor, Drawdown"],
  },
  {
    version: "0.10.1",
    date: "2026-10-24",
    title: "Erklärungen im Rechner",
    changes: ["„So funktioniert's“ mit Beispiel zu jedem Rechner"],
  },
  {
    version: "0.10.0",
    date: "2026-10-24",
    title: "Trading-Rechner",
    changes: ["Seite 🧮 Rechner: Positionsgröße, Erwartungswert, Trade-Serien, R-Multiple, Fibonacci, Hebel"],
  },
  {
    version: "0.9.0",
    date: "2026-10-18",
    title: "Orderblöcke über mehrere Zeiteinheiten",
    changes: ["Bullishe und bearishe Orderblöcke mit Kauf- und Verkaufssignalen", "Vorlage Smart Money"],
  },
  {
    version: "0.8.0",
    date: "2026-10-18",
    title: "Vorlagen, neue Zeichenwerkzeuge, Mustererkennung",
    changes: ["Vorlagen und gespeicherte Arbeitsbereiche", "Fibonacci-Extension, Auto-Fibonacci, Parallelkanal, Messen, Pinsel", "Kerzenmuster und Chartformationen"],
  },
  {
    version: "0.7.0",
    date: "2026-10-18",
    title: "Versionsanzeige, Favoriten, mehrere Charts, Positions-Tool",
    changes: ["Versionsnummer neben dem Logo mit Update-Hinweis", "Favorisierte Indikatoren", "Bis zu vier Charts gleichzeitig", "Long/Short-Positions-Tool"],
  },
  {
    version: "0.1.0",
    date: "2026-10-17",
    title: "Erste Version",
    changes: [
      "Chart-App im TradingView-Stil mit Claude-Chat, der Indikatoren hinzufügt und zeichnet",
      "Als Web-App auf dem iPad installierbar",
      "Bis 18.10.: 46 Krypto-Indikatoren, Chart-Einstellungen, Countdown, Orderbuch, Liquidationen und Liquidations-Heatmap",
    ],
  },
];

/** Releases whose version, title or changes contain the query (case-insensitive). */
export function searchChangelog(releases: Release[], query: string): Release[] {
  const q = query.trim().toLowerCase();
  if (!q) return releases;
  return releases.filter((r) => `${r.version} ${r.title} ${r.changes.join(" ")}`.toLowerCase().includes(q));
}

/** "2026-10-27" → "27.10.2026". */
export function formatReleaseDate(date: string): string {
  const [y, m, d] = date.split("-");
  return y && m && d ? `${d}.${m}.${y}` : date;
}
