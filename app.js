import os
import json
import zipfile

folder_name = "moje-karty"
os.makedirs(folder_name, exist_ok=True)

# Vyčistíme nepotřebnou složku logos/, aby v projektu nebyly žádné externí ani zbytečné obrázky
logos_dir = os.path.join(folder_name, "logos")
if os.path.exists(logos_dir):
    for f in os.listdir(logos_dir):
        os.remove(os.path.join(logos_dir, f))
    os.rmdir(logos_dir)

index_html = """<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#f7f7f5" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <title>Karty</title>
  <link rel="manifest" href="manifest.json" />
  <link rel="apple-touch-icon" href="icon.svg" />
  <link rel="stylesheet" href="style.css" />
  <script src="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js"></script>
  <script src="https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js"></script>
</head>
<body>

  <!-- HLAVNÍ OBRAZOVKA -->
  <header class="topbar">
    <div class="topbar-inner">
      <div class="topbar-left">
        <h1>Karty</h1>
        <span id="offlineBadge" class="offline-badge hidden">Offline</span>
      </div>
      <div class="topbar-actions">
        <button id="btnSettings" class="icon-btn" aria-label="Záloha" title="Záloha">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </button>
        <button id="btnOpenAdd" class="plus-btn" aria-label="Přidat kartu" title="Přidat kartu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </button>
      </div>
    </div>
  </header>

  <main id="mainScrollArea" class="container">
    <!-- Vyhledávací okénko otevřené přejetím prstem dolů -->
    <div id="searchDrawer" class="search-drawer hidden">
      <div class="search-wrapper">
        <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <input type="text" id="searchInput" placeholder="Hledat podle názvu..." autocomplete="off" />
        <button type="button" id="btnClearSearch" class="search-close" aria-label="Zavřít hledání">Zavřít</button>
      </div>
    </div>

    <!-- Naposledy používané karty v kroužcích -->
    <section id="recentSection" class="recent-section hidden">
      <div class="section-label">Naposledy použité</div>
      <div id="recentCircles" class="recent-circles"></div>
    </section>

    <!-- Všechny karty a obchody podle abecedy (A–Z) -->
    <section>
      <div class="section-label">Obchody a karty (A–Z)</div>
      <div id="cardsGrid" class="cards-grid"></div>
    </section>
  </main>

  <!-- MODAL 1: DETAIL KARTY S IKONKOU S HŮLKOVÝM NÁZVEM TĚSNĚ NAD KÓDEM -->
  <div id="viewModal" class="modal hidden">
    <div class="modal-header">
      <button id="btnCloseView" class="btn-pill">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
        <span>Zpět</span>
      </button>
      <button id="btnEditCard" class="icon-btn" aria-label="Upravit kartu">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
      </button>
    </div>

    <div class="view-body">
      <div class="barcode-stage">
        <!-- Ikonka s hůlkovým názvem těsně nad kódem -->
        <div class="badge-above-code" id="viewBadgeAboveCode"></div>
        <div class="code-box" id="codeDisplayArea"></div>
        <div class="card-number-text" id="viewCodeNumber"></div>
      </div>
    </div>
  </div>

  <!-- MODAL 2: KROKOVÉ PŘIDÁNÍ / ÚPRAVA KARTY -->
  <div id="formModal" class="modal hidden">
    <div class="modal-header">
      <button id="btnCloseForm" class="btn-pill">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        <span>Zrušit</span>
      </button>
      <h2 id="formTitle" class="modal-title-center">Nová karta</h2>
      <div style="width: 72px;"></div>
    </div>

    <!-- KROK 1: FOTOAPARÁT NEBO NAHRÁNÍ SCREENSHOTU -->
    <div id="stepCamera" class="form-body">
      <div class="form-card">
        <div class="step-tag">Krok 1 · Fotoaparát nebo snímek</div>
        <h3 class="step-heading">Namiřte na kód karty</h3>
        <p class="helper-text" style="margin-top:0; margin-bottom:14px;">
          Při nahrání screenshotu se kromě kódu automaticky vytáhne i dominantní barva karty.
        </p>

        <div class="camera-viewport-wrap">
          <video id="cameraVideo" playsinline muted autoplay class="camera-video"></video>
          <div class="camera-reticle" aria-hidden="true"></div>
        </div>

        <div id="cameraStatus" class="scan-status loading">
          Spouštím fotoaparát...
        </div>

        <label class="btn-secondary" style="margin-top: 14px;">
          Vybrat screenshot / fotku z galerie
          <input type="file" id="codeImageInput" accept="image/*" hidden />
        </label>
      </div>

      <button type="button" id="btnSwitchToManual" class="btn-outline-dark">
        Vyplnit ručně bez fotky
      </button>
    </div>

    <!-- KROK 2: ÚPRAVA NÁZVU, BARVY A KÓDU -->
    <form id="cardForm" class="form-body hidden">
      <input type="hidden" id="cardId" />

      <div id="autoFillBanner" class="scan-status success hidden" style="margin-top:0; margin-bottom:14px;"></div>

      <button type="button" id="btnBackToCamera" class="btn-link-back">
        Zpět na fotoaparát / snímek
      </button>

      <div class="form-card">
        <label class="field-label">Obchod (podle abecedy)</label>
        <select id="presetStore" class="input-field">
          <option value="">— Vybrat ze seznamu nebo napsat vlastní —</option>
        </select>

        <input type="text" id="storeName" class="input-field" placeholder="Název obchodu (např. Lidl)" required />

        <label class="field-label" style="margin-top: 12px;">Barva ikonky (vybraná nebo ze screenshotu)</label>
        <div class="color-picker-row">
          <div class="color-swatches" id="colorSwatches">
            <button type="button" class="swatch active" data-color="#1d4ed8" style="background:#1d4ed8" aria-label="Modrá"></button>
            <button type="button" class="swatch" data-color="#c8102e" style="background:#c8102e" aria-label="Červená"></button>
            <button type="button" class="swatch" data-color="#15803d" style="background:#15803d" aria-label="Zelená"></button>
            <button type="button" class="swatch" data-color="#d97706" style="background:#d97706" aria-label="Oranžová"></button>
            <button type="button" class="swatch" data-color="#6d28d9" style="background:#6d28d9" aria-label="Fialová"></button>
            <button type="button" class="swatch" data-color="#0f766e" style="background:#0f766e" aria-label="Petrolejová"></button>
            <button type="button" class="swatch" data-color="#18181b" style="background:#18181b" aria-label="Černá"></button>
          </div>
          <label class="custom-color-btn" title="Vlastní barva">
            <span>Vlastní</span>
            <input type="color" id="storeColor" value="#1d4ed8" />
          </label>
        </div>
      </div>

      <div class="form-card">
        <label class="field-label">Kód a číslo karty</label>

        <div class="type-toggle">
          <label class="toggle-pill">
            <input type="radio" name="codeFormat" value="barcode" checked />
            <span>Čárový kód</span>
          </label>
          <label class="toggle-pill">
            <input type="radio" name="codeFormat" value="qr" />
            <span>QR kód</span>
          </label>
        </div>

        <input type="text" id="codeValueInput" class="input-field code-input-mono" placeholder="Číslo karty nebo obsah kódu" required />

        <!-- Živý náhled ikonky s hůlkovým názvem nad kódem -->
        <div id="liveCodePreviewBox" class="live-preview-box hidden">
          <div id="liveBadgeAboveCode" class="badge-above-code"></div>
          <div id="liveCodeRender" class="live-code-render"></div>
          <div id="liveCodeNumber" class="live-code-number"></div>
        </div>
      </div>

      <button type="submit" class="btn-primary" style="margin-top: 6px;">Uložit kartu</button>
      <button type="button" id="btnDeleteCard" class="btn-danger hidden">Smazat kartu</button>
    </form>
  </div>

  <!-- MODAL 3: ZÁLOHA -->
  <div id="settingsModal" class="modal hidden">
    <div class="modal-header">
      <button id="btnCloseSettings" class="btn-pill">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
        <span>Zpět</span>
      </button>
      <h2 class="modal-title-center">Záloha</h2>
      <div style="width: 72px;"></div>
    </div>

    <div class="form-body">
      <div class="form-card">
        <h3 style="margin-top:0; font-size:1.1rem;">Data v telefonu</h3>
        <p class="helper-text" style="font-size:0.98rem; line-height:1.5; color:#475569;">
          Karty jsou uložené v paměti telefonu a fungují plně offline.
        </p>
        <button id="btnExport" class="btn-primary" style="margin-top: 16px;">
          Exportovat karty
        </button>
        <label class="btn-secondary">
          Importovat karty
          <input type="file" id="importInput" accept=".json" hidden />
        </label>
      </div>
    </div>
  </div>

  <script src="app.js"></script>
</body>
</html>
"""

