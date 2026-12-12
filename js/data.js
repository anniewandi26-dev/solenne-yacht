(function () {
  // Each yacht gallery is exclusive to images/fleet/{id}/ — no shared FACILITIES pool.
  // Galleries: 13 photos each, exterior cover first, then realistic onboard facilities.
  function g(id, names) {
    return names.map(function (n) { return "images/fleet/" + id + "/" + n + "?v=22"; });
  }
  var MOTOR = ["00-cover.jpg","01-bow.jpg","02-profile.jpg","03-stern.jpg","04-waterline.jpg","05-deck.jpg","10-helm.jpg","11-cabin.jpg","12-twin.jpg","13-bath.jpg","14-salon.jpg","15-dining.jpg","16-flybridge.jpg"];
  var SAIL = ["00-cover.jpg","01-bow.jpg","02-profile.jpg","03-stern.jpg","04-waterline.jpg","05-cockpit.jpg","10-helm.jpg","11-cabin.jpg","12-twin.jpg","13-bath.jpg","14-salon.jpg","15-dining.jpg","16-deck.jpg"];

  window.YACHTS = [
    { id:"amberline", name:"Amberline", model:"Flybridge 35", m:35, guests:10, cabins:5, crew:6, price:85000, day:12100, region:"med", desc:"y1", img:"images/fleet/amberline/00-cover.jpg?v=22", imgs:g("amberline", MOTOR) },
    { id:"northglass", name:"Northglass", model:"Motor 42", m:42, guests:12, cabins:5, crew:8, price:125000, day:17900, region:"indian", desc:"y2", img:"images/fleet/northglass/00-cover.jpg?v=22", imgs:g("northglass", MOTOR) },
    { id:"paper-kite", name:"Paper Kite", model:"Tri-Deck 48", m:48, guests:12, cabins:6, crew:9, price:165000, day:23600, region:"caribbean", desc:"y3", img:"images/fleet/paper-kite/00-cover.jpg?v=22", imgs:g("paper-kite", MOTOR) },
    { id:"coral-circlet", name:"Coral Circlet", model:"Flagship 55", m:55, guests:12, cabins:6, crew:12, price:210000, day:30000, region:"caribbean", desc:"y4", img:"images/fleet/coral-circlet/00-cover.jpg?v=22", imgs:g("coral-circlet", MOTOR) },
    { id:"windward-reed", name:"Windward Reed", model:"Explorer 60", m:60, guests:12, cabins:7, crew:14, price:245000, day:35000, region:"pacific", desc:"y5", img:"images/fleet/windward-reed/00-cover.jpg?v=22", imgs:g("windward-reed", MOTOR) },
    { id:"adria-lane", name:"Adria Lane", model:"Express 40", m:40, guests:10, cabins:5, crew:7, price:110000, day:15700, region:"adriatic", desc:"y6", img:"images/fleet/adria-lane/00-cover.jpg?v=22", imgs:g("adria-lane", MOTOR) },
    { id:"silver-reach", name:"Silver Reach", model:"Sailing 32", m:32, guests:8, cabins:4, crew:4, price:48000, day:6900, region:"med", desc:"y7", img:"images/fleet/silver-reach/00-cover.jpg?v=22", imgs:g("silver-reach", SAIL) },
    { id:"lagoon-mirror", name:"Lagoon Mirror", model:"Beach Club 45", m:45, guests:12, cabins:6, crew:9, price:145000, day:20700, region:"indian", desc:"y8", img:"images/fleet/lagoon-mirror/00-cover.jpg?v=22", imgs:g("lagoon-mirror", MOTOR) },
    { id:"tradewind", name:"Tradewind", model:"Navy Hull 50", m:50, guests:12, cabins:6, crew:10, price:175000, day:25000, region:"caribbean", desc:"y9", img:"images/fleet/tradewind/00-cover.jpg?v=22", imgs:g("tradewind", MOTOR) },
    { id:"stone-harbour", name:"Stone Harbour", model:"Charcoal 38", m:38, guests:10, cabins:5, crew:6, price:95000, day:13600, region:"adriatic", desc:"y10", img:"images/fleet/stone-harbour/00-cover.jpg?v=22", imgs:g("stone-harbour", MOTOR) },
    { id:"reef-ledger", name:"Reef Ledger", model:"Explorer 32", m:32, guests:8, cabins:4, crew:5, price:55000, day:7900, region:"sea", desc:"y11", img:"images/fleet/reef-ledger/00-cover.jpg?v=22", imgs:g("reef-ledger", MOTOR) },
    { id:"blue-passage", name:"Blue Passage", model:"Beach Club 65", m:65, guests:12, cabins:8, crew:16, price:295000, day:42100, region:"sea", desc:"y12", img:"images/fleet/blue-passage/00-cover.jpg?v=22", imgs:g("blue-passage", MOTOR) },
    { id:"opal-sound", name:"Opal Sound", model:"Blackline 36", m:36, guests:10, cabins:5, crew:6, price:88000, day:12600, region:"pacific", desc:"y13", img:"images/fleet/opal-sound/00-cover.jpg?v=22", imgs:g("opal-sound", MOTOR) },
    { id:"citrine-wake", name:"Citrine Wake", model:"Motor 58", m:58, guests:12, cabins:7, crew:13, price:230000, day:32900, region:"med", desc:"y14", img:"images/fleet/citrine-wake/00-cover.jpg?v=22", imgs:g("citrine-wake", MOTOR) },
    { id:"harbour-kite", name:"Harbour Kite", model:"Flagship 70", m:70, guests:12, cabins:8, crew:18, price:420000, day:60000, region:"adriatic", desc:"y15", img:"images/fleet/harbour-kite/00-cover.jpg?v=22", imgs:g("harbour-kite", MOTOR) }
  ];
  window.HERO = "images/ad/solenne-ad-poster.jpg";
  window.BOAT_POOL = window.YACHTS.map(function (y) { return y.img; });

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

  window.GALLERY = window.YACHTS.slice(0, 12).map(function (y, i) {
    return { img: y.img, cap: "g" + ((i % 8) + 1) };
  });
})();
