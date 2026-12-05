const STORAGE_KEY = 'moje_vernostni_karty_v9';
const RECENT_KEY = 'moje_vernostni_karty_recent_v5';

const CATALOG_STORES = [
  {
    "name": "A3 Sport",
    "program": "A3 Sport",
    "domain": "a3sport.cz",
    "color": "#c8102e"
  },
  {
    "name": "Albert",
    "program": "Můj Albert",
    "domain": "albert.cz",
    "color": "#0077c8"
  },
  {
    "name": "Alza.cz",
    "program": "AlzaPlus+",
    "domain": "alza.cz",
    "color": "#15803d"
  },
  {
    "name": "Asko Nábytek",
    "program": "Asko Klub",
    "domain": "asko-nabytek.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Bageterie Boulevard",
    "program": "BB Klub",
    "domain": "bb.cz",
    "color": "#15803d"
  },
  {
    "name": "Bambule",
    "program": "Klub Království hraček",
    "domain": "bambule.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Baťa",
    "program": "Baťa klub",
    "domain": "bata.cz",
    "color": "#c8102e"
  },
  {
    "name": "Bauhaus",
    "program": "Plus Card",
    "domain": "bauhaus.cz",
    "color": "#c8102e"
  },
  {
    "name": "Benu lékárna",
    "program": "Benu Plus",
    "domain": "benu.cz",
    "color": "#15803d"
  },
  {
    "name": "Billa",
    "program": "Billa Klub",
    "domain": "billa.cz",
    "color": "#d97706"
  },
  {
    "name": "Burger King",
    "program": "MyBurgerKing",
    "domain": "burgerking.cz",
    "color": "#d97706"
  },
  {
    "name": "C&A",
    "program": "C&A for you",
    "domain": "c-and-a.com",
    "color": "#1d4ed8"
  },
  {
    "name": "CCC",
    "program": "Klub CCC",
    "domain": "ccc.eu",
    "color": "#18181b"
  },
  {
    "name": "České dráhy",
    "program": "ČD Body / In Karta",
    "domain": "cd.cz",
    "color": "#0f766e"
  },
  {
    "name": "Cinema City",
    "program": "Cinema City Club",
    "domain": "cinemacity.cz",
    "color": "#d97706"
  },
  {
    "name": "CineStar",
    "program": "CineStar Club",
    "domain": "cinestar.cz",
    "color": "#c8102e"
  },
  {
    "name": "COOP",
    "program": "COOP Klub",
    "domain": "coop.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Costa Coffee",
    "program": "Costa Coffee Club",
    "domain": "costa-coffee.cz",
    "color": "#6d28d9"
  },
  {
    "name": "CrossCafe",
    "program": "CrossCard",
    "domain": "crosscafe.cz",
    "color": "#15803d"
  },
  {
    "name": "Datart",
    "program": "VIP program",
    "domain": "datart.cz",
    "color": "#c8102e"
  },
  {
    "name": "Decathlon",
    "program": "Decathlon členství",
    "domain": "decathlon.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Deichmann",
    "program": "Deichmann Plus",
    "domain": "deichmann.com",
    "color": "#15803d"
  },
  {
    "name": "dm drogerie markt",
    "program": "active beauty",
    "domain": "dm.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Douglas",
    "program": "Douglas Beauty Card",
    "domain": "douglas.cz",
    "color": "#0f766e"
  },
  {
    "name": "Dr. Max",
    "program": "Karta výhod",
    "domain": "drmax.cz",
    "color": "#15803d"
  },
  {
    "name": "Dráčik",
    "program": "Pohádková karta",
    "domain": "dracik.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "EuroOil",
    "program": "Srdcovka",
    "domain": "ceproas.cz",
    "color": "#15803d"
  },
  {
    "name": "Fokus Optik",
    "program": "Fokus Klub",
    "domain": "fokusoptik.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Globus",
    "program": "Globus Bonus",
    "domain": "globus.cz",
    "color": "#15803d"
  },
  {
    "name": "GrandOptical",
    "program": "GrandOptical",
    "domain": "grandoptical.cz",
    "color": "#15803d"
  },
  {
    "name": "H&M",
    "program": "H&M Member",
    "domain": "hm.com",
    "color": "#c8102e"
  },
  {
    "name": "Hecht",
    "program": "Hecht",
    "domain": "hecht.cz",
    "color": "#d97706"
  },
  {
    "name": "Hornbach",
    "program": "Projektová karta",
    "domain": "hornbach.cz",
    "color": "#d97706"
  },
  {
    "name": "Humanic",
    "program": "Humanic Club",
    "domain": "humanic.net",
    "color": "#18181b"
  },
  {
    "name": "IKEA",
    "program": "IKEA Family",
    "domain": "ikea.com",
    "color": "#1d4ed8"
  },
  {
    "name": "Intersport",
    "program": "Intersport Klub",
    "domain": "intersport.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "iStores",
    "program": "iStores",
    "domain": "istores.cz",
    "color": "#18181b"
  },
  {
    "name": "JYSK",
    "program": "JYSK",
    "domain": "jysk.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Kanzelsberger",
    "program": "Kanzelsberger Klub",
    "domain": "kanzelsberger.cz",
    "color": "#15803d"
  },
  {
    "name": "Kaufland",
    "program": "Kaufland Card",
    "domain": "kaufland.cz",
    "color": "#c8102e"
  },
  {
    "name": "KFC",
    "program": "KFC",
    "domain": "kfc.cz",
    "color": "#c8102e"
  },
  {
    "name": "KiK",
    "program": "myKiK",
    "domain": "kik.cz",
    "color": "#c8102e"
  },
  {
    "name": "Knihy Dobrovský",
    "program": "Klub Knihy Dobrovský",
    "domain": "knihydobrovsky.cz",
    "color": "#c8102e"
  },
  {
    "name": "Košík.cz",
    "program": "Plná péče",
    "domain": "kosik.cz",
    "color": "#15803d"
  },
  {
    "name": "Lidl",
    "program": "Lidl Plus",
    "domain": "lidl.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Lindex",
    "program": "More at Lindex",
    "domain": "lindex.com",
    "color": "#c8102e"
  },
  {
    "name": "Luxor",
    "program": "Knižní klub",
    "domain": "luxor.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Makro",
    "program": "Makro karta",
    "domain": "makro.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Manufaktura",
    "program": "Věrnostní program",
    "domain": "manufaktura.cz",
    "color": "#0f766e"
  },
  {
    "name": "Marks & Spencer",
    "program": "M&S Club",
    "domain": "marksandspencer.com",
    "color": "#18181b"
  },
  {
    "name": "McDonald's",
    "program": "MyM Rewards",
    "domain": "mcdonalds.cz",
    "color": "#d97706"
  },
  {
    "name": "Megapixel",
    "program": "Megapixel",
    "domain": "megapixel.cz",
    "color": "#c8102e"
  },
  {
    "name": "MOL",
    "program": "MOL Move",
    "domain": "molcesko.cz",
    "color": "#15803d"
  },
  {
    "name": "Mountfield",
    "program": "Věrnostní program",
    "domain": "mountfield.cz",
    "color": "#15803d"
  },
  {
    "name": "Möbelix",
    "program": "Karta výhod",
    "domain": "moebelix.cz",
    "color": "#c8102e"
  },
  {
    "name": "New Yorker",
    "program": "More",
    "domain": "newyorker.de",
    "color": "#18181b"
  },
  {
    "name": "Notino",
    "program": "MyNotino Club",
    "domain": "notino.cz",
    "color": "#18181b"
  },
  {
    "name": "OBI",
    "program": "heyOBI",
    "domain": "obi.cz",
    "color": "#d97706"
  },
  {
    "name": "OMV",
    "program": "OMV MyStation",
    "domain": "omv.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Orion domácí potřeby",
    "program": "Orion Klub",
    "domain": "oriondomacipotreby.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Orlen Benzina",
    "program": "Tankarta",
    "domain": "orlen.cz",
    "color": "#c8102e"
  },
  {
    "name": "Orsay",
    "program": "Orsay Club",
    "domain": "orsay.cz",
    "color": "#6d28d9"
  },
  {
    "name": "Penny Market",
    "program": "Moje Penny",
    "domain": "penny.cz",
    "color": "#c8102e"
  },
  {
    "name": "Pepco",
    "program": "Pepco",
    "domain": "pepco.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Pet Center",
    "program": "Věrnostní klub",
    "domain": "petcenter.cz",
    "color": "#15803d"
  },
  {
    "name": "Pilulka",
    "program": "Pilulka Klub",
    "domain": "pilulka.cz",
    "color": "#c8102e"
  },
  {
    "name": "Planeo",
    "program": "Planeo+",
    "domain": "planeo.cz",
    "color": "#c8102e"
  },
  {
    "name": "Pompo",
    "program": "Pompo VIP klub",
    "domain": "pompo.cz",
    "color": "#c8102e"
  },
  {
    "name": "RegioJet",
    "program": "Kreditová jízdenka",
    "domain": "regiojet.cz",
    "color": "#d97706"
  },
  {
    "name": "Reserved",
    "program": "Reserved",
    "domain": "reserved.com",
    "color": "#18181b"
  },
  {
    "name": "Rohlík.cz",
    "program": "Xtra / Rohlíček",
    "domain": "rohlik.cz",
    "color": "#15803d"
  },
  {
    "name": "Rossmann",
    "program": "Rossmann Club",
    "domain": "rossmann.cz",
    "color": "#c8102e"
  },
  {
    "name": "Sconto Nábytek",
    "program": "Sconto Klub",
    "domain": "sconto.cz",
    "color": "#c8102e"
  },
  {
    "name": "Sephora",
    "program": "Sephora Unlimited",
    "domain": "sephora.cz",
    "color": "#18181b"
  },
  {
    "name": "Shell",
    "program": "Shell ClubSmart",
    "domain": "shell.cz",
    "color": "#d97706"
  },
  {
    "name": "Sinsay",
    "program": "Sinsay Club",
    "domain": "sinsay.com",
    "color": "#18181b"
  },
  {
    "name": "Smarty.cz",
    "program": "Smarty Club",
    "domain": "smarty.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Sportisimo",
    "program": "Sportisimo Klub",
    "domain": "sportisimo.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Starbucks",
    "program": "Starbucks Rewards",
    "domain": "starbucks.cz",
    "color": "#15803d"
  },
  {
    "name": "Super zoo",
    "program": "Super zoo family",
    "domain": "superzoo.cz",
    "color": "#c8102e"
  },
  {
    "name": "Takko Fashion",
    "program": "Takko Friends",
    "domain": "takko.com",
    "color": "#d97706"
  },
  {
    "name": "Tchibo",
    "program": "TchiboCard",
    "domain": "tchibo.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Tesco",
    "program": "Clubcard",
    "domain": "itesco.cz",
    "color": "#1d4ed8"
  },
  {
    "name": "Tescoma",
    "program": "Tescoma Club",
    "domain": "tescoma.cz",
    "color": "#c8102e"
  },
  {
    "name": "Teta drogerie",
    "program": "Teta klub",
    "domain": "tetadrogerie.cz",
    "color": "#d97706"
  },
  {
    "name": "XXXLutz",
    "program": "XXXL hit karta",
    "domain": "xxxlutz.cz",
    "color": "#c8102e"
  },
  {
    "name": "Yves Rocher",
    "program": "Věrnostní program",
    "domain": "yves-rocher.cz",
    "color": "#15803d"
  },
  {
    "name": "Žabka",
    "program": "Žabka",
    "domain": "izabka.cz",
    "color": "#15803d"
  }
];

