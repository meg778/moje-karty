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
let scanHandled = false;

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

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Vykreslení seznamu karet s logem obchodu nad kartou a jednotným designem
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

    const logoHeader = document.createElement('div');
    logoHeader.className = 'card-logo-header';
    logoHeader.innerHTML = `
      <span class="logo-mark" style="background:${accent}">${escapeHtml(getLogoMarkText(card.name))}</span>
      <span class="logo-label">${escapeHtml(card.name)}</span>
    `;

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

// Bezpečné vykreslení QR nebo čárového kódu (vždy s fallbackem, aby nezůstalo prázdné)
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
          colorDark: '#0f172a',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.M
        });
        return;
      } catch (e) {
        // Fallback níže
      }
    }
    const fallback = document.createElement('div');
    fallback.style.cssText = 'padding:16px;border:2px solid #0f172a;border-radius:12px;font-weight:700;';
    fallback.textContent = 'QR: ' + value;
    container.appendChild(fallback);
  } else {
    if (typeof JsBarcode !== 'undefined') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      container.appendChild(svg);
      const formatsToTry = /^\d{13}$/.test(value) ? ['EAN13', 'CODE128'] : ['CODE128'];
      for (const fmt of formatsToTry) {
        try {
          JsBarcode(svg, value, {
            format: fmt,
            width: 2.2,
            height: Math.round(size * 0.5),
            displayValue: false,
            lineColor: '#0f172a',
            margin: 4
          });
          return;
        } catch (e) {
          // Zkusíme další formát
        }
      }
    }
    const fallback = document.createElement('div');
    fallback.style.cssText = 'padding:16px;border:2px solid #0f172a;border-radius:12px;font-weight:700;';
    fallback.textContent = 'KÓD: ' + value;
    container.appendChild(fallback);
  }
}

// Detail karty u pokladny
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

