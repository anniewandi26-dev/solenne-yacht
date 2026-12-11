(function () {
  // Distinct luxury private motor yacht exteriors (varied profiles / settings).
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

  // Yacht-true only: cabins with portholes/hull windows, heads, helm, decks, galley, exteriors.
  // No apartments, hotels, resorts, cruise ships, city skylines, or land interiors.
  const FACILITIES = [
    "images/gear/gear-suite-01.jpg",
    "images/gear/gear-twin-01.jpg",
    "images/gear/gear-stateroom-01.jpg",
    "images/gear/gear-cabin.jpg",
    "images/gear/gear-cabin-05.jpg",
    "images/gear/gear-cabin-06.jpg",
    "images/gear/gear-cabin-window-01.jpg",
    "images/gear/gear-porthole-01.jpg",
    "images/gear/gear-bath-01.jpg",
    "images/gear/gear-bath-02.jpg",
    "images/gear/gear-bath-07.jpg",
    "images/gear/gear-dining-01.jpg",
    "images/gear/gear-skylounge-01.jpg",
    "images/gear/gear-salon-05.jpg",
    "images/gear/gear-jacuzzi-01.jpg",
    "images/gear/gear-sundeck.jpg",
    "images/gear/gear-wetbar-01.jpg",
    "images/gear/gear-galley-01.jpg",
    "images/gear/gear-helm-lux-01.jpg",
    "images/gear/gear-nav-01.jpg",
    "images/gear/gear-cockpit-01.jpg",
    "images/gear/gear-bow-01.jpg",
    "images/gear/gear-platform-01.jpg",
    "images/gear/gear-deck-04.jpg",
    "images/gear/gear-deck-08.jpg",
    "images/gear/gear-deck-09.jpg",
    "images/gear/gear-deck-10.jpg",
    "images/gear/gear-aft-02.jpg",
    "images/gear/gear-ext-01.jpg",
    "images/gear/gear-ext-02.jpg",
    "images/gear/gear-ext-03.jpg",
    "images/gear/gear-ext-06.jpg",
    "images/gear/gear-ext-07.jpg",
    "images/gear/gear-ext-12.jpg",
    "images/gear/gear-bridge-01.jpg",
    "images/gear/gear-helm-06.jpg",
    "images/gear/salon-01.jpg",
    "images/gear/salon-03.jpg",
    "images/gear/helm-01.jpg",
    "images/gear/helm-02.jpg",
    "images/gear/helm-03.jpg",
    "images/gear/helm-04.jpg",
    "images/gear/helm-05.jpg",
    "images/gear/pass-01.jpg",
    "images/gear/pass-02.jpg",
    "images/gear/pass-03.jpg",
    "images/gear/deck-01.jpg",
    "images/gear/deck-02.jpg",
    "images/gear/deck-03.jpg",
    "images/gear/cabin-01.jpg"
  ];

  // 20–25 unique shots per yacht: cover + secondary exteriors + facility mix.
  function gallery(cover, index) {
    const count = 20 + (index % 6); // 20–25
    const out = [cover];
    const used = new Set([cover]);
    // Secondary exteriors from other fleet covers (skip own).
    for (let i = 1; i <= 3; i++) {
      const src = COVERS[(index + i * 4) % COVERS.length];
      if (!used.has(src)) {
        out.push(src);
        used.add(src);
      }
    }
    let step = 1 + (index % 5);
    let cursor = (index * 7) % FACILITIES.length;
    while (out.length < count) {
      const src = FACILITIES[cursor % FACILITIES.length];
      cursor += step;
      if (used.has(src)) {
        cursor += 1;
        continue;
      }
      out.push(src);
      used.add(src);
      if (used.size > FACILITIES.length + COVERS.length - 2) break;
    }
    // If pool exhausted early, fill with unused facilities by offset.
    let fill = index;
    while (out.length < count) {
      const src = FACILITIES[fill % FACILITIES.length];
      fill += 1;
      out.push(src);
    }
    return out.slice(0, count);
  }

  function dayPrice(week) {
    // Market-looking daily: week/7 rounded to nearest 100 (or 50 above €200k/wk).
    const raw = week / 7;
    const step = week >= 200000 ? 50 : 100;
    return Math.round(raw / step) * step;
  }

  window.HERO = COVERS[0];
  window.BOAT_POOL = COVERS;

  // Luxury charter models, 10–30 guests, weekly EUR rates in market range.
  const specs = [
    { id: "amberline", name: "Amberline", model: "Flybridge 35", m: 35, guests: 12, cabins: 6, crew: 7, price: 75000, region: "med", desc: "y1" },
    { id: "northglass", name: "Northglass", model: "Motor 42", m: 42, guests: 12, cabins: 6, crew: 8, price: 110000, region: "indian", desc: "y2" },
    { id: "paper-kite", name: "Paper Kite", model: "Tri-Deck 48", m: 48, guests: 14, cabins: 7, crew: 10, price: 145000, region: "caribbean", desc: "y3" },
    { id: "coral-circlet", name: "Coral Circlet", model: "Flagship 55", m: 55, guests: 16, cabins: 8, crew: 12, price: 185000, region: "caribbean", desc: "y4" },
    { id: "windward-reed", name: "Windward Reed", model: "Explorer 60", m: 60, guests: 18, cabins: 9, crew: 14, price: 220000, region: "pacific", desc: "y5" },
    { id: "adria-lane", name: "Adria Lane", model: "Express 40", m: 40, guests: 12, cabins: 6, crew: 8, price: 98000, region: "adriatic", desc: "y6" },
    { id: "silver-reach", name: "Silver Reach", model: "Sailing 32", m: 32, guests: 10, cabins: 5, crew: 5, price: 52000, region: "med", desc: "y7" },
    { id: "lagoon-mirror", name: "Lagoon Mirror", model: "Beach Club 45", m: 45, guests: 14, cabins: 7, crew: 9, price: 135000, region: "indian", desc: "y8" },
    { id: "tradewind", name: "Tradewind", model: "Navy Hull 50", m: 50, guests: 16, cabins: 8, crew: 11, price: 165000, region: "caribbean", desc: "y9" },
    { id: "stone-harbour", name: "Stone Harbour", model: "Charcoal 38", m: 38, guests: 12, cabins: 6, crew: 7, price: 88000, region: "adriatic", desc: "y10" },
    { id: "reef-ledger", name: "Reef Ledger", model: "Explorer 28", m: 28, guests: 10, cabins: 5, crew: 5, price: 45000, region: "sea", desc: "y11" },
    { id: "blue-passage", name: "Blue Passage", model: "Beach Club 65", m: 65, guests: 24, cabins: 10, crew: 16, price: 280000, region: "sea", desc: "y12" },
    { id: "opal-sound", name: "Opal Sound", model: "Blackline 36", m: 36, guests: 12, cabins: 6, crew: 6, price: 78000, region: "pacific", desc: "y13" },
    { id: "citrine-wake", name: "Citrine Wake", model: "Motor 58", m: 58, guests: 20, cabins: 9, crew: 13, price: 240000, region: "med", desc: "y14" },
    { id: "harbour-kite", name: "Harbour Kite", model: "Flagship 70", m: 70, guests: 30, cabins: 12, crew: 18, price: 380000, region: "adriatic", desc: "y15" }
  ];

  window.YACHTS = specs.map((y, index) =>
    Object.assign({}, y, {
      img: COVERS[index],
      day: dayPrice(y.price),
      imgs: gallery(COVERS[index], index)
    })
  );

  window.DESTS = [
    { id: "cinque", region: "med", img: "images/11.jpg", name: "dest1_n", desc: "dest1_d" },
    { id: "santorini", region: "med", img: "images/19.jpg", name: "dest2_n", desc: "dest2_d" },
    { id: "amalfi", region: "med", img: "images/26.jpg", name: "dest6_n", desc: "dest6_d" },
    { id: "riviera", region: "med", img: "images/10.jpg", name: "dest7_n", desc: "dest7_d" },
    { id: "mykonos", region: "med", img: "images/28.jpg", name: "dest16_n", desc: "dest16_d" },
    { id: "dubrovnik", region: "adriatic", img: "images/25.jpg", name: "dest8_n", desc: "dest8_d" },
    { id: "hvar", region: "adriatic", img: "images/04.jpg", name: "dest9_n", desc: "dest9_d" },
    { id: "split", region: "adriatic", img: "images/30.jpg", name: "dest17_n", desc: "dest17_d" },
    { id: "phangnga", region: "sea", img: "images/21.jpg", name: "dest3_n", desc: "dest3_d" },
    { id: "nusa", region: "sea", img: "images/23.jpg", name: "dest5_n", desc: "dest5_d" },
    { id: "komodo", region: "sea", img: "images/29.jpg", name: "dest10_n", desc: "dest10_d" },
    { id: "phuket", region: "sea", img: "images/02.jpg", name: "dest18_n", desc: "dest18_d" },
    { id: "maldives", region: "indian", img: "images/12.jpg", name: "dest4_n", desc: "dest4_d" },
    { id: "seychelles", region: "indian", img: "images/27.jpg", name: "dest11_n", desc: "dest11_d" },
    { id: "bvi", region: "caribbean", img: "images/33.jpg", name: "dest12_n", desc: "dest12_d" },
    { id: "antigua", region: "caribbean", img: "images/34.jpg", name: "dest13_n", desc: "dest13_d" },
    { id: "stbarths", region: "caribbean", img: "images/03.jpg", name: "dest19_n", desc: "dest19_d" },
    { id: "fiji", region: "pacific", img: "images/17.jpg", name: "dest14_n", desc: "dest14_d" },
    { id: "bora", region: "pacific", img: "images/20.jpg", name: "dest15_n", desc: "dest15_d" },
    { id: "raiatea", region: "pacific", img: "images/31.jpg", name: "dest20_n", desc: "dest20_d" }
  ];

  window.GALLERY = FACILITIES.slice(0, 12).map((img, i) => ({ img: img, cap: "g" + ((i % 8) + 1) }));
})();