style_css = """:root {
  --bg-page: #f7f7f5;
  --bg-surface: #ffffff;
  --bg-subtle: #efefec;
  --text-main: #18181b;
  --text-muted: #64748b;
  --border-soft: #e5e5e0;
  --accent: #1d4ed8;
  --danger: #c53030;
  --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.04);
  --shadow-md: 0 10px 26px rgba(15, 23, 42, 0.07);
  --radius-lg: 20px;
  --radius-md: 14px;
}

* {
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif;
  -webkit-tap-highlight-color: transparent;
}

body {
  margin: 0;
  background-color: var(--bg-page);
  color: var(--text-main);
  padding-bottom: 48px;
  -webkit-font-smoothing: antialiased;
}

.topbar {
  background: rgba(247, 247, 245, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--border-soft);
}

.topbar-inner {
  max-width: 580px;
  margin: 0 auto;
  padding: 14px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.topbar h1 {
  margin: 0;
  font-size: 1.7rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.offline-badge {
  background: #edf2f7;
  color: #4a5568;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 999px;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-btn {
  background: var(--bg-surface);
  border: 1px solid var(--border-soft);
  color: var(--text-main);
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}

.plus-btn {
  background: var(--accent);
  border: none;
  color: #ffffff;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(29, 78, 216, 0.25);
}

.plus-btn:active, .icon-btn:active {
  transform: scale(0.94);
}

.container {
  max-width: 580px;
  margin: 0 auto;
  padding: 14px 20px;
}

.search-drawer {
  margin-bottom: 16px;
}

.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 14px;
  color: var(--text-muted);
  pointer-events: none;
}

.search-wrapper input {
  width: 100%;
  padding: 13px 68px 13px 42px;
  font-size: 1.02rem;
  color: var(--text-main);
  background: var(--bg-surface);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  outline: none;
}

.search-close {
  position: absolute;
  right: 10px;
  background: var(--bg-subtle);
  border: none;
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 10px;
  cursor: pointer;
}

.section-label {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 10px;
}

/* Naposledy používané karty v kroužcích nahoře */
.recent-section {
  margin-bottom: 22px;
}

.recent-circles {
  display: flex;
  gap: 14px;
  overflow-x: auto;
  padding-bottom: 6px;
  scrollbar-width: none;
}

.recent-circles::-webkit-scrollbar {
  display: none;
}

.recent-circle-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  flex-shrink: 0;
  width: 74px;
}

.recent-circle-ring {
  width: 62px;
  height: 62px;
  border-radius: 999px;
  padding: 3px;
  background: #ffffff;
  border: 2px solid var(--ring-color, #1d4ed8);
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  justify-content: center;
}

.recent-circle-fill {
  width: 100%;
  height: 100%;
  border-radius: 999px;
  background: var(--ring-color, #1d4ed8);
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 900;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px 4px;
  text-align: center;
  line-height: 1.05;
  overflow: hidden;
  word-break: break-word;
}

.recent-circle-name {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-main);
  max-width: 74px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Hlavní dlaždice obchodů a karet (A–Z) s hůlkovou ikonkou */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.store-tile {
  background: var(--bg-surface);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-lg);
  padding: 16px 12px;
  text-align: center;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 124px;
  transition: transform 0.12s ease;
}

.store-tile:active {
  transform: scale(0.97);
}

/* Ikonka s hůlkovým písmem názvu obchodu */
.caps-icon-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 96px;
  max-width: 100%;
  min-height: 44px;
  padding: 8px 14px;
  border-radius: 13px;
  background: var(--badge-bg, #1d4ed8);
  color: var(--badge-fg, #ffffff);
  font-size: 0.95rem;
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  line-height: 1.15;
  text-align: center;
  word-break: break-word;
  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.08);
}

.store-tile-status {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-muted);
}

.store-tile-status.has-card {
  color: #15803d;
  font-weight: 700;
}

/* Detail karty: ikonka s hůlkovým názvem těsně nad kódem */
.view-body {
  padding: 12px 20px 36px;
  max-width: 580px;
  width: 100%;
  margin: 0 auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.barcode-stage {
  width: 100%;
  background: #ffffff;
  border: 1px solid var(--border-soft);
  border-radius: 26px;
  padding: 26px 20px;
  text-align: center;
  box-shadow: var(--shadow-md);
}

.badge-above-code {
  display: flex;
  justify-content: center;
  margin-bottom: 14px;
}

.badge-above-code .caps-icon-badge {
  font-size: 1.15rem;
  padding: 10px 22px;
  min-height: 48px;
  border-radius: 14px;
}

.code-box {
  background: #ffffff;
  padding: 8px;
  border-radius: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 190px;
}

.code-box img, .code-box canvas, .code-box svg {
  max-width: 100%;
  max-height: 250px;
  height: auto;
}

.card-number-text {
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-top: 12px;
  color: var(--text-main);
  font-variant-numeric: tabular-nums;
  word-break: break-all;
}

/* Výběr barev ve formuláři */
.color-picker-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.color-swatches {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.swatch {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px solid rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 0.12s ease;
}

.swatch.active {
  transform: scale(1.14);
  box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px var(--text-main);
}

.custom-color-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: var(--bg-page);
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.custom-color-btn input[type="color"] {
  width: 24px;
  height: 24px;
  border: none;
  padding: 0;
  background: transparent;
  cursor: pointer;
}

/* Tlačítka a modály */
.btn-primary, .btn-secondary, .btn-danger, .btn-outline-dark {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 16px 20px;
  font-size: 1.06rem;
  font-weight: 700;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  text-decoration: none;
}

.btn-primary {
  background: var(--accent);
  color: #ffffff;
}

.btn-secondary {
  background: var(--bg-subtle);
  color: var(--text-main);
  border: 1px solid var(--border-soft);
}

.btn-outline-dark {
  background: var(--bg-surface);
  color: var(--text-main);
  border: 1px solid #cbd5e1;
  margin-top: 12px;
}

.btn-danger {
  background: #fff5f5;
  color: var(--danger);
  border: 1px solid #fed7d7;
  margin-top: 12px;
}

.btn-link-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 0.96rem;
  font-weight: 600;
  padding: 4px 2px 12px;
  cursor: pointer;
}

.modal {
  position: fixed;
  inset: 0;
  background: var(--bg-page);
  z-index: 100;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.hidden {
  display: none !important;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  max-width: 580px;
  width: 100%;
  margin: 0 auto;
}

.modal-title-center {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
}

.btn-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--bg-surface);
  color: var(--text-main);
  border: 1px solid var(--border-soft);
  padding: 9px 15px;
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}

.form-body {
  padding: 8px 20px 40px;
  max-width: 580px;
  margin: 0 auto;
  width: 100%;
}

.form-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-lg);
  padding: 20px;
  margin-bottom: 14px;
  box-shadow: var(--shadow-sm);
}

.step-tag {
  display: inline-block;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--accent);
  background: #eff6ff;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 8px;
}

.step-heading {
  margin: 0 0 6px;
  font-size: 1.2rem;
  font-weight: 800;
}

.camera-viewport-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #18181b;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.camera-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.camera-reticle {
  position: absolute;
  width: 72%;
  height: 54%;
  border: 2px solid rgba(255, 255, 255, 0.9);
  border-radius: 14px;
  box-shadow: 0 0 0 999px rgba(24, 24, 27, 0.35);
  pointer-events: none;
}

.scan-status {
  margin-top: 12px;
  padding: 11px 14px;
  border-radius: 12px;
  font-size: 0.92rem;
  font-weight: 600;
}

.scan-status.loading {
  background: #eff6ff;
  color: #1d4ed8;
}

.scan-status.success {
  background: #f0fdf4;
  color: #15803d;
}

.scan-status.warning {
  background: #fffbeb;
  color: #92400e;
}

.field-label {
  display: block;
  font-weight: 700;
  font-size: 1.02rem;
  margin: 0 0 10px;
}

.input-field {
  width: 100%;
  padding: 14px 16px;
  font-size: 1.02rem;
  color: var(--text-main);
  background: var(--bg-page);
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  margin-bottom: 10px;
  outline: none;
}

.code-input-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 600;
}

.type-toggle {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 12px;
}

.toggle-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: var(--bg-page);
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
}

.toggle-pill input {
  accent-color: var(--accent);
}

.live-preview-box {
  margin-top: 14px;
  padding: 16px;
  background: #ffffff;
  border: 1px solid var(--border-soft);
  border-radius: 16px;
  text-align: center;
}

.live-code-render {
  display: flex;
  justify-content: center;
  align-items: center;
}

.live-code-render img, .live-code-render canvas, .live-code-render svg {
  max-width: 100%;
  max-height: 160px;
}

.live-code-number {
  margin-top: 8px;
  font-weight: 700;
  font-size: 1.08rem;
  letter-spacing: 2px;
}

.helper-text {
  font-size: 0.88rem;
  color: var(--text-muted);
  margin: 6px 0 0;
}
"""

