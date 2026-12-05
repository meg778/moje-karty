const STORAGE_KEY = 'moje_vernostni_karty_v6';
const RECENT_KEY = 'moje_vernostni_karty_recent_v3';

const CATALOG_STORES = [
  {
    "name": "A3 Sport",
    "program": "A3 Sport",
    "domain": "a3sport.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "a3-sport",
    "wiki_url": "",
    "asset_path": "./logos/a3-sport.svg"
  },
  {
    "name": "Albert",
    "program": "Můj Albert",
    "domain": "albert.cz",
    "wiki_file": "",
    "local_logo": "albert.svg",
    "color": "#0082c8",
    "slug": "albert",
    "wiki_url": "",
    "asset_path": "./logos/albert.svg"
  },
  {
    "name": "Alza.cz",
    "program": "AlzaPlus+",
    "domain": "alza.cz",
    "wiki_file": "Alza.cz_logo.svg",
    "color": "#2b6cb0",
    "slug": "alza-cz",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Alza.cz_logo.svg",
    "asset_path": "./logos/alza-cz.svg"
  },
  {
    "name": "Asko Nábytek",
    "program": "Asko Klub",
    "domain": "asko-nabytek.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "asko-nabytek",
    "wiki_url": "",
    "asset_path": "./logos/asko-nabytek.svg"
  },
  {
    "name": "Bageterie Boulevard",
    "program": "BB Klub",
    "domain": "bb.cz",
    "wiki_file": "",
    "color": "#2f855a",
    "slug": "bageterie-boulevard",
    "wiki_url": "",
    "asset_path": "./logos/bageterie-boulevard.svg"
  },
  {
    "name": "Bambule",
    "program": "Klub Království hraček",
    "domain": "bambule.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "bambule",
    "wiki_url": "",
    "asset_path": "./logos/bambule.svg"
  },
  {
    "name": "Baťa",
    "program": "Baťa klub",
    "domain": "bata.cz",
    "wiki_file": "Bata_logo.svg",
    "color": "#c53030",
    "slug": "bata",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Bata_logo.svg",
    "asset_path": "./logos/bata.svg"
  },
  {
    "name": "Bauhaus",
    "program": "Plus Card",
    "domain": "bauhaus.cz",
    "wiki_file": "Bauhaus_logo.svg",
    "color": "#c53030",
    "slug": "bauhaus",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Bauhaus_logo.svg",
    "asset_path": "./logos/bauhaus.svg"
  },
  {
    "name": "Benu lékárna",
    "program": "Benu Plus",
    "domain": "benu.cz",
    "wiki_file": "BENU_Logo.svg",
    "local_logo": "benu-logo.png",
    "color": "#2f855a",
    "slug": "benu-lekarna",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/BENU_Logo.svg",
    "asset_path": "./logos/benu-logo.png"
  },
  {
    "name": "Billa",
    "program": "Billa Klub",
    "domain": "billa.cz",
    "wiki_file": "Billa_logo.svg",
    "color": "#c8102e",
    "slug": "billa",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Billa_logo.svg",
    "asset_path": "./logos/billa.svg"
  },
  {
    "name": "Burger King",
    "program": "MyBurgerKing",
    "domain": "burgerking.cz",
    "wiki_file": "Burger_King_2020.svg",
    "color": "#c05621",
    "slug": "burger-king",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Burger_King_2020.svg",
    "asset_path": "./logos/burger-king.svg"
  },
  {
    "name": "C&A",
    "program": "C&A for you",
    "domain": "c-and-a.com",
    "wiki_file": "C&A_logo.svg",
    "color": "#2b6cb0",
    "slug": "c-a",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/C&A_logo.svg",
    "asset_path": "./logos/c-a.svg"
  },
  {
    "name": "CCC",
    "program": "Klub CCC",
    "domain": "ccc.eu",
    "wiki_file": "",
    "color": "#18181b",
    "slug": "ccc",
    "wiki_url": "",
    "asset_path": "./logos/ccc.svg"
  },
  {
    "name": "České dráhy",
    "program": "ČD Body / In Karta",
    "domain": "cd.cz",
    "wiki_file": "Ceske_drahy_logo.svg",
    "color": "#2f855a",
    "slug": "ceske-drahy",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Ceske_drahy_logo.svg",
    "asset_path": "./logos/ceske-drahy.svg"
  },
  {
    "name": "Cinema City",
    "program": "Cinema City Club",
    "domain": "cinemacity.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "cinema-city",
    "wiki_url": "",
    "asset_path": "./logos/cinema-city.svg"
  },
  {
    "name": "CineStar",
    "program": "CineStar Club",
    "domain": "cinestar.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "cinestar",
    "wiki_url": "",
    "asset_path": "./logos/cinestar.svg"
  },
  {
    "name": "COOP",
    "program": "COOP Klub",
    "domain": "coop.cz",
    "wiki_file": "Coop_logo.svg",
    "color": "#2b6cb0",
    "slug": "coop",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Coop_logo.svg",
    "asset_path": "./logos/coop.svg"
  },
  {
    "name": "Costa Coffee",
    "program": "Costa Coffee Club",
    "domain": "costa-coffee.cz",
    "wiki_file": "Costa_Coffee_logo.svg",
    "color": "#6b2d3e",
    "slug": "costa-coffee",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Costa_Coffee_logo.svg",
    "asset_path": "./logos/costa-coffee.svg"
  },
  {
    "name": "CrossCafe",
    "program": "CrossCard",
    "domain": "crosscafe.cz",
    "wiki_file": "",
    "color": "#2f855a",
    "slug": "crosscafe",
    "wiki_url": "",
    "asset_path": "./logos/crosscafe.svg"
  },
  {
    "name": "Datart",
    "program": "VIP program",
    "domain": "datart.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "datart",
    "wiki_url": "",
    "asset_path": "./logos/datart.svg"
  },
  {
    "name": "Decathlon",
    "program": "Decathlon členství",
    "domain": "decathlon.cz",
    "wiki_file": "Decathlon_Logo.svg",
    "color": "#0082c3",
    "slug": "decathlon",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Decathlon_Logo.svg",
    "asset_path": "./logos/decathlon.svg"
  },
  {
    "name": "Deichmann",
    "program": "Deichmann Plus",
    "domain": "deichmann.com",
    "wiki_file": "Deichmann_Logo.svg",
    "color": "#c53030",
    "slug": "deichmann",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Deichmann_Logo.svg",
    "asset_path": "./logos/deichmann.svg"
  },
  {
    "name": "dm drogerie markt",
    "program": "active beauty",
    "domain": "dm.cz",
    "wiki_file": "Dm-drogerie-Logo.svg",
    "local_logo": "dm-logo.png",
    "color": "#003d99",
    "slug": "dm-drogerie-markt",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Dm-drogerie-Logo.svg",
    "asset_path": "./logos/dm-logo.png"
  },
  {
    "name": "Douglas",
    "program": "Douglas Beauty Card",
    "domain": "douglas.cz",
    "wiki_file": "Douglas_Logo.svg",
    "color": "#2c7a7b",
    "slug": "douglas",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Douglas_Logo.svg",
    "asset_path": "./logos/douglas.svg"
  },
  {
    "name": "Dr. Max",
    "program": "Karta výhod",
    "domain": "drmax.cz",
    "wiki_file": "Dr.Max_logo.svg",
    "local_logo": "drmax-logo.png",
    "color": "#2f855a",
    "slug": "dr-max",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Dr.Max_logo.svg",
    "asset_path": "./logos/drmax-logo.png"
  },
  {
    "name": "Dráčik",
    "program": "Pohádková karta",
    "domain": "dracik.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "dracik",
    "wiki_url": "",
    "asset_path": "./logos/dracik.svg"
  },
  {
    "name": "EuroOil",
    "program": "Srdcovka",
    "domain": "ceproas.cz",
    "wiki_file": "",
    "color": "#2f855a",
    "slug": "eurooil",
    "wiki_url": "",
    "asset_path": "./logos/eurooil.svg"
  },
  {
    "name": "Fokus Optik",
    "program": "Fokus Klub",
    "domain": "fokusoptik.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "fokus-optik",
    "wiki_url": "",
    "asset_path": "./logos/fokus-optik.svg"
  },
  {
    "name": "Globus",
    "program": "Globus Bonus",
    "domain": "globus.cz",
    "wiki_file": "Globus_logo.svg",
    "color": "#2f855a",
    "slug": "globus",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Globus_logo.svg",
    "asset_path": "./logos/globus.svg"
  },
  {
    "name": "GrandOptical",
    "program": "GrandOptical",
    "domain": "grandoptical.cz",
    "wiki_file": "",
    "color": "#2f855a",
    "slug": "grandoptical",
    "wiki_url": "",
    "asset_path": "./logos/grandoptical.svg"
  },
  {
    "name": "H&M",
    "program": "H&M Member",
    "domain": "hm.com",
    "wiki_file": "H&M-Logo.svg",
    "color": "#c53030",
    "slug": "h-m",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/H&M-Logo.svg",
    "asset_path": "./logos/h-m.svg"
  },
  {
    "name": "Hecht",
    "program": "Hecht",
    "domain": "hecht.cz",
    "wiki_file": "",
    "color": "#c05621",
    "slug": "hecht",
    "wiki_url": "",
    "asset_path": "./logos/hecht.svg"
  },
  {
    "name": "Hornbach",
    "program": "Projektová karta",
    "domain": "hornbach.cz",
    "wiki_file": "Hornbach_logo.svg",
    "color": "#c05621",
    "slug": "hornbach",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Hornbach_logo.svg",
    "asset_path": "./logos/hornbach.svg"
  },
  {
    "name": "Humanic",
    "program": "Humanic Club",
    "domain": "humanic.net",
    "wiki_file": "",
    "color": "#334155",
    "slug": "humanic",
    "wiki_url": "",
    "asset_path": "./logos/humanic.svg"
  },
  {
    "name": "IKEA",
    "program": "IKEA Family",
    "domain": "ikea.com",
    "wiki_file": "Ikea_logo.svg",
    "color": "#0058a3",
    "slug": "ikea",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Ikea_logo.svg",
    "asset_path": "./logos/ikea.svg"
  },
  {
    "name": "Intersport",
    "program": "Intersport Klub",
    "domain": "intersport.cz",
    "wiki_file": "Intersport_logo.svg",
    "color": "#2b6cb0",
    "slug": "intersport",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Intersport_logo.svg",
    "asset_path": "./logos/intersport.svg"
  },
  {
    "name": "iStores",
    "program": "iStores",
    "domain": "istores.cz",
    "wiki_file": "",
    "color": "#334155",
    "slug": "istores",
    "wiki_url": "",
    "asset_path": "./logos/istores.svg"
  },
  {
    "name": "JYSK",
    "program": "JYSK",
    "domain": "jysk.cz",
    "wiki_file": "JYSK_logo.svg",
    "color": "#2b6cb0",
    "slug": "jysk",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/JYSK_logo.svg",
    "asset_path": "./logos/jysk.svg"
  },
  {
    "name": "Kanzelsberger",
    "program": "Kanzelsberger Klub",
    "domain": "kanzelsberger.cz",
    "wiki_file": "",
    "color": "#2f855a",
    "slug": "kanzelsberger",
    "wiki_url": "",
    "asset_path": "./logos/kanzelsberger.svg"
  },
  {
    "name": "Kaufland",
    "program": "Kaufland Card",
    "domain": "kaufland.cz",
    "wiki_file": "Kaufland_Logo.svg",
    "local_logo": "kaufland-logo.png",
    "color": "#c8102e",
    "slug": "kaufland",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Kaufland_Logo.svg",
    "asset_path": "./logos/kaufland-logo.png"
  },
  {
    "name": "KFC",
    "program": "KFC",
    "domain": "kfc.cz",
    "wiki_file": "KFC_logo.svg",
    "color": "#c53030",
    "slug": "kfc",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/KFC_logo.svg",
    "asset_path": "./logos/kfc.svg"
  },
  {
    "name": "KiK",
    "program": "myKiK",
    "domain": "kik.cz",
    "wiki_file": "KiK_logo.svg",
    "color": "#334155",
    "slug": "kik",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/KiK_logo.svg",
    "asset_path": "./logos/kik.svg"
  },
  {
    "name": "Knihy Dobrovský",
    "program": "Klub Knihy Dobrovský",
    "domain": "knihydobrovsky.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "knihy-dobrovsky",
    "wiki_url": "",
    "asset_path": "./logos/knihy-dobrovsky.svg"
  },
  {
    "name": "Košík.cz",
    "program": "Plná péče",
    "domain": "kosik.cz",
    "wiki_file": "",
    "color": "#2f855a",
    "slug": "kosik-cz",
    "wiki_url": "",
    "asset_path": "./logos/kosik-cz.svg"
  },
  {
    "name": "Lidl",
    "program": "Lidl Plus",
    "domain": "lidl.cz",
    "wiki_file": "Lidl-Logo.svg",
    "local_logo": "lidl-logo.png",
    "color": "#0050aa",
    "slug": "lidl",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Lidl-Logo.svg",
    "asset_path": "./logos/lidl-logo.png"
  },
  {
    "name": "Lindex",
    "program": "More at Lindex",
    "domain": "lindex.com",
    "wiki_file": "Lindex_logo.svg",
    "color": "#c53030",
    "slug": "lindex",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Lindex_logo.svg",
    "asset_path": "./logos/lindex.svg"
  },
  {
    "name": "Luxor",
    "program": "Knižní klub",
    "domain": "luxor.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "luxor",
    "wiki_url": "",
    "asset_path": "./logos/luxor.svg"
  },
  {
    "name": "Makro",
    "program": "Makro karta",
    "domain": "makro.cz",
    "wiki_file": "Metro_AG_Logo.svg",
    "color": "#1e3a8a",
    "slug": "makro",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Metro_AG_Logo.svg",
    "asset_path": "./logos/makro.svg"
  },
  {
    "name": "Manufaktura",
    "program": "Věrnostní program",
    "domain": "manufaktura.cz",
    "wiki_file": "",
    "color": "#2c7a7b",
    "slug": "manufaktura",
    "wiki_url": "",
    "asset_path": "./logos/manufaktura.svg"
  },
  {
    "name": "Marks & Spencer",
    "program": "M&S Club",
    "domain": "marksandspencer.com",
    "wiki_file": "Marks_and_Spencer_logo.svg",
    "color": "#18181b",
    "slug": "marks-spencer",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Marks_and_Spencer_logo.svg",
    "asset_path": "./logos/marks-spencer.svg"
  },
  {
    "name": "McDonald's",
    "program": "MyM Rewards",
    "domain": "mcdonalds.cz",
    "wiki_file": "McDonald's_Golden_Arches.svg",
    "color": "#c05621",
    "slug": "mcdonald-s",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/McDonald's_Golden_Arches.svg",
    "asset_path": "./logos/mcdonald-s.svg"
  },
  {
    "name": "Megapixel",
    "program": "Megapixel",
    "domain": "megapixel.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "megapixel",
    "wiki_url": "",
    "asset_path": "./logos/megapixel.svg"
  },
  {
    "name": "MOL",
    "program": "MOL Move",
    "domain": "molcesko.cz",
    "wiki_file": "MOL_logo.svg",
    "color": "#c53030",
    "slug": "mol",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/MOL_logo.svg",
    "asset_path": "./logos/mol.svg"
  },
  {
    "name": "Mountfield",
    "program": "Věrnostní program",
    "domain": "mountfield.cz",
    "wiki_file": "",
    "color": "#2f855a",
    "slug": "mountfield",
    "wiki_url": "",
    "asset_path": "./logos/mountfield.svg"
  },
  {
    "name": "Möbelix",
    "program": "Karta výhod",
    "domain": "moebelix.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "möbelix",
    "wiki_url": "",
    "asset_path": "./logos/möbelix.svg"
  },
  {
    "name": "New Yorker",
    "program": "More",
    "domain": "newyorker.de",
    "wiki_file": "New_Yorker_logo.svg",
    "color": "#18181b",
    "slug": "new-yorker",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/New_Yorker_logo.svg",
    "asset_path": "./logos/new-yorker.svg"
  },
  {
    "name": "Notino",
    "program": "MyNotino Club",
    "domain": "notino.cz",
    "wiki_file": "",
    "color": "#334155",
    "slug": "notino",
    "wiki_url": "",
    "asset_path": "./logos/notino.svg"
  },
  {
    "name": "OBI",
    "program": "heyOBI",
    "domain": "obi.cz",
    "wiki_file": "OBI_logo.svg",
    "color": "#c05621",
    "slug": "obi",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/OBI_logo.svg",
    "asset_path": "./logos/obi.svg"
  },
  {
    "name": "OMV",
    "program": "OMV MyStation",
    "domain": "omv.cz",
    "wiki_file": "OMV_logo.svg",
    "color": "#2b6cb0",
    "slug": "omv",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/OMV_logo.svg",
    "asset_path": "./logos/omv.svg"
  },
  {
    "name": "Orion domácí potřeby",
    "program": "Orion Klub",
    "domain": "oriondomacipotreby.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "orion-domaci-potreby",
    "wiki_url": "",
    "asset_path": "./logos/orion-domaci-potreby.svg"
  },
  {
    "name": "Orlen Benzina",
    "program": "Tankarta",
    "domain": "orlen.cz",
    "wiki_file": "Orlen_logo.svg",
    "color": "#c53030",
    "slug": "orlen-benzina",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Orlen_logo.svg",
    "asset_path": "./logos/orlen-benzina.svg"
  },
  {
    "name": "Orsay",
    "program": "Orsay Club",
    "domain": "orsay.cz",
    "wiki_file": "",
    "color": "#334155",
    "slug": "orsay",
    "wiki_url": "",
    "asset_path": "./logos/orsay.svg"
  },
  {
    "name": "Penny Market",
    "program": "Moje Penny",
    "domain": "penny.cz",
    "wiki_file": "Pennylogo.svg",
    "local_logo": "penny-logo.jpg",
    "color": "#c8102e",
    "slug": "penny-market",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Pennylogo.svg",
    "asset_path": "./logos/penny-logo.jpg"
  },
  {
    "name": "Pepco",
    "program": "Pepco",
    "domain": "pepco.cz",
    "wiki_file": "Pepco_logo.svg",
    "color": "#2b6cb0",
    "slug": "pepco",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Pepco_logo.svg",
    "asset_path": "./logos/pepco.svg"
  },
  {
    "name": "Pet Center",
    "program": "Věrnostní klub",
    "domain": "petcenter.cz",
    "wiki_file": "",
    "color": "#2f855a",
    "slug": "pet-center",
    "wiki_url": "",
    "asset_path": "./logos/pet-center.svg"
  },
  {
    "name": "Pilulka",
    "program": "Pilulka Klub",
    "domain": "pilulka.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "pilulka",
    "wiki_url": "",
    "asset_path": "./logos/pilulka.svg"
  },
  {
    "name": "Planeo",
    "program": "Planeo+",
    "domain": "planeo.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "planeo",
    "wiki_url": "",
    "asset_path": "./logos/planeo.svg"
  },
  {
    "name": "Pompo",
    "program": "Pompo VIP klub",
    "domain": "pompo.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "pompo",
    "wiki_url": "",
    "asset_path": "./logos/pompo.svg"
  },
  {
    "name": "RegioJet",
    "program": "Kreditová jízdenka",
    "domain": "regiojet.cz",
    "wiki_file": "",
    "color": "#c05621",
    "slug": "regiojet",
    "wiki_url": "",
    "asset_path": "./logos/regiojet.svg"
  },
  {
    "name": "Reserved",
    "program": "Reserved",
    "domain": "reserved.com",
    "wiki_file": "",
    "color": "#18181b",
    "slug": "reserved",
    "wiki_url": "",
    "asset_path": "./logos/reserved.svg"
  },
  {
    "name": "Rohlík.cz",
    "program": "Xtra / Rohlíček",
    "domain": "rohlik.cz",
    "wiki_file": "",
    "color": "#2f855a",
    "slug": "rohlik-cz",
    "wiki_url": "",
    "asset_path": "./logos/rohlik-cz.svg"
  },
  {
    "name": "Rossmann",
    "program": "Rossmann Club",
    "domain": "rossmann.cz",
    "wiki_file": "Rossmann_Logo.svg",
    "color": "#c8102e",
    "slug": "rossmann",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Rossmann_Logo.svg",
    "asset_path": "./logos/rossmann.svg"
  },
  {
    "name": "Sconto Nábytek",
    "program": "Sconto Klub",
    "domain": "sconto.cz",
    "wiki_file": "Sconto_logo.svg",
    "color": "#c53030",
    "slug": "sconto-nabytek",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Sconto_logo.svg",
    "asset_path": "./logos/sconto-nabytek.svg"
  },
  {
    "name": "Sephora",
    "program": "Sephora Unlimited",
    "domain": "sephora.cz",
    "wiki_file": "Sephora_logo.svg",
    "color": "#18181b",
    "slug": "sephora",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Sephora_logo.svg",
    "asset_path": "./logos/sephora.svg"
  },
  {
    "name": "Shell",
    "program": "Shell ClubSmart",
    "domain": "shell.cz",
    "wiki_file": "Shell_wordmark_2019.svg",
    "color": "#c05621",
    "slug": "shell",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Shell_wordmark_2019.svg",
    "asset_path": "./logos/shell.svg"
  },
  {
    "name": "Sinsay",
    "program": "Sinsay Club",
    "domain": "sinsay.com",
    "wiki_file": "",
    "color": "#334155",
    "slug": "sinsay",
    "wiki_url": "",
    "asset_path": "./logos/sinsay.svg"
  },
  {
    "name": "Smarty.cz",
    "program": "Smarty Club",
    "domain": "smarty.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "smarty-cz",
    "wiki_url": "",
    "asset_path": "./logos/smarty-cz.svg"
  },
  {
    "name": "Sportisimo",
    "program": "Sportisimo Klub",
    "domain": "sportisimo.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "sportisimo",
    "wiki_url": "",
    "asset_path": "./logos/sportisimo.svg"
  },
  {
    "name": "Starbucks",
    "program": "Starbucks Rewards",
    "domain": "starbucks.cz",
    "wiki_file": "Starbucks_Corporation_Logo_2011.svg",
    "color": "#2f855a",
    "slug": "starbucks",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Starbucks_Corporation_Logo_2011.svg",
    "asset_path": "./logos/starbucks.svg"
  },
  {
    "name": "Super zoo",
    "program": "Super zoo family",
    "domain": "superzoo.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "super-zoo",
    "wiki_url": "",
    "asset_path": "./logos/super-zoo.svg"
  },
  {
    "name": "Takko Fashion",
    "program": "Takko Friends",
    "domain": "takko.com",
    "wiki_file": "Takko_logo.svg",
    "color": "#2b6cb0",
    "slug": "takko-fashion",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Takko_logo.svg",
    "asset_path": "./logos/takko-fashion.svg"
  },
  {
    "name": "Tchibo",
    "program": "TchiboCard",
    "domain": "tchibo.cz",
    "wiki_file": "Tchibo_logo.svg",
    "color": "#2b6cb0",
    "slug": "tchibo",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Tchibo_logo.svg",
    "asset_path": "./logos/tchibo.svg"
  },
  {
    "name": "Tesco",
    "program": "Clubcard",
    "domain": "itesco.cz",
    "wiki_file": "Tesco_2026_logo.svg",
    "local_logo": "tesco-logo.png",
    "color": "#00539f",
    "slug": "tesco",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Tesco_2026_logo.svg",
    "asset_path": "./logos/tesco-logo.png"
  },
  {
    "name": "Tescoma",
    "program": "Tescoma Club",
    "domain": "tescoma.cz",
    "wiki_file": "",
    "color": "#2b6cb0",
    "slug": "tescoma",
    "wiki_url": "",
    "asset_path": "./logos/tescoma.svg",
    "local_logo": "tescoma.svg"
  },
  {
    "name": "Teta drogerie",
    "program": "Teta klub",
    "domain": "tetadrogerie.cz",
    "wiki_file": "",
    "color": "#c56b54",
    "slug": "teta-drogerie",
    "wiki_url": "",
    "asset_path": "./logos/teta-drogerie.svg"
  },
  {
    "name": "XXXLutz",
    "program": "XXXL hit karta",
    "domain": "xxxlutz.cz",
    "wiki_file": "",
    "color": "#c53030",
    "slug": "xxxlutz",
    "wiki_url": "",
    "asset_path": "./logos/xxxlutz.svg"
  },
  {
    "name": "Yves Rocher",
    "program": "Věrnostní program",
    "domain": "yves-rocher.cz",
    "wiki_file": "Yves_Rocher_logo.svg",
    "color": "#2f855a",
    "slug": "yves-rocher",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Yves_Rocher_logo.svg",
    "asset_path": "./logos/yves-rocher.svg"
  },
  {
    "name": "Žabka",
    "program": "Žabka",
    "domain": "izabka.cz",
    "wiki_file": "Zabka_logo.svg",
    "color": "#2f855a",
    "slug": "zabka",
    "wiki_url": "https://commons.wikimedia.org/wiki/Special:FilePath/Zabka_logo.svg",
    "asset_path": "./logos/zabka.svg"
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
    s.program.toLowerCase() === lower
  ) || CATALOG_STORES.find(s =>
    lower.length >= 4 && s.name.toLowerCase().startsWith(lower)
  ) || null;
}

