(function () {
  const RTL = new Set(["ar", "he", "fa", "ur"]);
  const LOCALE = {
    en: "en-GB", zh: "zh-CN", "zh-TW": "zh-TW", ja: "ja-JP", ko: "ko-KR",
    es: "es-ES", fr: "fr-FR", de: "de-DE", it: "it-IT", pt: "pt-PT",
    ru: "ru-RU", ar: "ar", hi: "hi-IN", tr: "tr-TR", nl: "nl-NL", pl: "pl-PL",
    sv: "sv-SE", da: "da-DK", no: "nb-NO", fi: "fi-FI", el: "el-GR", cs: "cs-CZ",
    hu: "hu-HU", ro: "ro-RO", th: "th-TH", vi: "vi-VN", id: "id-ID", ms: "ms-MY",
    he: "he-IL", uk: "uk-UA", fa: "fa-IR", bn: "bn-BD", ur: "ur-PK", tl: "fil-PH",
    hr: "hr-HR", bg: "bg-BG"
  };

  const COUNTRY = {};
  (window.LANGS || []).forEach((lang) => {
    (lang.countries || []).forEach((code) => { COUNTRY[code] = lang.id; });
  });

  const LANG_KEY = "velamarine-lang";
  const GEO_KEY = "velamarine-geo";
  const LEGACY_LANG = "solenne-lang";
  const LEGACY_GEO = "solenne-geo";

  const state = {
    lang: "en",
    mode: "auto",
    geoStatus: "pending",
    countryCode: "",
    countryName: "",
    sheet: null,
    langQuery: "",
    filters: { region: "all", guests: 0 },
    form: { name: "", email: "", phone: "", start: "", end: "", guests: "12", yacht: "", note: "" },
    error: "",
    sent: false,
    lastKey: ""
  };

  function storageGet(store, key) {
    try { return store.getItem(key); } catch (e) { return null; }
  }
  function storageSet(store, key, value) {
    try { store.setItem(key, value); return true; } catch (e) { return false; }
  }
  function storageRemove(store, key) {
    try { store.removeItem(key); } catch (e) { /* private mode */ }
  }

  function readLangPref() {
    let pref = storageGet(localStorage, LANG_KEY);
    if (!pref) {
      pref = storageGet(localStorage, LEGACY_LANG);
      if (pref) {
        storageSet(localStorage, LANG_KEY, pref);
        storageRemove(localStorage, LEGACY_LANG);
      }
    }
    return pref;
  }

  function readGeoCache() {
    let raw = storageGet(sessionStorage, GEO_KEY);
    if (!raw) {
      raw = storageGet(sessionStorage, LEGACY_GEO);
      if (raw) {
        storageSet(sessionStorage, GEO_KEY, raw);
        storageRemove(sessionStorage, LEGACY_GEO);
      }
    }
    if (!raw) return null;
    try {
      const geo = JSON.parse(raw);
      return geo && geo.code ? geo : null;
    } catch (e) {
      return null;
    }
  }

  function writeGeoCache(geo) {
    storageSet(sessionStorage, GEO_KEY, JSON.stringify(geo));
    storageRemove(sessionStorage, LEGACY_GEO);
  }

  function clearGeoCache() {
    storageRemove(sessionStorage, GEO_KEY);
    storageRemove(sessionStorage, LEGACY_GEO);
  }

  function svg(body) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  }
  const ICON = {
    mark: svg('<circle cx="12" cy="12" r="8.2"/><path d="M10 6.8v10.4"/><path d="M10 6.8c3.9 1.7 6.4 4.4 6.7 7.6H10"/>'),
    home: svg('<path d="M4 11.2 12 4l8 7.2V20a1 1 0 0 1-1 1h-5.2v-6.2H10.2V21H5a1 1 0 0 1-1-1z"/>'),
    fleet: svg('<path d="M4 15.5 12 12l8 3.5"/><path d="M5 16.2 12 20l7-3.8"/><path d="M12 12V4.5"/><path d="M12 4.5 16.5 8"/>'),
    pin: svg('<path d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10z"/><circle cx="12" cy="11" r="1.7"/>'),
    image: svg('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="m8 15 2.2-2.2a1 1 0 0 1 1.4 0L14 15"/><circle cx="9" cy="9" r="1"/>'),
    book: svg('<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/>'),
    back: svg('<path d="M15 6 9 12l6 6"/><path d="M9 12h10"/>')
  };

  function backLink(href) {
    return `<a class="back" href="${esc(href)}">${ICON.back}<span>${te("back")}</span></a>`;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }
  function t(key, vars) {
    const pack = (window.I18N && window.I18N[state.lang]) || {};
    const en = (window.I18N && window.I18N.en) || {};
    let s = pack[key] || en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        s = s.split("{" + k + "}").join(String(vars[k]));
      });
    }
    return s;
  }
  function te(key, vars) { return esc(t(key, vars)); }

  // Keep stats bar numbers tied to live data so i18n hardcodes cannot drift.
  function statText(key, count) {
    const raw = t(key);
    return esc(String(raw).replace(/[0-9\u0660-\u0669\u06F0-\u06F9\u09E6-\u09EF]+/, String(count)));
  }

  function money(n) {
    try {
      return new Intl.NumberFormat(LOCALE[state.lang] || "en-GB", {
        style: "currency", currency: "EUR", maximumFractionDigits: 0
      }).format(n);
    } catch (e) {
      return "EUR " + n;
    }
  }

  function langMeta() {
    return (window.LANGS || []).find((l) => l.id === state.lang) || { id: "en", native: "English", short: "EN" };
  }

  function placeLabel() {
    if (state.countryCode) {
      try {
        const name = new Intl.DisplayNames([LOCALE[state.lang] || state.lang], { type: "region" }).of(state.countryCode);
        if (name && name !== state.countryCode) return name;
      } catch (e) { /* use the API name */ }
    }
    return state.countryName || "";
  }

  // Multilingual markets: IP picks the region, browser picks among local languages.
  // (MY→Malay alone is wrong for Chinese Malaysians; SG→English alone is wrong for 中文 users.)
  const REGION_LANGS = {
    MY: ["ms", "zh", "zh-TW", "en"],
    SG: ["en", "zh", "zh-TW", "ms"],
    BN: ["ms", "zh", "en"],
    CA: ["en", "fr"],
    BE: ["nl", "fr", "de"],
    CH: ["de", "fr", "it"],
    LU: ["fr", "de", "en"],
    HK: ["zh-TW", "en", "zh"],
    MO: ["zh-TW", "zh", "pt", "en"],
    TW: ["zh-TW", "zh"],
    CN: ["zh"],
    AE: ["ar", "en"],
    QA: ["ar", "en"],
    BH: ["ar", "en"],
    KW: ["ar", "en"],
    SA: ["ar", "en"],
    IN: ["hi", "en"],
    PH: ["tl", "en"],
    ID: ["id", "en"],
    TH: ["th", "en"],
    VN: ["vi", "en"],
    JP: ["ja"],
    KR: ["ko"],
    US: ["en", "es", "zh", "zh-TW"],
    GB: ["en"],
    AU: ["en"],
    NZ: ["en"]
  };

  const TZ_COUNTRY = {
    "Asia/Shanghai": "CN", "Asia/Chongqing": "CN", "Asia/Harbin": "CN", "Asia/Urumqi": "CN",
    "Asia/Hong_Kong": "HK", "Asia/Macau": "MO", "Asia/Taipei": "TW",
    "Asia/Tokyo": "JP", "Asia/Seoul": "KR",
    "Asia/Kuala_Lumpur": "MY", "Asia/Kuching": "MY", "Asia/Singapore": "SG",
    "Asia/Jakarta": "ID", "Asia/Makassar": "ID", "Asia/Jayapura": "ID",
    "Asia/Bangkok": "TH", "Asia/Ho_Chi_Minh": "VN", "Asia/Manila": "PH",
    "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Kolkata": "IN",
    "Europe/London": "GB", "America/New_York": "US", "America/Los_Angeles": "US",
    "Australia/Sydney": "AU", "Pacific/Auckland": "NZ"
  };

  function fromNavigator() {
    const list = navigator.languages || [navigator.language || "en"];
    for (const raw of list) {
      const tag = String(raw || "").toLowerCase();
      if (tag.startsWith("zh-tw") || tag.startsWith("zh-hk") || tag.startsWith("zh-mo") || tag === "zh-hant") return "zh-TW";
      if (tag.startsWith("zh")) return "zh";
      const primary = tag.split("-")[0];
      if (primary === "nb" || primary === "nn") return "no";
      if (window.I18N[primary]) return primary;
    }
    return "en";
  }

  function navigatorLangs() {
    const out = [];
    const list = navigator.languages || [navigator.language || "en"];
    for (const raw of list) {
      const tag = String(raw || "").toLowerCase();
      if (tag.startsWith("zh-tw") || tag.startsWith("zh-hk") || tag.startsWith("zh-mo") || tag === "zh-hant") out.push("zh-TW");
      else if (tag.startsWith("zh")) out.push("zh");
      else {
        const primary = tag.split("-")[0];
        const id = (primary === "nb" || primary === "nn") ? "no" : primary;
        if (window.I18N[id]) out.push(id);
      }
    }
    return out;
  }

  function langFromCountry(code) {
    if (!code) return null;
    return COUNTRY[String(code).toUpperCase()] || null;
  }

  function regionLangs(code) {
    const c = String(code || "").toUpperCase();
    if (REGION_LANGS[c]) return REGION_LANGS[c].slice();
    const def = langFromCountry(c);
    return def ? [def] : [];
  }

  // Strict rule: language follows the IP country map only (MY → ms, CN → zh, JP → ja…).
  function pickLangForCountry(code) {
    return langFromCountry(code) || fromNavigator();
  }

  function countryFromTimezone() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      return TZ_COUNTRY[tz] || null;
    } catch (e) {
      return null;
    }
  }

  function applyGeo(geo) {
    state.geoStatus = "ok";
    state.countryCode = geo.code || "";
    state.countryName = geo.place || "";
    state.lang = pickLangForCountry(geo.code);
  }

  function abortAfter(ms) {
    const c = new AbortController();
    setTimeout(() => c.abort(), ms);
    return c.signal;
  }

  // Strict IP: clear manual pick when it is not the country default language.
  function badManualConflict(manualLang, geo) {
    if (!manualLang || manualLang === "auto" || !geo || !geo.code) return false;
    const ipLang = langFromCountry(geo.code);
    if (!ipLang) return false;
    return manualLang !== ipLang;
  }

  function migrateLangStorage() {
    const flag = "velamarine-ip-v56";
    if (storageGet(localStorage, flag)) return;
    storageSet(localStorage, flag, "1");
    storageRemove(localStorage, LANG_KEY);
    storageRemove(localStorage, LEGACY_LANG);
    clearGeoCache();
  }

  function voteCountry(results) {
    const tally = {};
    const places = {};
    results.forEach((g) => {
      if (!g || !g.code) return;
      const code = String(g.code).toUpperCase();
      tally[code] = (tally[code] || 0) + 1;
      if (g.place && !places[code]) places[code] = g.place;
    });
    let best = null;
    let bestN = 0;
    Object.keys(tally).forEach((code) => {
      if (tally[code] > bestN) {
        bestN = tally[code];
        best = code;
      }
    });
    if (!best) return null;
    return { code: best, place: places[best] || "" };
  }

  async function detectCountry() {
    const jobs = [
      async () => {
        const r = await fetch("https://ipwho.is/", { signal: abortAfter(4500) });
        const d = await r.json();
        if (!d || d.success === false || !d.country_code) throw new Error("no");
        return { code: String(d.country_code).toUpperCase(), place: d.country || "" };
      },
      async () => {
        const r = await fetch("https://api.country.is/", { signal: abortAfter(4500) });
        const d = await r.json();
        if (!d || !d.country) throw new Error("no");
        return { code: String(d.country).toUpperCase(), place: "" };
      },
      async () => {
        const r = await fetch("https://get.geojs.io/v1/ip/geo.json", { signal: abortAfter(4500) });
        const d = await r.json();
        if (!d || !d.country_code) throw new Error("no");
        return { code: String(d.country_code).toUpperCase(), place: d.country || "" };
      },
      async () => {
        const r = await fetch("https://ipapi.co/json/", { signal: abortAfter(4500) });
        const d = await r.json();
        if (!d || d.error || !d.country_code) throw new Error("no");
        return { code: String(d.country_code).toUpperCase(), place: d.country_name || "" };
      },
      async () => {
        const r = await fetch("https://api.ip.sb/geoip", { signal: abortAfter(4500) });
        const d = await r.json();
        if (!d || !d.country_code) throw new Error("no");
        return { code: String(d.country_code).toUpperCase(), place: d.country || "" };
      },
      async () => {
        const r = await fetch("https://www.cloudflare.com/cdn-cgi/trace", { signal: abortAfter(4500) });
        const txt = await r.text();
        const m = /(?:^|\n)loc=([A-Z]{2})(?:\n|$)/i.exec(txt);
        if (!m) throw new Error("no");
        return { code: String(m[1]).toUpperCase(), place: "" };
      }
    ];
    // Collect votes — first-wins was wrong when one flaky provider answered first.
    return await new Promise((resolve) => {
      const hits = [];
      let left = jobs.length;
      let settled = false;
      const finish = (geo) => {
        if (settled) return;
        settled = true;
        resolve(geo);
      };
      const consider = () => {
        const voted = voteCountry(hits);
        if (!voted) return;
        if (hits.length >= 2 && hits.filter((h) => h.code === voted.code).length >= 2) {
          finish(voted);
        }
      };
      jobs.forEach((job) => {
        job().then((geo) => {
          if (geo && geo.code) {
            hits.push(geo);
            consider();
          }
        }).catch(() => { /* try others */ }).then(() => {
          left -= 1;
          if (left <= 0) finish(voteCountry(hits));
        });
      });
      setTimeout(() => finish(voteCountry(hits)), 5000);
    });
  }

  function fallbackGeo() {
    const code = countryFromTimezone();
    if (!code) return null;
    return { code: code, place: "" };
  }

  async function resolveAutoLang(opts) {
    const preferCache = !opts || opts.preferCache !== false;
    if (preferCache) {
      const cached = readGeoCache();
      if (cached) {
        applyGeo(cached);
        detectCountry().then((fresh) => {
          if (state.mode !== "auto") return;
          const geo = fresh || fallbackGeo();
          if (!geo) return;
          writeGeoCache(geo);
          const next = pickLangForCountry(geo.code);
          const changed = geo.code !== state.countryCode || next !== state.lang;
          applyGeo(geo);
          if (changed) render();
        });
        return true;
      }
    }
    const geo = (await detectCountry()) || fallbackGeo();
    if (geo) {
      writeGeoCache(geo);
      applyGeo(geo);
      return true;
    }
    state.geoStatus = "fail";
    const tzGeo = fallbackGeo();
    state.lang = tzGeo ? pickLangForCountry(tzGeo.code) : "en";
    detectCountry().then((late) => {
      if (state.mode !== "auto" || state.geoStatus !== "fail") return;
      const geo2 = late || fallbackGeo();
      if (!geo2) return;
      writeGeoCache(geo2);
      applyGeo(geo2);
      render();
    });
    return false;
  }

  function parseRoute() {
    const parts = (location.hash || "#/").replace(/^#/, "").split("/").filter(Boolean);
    if (!parts.length) return { name: "home", key: "home" };
    if (parts[0] === "yacht" && parts[1]) {
      const id = decodeURIComponent(parts[1]);
      return { name: "yacht", id: id, key: "yacht:" + id };
    }
    if ((parts[0] === "place" || parts[0] === "coast") && parts[1]) {
      const id = decodeURIComponent(parts[1]);
      return { name: "place", id: id, key: "place:" + id };
    }
    if (["fleet", "places", "gallery", "book"].includes(parts[0])) return { name: parts[0], key: parts[0] };
    return { name: "home", key: "home" };
  }

  function imgTag(src, alt, cls) {
    return `<img class="${cls || ""}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" onerror="this.classList.add('bad')">`;
  }

  function regionOptions(current) {
    // List every coast destination (same count as "10 pantai"), not just region buckets.
    const opts = [`<option value="all"${!current || current === "all" ? " selected" : ""}>${te("all")}</option>`];
    let regionHit = false;
    (window.DESTS || []).forEach((d) => {
      let isOn = current === d.id;
      if (!isOn && current === d.region && !(window.DESTS || []).some((x) => x.id === current) && !regionHit) {
        isOn = true;
        regionHit = true;
      }
      opts.push(`<option value="${esc(d.id)}"${isOn ? " selected" : ""}>${te(d.name)}</option>`);
    });
    return opts.join("");
  }

  function guestFilterOptions(current) {
    return [0, 10, 12, 16, 20, 24, 30].map((n) => {
      const label = n === 0 ? t("any_guests") : n + " " + t("guests_unit");
      return `<option value="${n}"${Number(current) === n ? " selected" : ""}>${esc(label)}</option>`;
    }).join("");
  }

  function guestCountOptions(current) {
    let html = "";
    for (let n = 10; n <= 30; n++) {
      html += `<option value="${n}"${String(current) === String(n) ? " selected" : ""}>${n}</option>`;
    }
    return html;
  }

  function filterRegionCode() {
    const raw = state.filters.region;
    if (!raw || raw === "all") return "all";
    const dest = (window.DESTS || []).find((d) => d.id === raw);
    if (dest) return dest.region;
    return raw;
  }

  function filteredYachts() {
    const region = filterRegionCode();
    return window.YACHTS.filter((y) => {
      if (region !== "all" && y.region !== region) return false;
      if (state.filters.guests && y.guests < state.filters.guests) return false;
      return true;
    });
  }

  function priceLine(y) {
    const day = y.day != null ? y.day : Math.round(y.price / 7 / 100) * 100;
    return `${te("from")} ${esc(money(y.price))} / ${te("per_week")} · ${esc(money(day))} / ${te("per_day")}`;
  }

  function yachtCard(y) {
    const cover = y.img || (y.imgs && y.imgs[0]);
    const model = y.model ? `<p class="model">${esc(y.model)}</p>` : "";
    return `<a class="ycard" href="#/yacht/${encodeURIComponent(y.id)}">
      ${imgTag(cover, y.name)}
      <div class="pad">
        <h3>${esc(y.name)}</h3>
        ${model}
        <p class="meta">${y.m} m · ${te("region_" + y.region)} · ${y.guests} ${te("guests_unit")}</p>
        <p class="price">${priceLine(y)}</p>
      </div>
    </a>`;
  }

  const CHARTER_EMAIL = "charter@velamarine.com";

  function footer() {
    return `<footer class="foot">
      <p class="foot-mail"><a href="mailto:${CHARTER_EMAIL}">${CHARTER_EMAIL}</a></p>
      <p>${te("footer")}</p>
    </footer>`;
  }

  function homePage() {
    const poster = "images/ad/solenne-ad-poster.jpg";
    return `<section class="hero">
      <div class="hero-media" aria-hidden="true">
        <img class="hero-poster" src="${esc(poster)}" alt="" decoding="async">
        <video
          id="heroSea"
          class="hero-video"
          poster="${esc(poster)}"
          muted
          loop
          playsinline
          webkit-playsinline
          preload="none"
        ></video>
      </div>
      <div class="hero-inner">
        <div class="hero-copy">
          <p class="kicker">${te("hero_kicker")}</p>
          <h1>${te("hero_title")}</h1>
          <p class="lede">${te("hero_sub")}</p>
        </div>
        <div class="hero-actions">
          <form class="finder" data-act="search">
            <label>${te("field_coast")}
              <select name="region">${regionOptions(state.filters.region)}</select>
            </label>
            <label>${te("field_guests")}
              <select name="guests">${guestFilterOptions(state.filters.guests)}</select>
            </label>
            <button class="btn dark" type="submit">${te("search")}</button>
          </form>
        </div>
      </div>
    </section>
    <section class="block">
      <div class="stats">
        <div><strong>${statText("stat_yachts", window.YACHTS.length)}</strong></div>
        <div><strong>${statText("stat_coasts", window.DESTS.length)}</strong></div>
        <div><strong>${te("stat_crew")}</strong></div>
      </div>
    </section>
    <section class="block">
      <div class="sec-h">
        <h2>${te("fleet_title")}</h2>
        <div class="scroll-btns">
          <button type="button" class="scroll-btn" data-act="scroll-prev" data-target="fleet-scroll" aria-label="Prev">‹</button>
          <button type="button" class="scroll-btn" data-act="scroll-next" data-target="fleet-scroll" aria-label="Next">›</button>
        </div>
      </div>
      <p class="subhead">${te("fleet_sub")}</p>
      <div class="scroller fleet-rail" id="fleet-scroll">${window.YACHTS.slice(0, 8).map(yachtCard).join("")}</div>
    </section>
    <section class="block">
      <div class="sec-h"><h2>${te("places_title")}</h2><a href="#/places">${te("see_all")}</a></div>
      <p class="subhead">${te("places_sub")}</p>
      <p class="trip-hint">${te("places_trip_hint")} <a href="#/places">${te("trip_teaser")}</a></p>
      ${window.DESTS.slice(0, 5).map(placeCard).join("")}
    </section>
    <section class="block">
      <div class="sec-h"><h2>${te("why_title")}</h2></div>
      <div class="why">
        <article><h3>${te("why1_t")}</h3><p>${te("why1_d")}</p></article>
        <article><h3>${te("why2_t")}</h3><p>${te("why2_d")}</p></article>
        <article><h3>${te("why3_t")}</h3><p>${te("why3_d")}</p></article>
      </div>
    </section>
    ${footer()}`;
  }

  function fleetPage() {
    const list = filteredYachts();
    return `<header class="page-h"><h1>${te("fleet_title")}</h1><p>${te("fleet_sub")}</p></header>
      <div class="filters">
        <select data-filter="region" aria-label="${te("field_coast")}">${regionOptions(state.filters.region)}</select>
        <select data-filter="guests" aria-label="${te("field_guests")}">${guestFilterOptions(state.filters.guests)}</select>
      </div>
      ${list.length ? `<div class="ylist">${list.map(yachtCard).join("")}</div>` : `<p class="empty">${te("no_results")}</p>`}
      ${footer()}`;
  }

  function placeCard(d) {
    return `<a class="place" href="#/place/${encodeURIComponent(d.id)}">
      ${imgTag(d.img, t(d.name))}
      <div>
        <span class="pill">${te("region_" + d.region)}</span>
        <h3>${te(d.name)}</h3>
        <p>${te(d.desc)}</p>
      </div>
    </a>`;
  }

  function placesPage() {
    // Always list every destination—no region filter on this page.
    return `<header class="page-h"><h1>${te("places_title")}</h1><p>${te("places_sub")}</p>
      <p class="trip-hint">${te("places_trip_hint")}</p></header>
      ${window.DESTS.map(placeCard).join("")}
      ${footer()}`;
  }

  function destPrefix(d) {
    return String(d.name || "").replace(/_n$/, "");
  }

  function coastSections(d) {
    const p = destPrefix(d);
    return [
      ["coast_scenery", p + "_scenery"],
      ["coast_harbours", p + "_harbours"],
      ["coast_sailing", p + "_sailing"],
      ["coast_season", p + "_season"],
      ["coast_anchorages", p + "_anchorages"]
    ].map(([titleKey, bodyKey]) => {
      const body = t(bodyKey);
      if (!body || body === bodyKey) return "";
      return `<section class="coast-sec"><h2>${te(titleKey)}</h2><p class="prose">${esc(body)}</p></section>`;
    }).join("");
  }

  function formatTripDays(raw) {
    return String(raw || "")
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => `<p class="trip-day">${esc(line)}</p>`)
      .join("");
  }

  function tripSection(d) {
    const p = destPrefix(d);
    const trip3 = t(p + "_trip3");
    const trip5 = t(p + "_trip5");
    const trip7 = t(p + "_trip7");
    const highs = t(p + "_highlights");
    if (!trip3 || trip3 === p + "_trip3") return "";
    const plans = [
      ["trip_3d", trip3],
      ["trip_5d", trip5],
      ["trip_7d", trip7]
    ].map(([labelKey, body]) => {
      if (!body) return "";
      return `<article class="trip-plan">
        <h3>${te(labelKey)}</h3>
        ${formatTripDays(body)}
      </article>`;
    }).join("");
    const list = String(highs || "")
      .split("|")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => `<li>${esc(item)}</li>`)
      .join("");
    return `<section class="coast-sec trip-block">
      <h2>${te("trip_title")}</h2>
      <p class="prose">${te("trip_sub")}</p>
      <div class="trip-plans">${plans}</div>
      ${list ? `<h3 class="trip-hi-title">${te("trip_highlights")}</h3><ul class="trip-hi">${list}</ul>` : ""}
    </section>`;
  }

  function placePage(id) {
    const d = window.DESTS.find((item) => item.id === id);
    if (!d) {
      return `<header class="page-h"><h1>${te("missing")}</h1><p>${backLink("#/places")}</p></header>`;
    }
    return `<div class="coast-hero">${imgTag(d.img, t(d.name), "cover")}</div>
      <div class="detail">
        ${backLink("#/places")}
        <p class="pill-row"><span class="pill">${te("region_" + d.region)}</span></p>
        <h1>${te(d.name)}</h1>
        <p class="coast-lede">${te(d.desc)}</p>
        ${tripSection(d)}
        ${coastSections(d)}
        <a class="btn coral" href="#/fleet" data-region="${esc(d.region)}">${te("see_yachts_here")}</a>
      </div>
      ${footer()}`;
  }

  function galleryPage() {
    return `<header class="page-h"><h1>${te("gallery_title")}</h1><p>${te("gallery_sub")}</p></header>
      <div class="mosaic">
        ${window.GALLERY.map((g) => `<figure>${imgTag(g.img, t(g.cap))}<figcaption>${te(g.cap)}</figcaption></figure>`).join("")}
      </div>
      ${footer()}`;
  }

  function yachtPage(id) {
    const y = window.YACHTS.find((item) => item.id === id);
    if (!y) {
      return `<header class="page-h"><h1>${te("missing")}</h1><p>${backLink("#/fleet")}</p></header>`;
    }
    const photos = y.imgs && y.imgs.length ? y.imgs : [y.img];
    const modelLine = y.model ? `<p class="model">${esc(y.model)}</p>` : "";
    return `<div class="yacht-gallery" aria-label="${esc(y.name)}">
        <div class="yacht-shots" data-gallery-shots>
          ${photos.map((src, i) => `<figure class="shot">${imgTag(src, y.name + " " + (i + 1), "cover")}<figcaption>${i + 1} / ${photos.length}</figcaption></figure>`).join("")}
        </div>
        <button type="button" class="gal-nav prev" data-act="gal-prev" aria-label="${te("back")}">‹</button>
        <button type="button" class="gal-nav next" data-act="gal-next" aria-label="${te("see_all")}">›</button>
      </div>
      <div class="detail">
        ${backLink("#/fleet")}
        <h1>${esc(y.name)}</h1>
        ${modelLine}
        <p class="meta">${te("region_" + y.region)} · ${photos.length} ${te("photos")}</p>
        <p class="price">${priceLine(y)}</p>
        <div class="specs">
          <div class="spec"><b>${y.m} m</b><span>${te("length")}</span></div>
          <div class="spec"><b>${y.guests}</b><span>${te("guests_unit")}</span></div>
          <div class="spec"><b>${y.cabins}</b><span>${te("cabins_unit")}</span></div>
          <div class="spec"><b>${y.crew}</b><span>${te("crew_unit")}</span></div>
        </div>
        <p class="prose">${te(y.desc)}</p>
        <div class="thumb-row">
          ${photos.map((src, i) => `<button type="button" class="thumb" data-act="shot" data-index="${i}" aria-label="${i + 1}">${imgTag(src, y.name + " " + (i + 1))}</button>`).join("")}
        </div>
        <a class="btn coral" href="#/book" data-yacht="${esc(y.id)}">${te("ask_yacht")}</a>
      </div>
      ${footer()}`;
  }

  function dateField(field, labelKey, value) {
    // Native type=date follows the OS locale (e.g. 年/月/日 on Chinese Windows),
    // so we use text inputs with site-language placeholders instead.
    return `<label class="field">${te(labelKey)}
      <input data-field="${field}" name="${field}" type="text" inputmode="numeric" autocomplete="off"
        required placeholder="${te("date_ph")}" pattern="\\d{4}-\\d{2}-\\d{2}" maxlength="10"
        title="${te("date_ph")}" value="${esc(value)}">
    </label>`;
  }

  function bookPage() {
    if (state.sent) {
      return `<div class="sent">
        <h1>${te("sent_title")}</h1>
        <p>${te("sent_body")}</p>
        <p class="sent-mail">${te("book_contact_reply")} <a href="mailto:${CHARTER_EMAIL}">${CHARTER_EMAIL}</a></p>
        <button class="btn dark" type="button" data-act="again">${te("again")}</button>
      </div>${footer()}`;
    }
    const f = state.form;
    return `<header class="page-h">
        <p class="page-kicker">${te("book_kicker")}</p>
        <h1>${te("book_title")}</h1>
        <p>${te("book_sub")}</p>
      </header>
      <aside class="book-contact" aria-label="${te("book_contact_title")}">
        <div class="book-contact-copy">
          <p class="book-contact-title">${te("book_contact_title")}</p>
          <p class="book-contact-body">${te("book_contact_body")}</p>
        </div>
        <a class="book-contact-mail" href="mailto:${CHARTER_EMAIL}">${CHARTER_EMAIL}</a>
      </aside>
      <form class="form book-form" data-act="book">
        ${state.error ? `<p class="err" role="alert">${esc(state.error)}</p>` : ""}
        <fieldset class="form-sec">
          <legend>${te("book_sec_you")}</legend>
          <label class="field">${te("label_name")}
            <input data-field="name" name="name" autocomplete="name" required value="${esc(f.name)}">
          </label>
          <label class="field">${te("label_email")}
            <input data-field="email" name="email" type="email" autocomplete="email" inputmode="email" required value="${esc(f.email)}">
          </label>
          <label class="field">${te("label_phone")}
            <input data-field="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" value="${esc(f.phone)}">
          </label>
        </fieldset>
        <fieldset class="form-sec">
          <legend>${te("book_sec_trip")}</legend>
          <div class="date-row">
            ${dateField("start", "label_start", f.start)}
            ${dateField("end", "label_end", f.end)}
          </div>
          <label class="field">${te("label_guests")}
            <select data-field="guests" name="guests">${guestCountOptions(f.guests)}</select>
          </label>
          <label class="field">${te("label_yacht")}
            <select data-field="yacht" name="yacht">
              <option value=""${f.yacht ? "" : " selected"}>${te("any_yacht")}</option>
              ${window.YACHTS.map((y) => `<option value="${esc(y.id)}"${f.yacht === y.id ? " selected" : ""}>${esc(y.name)}</option>`).join("")}
            </select>
          </label>
        </fieldset>
        <fieldset class="form-sec">
          <legend>${te("book_sec_notes")}</legend>
          <label class="field">${te("label_note")}
            <textarea data-field="note" name="note" rows="4" placeholder="${te("ph_note")}">${esc(f.note)}</textarea>
          </label>
        </fieldset>
        <p class="form-note">${te("book_note")}</p>
        <button class="btn dark" type="submit">${te("send")}</button>
      </form>
      ${footer()}`;
  }

  function page(route) {
    if (route.name === "fleet") return fleetPage();
    if (route.name === "places") return placesPage();
    if (route.name === "place") return placePage(route.id);
    if (route.name === "gallery") return galleryPage();
    if (route.name === "yacht") return yachtPage(route.id);
    if (route.name === "book") return bookPage();
    return homePage();
  }

  function langStatus() {
    const meta = langMeta();
    if (state.mode === "manual") return te("lang_manual");
    const place = placeLabel();
    if (state.geoStatus === "ok" && place) return te("lang_ip", { lang: meta.native, place: place });
    return te("lang_fail");
  }

  function langItems() {
    const q = state.langQuery.trim().toLowerCase();
    return (window.LANGS || []).filter((l) => {
      if (!q) return true;
      return l.native.toLowerCase().includes(q) || l.id.toLowerCase().includes(q) || String(l.short).toLowerCase().includes(q);
    }).map((l) => `<button type="button" data-act="pick" data-lang="${l.id}" class="${l.id === state.lang ? "on" : ""}">${esc(l.native)}</button>`).join("");
  }

  function langSheet() {
    return `<div class="lang-layer">
      <button class="lang-scrim" type="button" data-act="close-sheet" aria-label="${te("close")}"></button>
      <div class="lang-pop" role="dialog" aria-modal="true" aria-labelledby="langTitle">
        <div class="sheet-h">
          <h2 id="langTitle">${te("lang_title")}</h2>
          <button class="iconbtn" type="button" data-act="close-sheet" aria-label="${te("close")}">×</button>
        </div>
        <p class="langstatus">${langStatus()}</p>
        <input id="langq" type="search" placeholder="${te("lang_search")}" value="${esc(state.langQuery)}" autocomplete="off">
        <button type="button" class="auto-btn${state.mode === "auto" ? " on" : ""}" data-act="auto">${te("lang_auto")}</button>
        <div class="langlist" id="langList">${langItems()}</div>
      </div>
    </div>`;
  }

  function topbar(dark) {
    const meta = langMeta();
    return `<header class="top ${dark ? "on-dark" : "on-light"}">
      <a class="brand" href="#/">${ICON.mark}<span>VelaMarine</span></a>
      <button class="langbtn" type="button" data-act="lang">
        <b>${esc(meta.native)}</b>
      </button>
    </header>`;
  }

  function appPageUrl(hashPath) {
    // Same SPA file, different hash — opens as a new browser tab without a new HTML file.
    let base = String(location.href || "").split("#")[0];
    if (!/app\.html$/i.test(base)) {
      base = base.replace(/[^/]*$/, "") + "app.html";
    }
    return base + hashPath;
  }

  function tabbar(name) {
    const current = name === "yacht" ? "fleet" : name === "place" ? "places" : name;
    const items = [
      ["home", "nav_home", "#/", false],
      ["fleet", "nav_fleet", "#/fleet", true],
      ["places", "nav_places", "#/places", true],
      ["gallery", "nav_gallery", "#/gallery", true],
      ["book", "nav_book", "#/book", true]
    ];
    const icons = { home: ICON.home, fleet: ICON.fleet, places: ICON.pin, gallery: ICON.image, book: ICON.book };
    return `<nav class="tab">${items.map(([id, key, hash, newTab]) => {
      const on = current === id ? ' aria-current="page"' : "";
      const href = newTab ? appPageUrl(hash) : hash;
      const blank = newTab ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${esc(href)}"${blank}${on}>${icons[id]}<span>${te(key)}</span></a>`;
    }).join("")}</nav>`;
  }

  function applyDir() {
    document.documentElement.lang = state.lang === "zh-TW" ? "zh-Hant" : state.lang;
    document.documentElement.dir = RTL.has(state.lang) ? "rtl" : "ltr";
    document.title = "VelaMarine · " + t("tagline");
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.setAttribute("content", parseRoute().name === "home" ? "#10211e" : "#f3eee4");
  }

  function setupHeroVideo() {
    const video = document.getElementById("heroSea");
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      video.pause();
      video.classList.remove("is-ready");
      return;
    }
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "metadata";
    if (!video.querySelector("source") && !video.getAttribute("src")) {
      const source = document.createElement("source");
      source.src = "images/ad/solenne-ad-sea.mp4";
      source.type = "video/mp4";
      video.appendChild(source);
    }
    const markReady = () => video.classList.add("is-ready");
    video.addEventListener("playing", markReady, { once: true });
    video.addEventListener("loadeddata", markReady, { once: true });
    video.addEventListener("canplay", markReady, { once: true });
    video.addEventListener("error", () => {
      video.classList.remove("is-ready");
    }, { once: true });
    const tryPlay = () => {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };
    tryPlay();
    document.addEventListener("pointerdown", tryPlay, { once: true });
  }

  function render() {
    const route = parseRoute();
    const app = document.getElementById("app");
    const boot = document.getElementById("boot");
    app.hidden = false;
    if (boot) boot.hidden = true;
    const dark = route.name === "home";
    app.innerHTML = `${topbar(dark)}<main id="main" class="${dark ? "home" : "page"}">${page(route)}</main>${tabbar(route.name)}${state.sheet === "lang" ? langSheet() : ""}`;
    document.body.classList.toggle("lock", state.sheet === "lang");
    applyDir();
    if (route.name === "home") setupHeroVideo();
    if (route.key !== state.lastKey) {
      window.scrollTo(0, 0);
      state.lastKey = route.key;
    }
  }

  function readForm(form) {
    const data = new FormData(form);
    ["name", "email", "phone", "start", "end", "guests", "yacht", "note"].forEach((key) => {
      if (data.has(key)) state.form[key] = String(data.get(key) || "");
    });
  }

  function isoDateOk(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const [y, m, d] = s.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }

  function submitBook(form) {
    readForm(form);
    const f = state.form;
    const email = f.email.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!f.name.trim() || !email || !f.start || !f.end) state.error = t("err_required");
    else if (!emailOk) state.error = t("err_email");
    else if (!isoDateOk(f.start) || !isoDateOk(f.end)) state.error = t("err_dates");
    else if (f.end < f.start) state.error = t("err_dates");
    else {
      state.error = "";
      state.sent = true;
    }
    render();
  }

  function setManual(lang) {
    if (!window.I18N[lang]) return;
    state.mode = "manual";
    state.lang = lang;
    state.sheet = null;
    state.langQuery = "";
    storageSet(localStorage, LANG_KEY, lang);
    storageRemove(localStorage, LEGACY_LANG);
    render();
  }

  function setAuto() {
    state.mode = "auto";
    state.sheet = null;
    state.langQuery = "";
    storageSet(localStorage, LANG_KEY, "auto");
    storageRemove(localStorage, LEGACY_LANG);
    clearGeoCache();
    state.geoStatus = "pending";
    const tzGeo = fallbackGeo();
    state.lang = tzGeo ? pickLangForCountry(tzGeo.code) : "en";
    render();
    resolveAutoLang({ preferCache: false }).then(() => {
      if (state.mode === "auto") render();
    });
  }

  document.body.addEventListener("click", (e) => {
    const yachtLink = e.target.closest("[data-yacht]");
    if (yachtLink) state.form.yacht = yachtLink.getAttribute("data-yacht") || "";
    const regionLink = e.target.closest("[data-region]");
    if (regionLink) state.filters.region = regionLink.getAttribute("data-region") || "all";
    const el = e.target.closest("[data-act]");
    if (!el || el.dataset.act === "search" || el.dataset.act === "book") return;
    if (el.dataset.act === "lang") {
      state.sheet = "lang";
      state.langQuery = "";
      render();
      const q = document.getElementById("langq");
      if (q) q.focus();
    } else if (el.dataset.act === "close-sheet") {
      state.sheet = null;
      render();
    } else if (el.dataset.act === "pick") {
      setManual(el.dataset.lang);
    } else if (el.dataset.act === "auto") {
      setAuto();
    } else if (el.dataset.act === "again") {
      state.sent = false;
      state.error = "";
      render();
    } else if (el.dataset.act === "shot") {
      const shots = document.querySelector(".yacht-shots");
      const index = Number(el.dataset.index || 0);
      if (shots) shots.scrollTo({ left: shots.clientWidth * index, behavior: "smooth" });
    } else if (el.dataset.act === "gal-prev" || el.dataset.act === "gal-next") {
      const shots = document.querySelector(".yacht-shots");
      if (!shots) return;
      const w = shots.clientWidth || 1;
      const cur = Math.round(shots.scrollLeft / w);
      const max = Math.max(0, shots.querySelectorAll(".shot").length - 1);
      const next = el.dataset.act === "gal-next"
        ? Math.min(max, cur + 1)
        : Math.max(0, cur - 1);
      shots.scrollTo({ left: w * next, behavior: "smooth" });
    } else if (el.dataset.act === "scroll-prev" || el.dataset.act === "scroll-next") {
      const rail = document.getElementById(el.dataset.target || "");
      if (!rail) return;
      const cards = Array.from(rail.querySelectorAll(".ycard"));
      if (!cards.length) return;
      const mid = rail.scrollLeft + rail.clientWidth / 2;
      let cur = 0;
      let best = Infinity;
      cards.forEach((card, i) => {
        const center = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(center - mid);
        if (dist < best) {
          best = dist;
          cur = i;
        }
      });
      const next = el.dataset.act === "scroll-next"
        ? Math.min(cards.length - 1, cur + 1)
        : Math.max(0, cur - 1);
      const target = cards[next];
      const left = target.offsetLeft - (rail.clientWidth - target.offsetWidth) / 2;
      rail.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  });

  document.body.addEventListener("submit", (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (form.dataset.act === "search") {
      e.preventDefault();
      const data = new FormData(form);
      state.filters.region = String(data.get("region") || "all");
      state.filters.guests = Number(data.get("guests") || 0);
      if (parseRoute().name === "fleet") render();
      else location.hash = "#/fleet";
    } else if (form.dataset.act === "book") {
      e.preventDefault();
      submitBook(form);
    }
  });

  document.body.addEventListener("input", (e) => {
    const el = e.target;
    if (el.id === "langq") {
      state.langQuery = el.value;
      const list = document.getElementById("langList");
      if (list) list.innerHTML = langItems();
    } else if (el.dataset && el.dataset.field) {
      state.form[el.dataset.field] = el.value;
    }
  });

  document.body.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.filter) {
      state.filters[el.dataset.filter] = el.dataset.filter === "guests" ? Number(el.value) : el.value;
      render();
    } else if (el.dataset && el.dataset.field) {
      state.form[el.dataset.field] = el.value;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.sheet) {
      state.sheet = null;
      render();
    }
  });

  window.addEventListener("hashchange", () => {
    state.sheet = null;
    state.error = "";
    if (parseRoute().name !== "book") state.sent = false;
    render();
  });

  async function boot() {
    if (!window.I18N || !window.I18N.en) {
      const bootEl = document.getElementById("boot");
      if (bootEl) bootEl.insertAdjacentHTML("beforeend", "<p>Translations did not load.</p>");
      return;
    }
    migrateLangStorage();
    const pref = readLangPref();
    if (pref && pref !== "auto" && window.I18N[pref]) {
      state.mode = "manual";
      state.lang = pref;
      render();
      // Clear stuck test languages when IP/timezone region cannot include them.
      detectCountry().then((ip) => {
        const geo = ip || fallbackGeo();
        if (!geo) return;
        writeGeoCache(geo);
        state.countryCode = geo.code || "";
        state.countryName = geo.place || "";
        state.geoStatus = "ok";
        if (badManualConflict(pref, geo) && state.mode === "manual" && state.lang === pref) {
          state.mode = "auto";
          storageSet(localStorage, LANG_KEY, "auto");
          storageRemove(localStorage, LEGACY_LANG);
          applyGeo(geo);
          render();
        }
      });
      return;
    }
    state.mode = "auto";
    storageSet(localStorage, LANG_KEY, "auto");
    await resolveAutoLang({ preferCache: false });
    if (state.mode === "auto") render();
    if (typeof window.__velaRefreshSafariGate === "function") window.__velaRefreshSafariGate();
  }

  boot();
})();