stores_catalog = [
  { "name": "A3 Sport", "program": "A3 Sport", "domain": "a3sport.cz", "color": "#c8102e" },
  { "name": "Albert", "program": "Můj Albert", "domain": "albert.cz", "color": "#0077c8" },
  { "name": "Alza.cz", "program": "AlzaPlus+", "domain": "alza.cz", "color": "#15803d" },
  { "name": "Asko Nábytek", "program": "Asko Klub", "domain": "asko-nabytek.cz", "color": "#1d4ed8" },
  { "name": "Bageterie Boulevard", "program": "BB Klub", "domain": "bb.cz", "color": "#15803d" },
  { "name": "Bambule", "program": "Klub Království hraček", "domain": "bambule.cz", "color": "#1d4ed8" },
  { "name": "Baťa", "program": "Baťa klub", "domain": "bata.cz", "color": "#c8102e" },
  { "name": "Bauhaus", "program": "Plus Card", "domain": "bauhaus.cz", "color": "#c8102e" },
  { "name": "Benu lékárna", "program": "Benu Plus", "domain": "benu.cz", "color": "#15803d" },
  { "name": "Billa", "program": "Billa Klub", "domain": "billa.cz", "color": "#d97706" },
  { "name": "Burger King", "program": "MyBurgerKing", "domain": "burgerking.cz", "color": "#d97706" },
  { "name": "C&A", "program": "C&A for you", "domain": "c-and-a.com", "color": "#1d4ed8" },
  { "name": "CCC", "program": "Klub CCC", "domain": "ccc.eu", "color": "#18181b" },
  { "name": "České dráhy", "program": "ČD Body / In Karta", "domain": "cd.cz", "color": "#0f766e" },
  { "name": "Cinema City", "program": "Cinema City Club", "domain": "cinemacity.cz", "color": "#d97706" },
  { "name": "CineStar", "program": "CineStar Club", "domain": "cinestar.cz", "color": "#c8102e" },
  { "name": "COOP", "program": "COOP Klub", "domain": "coop.cz", "color": "#1d4ed8" },
  { "name": "Costa Coffee", "program": "Costa Coffee Club", "domain": "costa-coffee.cz", "color": "#6d28d9" },
  { "name": "CrossCafe", "program": "CrossCard", "domain": "crosscafe.cz", "color": "#15803d" },
  { "name": "Datart", "program": "VIP program", "domain": "datart.cz", "color": "#c8102e" },
  { "name": "Decathlon", "program": "Decathlon členství", "domain": "decathlon.cz", "color": "#1d4ed8" },
  { "name": "Deichmann", "program": "Deichmann Plus", "domain": "deichmann.com", "color": "#15803d" },
  { "name": "dm drogerie markt", "program": "active beauty", "domain": "dm.cz", "color": "#1d4ed8" },
  { "name": "Douglas", "program": "Douglas Beauty Card", "domain": "douglas.cz", "color": "#0f766e" },
  { "name": "Dr. Max", "program": "Karta výhod", "domain": "drmax.cz", "color": "#15803d" },
  { "name": "Dráčik", "program": "Pohádková karta", "domain": "dracik.cz", "color": "#1d4ed8" },
  { "name": "EuroOil", "program": "Srdcovka", "domain": "ceproas.cz", "color": "#15803d" },
  { "name": "Fokus Optik", "program": "Fokus Klub", "domain": "fokusoptik.cz", "color": "#1d4ed8" },
  { "name": "Globus", "program": "Globus Bonus", "domain": "globus.cz", "color": "#15803d" },
  { "name": "GrandOptical", "program": "GrandOptical", "domain": "grandoptical.cz", "color": "#15803d" },
  { "name": "H&M", "program": "H&M Member", "domain": "hm.com", "color": "#c8102e" },
  { "name": "Hecht", "program": "Hecht", "domain": "hecht.cz", "color": "#d97706" },
  { "name": "Hornbach", "program": "Projektová karta", "domain": "hornbach.cz", "color": "#d97706" },
  { "name": "Humanic", "program": "Humanic Club", "domain": "humanic.net", "color": "#18181b" },
  { "name": "IKEA", "program": "IKEA Family", "domain": "ikea.com", "color": "#1d4ed8" },
  { "name": "Intersport", "program": "Intersport Klub", "domain": "intersport.cz", "color": "#1d4ed8" },
  { "name": "iStores", "program": "iStores", "domain": "istores.cz", "color": "#18181b" },
  { "name": "JYSK", "program": "JYSK", "domain": "jysk.cz", "color": "#1d4ed8" },
  { "name": "Kanzelsberger", "program": "Kanzelsberger Klub", "domain": "kanzelsberger.cz", "color": "#15803d" },
  { "name": "Kaufland", "program": "Kaufland Card", "domain": "kaufland.cz", "color": "#c8102e" },
  { "name": "KFC", "program": "KFC", "domain": "kfc.cz", "color": "#c8102e" },
  { "name": "KiK", "program": "myKiK", "domain": "kik.cz", "color": "#c8102e" },
  { "name": "Knihy Dobrovský", "program": "Klub Knihy Dobrovský", "domain": "knihydobrovsky.cz", "color": "#c8102e" },
  { "name": "Košík.cz", "program": "Plná péče", "domain": "kosik.cz", "color": "#15803d" },
  { "name": "Lidl", "program": "Lidl Plus", "domain": "lidl.cz", "color": "#1d4ed8" },
  { "name": "Lindex", "program": "More at Lindex", "domain": "lindex.com", "color": "#c8102e" },
  { "name": "Luxor", "program": "Knižní klub", "domain": "luxor.cz", "color": "#1d4ed8" },
  { "name": "Makro", "program": "Makro karta", "domain": "makro.cz", "color": "#1d4ed8" },
  { "name": "Manufaktura", "program": "Věrnostní program", "domain": "manufaktura.cz", "color": "#0f766e" },
  { "name": "Marks & Spencer", "program": "M&S Club", "domain": "marksandspencer.com", "color": "#18181b" },
  { "name": "McDonald's", "program": "MyM Rewards", "domain": "mcdonalds.cz", "color": "#d97706" },
  { "name": "Megapixel", "program": "Megapixel", "domain": "megapixel.cz", "color": "#c8102e" },
  { "name": "MOL", "program": "MOL Move", "domain": "molcesko.cz", "color": "#15803d" },
  { "name": "Mountfield", "program": "Věrnostní program", "domain": "mountfield.cz", "color": "#15803d" },
  { "name": "Möbelix", "program": "Karta výhod", "domain": "moebelix.cz", "color": "#c8102e" },
  { "name": "New Yorker", "program": "More", "domain": "newyorker.de", "color": "#18181b" },
  { "name": "Notino", "program": "MyNotino Club", "domain": "notino.cz", "color": "#18181b" },
  { "name": "OBI", "program": "heyOBI", "domain": "obi.cz", "color": "#d97706" },
  { "name": "OMV", "program": "OMV MyStation", "domain": "omv.cz", "color": "#1d4ed8" },
  { "name": "Orion domácí potřeby", "program": "Orion Klub", "domain": "oriondomacipotreby.cz", "color": "#1d4ed8" },
  { "name": "Orlen Benzina", "program": "Tankarta", "domain": "orlen.cz", "color": "#c8102e" },
  { "name": "Orsay", "program": "Orsay Club", "domain": "orsay.cz", "color": "#6d28d9" },
  { "name": "Penny Market", "program": "Moje Penny", "domain": "penny.cz", "color": "#c8102e" },
  { "name": "Pepco", "program": "Pepco", "domain": "pepco.cz", "color": "#1d4ed8" },
  { "name": "Pet Center", "program": "Věrnostní klub", "domain": "petcenter.cz", "color": "#15803d" },
  { "name": "Pilulka", "program": "Pilulka Klub", "domain": "pilulka.cz", "color": "#c8102e" },
  { "name": "Planeo", "program": "Planeo+", "domain": "planeo.cz", "color": "#c8102e" },
  { "name": "Pompo", "program": "Pompo VIP klub", "domain": "pompo.cz", "color": "#c8102e" },
  { "name": "RegioJet", "program": "Kreditová jízdenka", "domain": "regiojet.cz", "color": "#d97706" },
  { "name": "Reserved", "program": "Reserved", "domain": "reserved.com", "color": "#18181b" },
  { "name": "Rohlík.cz", "program": "Xtra / Rohlíček", "domain": "rohlik.cz", "color": "#15803d" },
  { "name": "Rossmann", "program": "Rossmann Club", "domain": "rossmann.cz", "color": "#c8102e" },
  { "name": "Sconto Nábytek", "program": "Sconto Klub", "domain": "sconto.cz", "color": "#c8102e" },
  { "name": "Sephora", "program": "Sephora Unlimited", "domain": "sephora.cz", "color": "#18181b" },
  { "name": "Shell", "program": "Shell ClubSmart", "domain": "shell.cz", "color": "#d97706" },
  { "name": "Sinsay", "program": "Sinsay Club", "domain": "sinsay.com", "color": "#18181b" },
  { "name": "Smarty.cz", "program": "Smarty Club", "domain": "smarty.cz", "color": "#1d4ed8" },
  { "name": "Sportisimo", "program": "Sportisimo Klub", "domain": "sportisimo.cz", "color": "#1d4ed8" },
  { "name": "Starbucks", "program": "Starbucks Rewards", "domain": "starbucks.cz", "color": "#15803d" },
  { "name": "Super zoo", "program": "Super zoo family", "domain": "superzoo.cz", "color": "#c8102e" },
  { "name": "Takko Fashion", "program": "Takko Friends", "domain": "takko.com", "color": "#d97706" },
  { "name": "Tchibo", "program": "TchiboCard", "domain": "tchibo.cz", "color": "#1d4ed8" },
  { "name": "Tesco", "program": "Clubcard", "domain": "itesco.cz", "color": "#1d4ed8" },
  { "name": "Tescoma", "program": "Tescoma Club", "domain": "tescoma.cz", "color": "#c8102e" },
  { "name": "Teta drogerie", "program": "Teta klub", "domain": "tetadrogerie.cz", "color": "#d97706" },
  { "name": "XXXLutz", "program": "XXXL hit karta", "domain": "xxxlutz.cz", "color": "#c8102e" },
  { "name": "Yves Rocher", "program": "Věrnostní program", "domain": "yves-rocher.cz", "color": "#15803d" },
  { "name": "Žabka", "program": "Žabka", "domain": "izabka.cz", "color": "#15803d" }
]

