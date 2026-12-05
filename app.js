const STORAGE_KEY = 'moje_vernostni_karty_v4';
const RECENT_KEY = 'moje_vernostni_karty_recent_v1';

// Seznam obchodů seřazený podle abecedy
const CATALOG_STORES = [
  {
    "name": "A3 Sport",
    "program": "A3 Sport",
    "domain": "a3sport.cz",
    "category": "moda_obuv_a_sport",
    "slug": "a3-sport",
    "color": "#2b6cb0"
  },
  {
    "name": "Albert",
    "program": "Můj Albert",
    "domain": "albert.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "albert",
    "color": "#2f855a"
  },
  {
    "name": "Alza.cz",
    "program": "AlzaPlus+",
    "domain": "alza.cz",
    "category": "elektronika_a_knihy",
    "slug": "alza-cz",
    "color": "#c53030"
  },
  {
    "name": "Asko Nábytek",
    "program": "Asko Klub",
    "domain": "asko-nabytek.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "asko-nabytek",
    "color": "#b7791f"
  },
  {
    "name": "Bageterie Boulevard",
    "program": "BB Klub",
    "domain": "bb.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "bageterie-boulevard",
    "color": "#6b46c1"
  },
  {
    "name": "Bambule",
    "program": "Klub Království hraček",
    "domain": "bambule.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "bambule",
    "color": "#2c7a7b"
  },
  {
    "name": "Baťa",
    "program": "Baťa klub",
    "domain": "bata.cz",
    "category": "moda_obuv_a_sport",
    "slug": "bata",
    "color": "#4a5568"
  },
  {
    "name": "Bauhaus",
    "program": "Plus Card",
    "domain": "bauhaus.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "bauhaus",
    "color": "#2b6cb0"
  },
  {
    "name": "Benu lékárna",
    "program": "Benu Plus",
    "domain": "benu.cz",
    "category": "drogerie_a_lekarny",
    "slug": "benu-lekarna",
    "color": "#2f855a"
  },
  {
    "name": "Billa",
    "program": "Billa Klub",
    "domain": "billa.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "billa",
    "color": "#c53030"
  },
  {
    "name": "Burger King",
    "program": "MyBurgerKing",
    "domain": "burgerking.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "burger-king",
    "color": "#b7791f"
  },
  {
    "name": "C&A",
    "program": "C&A for you",
    "domain": "c-and-a.com",
    "category": "moda_obuv_a_sport",
    "slug": "c-a",
    "color": "#6b46c1"
  },
  {
    "name": "CCC",
    "program": "Klub CCC",
    "domain": "ccc.eu",
    "category": "moda_obuv_a_sport",
    "slug": "ccc",
    "color": "#2c7a7b"
  },
  {
    "name": "České dráhy",
    "program": "ČD Body / In Karta",
    "domain": "cd.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "ceske-drahy",
    "color": "#4a5568"
  },
  {
    "name": "Cinema City",
    "program": "Cinema City Club",
    "domain": "cinemacity.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "cinema-city",
    "color": "#2b6cb0"
  },
  {
    "name": "CineStar",
    "program": "CineStar Club",
    "domain": "cinestar.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "cinestar",
    "color": "#2f855a"
  },
  {
    "name": "COOP",
    "program": "COOP Klub",
    "domain": "coop.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "coop",
    "color": "#c53030"
  },
  {
    "name": "Costa Coffee",
    "program": "Costa Coffee Club",
    "domain": "costa-coffee.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "costa-coffee",
    "color": "#b7791f"
  },
  {
    "name": "CrossCafe",
    "program": "CrossCard",
    "domain": "crosscafe.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "crosscafe",
    "color": "#6b46c1"
  },
  {
    "name": "Datart",
    "program": "VIP program",
    "domain": "datart.cz",
    "category": "elektronika_a_knihy",
    "slug": "datart",
    "color": "#2c7a7b"
  },
  {
    "name": "Decathlon",
    "program": "Decathlon členství",
    "domain": "decathlon.cz",
    "category": "moda_obuv_a_sport",
    "slug": "decathlon",
    "color": "#4a5568"
  },
  {
    "name": "Deichmann",
    "program": "Deichmann Plus",
    "domain": "deichmann.com",
    "category": "moda_obuv_a_sport",
    "slug": "deichmann",
    "color": "#2b6cb0"
  },
  {
    "name": "dm drogerie markt",
    "program": "active beauty",
    "domain": "dm.cz",
    "category": "drogerie_a_lekarny",
    "slug": "dm-drogerie-markt",
    "color": "#2f855a"
  },
  {
    "name": "Douglas",
    "program": "Douglas Beauty Card",
    "domain": "douglas.cz",
    "category": "drogerie_a_lekarny",
    "slug": "douglas",
    "color": "#c53030"
  },
  {
    "name": "Dr. Max",
    "program": "Karta výhod",
    "domain": "drmax.cz",
    "category": "drogerie_a_lekarny",
    "slug": "dr-max",
    "color": "#b7791f"
  },
  {
    "name": "Dráčik",
    "program": "Pohádková karta",
    "domain": "dracik.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "dracik",
    "color": "#6b46c1"
  },
  {
    "name": "EuroOil",
    "program": "Srdcovka",
    "domain": "ceproas.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "eurooil",
    "color": "#2c7a7b"
  },
  {
    "name": "Fokus Optik",
    "program": "Fokus Klub",
    "domain": "fokusoptik.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "fokus-optik",
    "color": "#4a5568"
  },
  {
    "name": "Globus",
    "program": "Globus Bonus",
    "domain": "globus.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "globus",
    "color": "#2b6cb0"
  },
  {
    "name": "GrandOptical",
    "program": "GrandOptical",
    "domain": "grandoptical.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "grandoptical",
    "color": "#2f855a"
  },
  {
    "name": "H&M",
    "program": "H&M Member",
    "domain": "hm.com",
    "category": "moda_obuv_a_sport",
    "slug": "h-m",
    "color": "#c53030"
  },
  {
    "name": "Hecht",
    "program": "Hecht",
    "domain": "hecht.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "hecht",
    "color": "#b7791f"
  },
  {
    "name": "Hornbach",
    "program": "Projektová karta",
    "domain": "hornbach.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "hornbach",
    "color": "#6b46c1"
  },
  {
    "name": "Humanic",
    "program": "Humanic Club",
    "domain": "humanic.net",
    "category": "moda_obuv_a_sport",
    "slug": "humanic",
    "color": "#2c7a7b"
  },
  {
    "name": "IKEA",
    "program": "IKEA Family",
    "domain": "ikea.com",
    "category": "nabytek_hobby_a_dum",
    "slug": "ikea",
    "color": "#4a5568"
  },
  {
    "name": "Intersport",
    "program": "Intersport Klub",
    "domain": "intersport.cz",
    "category": "moda_obuv_a_sport",
    "slug": "intersport",
    "color": "#2b6cb0"
  },
  {
    "name": "iStores",
    "program": "iStores",
    "domain": "istores.cz",
    "category": "elektronika_a_knihy",
    "slug": "istores",
    "color": "#2f855a"
  },
  {
    "name": "JYSK",
    "program": "JYSK",
    "domain": "jysk.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "jysk",
    "color": "#c53030"
  },
  {
    "name": "Kanzelsberger",
    "program": "Kanzelsberger Klub",
    "domain": "kanzelsberger.cz",
    "category": "elektronika_a_knihy",
    "slug": "kanzelsberger",
    "color": "#b7791f"
  },
  {
    "name": "Kaufland",
    "program": "Kaufland Card",
    "domain": "kaufland.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "kaufland",
    "color": "#6b46c1"
  },
  {
    "name": "KFC",
    "program": "KFC",
    "domain": "kfc.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "kfc",
    "color": "#2c7a7b"
  },
  {
    "name": "KiK",
    "program": "myKiK",
    "domain": "kik.cz",
    "category": "moda_obuv_a_sport",
    "slug": "kik",
    "color": "#4a5568"
  },
  {
    "name": "Knihy Dobrovský",
    "program": "Klub Knihy Dobrovský",
    "domain": "knihydobrovsky.cz",
    "category": "elektronika_a_knihy",
    "slug": "knihy-dobrovsky",
    "color": "#2b6cb0"
  },
  {
    "name": "Košík.cz",
    "program": "Plná péče",
    "domain": "kosik.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "kosik-cz",
    "color": "#2f855a"
  },
  {
    "name": "Lidl",
    "program": "Lidl Plus",
    "domain": "lidl.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "lidl",
    "color": "#c53030"
  },
  {
    "name": "Lindex",
    "program": "More at Lindex",
    "domain": "lindex.com",
    "category": "moda_obuv_a_sport",
    "slug": "lindex",
    "color": "#b7791f"
  },
  {
    "name": "Luxor",
    "program": "Knižní klub",
    "domain": "luxor.cz",
    "category": "elektronika_a_knihy",
    "slug": "luxor",
    "color": "#6b46c1"
  },
  {
    "name": "Makro",
    "program": "Makro karta",
    "domain": "makro.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "makro",
    "color": "#2c7a7b"
  },
  {
    "name": "Manufaktura",
    "program": "Věrnostní program",
    "domain": "manufaktura.cz",
    "category": "drogerie_a_lekarny",
    "slug": "manufaktura",
    "color": "#4a5568"
  },
  {
    "name": "Marks & Spencer",
    "program": "M&S Club",
    "domain": "marksandspencer.com",
    "category": "moda_obuv_a_sport",
    "slug": "marks-spencer",
    "color": "#2b6cb0"
  },
  {
    "name": "McDonald's",
    "program": "MyM Rewards",
    "domain": "mcdonalds.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "mcdonald-s",
    "color": "#2f855a"
  },
  {
    "name": "Megapixel",
    "program": "Megapixel",
    "domain": "megapixel.cz",
    "category": "elektronika_a_knihy",
    "slug": "megapixel",
    "color": "#c53030"
  },
  {
    "name": "MOL",
    "program": "MOL Move",
    "domain": "molcesko.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "mol",
    "color": "#b7791f"
  },
  {
    "name": "Mountfield",
    "program": "Věrnostní program",
    "domain": "mountfield.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "mountfield",
    "color": "#6b46c1"
  },
  {
    "name": "Möbelix",
    "program": "Karta výhod",
    "domain": "moebelix.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "möbelix",
    "color": "#2c7a7b"
  },
  {
    "name": "New Yorker",
    "program": "More",
    "domain": "newyorker.de",
    "category": "moda_obuv_a_sport",
    "slug": "new-yorker",
    "color": "#4a5568"
  },
  {
    "name": "Notino",
    "program": "MyNotino Club",
    "domain": "notino.cz",
    "category": "drogerie_a_lekarny",
    "slug": "notino",
    "color": "#2b6cb0"
  },
  {
    "name": "OBI",
    "program": "heyOBI",
    "domain": "obi.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "obi",
    "color": "#2f855a"
  },
  {
    "name": "OMV",
    "program": "OMV MyStation",
    "domain": "omv.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "omv",
    "color": "#c53030"
  },
  {
    "name": "Orion domácí potřeby",
    "program": "Orion Klub",
    "domain": "oriondomacipotreby.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "orion-domaci-potreby",
    "color": "#b7791f"
  },
  {
    "name": "Orlen Benzina",
    "program": "Tankarta",
    "domain": "orlen.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "orlen-benzina",
    "color": "#6b46c1"
  },
  {
    "name": "Orsay",
    "program": "Orsay Club",
    "domain": "orsay.cz",
    "category": "moda_obuv_a_sport",
    "slug": "orsay",
    "color": "#2c7a7b"
  },
  {
    "name": "Penny Market",
    "program": "Moje Penny",
    "domain": "penny.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "penny-market",
    "color": "#4a5568"
  },
  {
    "name": "Pepco",
    "program": "Pepco",
    "domain": "pepco.cz",
    "category": "moda_obuv_a_sport",
    "slug": "pepco",
    "color": "#2b6cb0"
  },
  {
    "name": "Pet Center",
    "program": "Věrnostní klub",
    "domain": "petcenter.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "pet-center",
    "color": "#2f855a"
  },
  {
    "name": "Pilulka",
    "program": "Pilulka Klub",
    "domain": "pilulka.cz",
    "category": "drogerie_a_lekarny",
    "slug": "pilulka",
    "color": "#c53030"
  },
  {
    "name": "Planeo",
    "program": "Planeo+",
    "domain": "planeo.cz",
    "category": "elektronika_a_knihy",
    "slug": "planeo",
    "color": "#b7791f"
  },
  {
    "name": "Pompo",
    "program": "Pompo VIP klub",
    "domain": "pompo.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "pompo",
    "color": "#6b46c1"
  },
  {
    "name": "RegioJet",
    "program": "Kreditová jízdenka",
    "domain": "regiojet.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "regiojet",
    "color": "#2c7a7b"
  },
  {
    "name": "Reserved",
    "program": "Reserved",
    "domain": "reserved.com",
    "category": "moda_obuv_a_sport",
    "slug": "reserved",
    "color": "#4a5568"
  },
  {
    "name": "Rohlík.cz",
    "program": "Xtra / Rohlíček",
    "domain": "rohlik.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "rohlik-cz",
    "color": "#2b6cb0"
  },
  {
    "name": "Rossmann",
    "program": "Rossmann Club",
    "domain": "rossmann.cz",
    "category": "drogerie_a_lekarny",
    "slug": "rossmann",
    "color": "#2f855a"
  },
  {
    "name": "Sconto Nábytek",
    "program": "Sconto Klub",
    "domain": "sconto.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "sconto-nabytek",
    "color": "#c53030"
  },
  {
    "name": "Sephora",
    "program": "Sephora Unlimited",
    "domain": "sephora.cz",
    "category": "drogerie_a_lekarny",
    "slug": "sephora",
    "color": "#b7791f"
  },
  {
    "name": "Shell",
    "program": "Shell ClubSmart",
    "domain": "shell.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "shell",
    "color": "#6b46c1"
  },
  {
    "name": "Sinsay",
    "program": "Sinsay Club",
    "domain": "sinsay.com",
    "category": "moda_obuv_a_sport",
    "slug": "sinsay",
    "color": "#2c7a7b"
  },
  {
    "name": "Smarty.cz",
    "program": "Smarty Club",
    "domain": "smarty.cz",
    "category": "elektronika_a_knihy",
    "slug": "smarty-cz",
    "color": "#4a5568"
  },
  {
    "name": "Sportisimo",
    "program": "Sportisimo Klub",
    "domain": "sportisimo.cz",
    "category": "moda_obuv_a_sport",
    "slug": "sportisimo",
    "color": "#2b6cb0"
  },
  {
    "name": "Starbucks",
    "program": "Starbucks Rewards",
    "domain": "starbucks.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "starbucks",
    "color": "#2f855a"
  },
  {
    "name": "Super zoo",
    "program": "Super zoo family",
    "domain": "superzoo.cz",
    "category": "chovatelske_potreby_deti_a_ostatni",
    "slug": "super-zoo",
    "color": "#c53030"
  },
  {
    "name": "Takko Fashion",
    "program": "Takko Friends",
    "domain": "takko.com",
    "category": "moda_obuv_a_sport",
    "slug": "takko-fashion",
    "color": "#b7791f"
  },
  {
    "name": "Tchibo",
    "program": "TchiboCard",
    "domain": "tchibo.cz",
    "category": "cerpaci_stanice_a_gastro",
    "slug": "tchibo",
    "color": "#6b46c1"
  },
  {
    "name": "Tesco",
    "program": "Clubcard",
    "domain": "itesco.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "tesco",
    "color": "#2c7a7b"
  },
  {
    "name": "Tescoma",
    "program": "Tescoma Club",
    "domain": "tescoma.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "tescoma",
    "color": "#4a5568"
  },
  {
    "name": "Teta drogerie",
    "program": "Teta klub",
    "domain": "tetadrogerie.cz",
    "category": "drogerie_a_lekarny",
    "slug": "teta-drogerie",
    "color": "#2b6cb0"
  },
  {
    "name": "XXXLutz",
    "program": "XXXL hit karta",
    "domain": "xxxlutz.cz",
    "category": "nabytek_hobby_a_dum",
    "slug": "xxxlutz",
    "color": "#2f855a"
  },
  {
    "name": "Yves Rocher",
    "program": "Věrnostní program",
    "domain": "yves-rocher.cz",
    "category": "drogerie_a_lekarny",
    "slug": "yves-rocher",
    "color": "#c53030"
  },
  {
    "name": "Žabka",
    "program": "Žabka",
    "domain": "izabka.cz",
    "category": "supermarkety_a_potraviny",
    "slug": "zabka",
    "color": "#b7791f"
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

function slugify(name) {
  const map = {
    'á':'a','č':'c','ď':'d','é':'e','ě':'e','í':'i','ň':'n','ó':'o','ř':'r','š':'s','ť':'t','ú':'u','ů':'u','ý':'y','ž':'z',
    'Á':'a','Č':'c','Ď':'d','É':'e','Ě':'e','Í':'i','Ň':'n','Ó':'o','Ř':'r','Š':'s','Ť':'t','Ú':'u','Ů':'u','Ý':'y','Ž':'z'
  };
  return String(name || '')
    .replace(/[áčďéěíňóřšťúůýžÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]/g, ch => map[ch] || ch)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function findStoreMeta(name) {
  const lower = String(name || '').trim().toLowerCase();
  if (!lower) return null;
  return CATALOG_STORES.find(s =>
    s.name.toLowerCase() === lower ||
    s.program.toLowerCase() === lower ||
    s.name.toLowerCase().includes(lower) ||
    lower.includes(s.name.toLowerCase())
  ) || null;
}

function getLogoSrc(name) {
  const meta = findStoreMeta(name);
  if (meta && meta.slug) {
    return `./logos/${meta.slug}.svg`;
  }
  const s = slugify(name);
  return s ? `./logos/${s}.svg` : './icon.svg';
}

function getBrandColor(name) {
  const meta = findStoreMeta(name);
  return meta ? meta.color : '#2b6cb0';
}

// Naplnění výběru obchodů podle abecedy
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

// Vykreslení naposledy používaných karet v kroužcích nahoře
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
    const btn = document.createElement('button');
    btn.className = 'recent-circle-item';
    btn.style.setProperty('--ring-color', getBrandColor(card.name));
    btn.innerHTML = `
      <span class="recent-circle-ring">
        <img src="${escapeHtml(getLogoSrc(card.name))}" alt="${escapeHtml(card.name)}" />
      </span>
      <span class="recent-circle-name">${escapeHtml(card.name)}</span>
    `;
    btn.onclick = () => openCardView(card.id);
    recentCircles.appendChild(btn);
  });
}

