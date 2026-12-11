(function () {
  // Cover shots: 15 distinct small private yacht exteriors (not cruise ships).
  const COVERS = [
    "images/fleet/yacht-01.jpg",
    "images/fleet/yacht-02.jpg",
    "images/fleet/yacht-03.jpg",
    "images/fleet/yacht-04.jpg",
    "images/fleet/yacht-05.jpg",
    "images/fleet/yacht-06.jpg",
    "images/fleet/yacht-07.jpg",
    "images/fleet/yacht-08.jpg",
    "images/fleet/yacht-09.jpg",
    "images/fleet/yacht-10.jpg",
    "images/fleet/yacht-11.jpg",
    "images/fleet/yacht-12.jpg",
    "images/fleet/yacht-13.jpg",
    "images/fleet/yacht-14.jpg",
    "images/fleet/yacht-15.jpg"
  ];

  // Luxury yacht equipment only (helm, nav, deck, galley, cockpit) — no home living-room shots.
  const GEAR = [
    "images/gear/gear-helm-lux-01.jpg",
    "images/gear/gear-nav-01.jpg",
    "images/gear/helm-01.jpg",
    "images/gear/helm-02.jpg",
    "images/gear/helm-03.jpg",
    "images/gear/helm-04.jpg",
    "images/gear/helm-05.jpg",
    "images/gear/salon-01.jpg",
    "images/gear/salon-03.jpg",
    "images/gear/gear-cockpit-01.jpg",
    "images/gear/gear-wetbar-01.jpg",
    "images/gear/gear-galley-01.jpg",
    "images/gear/gear-bow-01.jpg",
    "images/gear/gear-platform-01.jpg",
    "images/gear/gear-sundeck.jpg",
    "images/gear/gear-stateroom-01.jpg",
    "images/gear/gear-cabin.jpg",
    "images/gear/cabin-01.jpg",
    "images/gear/deck-01.jpg",
    "images/gear/deck-02.jpg",
    "images/gear/deck-03.jpg",
    "images/gear/pass-01.jpg",
    "images/gear/pass-02.jpg",
    "images/gear/pass-03.jpg"
  ];

  function gearGallery(seed) {
    const out = [];
    for (let i = 0; i < 10; i++) out.push(GEAR[(seed + i * 2) % GEAR.length]);
    return out;
  }

  window.HERO = COVERS[0];
  window.BOAT_POOL = COVERS;

  // 15 different small-yacht models (about 10–24 m).
  const specs = [
    { id: "amberline", name: "Amberline", model: "Flybridge 18", m: 18, guests: 8, cabins: 3, crew: 2, price: 22000, region: "med", desc: "y1" },
    { id: "northglass", name: "Northglass", model: "Express 14", m: 14, guests: 6, cabins: 2, crew: 2, price: 14000, region: "indian", desc: "y2" },
    { id: "paper-kite", name: "Paper Kite", model: "Sloop 16", m: 16, guests: 4, cabins: 2, crew: 2, price: 11000, region: "med", desc: "y3" },
    { id: "coral-circlet", name: "Coral Circlet", model: "Cruiser 20", m: 20, guests: 8, cabins: 3, crew: 3, price: 28000, region: "caribbean", desc: "y4" },
    { id: "windward-reed", name: "Windward Reed", model: "Carbon 22", m: 22, guests: 8, cabins: 3, crew: 3, price: 32000, region: "pacific", desc: "y5" },
    { id: "adria-lane", name: "Adria Lane", model: "Catamaran 18", m: 18, guests: 8, cabins: 4, crew: 2, price: 24000, region: "adriatic", desc: "y6" },
    { id: "silver-reach", name: "Silver Reach", model: "Sportfish 12", m: 12, guests: 6, cabins: 1, crew: 1, price: 9000, region: "med", desc: "y7" },
    { id: "lagoon-mirror", name: "Lagoon Mirror", model: "Flybridge 24", m: 24, guests: 10, cabins: 4, crew: 3, price: 36000, region: "indian", desc: "y8" },
    { id: "tradewind", name: "Tradewind", model: "Ketch 13", m: 13, guests: 4, cabins: 2, crew: 1, price: 8500, region: "caribbean", desc: "y9" },
    { id: "stone-harbour", name: "Stone Harbour", model: "Bowrider 10", m: 10, guests: 4, cabins: 1, crew: 1, price: 6500, region: "adriatic", desc: "y10" },
    { id: "reef-ledger", name: "Reef Ledger", model: "Cabin 12", m: 12, guests: 5, cabins: 2, crew: 1, price: 8000, region: "sea", desc: "y11" },
    { id: "blue-passage", name: "Blue Passage", model: "Daycruiser 13", m: 13, guests: 6, cabins: 2, crew: 1, price: 9500, region: "sea", desc: "y12" },
    { id: "opal-sound", name: "Opal Sound", model: "Open 11", m: 11, guests: 4, cabins: 1, crew: 1, price: 7000, region: "pacific", desc: "y13" },
    { id: "citrine-wake", name: "Citrine Wake", model: "Sail 15", m: 15, guests: 6, cabins: 2, crew: 2, price: 12000, region: "med", desc: "y14" },
    { id: "harbour-kite", name: "Harbour Kite", model: "Center Console 11", m: 11, guests: 6, cabins: 1, crew: 1, price: 7500, region: "adriatic", desc: "y15" }
  ];

  window.YACHTS = specs.map((y, index) =>
    Object.assign({}, y, {
      img: COVERS[index],
      imgs: gearGallery(index * 3)
    })
  );

  window.DESTS = [
    { id: "cinque", region: "med", img: "images/11.jpg", name: "dest1_n", desc: "dest1_d" },
    { id: "santorini", region: "med", img: "images/19.jpg", name: "dest2_n", desc: "dest2_d" },
    { id: "amalfi", region: "med", img: "images/26.jpg", name: "dest6_n", desc: "dest6_d" },
    { id: "riviera", region: "med", img: "images/10.jpg", name: "dest7_n", desc: "dest7_d" },
    { id: "dubrovnik", region: "adriatic", img: "images/25.jpg", name: "dest8_n", desc: "dest8_d" },
    { id: "hvar", region: "adriatic", img: "images/10.jpg", name: "dest9_n", desc: "dest9_d" },
    { id: "phangnga", region: "sea", img: "images/21.jpg", name: "dest3_n", desc: "dest3_d" },
    { id: "nusa", region: "sea", img: "images/23.jpg", name: "dest5_n", desc: "dest5_d" },
    { id: "komodo", region: "sea", img: "images/29.jpg", name: "dest10_n", desc: "dest10_d" },
    { id: "maldives", region: "indian", img: "images/12.jpg", name: "dest4_n", desc: "dest4_d" },
    { id: "seychelles", region: "indian", img: "images/27.jpg", name: "dest11_n", desc: "dest11_d" },
    { id: "bvi", region: "caribbean", img: "images/33.jpg", name: "dest12_n", desc: "dest12_d" },
    { id: "antigua", region: "caribbean", img: "images/34.jpg", name: "dest13_n", desc: "dest13_d" },
    { id: "fiji", region: "pacific", img: "images/17.jpg", name: "dest14_n", desc: "dest14_d" },
    { id: "bora", region: "pacific", img: "images/20.jpg", name: "dest15_n", desc: "dest15_d" }
  ];

  window.GALLERY = GEAR.slice(0, 12).map((img, i) => ({ img: img, cap: "g" + ((i % 8) + 1) }));
})();