app_js_parts = [
    "const STORAGE_KEY = 'moje_vernostni_karty_v8';\n",
    "const RECENT_KEY = 'moje_vernostni_karty_recent_v4';\n\n",
    "const CATALOG_STORES = " + json.dumps(stores_catalog, ensure_ascii=False, indent=2) + ";\n\n",
    """if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

function updateOnlineStatus() {
  const badge = document.getElementById('offlineBadge');
  if (!badge) return;
  badge.classList.toggle('hidden', navigator.onLine);
}
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
updateOnlineStatus();

let cards = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let recentIds = JSON.parse(localStorage.getItem(RECENT_KEY)) || [];

let currentCardId = null;
let codeReader = null;
let isScanningCamera = false;
let scanHandled = false;

const cardsGrid = document.getElementById('cardsGrid');
const recentSection = document.getElementById('recentSection');
const recentCircles = document.getElementById('recentCircles');
const searchDrawer = document.getElementById('searchDrawer');
const searchInput = document.getElementById('searchInput');
const viewModal = document.getElementById('viewModal');
const formModal = document.getElementById('formModal');
const settingsModal = document.getElementById('settingsModal');
const stepCamera = document.getElementById('stepCamera');
const cardForm = document.getElementById('cardForm');

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

function saveRecent(cardId) {
  recentIds = [cardId, ...recentIds.filter(id => id !== cardId)].slice(0, 8);
  localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds));
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text || '';
  return div.innerHTML;
}

// Výpočet kontrastní barvy textu (bílá nebo tmavá) podle zvolené barvy pozadí
function getContrastTextColor(hex) {
  const clean = (hex || '#1d4ed8').replace('#', '');
  if (clean.length !== 6) return '#ffffff';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return yiq >= 165 ? '#18181b' : '#ffffff';
}

function findStoreMeta(name) {
  const lower = String(name || '').trim().toLowerCase();
  if (!lower) return null;
  return CATALOG_STORES.find(s =>
    s.name.toLowerCase() === lower ||
    s.program.toLowerCase() === lower
  ) || CATALOG_STORES.find(s =>
    lower.length >= 4 && s.name.toLowerCase().startsWith(lower)
  ) || null;
}

function getDefaultColor(name) {
  const meta = findStoreMeta(name);
  return meta ? meta.color : '#1d4ed8';
}

// Vytvoří HTML ikonky s hůlkovým názvem obchodu
function renderCapsBadgeHtml(name, color) {
  const bg = color || getDefaultColor(name);
  const fg = getContrastTextColor(bg);
  const label = (name || 'KARTA').trim().toUpperCase();
  return `<span class="caps-icon-badge" style="--badge-bg:${escapeHtml(bg)}; --badge-fg:${fg};">${escapeHtml(label)}</span>`;
}

// Extrakce dominantní barvy ze screenshotu karty (ignoruje bílé a černé pozadí kolem čárového kódu)
function extractDominantColorFromImage(img) {
  try {
    const canvas = document.createElement('canvas');
    const size = 64;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;

    const buckets = {};
    let bestKey = null;
    let bestScore = 0;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      if (a < 180) continue;

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const sat = max === 0 ? 0 : (max - min) / max;

      // Přeskočíme téměř čistě bílou (papír/kód) a čistě černou (čáry kódu)
      if (min > 225) continue;
      if (max < 35) continue;

      // Seskupíme podobné odstíny do košů po 24
      const qr = Math.round(r / 24) * 24;
      const qg = Math.round(g / 24) * 24;
      const qb = Math.round(b / 24) * 24;
      const key = `${Math.min(255, qr)},${Math.min(255, qg)},${Math.min(255, qb)}`;

      // Zvýhodníme syté firemní barvy před šedou
      const weight = 1 + sat * 4;
      buckets[key] = (buckets[key] || 0) + weight;

      if (buckets[key] > bestScore) {
        bestScore = buckets[key];
        bestKey = key;
      }
    }

    if (!bestKey) return null;
    const [rr, gg, bb] = bestKey.split(',').map(Number);
    const toHex = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
    return `#${toHex(rr)}${toHex(gg)}${toHex(bb)}`;
  } catch (e) {
    return null;
  }
}

function populateStoreSelect() {
  const sel = document.getElementById('presetStore');
  CATALOG_STORES.forEach(store => {
    const opt = document.createElement('option');
    opt.value = store.name;
    opt.textContent = `${store.name} (${store.program})`;
    sel.appendChild(opt);
  });
}
populateStoreSelect();

// Vykreslení naposledy používaných karet v kroužcích nahoře (s hůlkovým názvem)
function renderRecentCircles() {
  const items = recentIds
    .map(id => cards.find(c => c.id === id))
    .filter(Boolean);

  if (items.length === 0) {
    recentSection.classList.add('hidden');
    return;
  }

  recentSection.classList.remove('hidden');
  recentCircles.innerHTML = '';

  items.forEach(card => {
    const color = card.color || getDefaultColor(card.name);
    const fg = getContrastTextColor(color);
    const btn = document.createElement('button');
    btn.className = 'recent-circle-item';
    btn.style.setProperty('--ring-color', color);
    btn.innerHTML = `
      <span class="recent-circle-ring">
        <span class="recent-circle-fill" style="background:${escapeHtml(color)}; color:${fg};">${escapeHtml(card.name.toUpperCase())}</span>
      </span>
      <span class="recent-circle-name">${escapeHtml(card.name)}</span>
    `;
    btn.onclick = () => openCardView(card.id);
    recentCircles.appendChild(btn);
  });
}

// Vykreslení hlavní stránky: abecední seznam (A–Z) s hůlkovými ikonkami
function renderCards(filter = '') {
  renderRecentCircles();
  cardsGrid.innerHTML = '';

  const q = filter.trim().toLowerCase();
  const entries = [];
  const addedNames = new Set();

  cards.forEach(card => {
    entries.push({
      type: 'saved',
      name: card.name,
      color: card.color || getDefaultColor(card.name),
      cardId: card.id
    });
    addedNames.add(card.name.trim().toLowerCase());
  });

  CATALOG_STORES.forEach(store => {
    if (!addedNames.has(store.name.trim().toLowerCase())) {
      entries.push({
        type: 'catalog',
        name: store.name,
        color: store.color
      });
    }
  });

  entries.sort((a, b) => a.name.localeCompare(b.name, 'cs'));

  const filtered = q
    ? entries.filter(e => e.name.toLowerCase().includes(q))
    : entries;

  if (filtered.length === 0) {
    cardsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:#64748b; padding:24px;">Nic nenalezeno.</p>';
    return;
  }

  filtered.forEach(entry => {
    const btn = document.createElement('button');
    btn.className = 'store-tile';
    btn.innerHTML = `
      ${renderCapsBadgeHtml(entry.name, entry.color)}
      <span class="store-tile-status ${entry.type === 'saved' ? 'has-card' : ''}">${entry.type === 'saved' ? 'Uložená karta' : 'Přidat kartu'}</span>
    `;

    if (entry.type === 'saved') {
      btn.onclick = () => openCardView(entry.cardId);
    } else {
      btn.onclick = () => openFormForStore(entry.name, entry.color);
    }

    cardsGrid.appendChild(btn);
  });
}

function renderCleanCode(container, format, value, size = 220) {
  container.innerHTML = '';
  if (!value) return;

  if (format === 'qr') {
    if (typeof QRCode !== 'undefined') {
      try {
        new QRCode(container, {
          text: value,
          width: size,
          height: size,
          colorDark: '#18181b',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.M
        });
        return;
      } catch (e) {}
    }
    const fallback = document.createElement('div');
    fallback.style.cssText = 'padding:14px;border:2px solid #18181b;border-radius:12px;font-weight:700;';
    fallback.textContent = value;
    container.appendChild(fallback);
  } else {
    if (typeof JsBarcode !== 'undefined') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      container.appendChild(svg);
      const formatsToTry = /^\\d{13}$/.test(value) ? ['EAN13', 'CODE128'] : ['CODE128'];
      for (const fmt of formatsToTry) {
        try {
          JsBarcode(svg, value, {
            format: fmt,
            width: 2.3,
            height: Math.round(size * 0.52),
            displayValue: false,
            lineColor: '#18181b',
            margin: 4
          });
          return;
        } catch (e) {}
      }
    }
    const fallback = document.createElement('div');
    fallback.style.cssText = 'padding:14px;border:2px solid #18181b;border-radius:12px;font-weight:700;';
    fallback.textContent = value;
    container.appendChild(fallback);
  }
}

// Detail karty u pokladny: ikonka s hůlkovým názvem těsně nad kódem
function openCardView(id) {
  const card = cards.find(c => c.id === id);
  if (!card) return;
  currentCardId = id;

  saveRecent(id);
  renderRecentCircles();

  const badgeAbove = document.getElementById('viewBadgeAboveCode');
  badgeAbove.innerHTML = renderCapsBadgeHtml(card.name, card.color || getDefaultColor(card.name));

  const codeArea = document.getElementById('codeDisplayArea');
  const numberText = document.getElementById('viewCodeNumber');

  renderCleanCode(codeArea, card.format || 'barcode', card.value, 225);
  numberText.textContent = card.value;

  viewModal.classList.remove('hidden');
}

// Výběr barvy ve formuláři
function setSelectedColor(hex) {
  const normalized = (hex || '#1d4ed8').toLowerCase();
  document.getElementById('storeColor').value = normalized;
  document.querySelectorAll('#colorSwatches .swatch').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.color.toLowerCase() === normalized);
  });
  updateLivePreview();
}

document.querySelectorAll('#colorSwatches .swatch').forEach(btn => {
  btn.addEventListener('click', () => setSelectedColor(btn.dataset.color));
});

document.getElementById('storeColor').addEventListener('input', (e) => {
  setSelectedColor(e.target.value);
});

function updateLivePreview() {
  const name = document.getElementById('storeName').value.trim();
  const color = document.getElementById('storeColor').value;
  const value = document.getElementById('codeValueInput').value.trim();
  const format = document.querySelector('input[name="codeFormat"]:checked').value;
  const previewBox = document.getElementById('liveCodePreviewBox');
  const badgeAbove = document.getElementById('liveBadgeAboveCode');
  const renderArea = document.getElementById('liveCodeRender');
  const numArea = document.getElementById('liveCodeNumber');

  if (!value && !name) {
    previewBox.classList.add('hidden');
    return;
  }

  previewBox.classList.remove('hidden');
  badgeAbove.innerHTML = renderCapsBadgeHtml(name || 'KARTA', color);

  if (value) {
    renderCleanCode(renderArea, format, value, 160);
    numArea.textContent = value;
  } else {
    renderArea.innerHTML = '';
    numArea.textContent = '';
  }
}

document.getElementById('storeName').addEventListener('input', updateLivePreview);
document.getElementById('codeValueInput').addEventListener('input', updateLivePreview);
document.querySelectorAll('input[name="codeFormat"]').forEach(r => {
  r.addEventListener('change', updateLivePreview);
});

function detectStoreName(rawValue, fileName = '') {
  const combined = `${rawValue || ''} ${fileName || ''}`.toLowerCase();
  for (const store of CATALOG_STORES) {
    const n = store.name.toLowerCase();
    const p = store.program.toLowerCase();
    const d = store.domain.replace(/\\.(cz|com|eu|de)$/i, '').toLowerCase();
    if (combined.includes(n) || (d.length >= 2 && combined.includes(d)) || combined.includes(p)) {
      return store.name;
    }
  }
  return '';
}

function checkIs2DFormat(fmt) {
  if (typeof fmt === 'string') {
    return ['qr_code', 'aztec', 'data_matrix', 'pdf417', '11', '0', '5'].includes(fmt.toLowerCase());
  }
  return [11, 0, 5, 10].includes(Number(fmt));
}

function applyScannedCode(decodedText, is2D, fileName = '', extractedColor = null) {
  if (scanHandled) return;
  scanHandled = true;
  stopCamera();

  const cleanText = String(decodedText || '').trim();
  document.getElementById('codeValueInput').value = cleanText;

  const targetFormat = is2D ? 'qr' : 'barcode';
  const fmtRadio = document.querySelector(`input[name="codeFormat"][value="${targetFormat}"]`);
  if (fmtRadio) fmtRadio.checked = true;

  const detected = detectStoreName(cleanText, fileName);
  const storeInput = document.getElementById('storeName');
  const selectEl = document.getElementById('presetStore');

  if (detected) {
    storeInput.value = detected;
    selectEl.value = detected;
  }

  // Pokud se podařilo extrahovat barvu ze screenshotu, použijeme ji; jinak barvu rozpoznaného obchodu
  if (extractedColor) {
    setSelectedColor(extractedColor);
  } else if (detected) {
    setSelectedColor(getDefaultColor(detected));
  }

  stepCamera.classList.add('hidden');
  cardForm.classList.remove('hidden');

  const banner = document.getElementById('autoFillBanner');
  banner.className = 'scan-status success';
  if (detected && extractedColor) {
    banner.textContent = `Načteno: ${detected} a převzata barva ze snímku.`;
  } else if (extractedColor) {
    banner.textContent = `Kód načten a barva převzata ze snímku. Doplňte název obchodu.`;
  } else if (detected) {
    banner.textContent = `Načteno: ${detected} (${cleanText})`;
  } else {
    banner.textContent = `Kód načten (${cleanText}). Vyberte nebo napište obchod.`;
  }
  banner.classList.remove('hidden');

  updateLivePreview();
}

async function startCamera() {
  const statusEl = document.getElementById('cameraStatus');
  const videoEl = document.getElementById('cameraVideo');

  stopCamera();
  scanHandled = false;
  isScanningCamera = true;

  statusEl.className = 'scan-status loading';
  statusEl.textContent = 'Spouštím fotoaparát...';

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    statusEl.className = 'scan-status warning';
    statusEl.textContent = 'Fotoaparát není dostupný. Vyberte snímek nebo vyplňte kartu ručně.';
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' } },
      audio: false
    });

    if (!isScanningCamera) {
      stream.getTracks().forEach(t => t.stop());
      return;
    }

    videoEl.srcObject = stream;
    await videoEl.play();

    statusEl.className = 'scan-status loading';
    statusEl.textContent = 'Namiřte fotoaparát na kód...';

    if ('BarcodeDetector' in window) {
      try {
        const detector = new BarcodeDetector();
        const detectLoop = async () => {
          if (!isScanningCamera || scanHandled) return;
          if (videoEl.readyState >= 2) {
            try {
              const codes = await detector.detect(videoEl);
              if (codes && codes.length > 0 && codes[0].rawValue) {
                applyScannedCode(codes[0].rawValue, checkIs2DFormat(codes[0].format));
                return;
              }
            } catch (e) {}
          }
          requestAnimationFrame(detectLoop);
        };
        requestAnimationFrame(detectLoop);
      } catch (e) {}
    }

    if (typeof ZXing !== 'undefined' && ZXing.BrowserMultiFormatReader) {
      codeReader = new ZXing.BrowserMultiFormatReader();
      codeReader.decodeFromStream(stream, videoEl, (result) => {
        if (!isScanningCamera || scanHandled) return;
        if (result && result.getText()) {
          applyScannedCode(result.getText(), checkIs2DFormat(result.getBarcodeFormat()));
        }
      }).catch(() => {});
    }
  } catch (err) {
    statusEl.className = 'scan-status warning';
    statusEl.textContent = 'Fotoaparát se nepodařilo spustit. Vyberte snímek nebo vyplňte kartu ručně.';
  }
}

function stopCamera() {
  isScanningCamera = false;
  if (codeReader) {
    try { codeReader.reset(); } catch (e) {}
    codeReader = null;
  }
  const videoEl = document.getElementById('cameraVideo');
  if (videoEl) {
    if (videoEl.srcObject) {
      try { videoEl.srcObject.getTracks().forEach(t => t.stop()); } catch (e) {}
      videoEl.srcObject = null;
    }
    videoEl.removeAttribute('src');
  }
}

function decodeUploadedImage(file) {
  const statusEl = document.getElementById('cameraStatus');
  statusEl.className = 'scan-status loading';
  statusEl.textContent = 'Čtu kód a extrahuji barvu ze snímku...';

  const imgUrl = URL.createObjectURL(file);
  const img = new Image();

  img.onload = async () => {
    const extractedColor = extractDominantColorFromImage(img);

    try {
      let decodedText = '';
      let is2D = false;

      if ('BarcodeDetector' in window) {
        try {
          const detector = new BarcodeDetector();
          const barcodes = await detector.detect(img);
          if (barcodes && barcodes.length > 0 && barcodes[0].rawValue) {
            decodedText = barcodes[0].rawValue;
            is2D = checkIs2DFormat(barcodes[0].format);
          }
        } catch (e) {}
      }

      if (!decodedText && typeof ZXing !== 'undefined' && ZXing.BrowserMultiFormatReader) {
        try {
          const imgReader = new ZXing.BrowserMultiFormatReader();
          const result = await imgReader.decodeFromImageElement(img);
          if (result && result.getText()) {
            decodedText = result.getText();
            is2D = checkIs2DFormat(result.getBarcodeFormat());
          }
        } catch (e) {}
      }

      URL.revokeObjectURL(imgUrl);

      if (decodedText) {
        applyScannedCode(decodedText, is2D, file.name, extractedColor);
      } else {
        // I když se nepodaří přečíst samotný kód, převezmeme alespoň extrahovanou barvu a přejdeme do ručního doplnění čísla
        stopCamera();
        stepCamera.classList.add('hidden');
        cardForm.classList.remove('hidden');
        if (extractedColor) setSelectedColor(extractedColor);
        const banner = document.getElementById('autoFillBanner');
        banner.className = 'scan-status warning';
        banner.textContent = extractedColor
          ? 'Barva byla převzata ze snímku. Doplňte prosím název obchodu a číslo karty.'
          : 'Kód se nepodařilo přečíst automaticky. Doplňte prosím údaje níže.';
        banner.classList.remove('hidden');
        updateLivePreview();
      }
    } catch (err) {
      URL.revokeObjectURL(imgUrl);
      statusEl.className = 'scan-status warning';
      statusEl.textContent = 'Snímek se nepodařilo zpracovat. Můžete přejít na ruční vyplnění.';
    }
  };

  img.onerror = () => {
    URL.revokeObjectURL(imgUrl);
    statusEl.className = 'scan-status warning';
    statusEl.textContent = 'Obrázek nelze načíst. Můžete přejít na ruční vyplnění.';
  };

  img.src = imgUrl;
}

document.getElementById('codeImageInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) decodeUploadedImage(file);
  e.target.value = '';
});

document.getElementById('btnSwitchToManual').addEventListener('click', () => {
  stopCamera();
  stepCamera.classList.add('hidden');
  cardForm.classList.remove('hidden');
  const banner = document.getElementById('autoFillBanner');
  banner.className = 'scan-status warning';
  banner.textContent = 'Ruční vyplnění karty.';
  banner.classList.remove('hidden');
  updateLivePreview();
});

document.getElementById('btnBackToCamera').addEventListener('click', () => {
  cardForm.classList.add('hidden');
  stepCamera.classList.remove('hidden');
  startCamera();
});

function openForm(cardToEdit = null, prefillStoreName = '', prefillColor = '') {
  cardForm.reset();
  document.getElementById('autoFillBanner').classList.add('hidden');
  document.getElementById('liveCodePreviewBox').classList.add('hidden');

  if (cardToEdit) {
    document.getElementById('formTitle').textContent = 'Upravit kartu';
    document.getElementById('cardId').value = cardToEdit.id;
    document.getElementById('storeName').value = cardToEdit.name;
    document.getElementById('presetStore').value = cardToEdit.name;
    setSelectedColor(cardToEdit.color || getDefaultColor(cardToEdit.name));
    document.getElementById('codeValueInput').value = cardToEdit.value || '';
    const fmtRadio = document.querySelector(`input[name="codeFormat"][value="${cardToEdit.format || 'barcode'}"]`);
    if (fmtRadio) fmtRadio.checked = true;
    document.getElementById('btnDeleteCard').classList.remove('hidden');

    stopCamera();
    stepCamera.classList.add('hidden');
    cardForm.classList.remove('hidden');
    updateLivePreview();
    formModal.classList.remove('hidden');
  } else {
    document.getElementById('formTitle').textContent = 'Nová karta';
    document.getElementById('cardId').value = '';
    if (prefillStoreName) {
      document.getElementById('storeName').value = prefillStoreName;
      document.getElementById('presetStore').value = prefillStoreName;
      setSelectedColor(prefillColor || getDefaultColor(prefillStoreName));
    } else {
      setSelectedColor('#1d4ed8');
    }
    document.getElementById('btnDeleteCard').classList.add('hidden');

    cardForm.classList.add('hidden');
    stepCamera.classList.remove('hidden');
    formModal.classList.remove('hidden');
    startCamera();
  }
}

function openFormForStore(storeName, color) {
  openForm(null, storeName, color);
}

document.getElementById('presetStore').addEventListener('change', (e) => {
  if (!e.target.value) return;
  document.getElementById('storeName').value = e.target.value;
  setSelectedColor(getDefaultColor(e.target.value));
  updateLivePreview();
});

cardForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('cardId').value;
  const name = document.getElementById('storeName').value.trim();
  const color = document.getElementById('storeColor').value;
  const format = document.querySelector('input[name="codeFormat"]:checked').value;
  const value = document.getElementById('codeValueInput').value.trim();

  if (!name || !value) {
    alert('Vyplňte název obchodu a kód karty.');
    return;
  }

  const cardObj = {
    id: id || 'card-' + Date.now(),
    name,
    color,
    format,
    value
  };

  if (id) {
    const idx = cards.findIndex(c => c.id === id);
    if (idx !== -1) cards[idx] = cardObj;
  } else {
    cards.push(cardObj);
  }

  saveToStorage();
  saveRecent(cardObj.id);
  renderCards(searchInput.value);
  stopCamera();
  formModal.classList.add('hidden');
  viewModal.classList.add('hidden');
});

document.getElementById('btnDeleteCard').addEventListener('click', () => {
  const id = document.getElementById('cardId').value;
  if (confirm('Smazat tuto kartu?')) {
    cards = cards.filter(c => c.id !== id);
    recentIds = recentIds.filter(rid => rid !== id);
    localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds));
    saveToStorage();
    renderCards(searchInput.value);
    stopCamera();
    formModal.classList.add('hidden');
    viewModal.classList.add('hidden');
  }
});

// Přejetí prstem dolů otevře vyhledávací okénko
let touchStartY = 0;
let touchStartScrollTop = 0;

document.addEventListener('touchstart', (e) => {
  if (!viewModal.classList.contains('hidden') || !formModal.classList.contains('hidden') || !settingsModal.classList.contains('hidden')) {
    return;
  }
  if (e.touches.length === 1) {
    touchStartY = e.touches[0].clientY;
    touchStartScrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  }
}, { passive: true });

document.addEventListener('touchmove', (e) => {
  if (!viewModal.classList.contains('hidden') || !formModal.classList.contains('hidden') || !settingsModal.classList.contains('hidden')) {
    return;
  }
  if (e.touches.length === 1 && touchStartScrollTop <= 2) {
    const deltaY = e.touches[0].clientY - touchStartY;
    if (deltaY > 65) {
      searchDrawer.classList.remove('hidden');
      searchInput.focus();
    }
  }
}, { passive: true });

document.getElementById('btnClearSearch').addEventListener('click', () => {
  searchInput.value = '';
  renderCards('');
  searchDrawer.classList.add('hidden');
});

document.getElementById('btnExport').addEventListener('click', () => {
  const dataStr = JSON.stringify(cards, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `karty-zaloha-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
});

document.getElementById('importInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const imported = JSON.parse(ev.target.result);
      if (Array.isArray(imported)) {
        cards = imported;
        saveToStorage();
        renderCards(searchInput.value);
        alert('Karty nahrány.');
        settingsModal.classList.add('hidden');
      }
    } catch (err) {
      alert('Neplatný soubor zálohy.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

searchInput.addEventListener('input', (e) => renderCards(e.target.value));
document.getElementById('btnOpenAdd').addEventListener('click', () => openForm());
document.getElementById('btnCloseView').addEventListener('click', () => viewModal.classList.add('hidden'));
document.getElementById('btnCloseForm').addEventListener('click', () => {
  stopCamera();
  formModal.classList.add('hidden');
});
document.getElementById('btnSettings').addEventListener('click', () => settingsModal.classList.remove('hidden'));
document.getElementById('btnCloseSettings').addEventListener('click', () => settingsModal.classList.add('hidden'));
document.getElementById('btnEditCard').addEventListener('click', () => {
  const card = cards.find(c => c.id === currentCardId);
  if (card) openForm(card);
});

renderCards();
"""
]

