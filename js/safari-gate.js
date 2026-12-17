(function () {
  // Non-Safari gate: blocking modal + try to hand off to Safari (http/https, phone & desktop).
  const FLAG = "velamarine-safari-ok";
  const LANG_KEY = "velamarine-lang";
  const GEO_KEY = "velamarine-geo";
  const LEGACY_LANG = "solenne-lang";
  const LEGACY_GEO = "solenne-geo";

  const COPY = {
    en: {
      kicker: "Private yacht charter",
      tagline: "A week at sea—crewed luxury yachts, arranged properly.",
      title: "Open in Safari",
      body: "Safari gives smoother control and a richer, more colourful view of VelaMarine’s seas and charter yachts.",
      note: "Once opened in Safari the charter site runs normally, and this notice stays hidden.",
      btn: "Open with Safari"
    },
    zh: {
      kicker: "私人游艇包船",
      tagline: "海上一周，配备船员的豪华游艇，由我们妥善安排。",
      title: "请使用 Safari 打开",
      body: "使用 Safari 打开，操作更顺畅，也能更好呈现 VelaMarine 租游艇的海面与色彩观感。",
      note: "在 Safari 中打开后，包船网站即可正常运行，并且此提示会保持隐藏。",
      btn: "使用 Safari 打开"
    },
    "zh-TW": {
      kicker: "私人遊艇包船",
      tagline: "海上一週，配備船員的豪華遊艇，由我們妥善安排。",
      title: "請使用 Safari 打開",
      body: "使用 Safari 打開，操作更順暢，也能更好呈現 VelaMarine 租遊艇的海面與色彩觀感。",
      note: "在 Safari 中打開後，包船網站即可正常運行，並且此提示會保持隱藏。",
      btn: "使用 Safari 打開"
    },
    ja: {
      kicker: "プライベートヨットチャーター",
      tagline: "海上の1週間。クルー付きラグジュアリーヨットをきちんと手配します。",
      title: "Safariで開く",
      body: "Safariで開くと操作がスムーズになり、VelaMarineのチャーターヨットと海の色彩もより豊かに見えます。",
      note: "Safariで開いた後はチャーターサイトが正常に動作し、この案内は表示されなくなります。",
      btn: "Safariで開く"
    },
    ko: {
      kicker: "프라이빗 요트 전세",
      tagline: "바다에서의 일주일. 승무원이 있는 럭셔리 요트를 제대로 준비합니다.",
      title: "Safari로 열기",
      body: "Safari로 열면 조작이 더 매끄럽고 VelaMarine 요트 렌탈의 바다와 색감도 더 선명합니다.",
      note: "Safari에서 열면 전세 사이트가 정상 작동하며, 이 안내는 더 이상 표시되지 않습니다.",
      btn: "Safari로 열기"
    },
    ms: {
      kicker: "Carter yat persendirian",
      tagline: "Seminggu di laut—yat mewah dengan anak kapal, diatur dengan sempurna.",
      title: "Buka dalam Safari",
      body: "Safari memberi kawalan lebih lancar dan rupa berwarna yang lebih kaya untuk laut serta sewa yat VelaMarine.",
      note: "Selepas dibuka dalam Safari, laman carter berjalan seperti biasa dan notis ini kekal tersembunyi.",
      btn: "Buka dengan Safari"
    },
    id: {
      kicker: "Carter yacht pribadi",
      tagline: "Seminggu di laut—yacht mewah berawak, diatur dengan baik.",
      title: "Buka di Safari",
      body: "Safari memberi kontrol lebih mulus dan tampilan warna lebih kaya untuk laut serta sewa yacht VelaMarine.",
      note: "Setelah dibuka di Safari, situs carter berjalan normal dan pemberitahuan ini tetap tersembunyi.",
      btn: "Buka dengan Safari"
    },
    es: {
      title: "Abrir en Safari",
      body: "Usar Safari en esta página ofrece un control más fluido y una vista más rica y colorida del mar y los yates de VelaMarine.",
      note: "Al abrirla en Safari el sitio funcionará con normalidad y este aviso permanecerá oculto.",
      btn: "Abrir con Safari"
    },
    fr: {
      title: "Ouvrir dans Safari",
      body: "Ouvrir cette page dans Safari offre un contrôle plus fluide et un rendu plus riche et coloré des mers et yachts VelaMarine.",
      note: "Une fois ouverte dans Safari, le site fonctionne normalement et cet avis reste masqué.",
      btn: "Ouvrir avec Safari"
    },
    de: {
      title: "In Safari öffnen",
      body: "Mit Safari steuern Sie die Seite flüssiger und sehen die Meere und Yachten von VelaMarine farbstärker und klarer.",
      note: "In Safari läuft die Website normal und dieser Hinweis bleibt ausgeblendet.",
      btn: "Mit Safari öffnen"
    },
    it: {
      title: "Apri in Safari",
      body: "Aprire questa pagina in Safari offre un controllo più fluido e un aspetto più ricco e colorato di mari e yacht VelaMarine.",
      note: "Una volta aperta in Safari il sito funziona normalmente e questo avviso resta nascosto.",
      btn: "Apri con Safari"
    },
    pt: {
      title: "Abrir no Safari",
      body: "Usar o Safari nesta página dá um controlo mais fluido e um aspeto mais rico e colorido dos mares e iates VelaMarine.",
      note: "Depois de aberta no Safari, o site funciona normalmente e este aviso permanece oculto.",
      btn: "Abrir com Safari"
    },
    ru: {
      title: "Открыть в Safari",
      body: "В Safari страница управляется плавнее, а море и яхты VelaMarine выглядят насыщеннее и красочнее.",
      note: "После открытия в Safari сайт работает как обычно, и это сообщение больше не показывается.",
      btn: "Открыть в Safari"
    },
    ar: {
      title: "افتح في Safari",
      body: "استخدام Safari لهذه الصفحة يمنح تحكمًا أكثر سلاسة ومظهرًا أغنى وألوانًا أوضح لبحار ويخوت VelaMarine.",
      note: "بعد فتح الموقع في Safari سيعمل بشكل طبيعي وسيبقى هذا التنبيه مخفيًا.",
      btn: "افتح باستخدام Safari"
    },
    hi: {
      title: "Safari में खोलें",
      body: "इस पृष्ठ को Safari में खोलने से नियंत्रण आसान रहता है और VelaMarine के समुद्र व यॉट के रंग अधिक जीवंत दिखते हैं।",
      note: "Safari में खोलने के बाद साइट सामान्य रूप से चलेगी और यह सूचना छिपी रहेगी।",
      btn: "Safari से खोलें"
    },
    tr: {
      title: "Safari’de aç",
      body: "Bu sayfayı Safari’de açmak daha akıcı kontrol ve VelaMarine denizleri ile yatları için daha zengin, renkli bir görünüm sağlar.",
      note: "Safari’de açıldıktan sonra site normal çalışır ve bu uyarı gizli kalır.",
      btn: "Safari ile aç"
    },
    nl: {
      title: "Openen in Safari",
      body: "Deze pagina in Safari openen geeft soepelere bediening en een rijker, kleurrijker beeld van VelaMarine’s zeeën en jachten.",
      note: "Eenmaal in Safari werkt de site normaal en blijft dit bericht verborgen.",
      btn: "Openen met Safari"
    },
    pl: {
      title: "Otwórz w Safari",
      body: "Otwarcie tej strony w Safari daje płynniejszą obsługę i bogatszy, bardziej kolorowy wygląd mórz i jachtów VelaMarine.",
      note: "Po otwarciu w Safari witryna działa normalnie, a ten komunikat pozostaje ukryty.",
      btn: "Otwórz w Safari"
    },
    sv: {
      title: "Öppna i Safari",
      body: "Att öppna sidan i Safari ger smidigare kontroll och ett rikare, mer färgstarkt utseende för VelaMarines hav och yachter.",
      note: "När sidan öppnats i Safari fungerar den normalt och detta meddelande förblir dolt.",
      btn: "Öppna med Safari"
    },
    da: {
      title: "Åbn i Safari",
      body: "At åbne siden i Safari giver mere flydende betjening og et rigere, mere farverigt udtryk for VelaMarines have og yachter.",
      note: "Når den er åbnet i Safari, kører siden normalt, og denne besked forbliver skjult.",
      btn: "Åbn med Safari"
    },
    no: {
      title: "Åpne i Safari",
      body: "Å åpne siden i Safari gir jevnere kontroll og et rikere, mer fargerikt uttrykk for VelaMarines hav og yachter.",
      note: "Når den er åpnet i Safari, fungerer nettstedet normalt, og dette varselet forblir skjult.",
      btn: "Åpne med Safari"
    },
    fi: {
      title: "Avaa Safarissa",
      body: "Sivun avaaminen Safarissa tekee käytöstä sujuvampaa ja näyttää VelaMarinen meret ja jahdit rikkaammin ja värikkäämmin.",
      note: "Safarissa avattuna sivusto toimii normaalisti ja tämä ilmoitus pysyy piilossa.",
      btn: "Avaa Safarilla"
    },
    el: {
      title: "Άνοιγμα στο Safari",
      body: "Το άνοιγμα αυτής της σελίδας στο Safari δίνει πιο ομαλό χειρισμό και πλουσιότερη, πιο χρωματιστή εμφάνιση στις θάλασσες και τα γιοτ της VelaMarine.",
      note: "Μόλις ανοίξει στο Safari, ο ιστότοπος λειτουργεί κανονικά και αυτή η ειδοποίηση παραμένει κρυφή.",
      btn: "Άνοιγμα με Safari"
    },
    cs: {
      title: "Otevřít v Safari",
      body: "Otevření této stránky v Safari nabízí plynulejší ovládání a bohatší, barevnější vzhled moří a jachet VelaMarine.",
      note: "Po otevření v Safari web funguje normálně a toto upozornění zůstane skryté.",
      btn: "Otevřít v Safari"
    },
    hu: {
      title: "Megnyitás Safariban",
      body: "A Safari használata simább kezelést és gazdagabb, színesebb megjelenést ad a VelaMarine tengereinek és jachtjainak.",
      note: "Safariiban megnyitva az oldal normálisan fut, és ez az üzenet rejtve marad.",
      btn: "Megnyitás Safarival"
    },
    ro: {
      title: "Deschide în Safari",
      body: "Deschiderea acestei pagini în Safari oferă un control mai fluid și un aspect mai bogat, mai colorat al mărilor și iahturilor VelaMarine.",
      note: "Odată deschisă în Safari, site-ul rulează normal, iar acest mesaj rămâne ascuns.",
      btn: "Deschide cu Safari"
    },
    th: {
      title: "เปิดใน Safari",
      body: "เปิดหน้านี้ใน Safari จะควบคุมลื่นขึ้น และเห็นสีทะเลกับเรือยอชต์ของ VelaMarine ได้สดใสกว่า",
      note: "เมื่อเปิดใน Safari แล้ว เว็บไซต์จะทำงานปกติ และข้อความนี้จะถูกซ่อนไว้",
      btn: "เปิดด้วย Safari"
    },
    vi: {
      title: "Mở trong Safari",
      body: "Mở trang này bằng Safari giúp thao tác mượt hơn và màu biển cùng du thuyền VelaMarine sống động hơn.",
      note: "Sau khi mở trong Safari, trang chạy bình thường và thông báo này sẽ được ẩn.",
      btn: "Mở bằng Safari"
    },
    he: {
      title: "לפתוח ב‑Safari",
      body: "פתיחת העמוד ב‑Safari מאפשרת שליטה חלקה יותר ומראה עשיר וצבעוני יותר של הימים והיאכטות של VelaMarine.",
      note: "לאחר פתיחה ב‑Safari האתר יעבוד כרגיל וההודעה הזו תישאר מוסתרת.",
      btn: "לפתוח עם Safari"
    },
    uk: {
      title: "Відкрити в Safari",
      body: "Відкриття цієї сторінки в Safari дає плавніше керування та багатший, барвистіший вигляд морів і яхт VelaMarine.",
      note: "Після відкриття в Safari сайт працює нормально, і це повідомлення залишається прихованим.",
      btn: "Відкрити в Safari"
    },
    fa: {
      title: "باز کردن در Safari",
      body: "باز کردن این صفحه در Safari کنترل روان‌تری می‌دهد و رنگ دریا و قایق‌های بادبانی VelaMarine غنی‌تر دیده می‌شود.",
      note: "پس از باز شدن در Safari سایت عادی کار می‌کند و این پیام پنهان می‌ماند.",
      btn: "باز کردن با Safari"
    },
    bn: {
      title: "Safari-তে খুলুন",
      body: "এই পৃষ্ঠা Safari-তে খুললে নিয়ন্ত্রণ আরও মসৃণ হয় এবং VelaMarine-এর সমুদ্র ও ইয়টের রঙ আরও প্রাণবন্ত দেখায়।",
      note: "Safari-তে খোলার পর সাইট স্বাভাবিকভাবে চলবে এবং এই বিজ্ঞপ্তি লুকানো থাকবে।",
      btn: "Safari দিয়ে খুলুন"
    },
    ur: {
      title: "Safari میں کھولیں",
      body: "اس صفحے کو Safari میں کھولنے سے کنٹرول ہموار ہوتا ہے اور VelaMarine کے سمندر و یachts کے رنگ زیادہ زندہ نظر آتے ہیں۔",
      note: "Safari میں کھولنے کے بعد سائٹ عام طور پر چلے گی اور یہ پیغام چھپا رہے گا۔",
      btn: "Safari سے کھولیں"
    },
    tl: {
      title: "Buksan sa Safari",
      body: "Ang pagbukas ng page na ito sa Safari ay mas madaling kontrolin at mas makulay ang itsura ng dagat at yacht ng VelaMarine.",
      note: "Kapag nabuksan sa Safari, normal na tatakbo ang site at mananatiling nakatago ang paalalang ito.",
      btn: "Buksan gamit ang Safari"
    },
    hr: {
      title: "Otvori u Safariju",
      body: "Otvaranje ove stranice u Safariju daje fluidnije upravljanje i bogatiji, šareniji izgled mora i jahti VelaMarine.",
      note: "Nakon otvaranja u Safariju stranica radi normalno, a ova obavijest ostaje skrivena.",
      btn: "Otvori sa Safarijem"
    },
    bg: {
      title: "Отвори в Safari",
      body: "Отварянето на тази страница в Safari дава по-плавно управление и по-богат, по-цветен вид на моретата и яхтите на VelaMarine.",
      note: "След отваряне в Safari сайтът работи нормално и това съобщение остава скрито.",
      btn: "Отвори със Safari"
    }
  };

  const COUNTRY = {};
  function rebuildCountryMap() {
    Object.keys(COUNTRY).forEach((k) => { delete COUNTRY[k]; });
    (window.LANGS || []).forEach((lang) => {
      (lang.countries || []).forEach((code) => { COUNTRY[code] = lang.id; });
    });
  }

  function storageGet(store, key) {
    try { return store.getItem(key); } catch (e) { return null; }
  }
  function storageSet(store, key, value) {
    try { store.setItem(key, value); return true; } catch (e) { return false; }
  }

  function isInAppBrowser() {
    const ua = navigator.userAgent || "";
    return /MicroMessenger|WeChat|Line\/|FBAN|FBAV|Instagram|Twitter|TikTok|BytedanceWebview|QQ\/|Snapchat|LinkedInApp|GSA\//i.test(ua);
  }

  function isSafariBrowser() {
    const ua = navigator.userAgent || "";
    if (isInAppBrowser()) return false;
    // Real Safari (iOS / macOS): has Safari, not Chrome/Edge/Firefox/Opera wrappers.
    const safari = /Safari/i.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|Edg|EdgiOS|OPR|Opera|SamsungBrowser|Android/i.test(ua);
    return safari;
  }

  function markSafariOk() {
    storageSet(localStorage, FLAG, "1");
  }

  function resolveLang() {
    rebuildCountryMap();
    const pref = storageGet(localStorage, LANG_KEY) || storageGet(localStorage, LEGACY_LANG);
    if (pref && pref !== "auto" && (COPY[pref] || (window.I18N && window.I18N[pref]))) return pref;
    try {
      const raw = storageGet(sessionStorage, GEO_KEY) || storageGet(sessionStorage, LEGACY_GEO);
      if (raw) {
        const geo = JSON.parse(raw);
        if (geo && geo.code && COUNTRY[String(geo.code).toUpperCase()]) {
          return COUNTRY[String(geo.code).toUpperCase()];
        }
      }
    } catch (e) { /* ignore */ }
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      const TZ = {
        "Asia/Shanghai": "CN", "Asia/Chongqing": "CN", "Asia/Hong_Kong": "HK", "Asia/Taipei": "TW",
        "Asia/Tokyo": "JP", "Asia/Seoul": "KR", "Asia/Kuala_Lumpur": "MY", "Asia/Singapore": "SG",
        "Asia/Jakarta": "ID", "Asia/Bangkok": "TH", "Europe/London": "GB", "America/New_York": "US"
      };
      const code = TZ[tz];
      if (code && COUNTRY[code]) return COUNTRY[code];
    } catch (e) { /* ignore */ }
    return "en";
  }

  function text(lang) {
    return Object.assign({}, COPY.en, COPY[lang] || {});
  }

  function absoluteUrl() {
    // Keep current scheme (http or https) and full path/hash/query.
    return String(location.href || "");
  }

  function safariSchemeUrl() {
    const href = absoluteUrl();
    const m = /^(https?):\/\//i.exec(href);
    const scheme = (m && m[1] ? m[1] : "https").toLowerCase();
    const rest = href.replace(/^(https?):\/\//i, "");
    return {
      primary: "x-safari-" + scheme + "://" + rest,
      secondary: "safari-" + scheme + "://" + rest,
      apple: scheme + "://" + rest
    };
  }

  function openSafari() {
    const urls = safariSchemeUrl();
    // iOS / some WebViews: hand off to Safari while preserving http or https.
    try { window.location.href = urls.primary; } catch (e) { /* ignore */ }
    setTimeout(function () {
      try { window.location.href = urls.secondary; } catch (e) { /* ignore */ }
    }, 250);
    setTimeout(function () {
      // Fallback: copy link so user can paste into Safari (desktop Windows / blocked schemes).
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(urls.apple);
        }
      } catch (e) { /* ignore */ }
    }, 600);
  }

  function ensureCss() {
    if (document.getElementById("safari-gate-css")) return;
    const link = document.createElement("link");
    link.id = "safari-gate-css";
    link.rel = "stylesheet";
    link.href = "css/safari-gate.css?v=67";
    document.head.appendChild(link);
  }

  function setupGateVideo(root) {
    const video = root.querySelector("#safariGateVideo");
    if (!video) return;
    const markReady = function () { video.classList.add("is-ready"); };
    video.addEventListener("playing", markReady, { once: true });
    video.addEventListener("loadeddata", markReady, { once: true });
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.loop = true;
    const tryPlay = function () {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    };
    tryPlay();
    document.addEventListener("pointerdown", tryPlay, { once: true });
    document.addEventListener("touchstart", tryPlay, { once: true, passive: true });
  }

  function assetUrl(path) {
    const base = window.__VELA_ASSET_BASE__ || (
      location.protocol === "file:" ? "https://anniewandi26-dev.github.io/solenne-yacht/" : ""
    );
    const clean = String(path || "").replace(/^\.\//, "");
    if (/^https?:\/\//i.test(clean)) return clean;
    return base + clean;
  }

  function showModal(lang) {
    if (document.getElementById("safariGate")) return;
    ensureCss();
    const t = text(lang);
    const rtl = /^(ar|he|fa|ur)$/.test(lang);
    const poster = window.__VELA_POSTER_DATA__ || assetUrl("images/ad/solenne-ad-poster.jpg");
    const yachtMp4 = assetUrl("images/ad/safari-gate-yacht.mp4");
    const seaMp4 = assetUrl("images/ad/solenne-ad-sea.mp4");
    const root = document.createElement("div");
    root.id = "safariGate";
    root.className = "safari-gate";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-label", t.title);
    if (rtl) root.setAttribute("dir", "rtl");
    root.innerHTML =
      '<div class="safari-gate-shell">' +
        '<div class="safari-gate-media" aria-hidden="true">' +
          '<img class="safari-gate-still" src="' + poster + '" alt="">' +
          '<video id="safariGateVideo" poster="' + poster + '" muted loop playsinline webkit-playsinline preload="auto">' +
            '<source src="' + yachtMp4 + '" type="video/mp4">' +
            '<source src="' + seaMp4 + '" type="video/mp4">' +
          "</video>" +
          '<div class="safari-gate-haze"></div>' +
        "</div>" +
        '<header class="safari-gate-hero">' +
          '<p class="safari-gate-mark" aria-hidden="true"></p>' +
          '<p class="safari-gate-brand">VelaMarine</p>' +
          '<p class="safari-gate-kicker" id="safariGateKicker">' + escapeHtml(t.kicker) + "</p>" +
          '<p class="safari-gate-tagline" id="safariGateTagline">' + escapeHtml(t.tagline) + "</p>" +
        "</header>" +
        '<div class="safari-gate-card">' +
          '<button type="button" class="safari-gate-btn" id="safariGateBtn" aria-label="' + escapeHtml(t.title) + '">' + escapeHtml(t.btn) + "</button>" +
        "</div>" +
      "</div>";
    document.body.appendChild(root);
    document.documentElement.classList.add("safari-gate-lock");
    document.body.classList.add("safari-gate-lock");
    setupGateVideo(root);

    // Non-dismissible: block backdrop interaction and Escape.
    root.addEventListener("click", function (e) {
      e.stopPropagation();
    });
    document.addEventListener("keydown", trapEscape, true);
    const btn = document.getElementById("safariGateBtn");
    if (btn) btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      openSafari();
    });
  }

  function trapEscape(e) {
    if (e.key === "Escape" || e.keyCode === 27) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function refreshLangIfVisible() {
    const gate = document.getElementById("safariGate");
    if (!gate) return;
    const lang = resolveLang();
    const t = text(lang);
    const kicker = gate.querySelector("#safariGateKicker");
    const tagline = gate.querySelector("#safariGateTagline");
    const btn = gate.querySelector("#safariGateBtn");
    if (kicker) kicker.textContent = t.kicker;
    if (tagline) tagline.textContent = t.tagline;
    if (btn) {
      btn.textContent = t.btn;
      btn.setAttribute("aria-label", t.title);
    }
    if (/^(ar|he|fa|ur)$/.test(lang)) gate.setAttribute("dir", "rtl");
    else gate.removeAttribute("dir");
  }

  function run() {
    if (isSafariBrowser()) {
      markSafariOk();
      return;
    }
    // Always show for non-Safari (phone in-app, Chrome, desktop, etc.).
    showModal(resolveLang());
    // If splash/app later resolves IP language, refresh copy.
    setTimeout(refreshLangIfVisible, 800);
    setTimeout(refreshLangIfVisible, 2200);
    setTimeout(refreshLangIfVisible, 4500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }

  // Expose refresh for after geo/i18n settles.
  window.__velaRefreshSafariGate = refreshLangIfVisible;
})();
