const STORAGE_KEY = 'moje_vernostni_karty_v2';

// Registrace Service Workeru pro 100% offline provoz
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(() => console.log('Offline režim připraven'))
      .catch(err => console.warn('Chyba Service Workeru:', err));
  });
}

// Indikátor offline stavu
function updateOnlineStatus() {
  const badge = document.getElementById('offlineBadge');
  if (!badge) return;
  badge.classList.toggle('hidden', navigator.onLine);
}
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
updateOnlineStatus();

// Databáze známých českých obchodů pro automatické rozpoznání z názvu souboru nebo obsahu kódu
const KNOWN_STORES = [
  { keywords: ['lidl'], name: 'Lidl', color: '#1d4ed8' },
  { keywords: ['kaufland'], name: 'Kaufland', color: '#b91c1c' },
  { keywords: ['tesco', 'clubcard'], name: 'Tesco Clubcard', color: '#dc2626' },
  { keywords: ['albert'], name: 'Můj Albert', color: '#0284c7' },
  { keywords: ['billa'], name: 'Billa', color: '#d97706' },
  { keywords: ['penny'], name: 'Penny', color: '#be123c' },
  { keywords: ['dm', 'drogerie'], name: 'dm drogerie', color: '#3730a3' },
  { keywords: ['rossmann'], name: 'Rossmann', color: '#9f1239' },
  { keywords: ['drmax', 'dr.max', 'dr_max'], name: 'Dr.Max', color: '#15803d' },
  { keywords: ['benu'], name: 'BENU', color: '#b91c1c' },
  { keywords: ['ikea'], name: 'IKEA Family', color: '#1e40af' },
  { keywords: ['decathlon'], name: 'Decathlon', color: '#0284c7' },
  { keywords: ['datart'], name: 'Datart', color: '#b91c1c' },
  { keywords: ['alza'], name: 'Alza', color: '#15803d' },
  { keywords: ['shell', 'clubsmart'], name: 'Shell', color: '#d97706' },
  { keywords: ['mol', 'molmove'], name: 'MOL Move', color: '#15803d' },
  { keywords: ['orlen', 'tankarta'], name: 'Orlen', color: '#b91c1c' },
  { keywords: ['globus'], name: 'Globus', color: '#15803d' },
  { keywords: ['makro'], name: 'Makro', color: '#1d4ed8' },
  { keywords: ['obi'], name: 'OBI', color: '#d97706' },
  { keywords: ['hornbach'], name: 'Hornbach', color: '#d97706' },
  { keywords: ['bauhaus'], name: 'Bauhaus', color: '#b91c1c' },
  { keywords: ['sportisimo'], name: 'Sportisimo', color: '#1d4ed8' },
  { keywords: ['notino'], name: 'Notino', color: '#334155' },
  { keywords: ['sephora'], name: 'Sephora', color: '#334155' },
  { keywords: ['luxor'], name: 'Luxor', color: '#1d4ed8' },
  { keywords: ['knihy', 'dobrovsky'], name: 'Knihy Dobrovský', color: '#b91c1c' }
];

let cards = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {
    id: 'demo-1',
    name: 'Lidl',
    color: '#1d4ed8',
    format: 'qr',
    value: '1234567890123'
  }
];

let currentCardId = null;

const cardsGrid = document.getElementById('cardsGrid');
const searchInput = document.getElementById('searchInput');
const viewModal = document.getElementById('viewModal');
const formModal = document.getElementById('formModal');
const settingsModal = document.getElementById('settingsModal');

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

function getInitials(name) {
  const clean = (name || '?').trim();
  return clean.slice(0, 2).toUpperCase();
}