// Vykreslení hlavního seznamu: všechny obchody/karty podle abecedy s logem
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
      cardId: card.id,
      value: card.value,
      logo: getLogoSrc(card.name)
    });
    addedNames.add(card.name.trim().toLowerCase());
  });

  CATALOG_STORES.forEach(store => {
    if (!addedNames.has(store.name.trim().toLowerCase())) {
      entries.push({
        type: 'catalog',
        name: store.name,
        program: store.program,
        logo: `./logos/${store.slug}.svg`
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
      <img class="store-tile-logo" src="${escapeHtml(entry.logo)}" alt="${escapeHtml(entry.name)}" />
      <span class="store-tile-name">${escapeHtml(entry.name)}</span>
      <span class="store-tile-status ${entry.type === 'saved' ? 'has-card' : ''}">${entry.type === 'saved' ? 'Uložená karta' : 'Přidat kartu'}</span>
    `;

    if (entry.type === 'saved') {
      btn.onclick = () => openCardView(entry.cardId);
    } else {
      btn.onclick = () => openFormForStore(entry.name);
    }

    cardsGrid.appendChild(btn);
  });
}

// Vykreslení čárového nebo QR kódu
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

// Detail karty: logo těsně nad čárovým kódem
function openCardView(id) {
  const card = cards.find(c => c.id === id);
  if (!card) return;
  currentCardId = id;

  saveRecent(id);
  renderRecentCircles();

  const logoAbove = document.getElementById('viewLogoAboveCode');
  logoAbove.innerHTML = `
    <img src="${escapeHtml(getLogoSrc(card.name))}" alt="${escapeHtml(card.name)}" />
    <span>${escapeHtml(card.name)}</span>
  `;

  const codeArea = document.getElementById('codeDisplayArea');
  const numberText = document.getElementById('viewCodeNumber');

  renderCleanCode(codeArea, card.format || 'barcode', card.value, 225);
  numberText.textContent = card.value;

  viewModal.classList.remove('hidden');
}

// Živý náhled ve formuláři
function updateLivePreview() {
  const name = document.getElementById('storeName').value.trim();
  const value = document.getElementById('codeValueInput').value.trim();
  const format = document.querySelector('input[name="codeFormat"]:checked').value;
  const previewBox = document.getElementById('liveCodePreviewBox');
  const logoAbove = document.getElementById('liveLogoAboveCode');
  const renderArea = document.getElementById('liveCodeRender');
  const numArea = document.getElementById('liveCodeNumber');

  if (!value) {
    previewBox.classList.add('hidden');
    return;
  }

  previewBox.classList.remove('hidden');
  logoAbove.innerHTML = `
    <img src="${escapeHtml(getLogoSrc(name))}" alt="${escapeHtml(name)}" />
    <span>${escapeHtml(name || 'Karta')}</span>
  `;
  renderCleanCode(renderArea, format, value, 160);
  numArea.textContent = value;
}

document.getElementById('storeName').addEventListener('input', updateLivePreview);
document.getElementById('codeValueInput').addEventListener('input', updateLivePreview);
document.querySelectorAll('input[name="codeFormat"]').forEach(r => {
  r.addEventListener('change', updateLivePreview);
});

// Automatické rozpoznání obchodu z načteného kódu nebo názvu souboru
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

function applyScannedCode(decodedText, is2D, fileName = '') {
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
  } else if (!storeInput.value.trim()) {
    storeInput.value = '';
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
    statusEl.textContent = 'Fotoaparát není dostupný. Vyberte fotku nebo vyplňte kartu ručně.';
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
    statusEl.textContent = 'Fotoaparát se nepodařilo spustit. Vyberte fotku nebo vyplňte kartu ručně.';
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
  statusEl.textContent = 'Čtu kód z obrázku...';

  const imgUrl = URL.createObjectURL(file);
  const img = new Image();

  img.onload = async () => {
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
        applyScannedCode(decodedText, is2D, file.name);
      } else {
        throw new Error('Not found');
      }
    } catch (err) {
      URL.revokeObjectURL(imgUrl);
      statusEl.className = 'scan-status warning';
      statusEl.textContent = 'Kód se nepodařilo přečíst. Můžete přejít na ruční vyplnění.';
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
});

document.getElementById('btnBackToCamera').addEventListener('click', () => {
  cardForm.classList.add('hidden');
  stepCamera.classList.remove('hidden');
  startCamera();
});

function openForm(cardToEdit = null, prefillStoreName = '') {
  cardForm.reset();
  document.getElementById('autoFillBanner').classList.add('hidden');
  document.getElementById('liveCodePreviewBox').classList.add('hidden');

  if (cardToEdit) {
    document.getElementById('formTitle').textContent = 'Upravit kartu';
    document.getElementById('cardId').value = cardToEdit.id;
    document.getElementById('storeName').value = cardToEdit.name;
    document.getElementById('presetStore').value = cardToEdit.name;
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
    }
    document.getElementById('btnDeleteCard').classList.add('hidden');

    cardForm.classList.add('hidden');
    stepCamera.classList.remove('hidden');
    formModal.classList.remove('hidden');
    startCamera();
  }
}

function openFormForStore(storeName) {
  openForm(null, storeName);
}

document.getElementById('presetStore').addEventListener('change', (e) => {
  if (!e.target.value) return;
  document.getElementById('storeName').value = e.target.value;
  updateLivePreview();
});

cardForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('cardId').value;
  const name = document.getElementById('storeName').value.trim();
  const format = document.querySelector('input[name="codeFormat"]:checked').value;
  const value = document.getElementById('codeValueInput').value.trim();

  if (!name || !value) {
    alert('Vyplňte název obchodu a kód karty.');
    return;
  }

  const cardObj = {
    id: id || 'card-' + Date.now(),
    name,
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

// Přejetí prstem dolů na hlavní obrazovce otevře vyhledávací okénko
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

// Export a Import zálohy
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
