(function () {
  const KEYS = [
    "again", "all", "any_guests", "any_yacht", "ask_yacht", "auto_short", "back",
    "book_sub", "book_title", "cabins_unit", "close", "crew_unit", "cta_book", "cta_fleet",
    "dest1_d", "dest1_n", "dest2_d", "dest2_n", "dest3_d", "dest3_n", "dest4_d", "dest4_n", "dest5_d", "dest5_n",
    "err_dates", "err_email", "err_required",
    "field_coast", "field_guests",
    "fleet_sub", "fleet_title", "footer", "from",
    "g1", "g2", "g3", "g4", "g5", "g6",
    "gallery_sub", "gallery_title", "guests_unit",
    "hero_kicker", "hero_sub", "hero_title",
    "label_email", "label_end", "label_guests", "label_name", "label_note", "label_phone", "label_start", "label_yacht",
    "lang_auto", "lang_fail", "lang_ip", "lang_manual", "lang_search", "lang_title",
    "length", "manual_short", "missing",
    "nav_book", "nav_fleet", "nav_gallery", "nav_home", "nav_places",
    "no_results", "per_week", "ph_note", "photo_by", "places_sub", "places_title",
    "region_indian", "region_med", "region_sea",
    "search", "see_all", "send", "sent_body", "sent_title", "specs",
    "stat_coasts", "stat_crew", "stat_yachts",
    "tagline", "view", "waters",
    "why1_d", "why1_t", "why2_d", "why2_t", "why3_d", "why3_t", "why_title",
    "y1", "y2", "y3"
  ];

  const raw = window.__L || {};
  window.I18N = {};
  Object.keys(raw).forEach((lang) => {
    const lines = raw[lang];
    const obj = {};
    KEYS.forEach((key, i) => { obj[key] = lines[i] || ""; });
    window.I18N[lang] = obj;
    if (!lines || lines.length !== KEYS.length) console.error("i18n length", lang, lines && lines.length, KEYS.length);
  });
  const extra = window.__EXTRA || {};
  Object.keys(extra).forEach((lang) => {
    if (!window.I18N[lang]) window.I18N[lang] = {};
    Object.assign(window.I18N[lang], extra[lang]);
  });
  const en = window.I18N.en || {};
  Object.keys(window.I18N).forEach((lang) => {
    KEYS.forEach((key) => {
      if (!window.I18N[lang][key]) window.I18N[lang][key] = en[key] || key;
    });
    Object.keys(en).forEach((key) => {
      if (!window.I18N[lang][key]) window.I18N[lang][key] = en[key];
    });
  });

  window.LANGS = [
    { id: "en", native: "English", short: "EN", countries: ["US", "GB", "AU", "NZ", "IE", "CA", "ZA", "NG", "KE", "GH", "SG", "JM", "TT", "MT", "BZ", "BW", "NA", "UG", "TZ", "ZW", "ZM", "LR", "SL", "GM", "MU", "SC", "BB", "BS", "GY", "FJ", "PG"] },
    { id: "zh", native: "简体中文", short: "简中", countries: ["CN"] },
    { id: "zh-TW", native: "繁體中文", short: "繁中", countries: ["TW", "HK", "MO"] },
    { id: "ja", native: "日本語", short: "日本語", countries: ["JP"] },
    { id: "ko", native: "한국어", short: "한국어", countries: ["KR", "KP"] },
    { id: "es", native: "Español", short: "ES", countries: ["ES", "MX", "AR", "CO", "CL", "PE", "VE", "EC", "GT", "CU", "BO", "DO", "HN", "PY", "SV", "NI", "CR", "PA", "UY", "PR", "GQ"] },
    { id: "fr", native: "Français", short: "FR", countries: ["FR", "MC", "LU", "SN", "CI", "CM", "CD", "ML", "BF", "NE", "TG", "BJ", "GA", "CG", "MG", "HT"] },
    { id: "de", native: "Deutsch", short: "DE", countries: ["DE", "AT", "CH", "LI"] },
    { id: "it", native: "Italiano", short: "IT", countries: ["IT", "SM", "VA"] },
    { id: "pt", native: "Português", short: "PT", countries: ["PT", "BR", "AO", "MZ", "CV", "GW", "ST", "TL"] },
    { id: "ru", native: "Русский", short: "RU", countries: ["RU", "BY", "KZ", "KG"] },
    { id: "ar", native: "العربية", short: "عرب", countries: ["SA", "AE", "EG", "QA", "KW", "BH", "OM", "JO", "LB", "IQ", "SY", "YE", "LY", "SD", "MA", "DZ", "TN", "PS", "MR"] },
    { id: "hi", native: "हिन्दी", short: "हिं", countries: ["IN"] },
    { id: "tr", native: "Türkçe", short: "TR", countries: ["TR"] },
    { id: "nl", native: "Nederlands", short: "NL", countries: ["NL", "BE", "SR", "AW", "CW"] },
    { id: "pl", native: "Polski", short: "PL", countries: ["PL"] },
    { id: "sv", native: "Svenska", short: "SV", countries: ["SE"] },
    { id: "da", native: "Dansk", short: "DA", countries: ["DK", "GL"] },
    { id: "no", native: "Norsk", short: "NO", countries: ["NO"] },
    { id: "fi", native: "Suomi", short: "FI", countries: ["FI"] },
    { id: "el", native: "Ελληνικά", short: "ΕΛ", countries: ["GR", "CY"] },
    { id: "cs", native: "Čeština", short: "CS", countries: ["CZ"] },
    { id: "hu", native: "Magyar", short: "HU", countries: ["HU"] },
    { id: "ro", native: "Română", short: "RO", countries: ["RO", "MD"] },
    { id: "th", native: "ไทย", short: "ไทย", countries: ["TH"] },
    { id: "vi", native: "Tiếng Việt", short: "VI", countries: ["VN"] },
    { id: "id", native: "Bahasa Indonesia", short: "ID", countries: ["ID"] },
    { id: "ms", native: "Bahasa Melayu", short: "Melayu", countries: ["MY", "BN"] },
    { id: "he", native: "עברית", short: "עב", countries: ["IL"] },
    { id: "uk", native: "Українська", short: "УК", countries: ["UA"] },
    { id: "fa", native: "فارسی", short: "فا", countries: ["IR", "AF"] },
    { id: "bn", native: "বাংলা", short: "বাং", countries: ["BD"] },
    { id: "ur", native: "اردو", short: "اردو", countries: ["PK"] },
    { id: "tl", native: "Filipino", short: "FIL", countries: ["PH"] },
    { id: "hr", native: "Hrvatski", short: "HR", countries: ["HR", "BA", "ME"] },
    { id: "bg", native: "Български", short: "БГ", countries: ["BG"] }
  ];
})();
