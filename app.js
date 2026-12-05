const STORAGE_KEY = 'moje_vernostni_karty_v3';

// Service Worker pro offline režim
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(() => console.log('Offline režim připraven'))
      .catch(err => console.warn('Chyba Service Workeru:', err));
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

// Rozpoznání obchodů podle prefixů čárových/QR kódů nebo názvu souboru/textu
const STORE_PROFILES = [
  { name: 'Lidl', color: '#0050aa', short: 'LIDL', keywords: ['lidl', 'lidlplus'], prefixes: ['200', '201', '202', '203', '204', '205', '206', '207', '208', '209'] },
  { name: 'Kaufland', color: '#c8102e', short: 'KAUF', keywords: ['kaufland'], prefixes: ['260', '261', '262', '263', '264', '265'] },
  { name: 'Tesco Clubcard', color: '#00539f', short: 'TESCO', keywords: ['tesco', 'clubcard'], prefixes: ['040', '041', '042', '043', '982', '983'] },
  { name: 'Můj Albert', color: '#009fe3', short: 'ALB', keywords: ['albert'], prefixes: ['210', '211', '212', '213', '214'] },
  { name: 'Billa', color: '#d97706', short: 'BILLA', keywords: ['billa'], prefixes: ['220', '221', '222'] },
  { name: 'Penny', color: '#cd1719', short: 'PENNY', keywords: ['penny'], prefixes: ['230', '231', '232'] },
  { name: 'dm drogerie', color: '#1e3a8a', short: 'dm', keywords: ['dm', 'drogerie'], prefixes: ['240', '241', '990'] },
  { name: 'Rossmann', color: '#c8102e', short: 'ROSS', keywords: ['rossmann'], prefixes: ['250', '251'] },
  { name: 'Dr.Max', color: '#00853e', short: 'MAX', keywords: ['drmax', 'dr.max', 'dr_max'], prefixes: ['270', '271'] },
  { name: 'BENU', color: '#e30613', short: 'BENU', keywords: ['benu'], prefixes: ['280', '281'] },
  { name: 'IKEA Family', color: '#0058a3', short: 'IKEA', keywords: ['ikea'], prefixes: ['900', '901'] },
  { name: 'Decathlon', color: '#0082c3', short: 'DEC', keywords: ['decathlon'], prefixes: ['290', '291'] },
  { name: 'Datart', color: '#e2001a', short: 'DAT', keywords: ['datart'], prefixes: ['295'] },
  { name: 'Shell ClubSmart', color: '#d97706', short: 'SHELL', keywords: ['shell', 'clubsmart'], prefixes: ['700', '701'] },
  { name: 'MOL Move', color: '#008542', short: 'MOL', keywords: ['mol', 'molmove'], prefixes: ['710', '711'] },
  { name: 'Orlen', color: '#e30613', short: 'ORLEN', keywords: ['orlen', 'tankarta'], prefixes: ['720', '721'] }
];

let cards = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {
    id: 'demo-1',
    name: 'Lidl',
    color: '#0050aa',
    format: 'qr',
    value: '2001234567890'
  }
];

let currentCardId = null;
let codeReader = null;
let isScanningCamera = false;

const cardsGrid = document.getElementById('cardsGrid');
const searchInput = document.getElementById('searchInput');
const viewModal = document.getElementById('viewModal');
const formModal = document.getElementById('formModal');
const settingsModal = document.getElementById('settingsModal');
const stepCamera = document.getElementById('stepCamera');
const cardForm = document.getElementById('cardForm');

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

function getLogoMarkText(name) {
  const clean = (name || '?').trim();
  const matched = STORE_PROFILES.find(p => p.name.toLowerCase() === clean.toLowerCase());
  if (matched) return matched.short;
  return clean.slice(0, 3).toUpperCase();
}