if ('serviceWorker' in navigator) {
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
let lastCapturedImageDataUrl = null;
let lastCapturedCameraDataUrl = null;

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

// Hůlková ikonka pouze s názvem (bez loga vedle názvu)
function renderCapsBadgeHtml(name, color) {
  const bg = color || getDefaultColor(name);
  const fg = getContrastTextColor(bg);
  const label = (name || 'KARTA').trim().toUpperCase();
  return `<span class="caps-icon-badge" style="--badge-bg:${escapeHtml(bg)}; --badge-fg:${fg};">${escapeHtml(label)}</span>`;
}

// Extrakce palety dominantních barev ze zdroje (img nebo video) přes canvas
function extractPaletteFromDrawable(drawable, width, height) {
  try {
    const canvas = document.createElement('canvas');
    const size = 64;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(drawable, 0, 0, width || size, height || size, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;

    const buckets = {};
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      if (a < 180) continue;

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      // Vynecháme čistě bílou a téměř černou
      if (min > 230 || max < 28) continue;

      const sat = max === 0 ? 0 : (max - min) / max;
      const qr = Math.min(255, Math.round(r / 24) * 24);
      const qg = Math.min(255, Math.round(g / 24) * 24);
      const qb = Math.min(255, Math.round(b / 24) * 24);
      const key = `${qr},${qg},${qb}`;
      buckets[key] = (buckets[key] || 0) + (1 + sat * 3.5);
    }

    const sorted = Object.entries(buckets)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([key]) => {
        const [rr, gg, bb] = key.split(',').map(Number);
        const toHex = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
        return `#${toHex(rr)}${toHex(gg)}${toHex(bb)}`;
      });

    return sorted;
  } catch (e) {
    return [];
  }
}