// Rozpoznání obchodu podle názvu/textu nebo číselného prefixu
function detectStoreProfile(rawValue, fileName = '') {
  const combined = `${rawValue || ''} ${fileName || ''}`.toLowerCase();

  for (const profile of STORE_PROFILES) {
    if (profile.keywords.some(kw => combined.includes(kw))) {
      return profile;
    }
  }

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

// Pomocník: určí, zda jde o 2D kód (QR) podle ZXing formátu nebo názvu formátu
function checkIs2DFormat(fmt) {
  if (typeof fmt === 'string') {
    return ['qr_code', 'aztec', 'data_matrix', 'pdf417', '11', '0', '5'].includes(fmt.toLowerCase());
  }
  // V @zxing/library: QR_CODE = 11 (nebo v některých verzích 11), AZTEC = 0, DATA_MATRIX = 5, PDF_417 = 10
  return [11, 0, 5, 10].includes(Number(fmt));
}

// Vyplní údaje z načteného kódu a přepne na krok 2
function applyScannedCode(decodedText, is2D, fileName = '') {
  if (scanHandled) return;
  scanHandled = true;
  stopCamera();

  const cleanText = String(decodedText || '').trim();
  document.getElementById('codeValueInput').value = cleanText;

  const targetFormat = is2D ? 'qr' : 'barcode';
  const fmtRadio = document.querySelector(`input[name="codeFormat"][value="${targetFormat}"]`);
  if (fmtRadio) fmtRadio.checked = true;

  const profile = detectStoreProfile(cleanText, fileName);
  const selectEl = document.getElementById('presetStore');

  if (profile) {
    document.getElementById('storeName').value = profile.name;
    setSelectedColor(profile.color);
    const matchingOption = Array.from(selectEl.options).find(
      opt => opt.value.startsWith(profile.name + '|')
    );
    selectEl.value = matchingOption ? matchingOption.value : '';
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

// Spuštění fotoaparátu pro 1. krok (s bezpečným fallbackem na getUserMedia + ZXing)
async function startCamera() {
  const statusEl = document.getElementById('cameraStatus');
  const videoEl = document.getElementById('cameraVideo');

  stopCamera();
  scanHandled = false;
  isScanningCamera = true;

  statusEl.className = 'scan-status loading';
  statusEl.textContent = '⏳ Spouštím fotoaparát... Povolte prosím přístup ke kameře.';

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    statusEl.className = 'scan-status warning';
    statusEl.textContent = '⚠️ Fotoaparát není v tomto prohlížeči dostupný. Vyberte snímek z galerie nebo vyplňte kartu ručně níže.';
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
    statusEl.textContent = '📷 Fotoaparát aktivní – namiřte na QR nebo čárový kód.';

    // Čtení přes nativní BarcodeDetector pokud existuje
    if ('BarcodeDetector' in window) {
      try {
        const detector = new BarcodeDetector();
        const detectLoop = async () => {
          if (!isScanningCamera || scanHandled) return;
          if (videoEl.readyState >= 2) {
            try {
              const codes = await detector.detect(videoEl);
              if (codes && codes.length > 0 && codes[0].rawValue) {
                const is2D = checkIs2DFormat(codes[0].format);
                applyScannedCode(codes[0].rawValue, is2D);
                return;
              }
            } catch (e) {}
          }
          requestAnimationFrame(detectLoop);
        };
        requestAnimationFrame(detectLoop);
      } catch (e) {}
    }

    // Současně čtení přes ZXing ze streamu videa
    if (typeof ZXing !== 'undefined' && ZXing.BrowserMultiFormatReader) {
      codeReader = new ZXing.BrowserMultiFormatReader();
      codeReader.decodeFromStream(stream, videoEl, (result) => {
        if (!isScanningCamera || scanHandled) return;
        if (result && result.getText()) {
          const is2D = checkIs2DFormat(result.getBarcodeFormat());
          applyScannedCode(result.getText(), is2D);
        }
      }).catch(() => {});
    }
  } catch (err) {
    statusEl.className = 'scan-status warning';
    statusEl.textContent = '⚠️ Fotoaparát se nepodařilo spustit (zkontrolujte oprávnění kamery, vyberte snímek z galerie nebo vyplňte kartu ručně).';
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
  if (videoEl) {
    if (videoEl.srcObject) {
      try {
        videoEl.srcObject.getTracks().forEach(t => t.stop());
      } catch (e) {}
      videoEl.srcObject = null;
    }
    videoEl.removeAttribute('src');
  }
}

// Čtení ze snímku / fotky z galerie
function decodeUploadedImage(file) {
  const statusEl = document.getElementById('cameraStatus');
  statusEl.className = 'scan-status loading';
  statusEl.textContent = '⏳ Čtu kód z vybraného snímku...';

  const imgUrl = URL.createObjectURL(file);
  const img = new Image();

  img.onload = async () => {
    try {
      let decodedText = '';
      let is2D = true;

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

  img.onerror = () => {
    URL.revokeObjectURL(imgUrl);
    statusEl.className = 'scan-status warning';
    statusEl.textContent = '⚠️ Obrázek se nepodařilo načíst. Můžete přejít na ruční vyplnění níže.';
  };

  img.src = imgUrl;
}

document.getElementById('codeImageInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) decodeUploadedImage(file);
  e.target.value = '';
});

// Přechod na ruční vyplnění (když fotka není nebo se nenačte)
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

// Otevření formuláře: pro novou kartu začíná 1. krokem (fotoaparát)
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
    const fmtRadio = document.querySelector(`input[name="codeFormat"][value="${cardToEdit.format || 'qr'}"]`);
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
    setSelectedColor('#0050aa');
    document.getElementById('btnDeleteCard').classList.add('hidden');

    cardForm.classList.add('hidden');
    stepCamera.classList.remove('hidden');
    formModal.classList.remove('hidden');
    startCamera();
  }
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

  if (!name || !value) {
    alert('Prosím vyplňte název obchodu i číslo karty.');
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