app_js = "".join(app_js_parts)

sw_js = """const CACHE_NAME = 'moje-karty-offline-v11';

const LOCAL_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of LOCAL_ASSETS) {
        try {
          await cache.add(url);
        } catch (e) {}
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('', { status: 504 });
        });
    })
  );
});
"""

icon_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="116" fill="#f7f7f5"/>
  <rect x="72" y="132" width="368" height="248" rx="32" fill="#1d4ed8"/>
  <rect x="108" y="276" width="124" height="22" rx="11" fill="#ffffff"/>
  <rect x="332" y="268" width="72" height="72" rx="16" fill="#ffffff"/>
</svg>
"""

manifest_json = """{
  "id": "/",
  "name": "Karty",
  "short_name": "Karty",
  "start_url": "./index.html",
  "scope": "./",
  "display": "standalone",
  "background_color": "#f7f7f5",
  "theme_color": "#f7f7f5",
  "orientation": "portrait",
  "icons": [
    {
      "src": "./icon.svg",
      "sizes": "any",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    }
  ]
}
"""

with open(os.path.join(folder_name, "index.html"), "w", encoding="utf-8") as f:
    f.write(index_html)
with open(os.path.join(folder_name, "style.css"), "w", encoding="utf-8") as f:
    f.write(style_css)
with open(os.path.join(folder_name, "app.js"), "w", encoding="utf-8") as f:
    f.write(app_js)
with open(os.path.join(folder_name, "sw.js"), "w", encoding="utf-8") as f:
    f.write(sw_js)
with open(os.path.join(folder_name, "icon.svg"), "w", encoding="utf-8") as f:
    f.write(icon_svg)
with open(os.path.join(folder_name, "manifest.json"), "w", encoding="utf-8") as f:
    f.write(manifest_json)

zip_filename = "moje-karty-hulkovy-design-v11.zip"
with zipfile.ZipFile(zip_filename, "w", zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(folder_name):
        for file in files:
            filepath = os.path.join(root, file)
            zipf.write(filepath, arcname=os.path.join(folder_name, file))

print("ZIP created:", zip_filename)