function renderSampledPalette(colors) {
  const row = document.getElementById('sampledPaletteRow');
  const container = document.getElementById('sampledSwatches');
  container.innerHTML = '';
  if (!colors || colors.length === 0) {
    row.classList.add('hidden');
    return;
  }
  colors.forEach(hex => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sampled-swatch';
    btn.style.backgroundColor = hex;
    btn.title = hex.toUpperCase();
    btn.onclick = () => setSelectedColor(hex);
    container.appendChild(btn);
  });
  row.classList.remove('hidden');
}

function populateStoreSelect() {
  const sel = document.getElementById('presetStore');
  CATALOG_STORES.forEach(store => {
    const opt = document.createElement('option');
    opt.value = store.name;
    opt.textContent = store.name;
    sel.appendChild(opt);
  });
}
populateStoreSelect();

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
      const formatsToTry = /^\d{13}$/.test(value) ? ['EAN13', 'CODE128'] : ['CODE128'];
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

function setSelectedColor(hex) {
  const normalized = (hex || '#1d4ed8').toLowerCase();
  const inputEl = document.getElementById('storeColor');
  const chipEl = document.getElementById('colorChip');
  const hexLabel = document.getElementById('colorHexLabel');

  inputEl.value = normalized;
  if (chipEl) chipEl.style.backgroundColor = normalized;
  if (hexLabel) hexLabel.textContent = normalized.toUpperCase();
  updateLivePreview();
}

