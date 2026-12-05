const STORAGE_KEY = 'moje_vernostni_karty_v1';

// Registrace Service Workeru pro 100% offline provoz
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(() => console.log('Offline režim připraven (Service Worker aktivní)'))
      .catch(err => console.warn('Chyba registrace Service Workeru:', err));
  });
}

// Indikátor offline stavu v horní liště
function updateOnlineStatus() {
  const badge = document.getElementById('offlineBadge');
  if (!badge) return;
  if (navigator.onLine) {
    badge.classList.add('hidden');
  } else {
    badge.classList.remove('hidden');
  }
}
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
updateOnlineStatus();

let cards = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {
    id: 'demo-1',
    name: 'Lidl',
    color: '#1d4ed8',
    mode: 'qr',
    value: '1234567890123',
    appLink: 'lidlplus://'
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

function renderCards(filter = '') {
  cardsGrid.innerHTML = '';
  const filtered = cards.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  if (filtered.length === 0) {
    cardsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align:center; padding: 40px 20px; color:#64748b;">
        <p style="font-size:1.1rem; font-weight:600; margin-bottom:6px;">Zatím tu žádné karty nejsou</p>
        <p style="font-size:0.95rem; margin:0;">Klikněte na zelené tlačítko dole a přidejte svou první kartu.</p>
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
        ${card.appLink ? '<span class="app-dot">+ aplikace</span>' : ''}
      </div>
      <div class="store-name">${escapeHtml(card.name)}</div>
    `;
    btn.onclick = () => openCardView(card.id);
    cardsGrid.appendChild(btn);
  });
}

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
  codeArea.innerHTML = '';
  numberText.textContent = '';

  if (card.mode === 'image' && card.imageData) {
    const img = document.createElement('img');
    img.src = card.imageData;
    codeArea.appendChild(img);
  } else if (card.mode === 'qr') {
    if (typeof QRCode !== 'undefined') {
      new QRCode(codeArea, {
        text: card.value || '0000',
        width: 220,
        height: 220,
        colorDark: '#0f172a',
        colorLight: '#ffffff'
      });
    } else {
      codeArea.textContent = 'Pro vygenerování QR kódu se poprvé připojte k internetu.';
    }
    numberText.textContent = card.value;
  } else if (card.mode === 'barcode') {
    if (typeof JsBarcode !== 'undefined') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      codeArea.appendChild(svg);
      try {
        JsBarcode(svg, card.value || '0000', {
          format: 'CODE128',
          width: 2.5,
          height: 110,
          displayValue: false,
          lineColor: '#0f172a'
        });
      } catch (e) {
        codeArea.textContent = 'Neplatný formát kódu';
      }
    } else {
      codeArea.textContent = 'Pro vygenerování čárového kódu se poprvé připojte k internetu.';
    }
    numberText.textContent = card.value;
  }

  const extBtn = document.getElementById('btnOpenExternalApp');
  const extLabel = document.getElementById('extAppLabel');
  if (card.appLink && card.appLink.trim() !== '') {
    extBtn.href = card.appLink.trim();
    extLabel.textContent = `Otevřít aplikaci ${card.name}`;
    extBtn.classList.remove('hidden');
  } else {
    extBtn.classList.add('hidden');
  }

  viewModal.classList.remove('hidden');
}

// Výběr barevných vzorků
function setSelectedColor(hex) {
  document.getElementById('storeColor').value = hex;
  document.querySelectorAll('#colorSwatches .swatch').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.color.toLowerCase() === hex.toLowerCase());
  });
}

document.querySelectorAll('#colorSwatches .swatch').forEach(btn => {
  btn.addEventListener('click', () => setSelectedColor(btn.dataset.color));
});

function openForm(cardToEdit = null) {
  const form = document.getElementById('cardForm');
  form.reset();
  document.getElementById('imagePreview').classList.add('hidden');
  document.getElementById('imagePreview').src = '';

  if (cardToEdit) {
    document.getElementById('formTitle').textContent = 'Upravit kartu';
    document.getElementById('cardId').value = cardToEdit.id;
    document.getElementById('storeName').value = cardToEdit.name;
    setSelectedColor(cardToEdit.color || '#1d4ed8');
    document.getElementById('appLinkInput').value = cardToEdit.appLink || '';
    document.getElementById('btnDeleteCard').classList.remove('hidden');

    document.querySelector(`input[name="codeMode"][value="${cardToEdit.mode}"]`).checked = true;
    toggleCodeMode(cardToEdit.mode);

    if (cardToEdit.mode === 'image' && cardToEdit.imageData) {
      const prev = document.getElementById('imagePreview');
      prev.src = cardToEdit.imageData;
      prev.classList.remove('hidden');
    } else {
      document.getElementById('codeValueInput').value = cardToEdit.value || '';
    }
  } else {
    document.getElementById('formTitle').textContent = 'Nová karta';
    document.getElementById('cardId').value = '';
    setSelectedColor('#1d4ed8');
    document.getElementById('btnDeleteCard').classList.add('hidden');
    toggleCodeMode('image');
  }

  formModal.classList.remove('hidden');
}

function toggleCodeMode(mode) {
  const imgSec = document.getElementById('imageInputSection');
  const txtSec = document.getElementById('textInputSection');
  if (mode === 'image') {
    imgSec.classList.remove('hidden');
    txtSec.classList.add('hidden');
  } else {
    imgSec.classList.add('hidden');
    txtSec.classList.remove('hidden');
  }
}

document.querySelectorAll('input[name="codeMode"]').forEach(radio => {
  radio.addEventListener('change', (e) => toggleCodeMode(e.target.value));
});

document.getElementById('presetStore').addEventListener('change', (e) => {
  if (!e.target.value) return;
  const [name, color, link] = e.target.value.split('|');
  document.getElementById('storeName').value = name;
  setSelectedColor(color);
  document.getElementById('appLinkInput').value = link || '';
});

document.getElementById('codeImageInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const MAX_WIDTH = 700;
      const scale = Math.min(1, MAX_WIDTH / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
      const prev = document.getElementById('imagePreview');
      prev.src = compressedDataUrl;
      prev.classList.remove('hidden');
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

document.getElementById('cardForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('cardId').value;
  const name = document.getElementById('storeName').value.trim();
  const color = document.getElementById('storeColor').value;
  const mode = document.querySelector('input[name="codeMode"]:checked').value;
  const appLink = document.getElementById('appLinkInput').value.trim();
  const value = document.getElementById('codeValueInput').value.trim();
  const imageData = document.getElementById('imagePreview').src;

  if (mode === 'image' && (!imageData || !imageData.startsWith('data:image'))) {
    alert('Prosím nahrajte fotku nebo screenshot QR/čárového kódu.');
    return;
  }
  if (mode !== 'image' && !value) {
    alert('Prosím zadejte číslo karty.');
    return;
  }

  const cardObj = {
    id: id || 'card-' + Date.now(),
    name,
    color,
    mode,
    value: mode !== 'image' ? value : '',
    imageData: mode === 'image' ? imageData : '',
    appLink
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