// Vrací URL loga z Wikimedia Commons (když je online) se sjednoceným lokálním fallbackem
function getUnifiedLogoUrl(name) {
  const meta = findStoreMeta(name);
  const localAsset = meta && meta.asset_path ? meta.asset_path : (slugify(name) ? `./logos/${slugify(name)}.svg` : './icon.svg');
  const localSvgFallback = meta && meta.slug ? `./logos/${meta.slug}.svg` : './icon.svg';
  if (meta && meta.local_logo) {
    return { primary: localAsset, fallback: localSvgFallback };
  }
  if (navigator.onLine && meta && meta.wiki_url) {
    return { primary: meta.wiki_url, fallback: localAsset };
  }
  return { primary: localAsset, fallback: './icon.svg' };
}

function renderUnifiedLogoHtml(name, className = 'brand-logo-frame') {
  const urls = getUnifiedLogoUrl(name);
  return `<span class="${className}"><img src="${escapeHtml(urls.primary)}" data-fallback="${escapeHtml(urls.fallback)}" onerror="if(this.dataset.fallback && this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}" alt="${escapeHtml(name)}" /></span>`;
}

function getBrandColor(name) {
  const meta = findStoreMeta(name);
  return meta ? meta.color : '#2b6cb0';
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
    const urls = getUnifiedLogoUrl(card.name);
    const btn = document.createElement('button');
    btn.className = 'recent-circle-item';
    btn.style.setProperty('--ring-color', getBrandColor(card.name));
    btn.innerHTML = `
      <span class="recent-circle-ring">
        <img src="${escapeHtml(urls.primary)}" data-fallback="${escapeHtml(urls.fallback)}" onerror="if(this.dataset.fallback && this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}" alt="${escapeHtml(card.name)}" />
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
      cardId: card.id
    });
    addedNames.add(card.name.trim().toLowerCase());
  });

  CATALOG_STORES.forEach(store => {
    if (!addedNames.has(store.name.trim().toLowerCase())) {
      entries.push({
        type: 'catalog',
        name: store.name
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
      ${renderUnifiedLogoHtml(entry.name)}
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

  const logoAbove = document.getElementById('viewLogoAboveCode');
  logoAbove.innerHTML = `
    ${renderUnifiedLogoHtml(card.name)}
    <span class="store-heading">${escapeHtml(card.name)}</span>
  `;

  const codeArea = document.getElementById('codeDisplayArea');
  const numberText = document.getElementById('viewCodeNumber');

  renderCleanCode(codeArea, card.format || 'barcode', card.value, 225);
  numberText.textContent = card.value;

  viewModal.classList.remove('hidden');
}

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
    ${renderUnifiedLogoHtml(name)}
    <span class="store-heading">${escapeHtml(name || 'Karta')}</span>
  `;
  renderCleanCode(renderArea, format, value, 160);
  numArea.textContent = value;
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