document.getElementById('storeColor').addEventListener('input', (e) => {
  setSelectedColor(e.target.value);
});

// Naturní kapátko prohlížeče (EyeDropper API)
document.getElementById('btnEyedropper').addEventListener('click', async () => {
  if ('EyeDropper' in window) {
    try {
      const ed = new EyeDropper();
      const res = await ed.open();
      if (res && res.sRGBHex) {
        setSelectedColor(res.sRGBHex);
      }
    } catch (e) {}
  } else {
    document.getElementById('storeColor').click();
  }
});

// Extrakce barvy přímo z nahraného snímku nebo fotoaparátu
function extractColorFromCurrentSource() {
  const videoEl = document.getElementById('cameraVideo');
  if (videoEl && videoEl.readyState >= 2 && videoEl.videoWidth > 0) {
    const colors = extractPaletteFromDrawable(videoEl, videoEl.videoWidth, videoEl.videoHeight);
    if (colors.length > 0) {
      setSelectedColor(colors[0]);
      renderSampledPalette(colors);
      return true;
    }
  }

  const srcData = lastCapturedImageDataUrl || lastCapturedCameraDataUrl;
  if (srcData) {
    const tmpImg = new Image();
    tmpImg.onload = () => {
      const colors = extractPaletteFromDrawable(tmpImg, tmpImg.width, tmpImg.height);
      if (colors.length > 0) {
        setSelectedColor(colors[0]);
        renderSampledPalette(colors);
      }
    };
    tmpImg.src = srcData;
    return true;
  }

  return false;
}