function renderCards(filter = '') {
  cardsGrid.innerHTML = '';
  const filtered = cards.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  if (filtered.length === 0) {
    cardsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align:center; padding: 40px 20px; color:#64748b;">
        <p style="font-size:1.1rem; font-weight:600; margin-bottom:6px;">Zatím tu žádné karty nejsou</p>
        <p style="font-size:0.95rem; margin:0;">Klikněte na zelené tlačítko dole a naskenujte první kartu.</p>
      </div>`;
    return;
  }

  filtered.forEach(card => {
    const accent = card.color || '#0050aa';
    const wrapper = document.createElement('div');
    wrapper.className = 'card-tile-wrapper';
    wrapper.style.setProperty('--brand-color', accent);

    // Logo obchodu nad kartou
    const logoHeader = document.createElement('div');
    logoHeader.className = 'card-logo-header';
    logoHeader.innerHTML = `
      <span class="logo-mark" style="background:${accent}">${escapeHtml(getLogoMarkText(card.name))}</span>
      <span class="logo-label">${escapeHtml(card.name)}</span>
    `;

    // Jednotná minimalistická karta
    const btn = document.createElement('button');
    btn.className = 'store-card';
    btn.innerHTML = `
      <span class="store-card-title">${escapeHtml(card.name)}</span>
      <span class="store-card-sub">${escapeHtml(card.value)}</span>
    `;
    btn.onclick = () => openCardView(card.id);

    wrapper.appendChild(logoHeader);
    wrapper.appendChild(btn);
    cardsGrid.appendChild(wrapper);
  });
}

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

// Zobrazení karty s logem nad kartou a jednotným designem
function openCardView(id) {
  const card = cards.find(c => c.id === id);
  if (!card) return;
  currentCardId = id;

  const accent = card.color || '#0050aa';
  const logoWrap = document.getElementById('viewLogoWrap');
  logoWrap.innerHTML = `
    <span class="detail-logo-mark" style="background:${accent}">${escapeHtml(getLogoMarkText(card.name))}</span>
    <span class="detail-logo-text">${escapeHtml(card.name)}</span>
  `;

  const unifiedCard = document.getElementById('viewUnifiedCard');
  unifiedCard.style.setProperty('--card-accent', accent);

  document.getElementById('viewTitle').textContent = card.name;
  document.getElementById('viewFormatBadge').textContent = card.format === 'barcode' ? 'ČÁROVÝ KÓD' : 'QR KÓD';

  const codeArea = document.getElementById('codeDisplayArea');
  const numberText = document.getElementById('viewCodeNumber');

  renderCleanCode(codeArea, card.format || 'qr', card.value, 225);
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
  btn.addEventListener('click', () => {
    setSelectedColor(btn.dataset.color);
    updateLivePreview();
  });
});

// Živý náhled jednotné karty s logem
function updateLivePreview() {
  const name = document.getElementById('storeName').value.trim() || 'Obchod';
  const color = document.getElementById('storeColor').value || '#0050aa';
  const value = document.getElementById('codeValueInput').value.trim();
  const format = document.querySelector('input[name="codeFormat"]:checked').value;
  const previewBox = document.getElementById('liveCodePreviewBox');
  const logoWrap = document.getElementById('liveLogoWrap');
  const renderArea = document.getElementById('liveCodeRender');
  const numArea = document.getElementById('liveCodeNumber');

  if (!value) {
    previewBox.classList.add('hidden');
    return;
  }

  previewBox.classList.remove('hidden');
  logoWrap.innerHTML = `
    <span class="logo-mark" style="background:${color}; width:24px; height:24px; font-size:0.75rem;">${escapeHtml(getLogoMarkText(name))}</span>
    <span>${escapeHtml(name)}</span>
  `;
  renderCleanCode(renderArea, format, value, 155);
  numArea.textContent = value;
}

document.getElementById('storeName').addEventListener('input', updateLivePreview);
document.getElementById('codeValueInput').addEventListener('input', updateLivePreview);
document.querySelectorAll('input[name="codeFormat"]').forEach(r => {
  r.addEventListener('change', updateLivePreview);
});

// Automatické rozpoznání obchodu z textu kódu, prefixu čísla nebo názvu souboru
function detectStoreProfile(rawValue, fileName = '') {
  const combined = `${rawValue || ''} ${fileName || ''}`.toLowerCase();

  // 1. Podle názvu obchodu v textu nebo názvu souboru
  for (const profile of STORE_PROFILES) {
    if (profile.keywords.some(kw => combined.includes(kw))) {
      return profile;
    }
  }

  // 2. Podle číselných prefixů věrnostních karet
  const digitsOnly = (rawValue || '').replace(/\D/g, '');
  if (digitsOnly.length >= 3) {
    for (const profile of STORE_PROFILES) {
      if (profile.prefixes && profile.prefixes.some(p => digitsOnly.startsWith(p))) {
        return profile;
      }
    }
  }

  return null;
}

// Aplikování rozpoznaného kódu a přechod na krok 2 s vyplněnými údaji
function applyScannedCode(decodedText, is2D, fileName = '') {
  stopCamera();

  document.getElementById('codeValueInput').value = decodedText;
  const targetFormat = is2D ? 'qr' : 'barcode';
  document.querySelector(`input[name="codeFormat"][value="${targetFormat}"]`).checked = true;

  const profile = detectStoreProfile(decodedText, fileName);
  const selectEl = document.getElementById('presetStore');

  if (profile) {
    document.getElementById('storeName').value = profile.name;
    setSelectedColor(profile.color);
    const matchingOption = Array.from(selectEl.options).find(
      opt => opt.value.startsWith(profile.name + '|')
    );
    selectEl.value = matchingOption ? matchingOption.value : '';
  } else if (!document.getElementById('storeName').value.trim()) {
    document.getElementById('storeName').value = '';
  }

  stepCamera.classList.add('hidden');
  cardForm.classList.remove('hidden');

  const banner = document.getElementById('autoFillBanner');
  banner.className = 'scan-status success';
  banner.textContent = profile
    ? `✅ Kód načten a rozpoznán obchod ${profile.name}. Údaje byly automaticky vyplněny.`
    : '✅ Kód byl načten. Doplňte název obchodu a uložte kartu.';
  banner.classList.remove('hidden');

  updateLivePreview();
}

// Spuštění živého fotoaparátu pro krok 1
async function startCamera() {
  const statusEl = document.getElementById('cameraStatus');
  const videoEl = document.getElementById('cameraVideo');

  stopCamera();
  isScanningCamera = true;
  statusEl.className = 'scan-status loading';
  statusEl.textContent = '⏳ Spouštím fotoaparát... Povolte prosím přístup ke kameře.';

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof ZXing === 'undefined') {
    statusEl.className = 'scan-status warning';
    statusEl.textContent = '⚠️ Fotoaparát není v tomto prohlížeči dostupný. Vyberte fotku z galerie nebo vyplňte kartu ručně níže.';
    return;
  }

  try {
    codeReader = new ZXing.BrowserMultiFormatReader();
    const constraints = {
      video: { facingMode: { ideal: 'environment' } }
    };

    await codeReader.decodeFromConstraints(constraints, videoEl, (result, err) => {
      if (!isScanningCamera) return;
      if (result) {
        const text = result.getText();
        const fmt = result.getBarcodeFormat();
        const is2D = (fmt === 11 || fmt === 0 || fmt === 5);
        applyScannedCode(text, is2D);
      }
    });

    statusEl.className = 'scan-status loading';
    statusEl.textContent = '📷 Fotoaparát aktivní – namiřte na QR nebo čárový kód.';
  } catch (err) {
    statusEl.className = 'scan-status warning';
    statusEl.textContent = '⚠️ Kamera nebyla povolena nebo není dostupná. Můžete vybrat fotku z galerie nebo kartu vyplnit ručně níže.';
  }
}

function stopCamera() {
  isScanningCamera = false;
  if (codeReader) {
    try {
      codeReader.reset();
    } catch (e) {}
    codeReader = null;
  }
  const videoEl = document.getElementById('cameraVideo');
  if (videoEl && videoEl.srcObject) {
    videoEl.srcObject.getTracks().forEach(t => t.stop());
    videoEl.srcObject = null;
  }
}

// Čtení z nahrané fotky/snímku z galerie jako alternativa ke skenování
async function decodeUploadedImage(file) {
  const statusEl = document.getElementById('cameraStatus');
  statusEl.className = 'scan-status loading';
  statusEl.textContent = '⏳ Čtu kód z vybraného obrázku...';

  const imgUrl = URL.createObjectURL(file);
  const img = new Image();
  img.src = imgUrl;

  img.onload = async () => {
    try {
      let decodedText = '';
      let is2D = true;

      if ('BarcodeDetector' in window) {
        try {
          const detector = new BarcodeDetector();
          const barcodes = await detector.detect(img);
          if (barcodes && barcodes.length > 0) {
            decodedText = barcodes[0].rawValue;
            is2D = ['qr_code', 'aztec', 'data_matrix', 'pdf417'].includes(barcodes[0].format);
          }
        } catch (e) {}
      }

      if (!decodedText && typeof ZXing !== 'undefined') {
        const imgReader = new ZXing.BrowserMultiFormatReader();
        const result = await imgReader.decodeFromImageElement(img);
        if (result) {
          decodedText = result.getText();
          const fmt = result.getBarcodeFormat();
          is2D = (fmt === 11 || fmt === 0 || fmt === 5);
        }
      }

      URL.revokeObjectURL(imgUrl);

      if (decodedText) {
        applyScannedCode(decodedText, is2D, file.name);
      } else {
        throw new Error('Not found');
      }
    } catch (err) {
      URL.revokeObjectURL(imgUrl);
      statusEl.className = 'scan-status warning';
      statusEl.textContent = '⚠️ Z obrázku se nepodařilo kód přečíst. Můžete přejít na ruční vyplnění níže.';
    }
  };
}

document.getElementById('codeImageInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) decodeUploadedImage(file);
});

// Přechod mezi krokem 1 (fotoaparát) a krokem 2 (formulář / ruční vyplnění)
document.getElementById('btnSwitchToManual').addEventListener('click', () => {
  stopCamera();
  stepCamera.classList.add('hidden');
  cardForm.classList.remove('hidden');
  const banner = document.getElementById('autoFillBanner');
  banner.className = 'scan-status warning';
  banner.textContent = '✏️ Ruční vyplnění karty – zadejte obchod a číslo karty.';
  banner.classList.remove('hidden');
});

document.getElementById('btnBackToCamera').addEventListener('click', () => {
  cardForm.classList.add('hidden');
  stepCamera.classList.remove('hidden');
  startCamera();
});

// Otevření formuláře: pro novou kartu začíná 1. krokem (fotoaparát), pro úpravu rovnou formulářem
function openForm(cardToEdit = null) {
  cardForm.reset();
  document.getElementById('autoFillBanner').classList.add('hidden');
  document.getElementById('liveCodePreviewBox').classList.add('hidden');

  if (cardToEdit) {
    document.getElementById('formTitle').textContent = 'Upravit kartu';
    document.getElementById('cardId').value = cardToEdit.id;
    document.getElementById('storeName').value = cardToEdit.name;
    setSelectedColor(cardToEdit.color || '#0050aa');
    document.getElementById('codeValueInput').value = cardToEdit.value || '';
    document.querySelector(`input[name="codeFormat"][value="${cardToEdit.format || 'qr'}"]`).checked = true;
    document.getElementById('btnDeleteCard').classList.remove('hidden');

    stopCamera();
    stepCamera.classList.add('hidden');
    cardForm.classList.remove('hidden');
    updateLivePreview();
  } else {
    document.getElementById('formTitle').textContent = 'Nová karta';
    document.getElementById('cardId').value = '';
    setSelectedColor('#0050aa');
    document.getElementById('btnDeleteCard').classList.add('hidden');

    cardForm.classList.add('hidden');
    stepCamera.classList.remove('hidden');
    formModal.classList.remove('hidden');
    startCamera();
    return;
  }

  formModal.classList.remove('hidden');
}

document.getElementById('presetStore').addEventListener('change', (e) => {
  if (!e.target.value) return;
  const [name, color] = e.target.value.split('|');
  document.getElementById('storeName').value = name;
  setSelectedColor(color);
  updateLivePreview();
});

// Uložení karty v jednotném designu
cardForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('cardId').value;
  const name = document.getElementById('storeName').value.trim();
  const color = document.getElementById('storeColor').value;
  const format = document.querySelector('input[name="codeFormat"]:checked').value;
  const value = document.getElementById('codeValueInput').value.trim();

  if (!value) {
    alert('Prosím zadejte číslo karty nebo naskenujte kód.');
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
  stopCamera();
  formModal.classList.add('hidden');
  viewModal.classList.add('hidden');
});

document.getElementById('btnDeleteCard').addEventListener('click', () => {
  const id = document.getElementById('cardId').value;
  if (confirm('Opravdu chcete tuto kartu smazat?')) {
    cards = cards.filter(c => c.id !== id);
    saveToStorage();
    renderCards(searchInput.value);
    stopCamera();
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

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

renderCards();
