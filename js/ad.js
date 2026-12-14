(function () {
  const RTL = new Set(["ar", "he", "fa", "ur"]);
  const FALLBACK = {
    ad_kicker: "Private charter",
    ad_title: "A week on the water, arranged properly.",
    ad_sub: "Crewed luxury yachts. You choose the coast. We arrange the rest.",
    ad_cta: "Enter",
    ad_loading: "Opening"
  };
  const VIDEO_SRC = "images/ad/solenne-ad-sea.mp4";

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
    loading: false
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

  function t(key, vars) {
    const pack = (window.I18N && window.I18N[state.lang]) || {};
    const en = (window.I18N && window.I18N.en) || {};
    let s = pack[key] || en[key] || FALLBACK[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        s = s.split("{" + k + "}").join(String(vars[k]));
      });
    }
    return s;
  }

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
      if (window.I18N && window.I18N[primary]) return primary;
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
        if (window.I18N && window.I18N[id]) out.push(id);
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
    state.lang = pickLangForCountry(geo.code);
  }

  function abortAfter(ms) {
    const c = new AbortController();
    setTimeout(() => c.abort(), ms);
    return c.signal;
  }

  function badManualConflict(manualLang, geo) {
    if (!manualLang || manualLang === "auto" || !geo || !geo.code) return false;
    const ipLang = langFromCountry(geo.code);
    if (!ipLang) return false;
    // Strict IP: any manual language that is not the country default is cleared.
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

  function bootLangGuess() {
    // Prefer timezone country over browser UI language (Chinese browser in MY must not force 华语).
    const tz = countryFromTimezone();
    if (tz) return pickLangForCountry(tz);
    return "en";
  }

  function clearGeoCache() {
    storageRemove(sessionStorage, GEO_KEY);
    storageRemove(sessionStorage, LEGACY_GEO);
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

  function fallbackGeo() {
    const code = countryFromTimezone();
    if (!code) return null;
    return { code: code, place: "" };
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

  function applyCopy() {
    document.documentElement.lang = state.lang === "zh-TW" ? "zh-Hant" : state.lang;
    document.documentElement.dir = RTL.has(state.lang) ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
  }

  function setupVideo() {
    const video = document.getElementById("seaVideo");
    const poster = document.getElementById("seaPoster");
    if (!video) return;

    const markReady = () => {
      video.classList.add("is-ready");
      if (poster) poster.classList.add("is-hidden");
    };
    video.addEventListener("playing", markReady, { once: true });
    video.addEventListener("loadeddata", markReady, { once: true });
    video.addEventListener("canplay", markReady, { once: true });
    video.addEventListener("error", () => {
      video.classList.remove("is-ready");
      if (poster) poster.classList.remove("is-hidden");
    });

    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "none";

    let started = false;
    const tryPlay = () => {
      if (!started) {
        started = true;
        if (!video.getAttribute("src") && !video.querySelector("source")) {
          const source = document.createElement("source");
          source.src = VIDEO_SRC;
          source.type = "video/mp4";
          video.appendChild(source);
        }
        try { video.load(); } catch (e) { /* Safari may throw while detached */ }
      }
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    // Defer the ~15MB sea clip so Safari iOS can paint the splash first.
    document.addEventListener("pointerdown", tryPlay, { once: true });
    document.addEventListener("touchstart", tryPlay, { once: true, passive: true });
    setTimeout(tryPlay, 900);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tryPlay();
    });
  }

  function setupWaves() {
    const canvas = document.getElementById("waveCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let t0 = performance.now();

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now) {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);

      const bands = [
        { y: 0.58, amp: 7, len: 0.018, speed: 0.55, alpha: 0.1 },
        { y: 0.68, amp: 10, len: 0.013, speed: 0.72, alpha: 0.14 },
        { y: 0.78, amp: 14, len: 0.01, speed: 0.9, alpha: 0.18 },
        { y: 0.88, amp: 18, len: 0.008, speed: 1.05, alpha: 0.22 }
      ];

      bands.forEach((band, i) => {
        const baseY = h * band.y;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 4) {
          const y = baseY
            + Math.sin(x * band.len + t * band.speed + i) * band.amp
            + Math.sin(x * band.len * 2.4 - t * band.speed * 0.7) * (band.amp * 0.35);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        const g = ctx.createLinearGradient(0, baseY - 40, 0, h);
        g.addColorStop(0, "rgba(210, 236, 240, 0)");
        g.addColorStop(0.35, "rgba(210, 236, 240, " + band.alpha + ")");
        g.addColorStop(1, "rgba(8, 28, 32, " + (0.08 + i * 0.03) + ")");
        ctx.fillStyle = g;
        ctx.fill();
      });

      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 18; i++) {
        const x = ((Math.sin(t * 0.3 + i * 1.7) * 0.5 + 0.5) * w);
        const y = h * (0.52 + (i % 7) * 0.06) + Math.sin(t * 1.2 + i) * 6;
        const len = 18 + (i % 5) * 8;
        ctx.strokeStyle = "rgba(255, 250, 235, " + (0.04 + (i % 4) * 0.015) + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - len, y);
        ctx.lineTo(x + len, y + Math.sin(t + i) * 1.5);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";

      if (!reduced) raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    if (reduced) draw(performance.now());
    else raf = requestAnimationFrame(draw);

    window.addEventListener("pagehide", () => cancelAnimationFrame(raf), { once: true });
  }

  function goMain() {
    const base = location.pathname.replace(/[^/]*$/, "");
    window.location.assign(base + "app.html#/");
  }

  function startProgress() {
    if (state.loading) return;
    state.loading = true;
    const btn = document.getElementById("enterBtn");
    const wrap = document.getElementById("progressWrap");
    const bar = document.getElementById("progressBar");
    const fill = document.getElementById("progressFill");
    const pct = document.getElementById("progressPct");
    if (btn) btn.hidden = true;
    if (wrap) wrap.hidden = false;

    const duration = 10000;
    const start = performance.now();

    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = p < 0.85 ? (p / 0.85) * 0.92 : 0.92 + ((p - 0.85) / 0.15) * 0.08;
      const n = Math.min(100, Math.round(eased * 100));
      if (fill) fill.style.width = n + "%";
      if (pct) pct.textContent = n + "%";
      if (bar) bar.setAttribute("aria-valuenow", String(n));
      if (p < 1) requestAnimationFrame(tick);
      else {
        if (fill) fill.style.width = "100%";
        if (pct) pct.textContent = "100%";
        if (bar) bar.setAttribute("aria-valuenow", "100");
        setTimeout(goMain, 120);
      }
    }
    requestAnimationFrame(tick);
  }

  function wireEnter() {
    const btn = document.getElementById("enterBtn");
    if (btn && !btn.dataset.bound) {
      btn.dataset.bound = "1";
      btn.addEventListener("click", startProgress);
    }
  }

  async function boot() {
    // Paint from timezone/IP guess first — never browser Chinese while geo is pending.
    migrateLangStorage();
    state.lang = bootLangGuess();
    applyCopy();
    setupVideo();
    setupWaves();
    wireEnter();

    const pref = readLangPref();
    if (pref && pref !== "auto" && window.I18N && window.I18N[pref]) {
      state.mode = "manual";
      state.lang = pref;
      applyCopy();
      detectCountry().then((ip) => {
        const geo = ip || fallbackGeo();
        if (!geo) return;
        writeGeoCache(geo);
        if (badManualConflict(pref, geo) && state.mode === "manual" && state.lang === pref) {
          state.mode = "auto";
          storageSet(localStorage, LANG_KEY, "auto");
          storageRemove(localStorage, LEGACY_LANG);
          applyGeo(geo);
          applyCopy();
        }
      });
      return;
    }

    state.mode = "auto";
    storageSet(localStorage, LANG_KEY, "auto");
    const geo = (await detectCountry()) || fallbackGeo();
    if (state.mode === "auto" && geo) {
      writeGeoCache(geo);
      applyGeo(geo);
      applyCopy();
    } else if (state.mode === "auto") {
      // Keep timezone guess; do not fall back to browser Chinese.
      detectCountry().then((late) => {
        const geo2 = late || fallbackGeo();
        if (geo2 && state.mode === "auto") {
          writeGeoCache(geo2);
          applyGeo(geo2);
          applyCopy();
        }
        if (typeof window.__velaRefreshSafariGate === "function") window.__velaRefreshSafariGate();
      });
    }
    if (typeof window.__velaRefreshSafariGate === "function") window.__velaRefreshSafariGate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { boot(); }, { once: true });
  } else {
    boot();
  }
})();
