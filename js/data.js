(function () {
  // Every file in this pool was checked: each image shows at least one boat.
  const BOATS = [
    "images/fleet/c01.jpg",
    "images/fleet/c02.jpg",
    "images/fleet/c03.jpg",
    "images/fleet/c04.jpg",
    "images/fleet/c05.jpg",
    "images/fleet/c06.jpg",
    "images/fleet/c07.jpg",
    "images/fleet/c08.jpg",
    "images/fleet/c19.jpg",
    "images/fleet/y01.jpg",
    "images/fleet/y02.jpg",
    "images/fleet/y03.jpg",
    "images/fleet/y04.jpg",
    "images/fleet/y12.jpg",
    "images/fleet/y13.jpg",
    "images/fleet/y14.jpg",
    "images/fleet/y20.jpg",
    "images/fleet/y21.jpg",
    "images/fleet/y22.jpg",
    "images/fleet/y23.jpg",
    "images/fleet/y24.jpg",
    "images/fleet/y25.jpg",
    "images/fleet/y28.jpg",
    "images/fleet/y29.jpg",
    "images/fleet/y30.jpg",
    "images/fleet/b01.jpg",
    "images/fleet/b02.jpg",
    "images/fleet/b03.jpg",
    "images/fleet/b04.jpg",
    "images/fleet/b05.jpg",
    "images/fleet/b06.jpg",
    "images/fleet/b07.jpg",
    "images/fleet/b09.jpg",
    "images/fleet/b20.jpg",
    "images/fleet/b21.jpg",
    "images/fleet/b22.jpg",
    "images/fleet/b23.jpg",
    "images/fleet/b24.jpg",
    "images/fleet/b25.jpg",
    "images/fleet/b26.jpg",
    "images/fleet/b27.jpg",
    "images/fleet/b28.jpg"
  ];

  function gallery(seed) {
    const out = [];
    for (let i = 0; i < 10; i++) out.push(BOATS[(seed + i * 3) % BOATS.length]);
    return out;
  }

  window.HERO = "images/fleet/c03.jpg";
  window.BOAT_POOL = BOATS;

  const specs = [
    { id: "amberline", name: "Amberline", m: 50, guests: 12, cabins: 6, crew: 9, price: 110000, region: "med", desc: "y1" },
    { id: "northglass", name: "Northglass", m: 28, guests: 8, cabins: 4, crew: 4, price: 42000, region: "indian", desc: "y2" },
    { id: "paper-kite", name: "Paper Kite", m: 16, guests: 4, cabins: 2, crew: 2, price: 14000, region: "med", desc: "y3" },
    { id: "coral-circlet", name: "Coral Circlet", m: 35, guests: 10, cabins: 5, crew: 6, price: 68000, region: "caribbean", desc: "y4" },
    { id: "windward-reed", name: "Windward Reed", m: 22, guests: 6, cabins: 3, crew: 3, price: 28000, region: "pacific", desc: "y5" },
    { id: "adria-lane", name: "Adria Lane", m: 24, guests: 8, cabins: 4, crew: 3, price: 32000, region: "adriatic", desc: "y6" },
    { id: "silver-reach", name: "Silver Reach", m: 42, guests: 12, cabins: 6, crew: 8, price: 92000, region: "med", desc: "y7" },
    { id: "lagoon-mirror", name: "Lagoon Mirror", m: 18, guests: 6, cabins: 3, crew: 2, price: 19000, region: "indian", desc: "y8" },
    { id: "tradewind", name: "Tradewind", m: 30, guests: 10, cabins: 5, crew: 5, price: 54000, region: "caribbean", desc: "y9" },
    { id: "stone-harbour", name: "Stone Harbour", m: 26, guests: 8, cabins: 4, crew: 4, price: 36000, region: "adriatic", desc: "y10" },
    { id: "reef-ledger", name: "Reef Ledger", m: 20, guests: 6, cabins: 3, crew: 3, price: 24000, region: "sea", desc: "y11" },
    { id: "blue-passage", name: "Blue Passage", m: 38, guests: 12, cabins: 6, crew: 7, price: 78000, region: "sea", desc: "y12" },
    { id: "opal-sound", name: "Opal Sound", m: 32, guests: 10, cabins: 5, crew: 5, price: 61000, region: "pacific", desc: "y13" },
    { id: "citrine-wake", name: "Citrine Wake", m: 45, guests: 12, cabins: 6, crew: 8, price: 98000, region: "med", desc: "y14" },
    { id: "harbour-kite", name: "Harbour Kite", m: 15, guests: 4, cabins: 2, crew: 2, price: 12000, region: "adriatic", desc: "y15" }
  ];

  window.YACHTS = specs.map((y, index) => {
    const imgs = gallery(index * 5);
    return Object.assign({}, y, { img: imgs[0], imgs: imgs });
  });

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

  window.GALLERY = BOATS.slice(0, 12).map((img, i) => ({ img: img, cap: "g" + ((i % 8) + 1) }));
})();