document.getElementById('btnExtractFromSource').addEventListener('click', () => {
  const ok = extractColorFromCurrentSource();
  if (!ok) {
    alert('Nejprve nahrajte snímek karty nebo zapněte fotoaparát.');
  }
});

// Tlačítko v kroku 1 pro pořízení barvy přímo z karty v kameře a přechod na nastavení barvy
document.getElementById('btnPickColorFromCamera').addEventListener('click', () => {
  const videoEl = document.getElementById('cameraVideo');
  if (!videoEl || videoEl.readyState < 2 || videoEl.videoWidth === 0) {
    alert('Fotoaparát zatím nemá aktivní obraz.');
    return;
  }
  const canvas = document.getElementById('cameraCaptureCanvas');
  canvas.width = videoEl.videoWidth;
  canvas.height = videoEl.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
  lastCapturedCameraDataUrl = canvas.toDataURL('image/jpeg', 0.85);

  const colors = extractPaletteFromDrawable(canvas, canvas.width, canvas.height);
  stopCamera();
  stepCamera.classList.add('hidden');
  cardForm.classList.remove('hidden');

  if (colors.length > 0) {
    setSelectedColor(colors[0]);
    renderSampledPalette(colors);
  }
  const banner = document.getElementById('autoFillBanner');
  banner.className = 'scan-status success';
  banner.textContent = 'Barva byla pořízena z karty ve fotoaparátu.';
  banner.classList.remove('hidden');
  updateLivePreview();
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
    const d = store.domain.replace(/\.(cz|com|eu|de)$/i, '').toLowerCase();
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

function applyScannedCode(decodedText, is2D, fileName = '', extractedColors = []) {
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

  if (extractedColors && extractedColors.length > 0) {
    setSelectedColor(extractedColors[0]);
    renderSampledPalette(extractedColors);
  } else if (detected) {
    setSelectedColor(getDefaultColor(detected));
  }

  stepCamera.classList.add('hidden');
  cardForm.classList.remove('hidden');

  const banner = document.getElementById('autoFillBanner');
  banner.className = 'scan-status success';
  banner.textContent = detected
    ? `Načteno: ${detected} (${cleanText})`
    : `Kód načten (${cleanText}). Vyberte nebo napište obchod.`;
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
                const camColors = extractPaletteFromDrawable(videoEl, videoEl.videoWidth, videoEl.videoHeight);
                applyScannedCode(codes[0].rawValue, checkIs2DFormat(codes[0].format), '', camColors);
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
          const camColors = extractPaletteFromDrawable(videoEl, videoEl.videoWidth, videoEl.videoHeight);
          applyScannedCode(result.getText(), checkIs2DFormat(result.getBarcodeFormat()), '', camColors);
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
  statusEl.textContent = 'Čtu kód a barvy ze snímku...';

  const reader = new FileReader();
  reader.onload = (ev) => {
    lastCapturedImageDataUrl = ev.target.result;
    const img = new Image();

    img.onload = async () => {
      const extractedColors = extractPaletteFromDrawable(img, img.width, img.height);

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

        if (decodedText) {
          applyScannedCode(decodedText, is2D, file.name, extractedColors);
        } else {
          stopCamera();
          stepCamera.classList.add('hidden');
          cardForm.classList.remove('hidden');
          if (extractedColors.length > 0) {
            setSelectedColor(extractedColors[0]);
            renderSampledPalette(extractedColors);
          }
          const banner = document.getElementById('autoFillBanner');
          banner.className = 'scan-status warning';
          banner.textContent = 'Barvy byly načteny ze snímku. Doplňte název obchodu a kód karty.';
          banner.classList.remove('hidden');
          updateLivePreview();
        }
      } catch (err) {
        statusEl.className = 'scan-status warning';
        statusEl.textContent = 'Snímek se nepodařilo přečíst. Můžete přejít na ruční vyplnění.';
      }
    };

    img.src = lastCapturedImageDataUrl;
  };
  reader.readAsDataURL(file);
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
  document.getElementById('sampledPaletteRow').classList.add('hidden');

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