// Vykreslení seznamu karet na hlavní obrazovce
function renderCards(filter = '') {
  cardsGrid.innerHTML = '';
  const filtered = cards.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  if (filtered.length === 0) {
    cardsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align:center; padding: 40px 20px; color:#64748b;">
        <p style="font-size:1.1rem; font-weight:600; margin-bottom:6px;">Zatím tu žádné karty nejsou</p>
        <p style="font-size:0.95rem; margin:0;">Klikněte na zelené tlačítko dole a nahrajte snímek své karty.</p>
      </div>`;
    return;
  }

  filtered.forEach(card => {
    const accent = card.color || '#1d4ed8';
    const btn = document.createElement('button');
    btn.className = 'store-card';
    btn.style.setProperty('--card-accent', accent);
    btn.innerHTML = `
      <div class="store-card-top">
        <span class="store-avatar" style="background:${accent}">${escapeHtml(getInitials(card.name))}</span>
        <span class="format-badge">${card.format === 'barcode' ? '||||' : 'QR'}</span>
      </div>
      <div class="store-name">${escapeHtml(card.name)}</div>
    `;
    btn.onclick = () => openCardView(card.id);
    cardsGrid.appendChild(btn);
  });
}

// Vykreslení ostrého vektorového QR nebo čárového kódu do zvoleného prvku
function renderCleanCode(container, format, value, size = 220) {
  container.innerHTML = '';
  if (!value) return;

  if (format === 'qr') {
    if (typeof QRCode !== 'undefined') {
      new QRCode(container, {
        text: value,
        width: size,
        height: size,
        colorDark: '#0f172a',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });
    } else {
      container.textContent = 'Knihovna QR kódu se načítá...';
    }
  } else {
    if (typeof JsBarcode !== 'undefined') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      container.appendChild(svg);
      try {
        // Automaticky zvolí EAN13 pro 13 číslic, jinak univerzální CODE128
        const isEan13 = /^\d{13}$/.test(value);
        JsBarcode(svg, value, {
          format: isEan13 ? 'EAN13' : 'CODE128',
          width: 2.4,
          height: size * 0.5,
          displayValue: false,
          lineColor: '#0f172a',
          margin: 4
        });
      } catch (e) {
        // Fallback na CODE128 pokud kontrolní číslice EAN13 nesedí
        JsBarcode(svg, value, {
          format: 'CODE128',
          width: 2.4,
          height: size * 0.5,
          displayValue: false,
          lineColor: '#0f172a',
          margin: 4
        });
      }
    } else {
      container.textContent = 'Knihovna čárového kódu se načítá...';
    }
  }
}

// Zobrazení karty u pokladny
function openCardView(id) {
  const card = cards.find(c => c.id === id);
  if (!card) return;
  currentCardId = id;

  const accent = card.color || '#1d4ed8';
  document.getElementById('viewTitle').textContent = card.name;
  const initialEl = document.getElementById('viewInitial');
  initialEl.textContent = getInitials(card.name);
  initialEl.style.backgroundColor = accent;

  const codeArea = document.getElementById('codeDisplayArea');
  const numberText = document.getElementById('viewCodeNumber');

  renderCleanCode(codeArea, card.format || 'qr', card.value, 230);
  numberText.textContent = card.value;

  viewModal.classList.remove('hidden');
}

// Výběr barvy
function setSelectedColor(hex) {
  document.getElementById('storeColor').value = hex;
  document.querySelectorAll('#colorSwatches .swatch').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.color.toLowerCase() === hex.toLowerCase());
  });
}

document.querySelectorAll('#colorSwatches .swatch').forEach(btn => {
  btn.addEventListener('click', () => setSelectedColor(btn.dataset.color));
});

// Živý náhled nově generované karty ve formuláři
function updateLivePreview() {
  const value = document.getElementById('codeValueInput').value.trim();
  const format = document.querySelector('input[name="codeFormat"]:checked').value;
  const previewBox = document.getElementById('liveCodePreviewBox');
  const renderArea = document.getElementById('liveCodeRender');
  const numArea = document.getElementById('liveCodeNumber');

  if (!value) {
    previewBox.classList.add('hidden');
    return;
  }

  previewBox.classList.remove('hidden');
  renderCleanCode(renderArea, format, value, 160);
  numArea.textContent = value;
}

document.getElementById('codeValueInput').addEventListener('input', updateLivePreview);
document.querySelectorAll('input[name="codeFormat"]').forEach(r => {
  r.addEventListener('change', updateLivePreview);
});

// Rozpoznání obchodu podle názvu souboru nebo textu v kódu
function detectStore(textToSearch) {
  if (!textToSearch) return null;
  const lower = textToSearch.toLowerCase();
  return KNOWN_STORES.find(store =>
    store.keywords.some(kw => lower.includes(kw))
  ) || null;
}

// Přečtení QR nebo čárového kódu z nahraného snímku obrazovky / fotky
async function decodeImageFile(file) {
  const statusEl = document.getElementById('scanStatus');
  statusEl.className = 'scan-status loading';
  statusEl.textContent = '⏳ Čtu kód ze snímku a rozpoznávám obchod...';
  statusEl.classList.remove('hidden');

  // 1. Zkusíme poznat obchod už z názvu souboru (např. Screenshot_2026_Lidl.png)
  const storeFromFile = detectStore(file.name);
  if (storeFromFile && !document.getElementById('storeName').value.trim()) {
    document.getElementById('storeName').value = storeFromFile.name;
    setSelectedColor(storeFromFile.color);
  }

  // 2. Přečteme samotný QR nebo čárový kód pomocí ZXing
  const imgUrl = URL.createObjectURL(file);
  const img = new Image();
  img.src = imgUrl;

  img.onload = async () => {
    try {
      let decodedText = '';
      let is2D = true;

      // Nejdříve zkusíme nativní BarcodeDetector prohlížeče (pokud je dostupný - velmi rychlý a přesný)
      if ('BarcodeDetector' in window) {
        try {
          const detector = new BarcodeDetector();
          const barcodes = await detector.detect(img);
          if (barcodes && barcodes.length > 0) {
            decodedText = barcodes[0].rawValue;
            is2D = ['qr_code', 'aztec', 'data_matrix', 'pdf417'].includes(barcodes[0].format);
          }
        } catch (e) {
          // Pokračujeme přes ZXing
        }
      }

      // Záložní/hlavní čtečka ZXing (funguje ve všech prohlížečích i offline)
      if (!decodedText && typeof ZXing !== 'undefined') {
        const reader = new ZXing.BrowserMultiFormatReader();
        const result = await reader.decodeFromImageElement(img);
        if (result) {
          decodedText = result.getText();
          const fmt = result.getBarcodeFormat();
          // Formát 11 v ZXing je QR_CODE, 0 AZTEC, 5 DATA_MATRIX
          is2D = (fmt === 11 || fmt === 0 || fmt === 5);
        }
      }

      URL.revokeObjectURL(imgUrl);

      if (decodedText) {
        // Vyplníme číslo / obsah kódu
        document.getElementById('codeValueInput').value = decodedText;

        // Nastavíme správný typ (QR vs čárový kód)
        const targetFormat = is2D ? 'qr' : 'barcode';
        document.querySelector(`input[name="codeFormat"][value="${targetFormat}"]`).checked = true;

        // Zkusíme rozpoznat obchod i ze samotného obsahu kódu (často obsahuje URL nebo název)
        const storeFromCode = detectStore(decodedText);
        if (storeFromCode) {
          document.getElementById('storeName').value = storeFromCode.name;
          setSelectedColor(storeFromCode.color);
        }

        updateLivePreview();

        const detectedName = document.getElementById('storeName').value.trim();
        statusEl.className = 'scan-status success';
        statusEl.textContent = detectedName
          ? `✅ Hotovo! Rozpoznán obchod ${detectedName} a vygenerována čistá karta.`
          : '✅ Kód byl úspěšně přečten! Doplňte jen název obchodu níže.';
      } else {
        throw new Error('Kód nenalezen');
      }
    } catch (err) {
      URL.revokeObjectURL(imgUrl);
      statusEl.className = 'scan-status warning';
      statusEl.textContent = '⚠️ Kód se ze snímku nepodařilo automaticky přečíst (zkuste snímek oříznout blíže ke kódu, nebo opište číslo karty ručně níže).';
    }
  };
}

document.getElementById('codeImageInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) decodeImageFile(file);
});

// Otevření formuláře
function openForm(cardToEdit = null) {
  const form = document.getElementById('cardForm');
  form.reset();
  document.getElementById('scanStatus').classList.add('hidden');
  document.getElementById('liveCodePreviewBox').classList.add('hidden');

  if (cardToEdit) {
    document.getElementById('formTitle').textContent = 'Upravit kartu';
    document.getElementById('cardId').value = cardToEdit.id;
    document.getElementById('storeName').value = cardToEdit.name;
    setSelectedColor(cardToEdit.color || '#1d4ed8');
    document.getElementById('codeValueInput').value = cardToEdit.value || '';
    document.querySelector(`input[name="codeFormat"][value="${cardToEdit.format || 'qr'}"]`).checked = true;
    document.getElementById('btnDeleteCard').classList.remove('hidden');
    updateLivePreview();
  } else {
    document.getElementById('formTitle').textContent = 'Nová karta';
    document.getElementById('cardId').value = '';
    setSelectedColor('#1d4ed8');
    document.getElementById('btnDeleteCard').classList.add('hidden');
  }

  formModal.classList.remove('hidden');
}

// Předvolby obchodů
document.getElementById('presetStore').addEventListener('change', (e) => {
  if (!e.target.value) return;
  const [name, color] = e.target.value.split('|');
  document.getElementById('storeName').value = name;
  setSelectedColor(color);
});

// Uložení nové čisté karty
document.getElementById('cardForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('cardId').value;
  const name = document.getElementById('storeName').value.trim();
  const color = document.getElementById('storeColor').value;
  const format = document.querySelector('input[name="codeFormat"]:checked').value;
  const value = document.getElementById('codeValueInput').value.trim();

  if (!value) {
    alert('Prosím nahrajte snímek kódu nebo zadejte číslo karty.');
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
  renderCards(searchInput.value);
  formModal.classList.add('hidden');
  viewModal.classList.add('hidden');
});

// Smazání karty
document.getElementById('btnDeleteCard').addEventListener('click', () => {
  const id = document.getElementById('cardId').value;
  if (confirm('Opravdu chcete tuto kartu smazat?')) {
    cards = cards.filter(c => c.id !== id);
    saveToStorage();
    renderCards(searchInput.value);
    formModal.classList.add('hidden');
    viewModal.classList.add('hidden');
  }
});

// Export a Import zálohy
document.getElementById('btnExport').addEventListener('click', () => {
  const dataStr = JSON.stringify(cards, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `moje-karty-zaloha-${new Date().toISOString().slice(0,10)}.json`;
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
        renderCards();
        alert('Karty byly úspěšně nahrány!');
        settingsModal.classList.add('hidden');
      }
    } catch (err) {
      alert('Soubor se zálohou je poškozený.');
    }
  };
  reader.readAsText(file);
});

searchInput.addEventListener('input', (e) => renderCards(e.target.value));
document.getElementById('btnOpenAdd').addEventListener('click', () => openForm());
document.getElementById('btnCloseView').addEventListener('click', () => viewModal.classList.add('hidden'));
document.getElementById('btnCloseForm').addEventListener('click', () => formModal.classList.add('hidden'));
document.getElementById('btnSettings').addEventListener('click', () => settingsModal.classList.remove('hidden'));
document.getElementById('btnCloseSettings').addEventListener('click', () => settingsModal.classList.add('hidden'));
document.getElementById('btnEditCard').addEventListener('click', () => {
  const card = cards.find(c => c.id === currentCardId);
  if (card) openForm(card);
});

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

renderCards();
