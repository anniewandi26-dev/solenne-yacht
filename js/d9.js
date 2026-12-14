(function () {
  // Onboard trip samples for the 10 live coasts. Merges into __EXTRA before i18n.js.
  const labels = {
    en: {
      trip_title: "How a week on the water can go",
      trip_sub: "Sample onboard plans—short hops, swim stops, and a few hours ashore. Your captain tunes the pace to weather and the group.",
      trip_3d: "3 days",
      trip_5d: "5 days",
      trip_7d: "7 days",
      trip_highlights: "Worth building the week around",
      trip_teaser: "Sample weeks",
      places_trip_hint: "Each coast includes 3, 5 and 7-day onboard plans."
    },
    zh: {
      trip_title: "一周在船上可以怎么过",
      trip_sub: "船上样板行程——短途跳岛、游泳停靠，以及少量岸上时间。船长会按天气和同行人调整节奏。",
      trip_3d: "3 日",
      trip_5d: "5 日",
      trip_7d: "7 日",
      trip_highlights: "值得围绕安排的点",
      trip_teaser: "样板航周",
      places_trip_hint: "每个海岸都附有 3 / 5 / 7 日船上行程。"
    },
    "zh-TW": {
      trip_title: "一週在船上可以怎麼過",
      trip_sub: "船上樣板行程——短途跳島、游泳停靠，以及少量岸上時間。船長會按天氣和同行人調整節奏。",
      trip_3d: "3 日",
      trip_5d: "5 日",
      trip_7d: "7 日",
      trip_highlights: "值得圍繞安排的點",
      trip_teaser: "樣板航週",
      places_trip_hint: "每個海岸都附有 3 / 5 / 7 日船上行程。"
    },
    ms: {
      trip_title: "Bagaimana seminggu di laut boleh berjalan",
      trip_sub: "Contoh pelan di atas yat—hop singkat, hentian renang, dan sedikit masa di darat. Kapten menyesuaikan rentak mengikut cuaca dan kumpulan.",
      trip_3d: "3 hari",
      trip_5d: "5 hari",
      trip_7d: "7 hari",
      trip_highlights: "Berbaloi dijadikan tumpuan minggu",
      trip_teaser: "Contoh minggu",
      places_trip_hint: "Setiap pantai ada pelan 3, 5 dan 7 hari di atas yat."
    }
  };

  const en = {
    dest6_trip3: "Day 1 — Board near Sorrento or Capri, settle in, then a late swim off the south cliffs.\nDay 2 — Tender into Positano for a shore walk and lunch; afternoon anchorage under Li Galli.\nDay 3 — Amalfi harbour approach for coffee ashore, then a final coastal run before disembark.",
    dest6_trip5: "Add a Capri morning (Blue Grotto window permitting) and a quieter overnight toward the Sorrento peninsula. Keep one flexible weather day for the open stretch between towns.",
    dest6_trip7: "Spread Positano, Amalfi and Capri across separate days, leave one full swim-and-lunch day with no harbour rush, and keep a buffer night for swell or berth changes. Evenings alternate tender-ashore dinners with quiet nights on the hook.",
    dest6_highlights: "Positano shore walk at golden hour|Capri tender day with a cliff swim|Li Galli anchorage for a calm lunch|Amalfi harbour coffee without overnight quay pressure",

    dest7_trip3: "Day 1 — Embark Antibes or Cannes; short shake-down sail and a bay swim.\nDay 2 — Îles de Lérins for lunch at anchor; evening marina or roadstead near Antibes.\nDay 3 — Cap Ferrat / Nice coastline run, then return for disembark.",
    dest7_trip5: "Mix one Monaco or Nice waterfront evening with two quieter cove nights. Keep legs short so guests can enjoy marina polish without daily packing stress.",
    dest7_trip7: "Classic Côte d’Azur line: Antibes base, Lérins, Théoule or Cap Ferrat coves, one dressy port night, and two flexible days for breeze and harbour space. Ideal for guests who want scenery and service in equal measure.",
    dest7_highlights: "Îles de Lérins lunch stop|Antibes marina night|Cap Ferrat coastline run|One quieter Théoule-side cove for swimming",

    dest16_trip3: "Day 1 — Board Mykonos, clear the busy harbour feel with a south-coast swim.\nDay 2 — Early start to Delos / Rhenia for a cultural tender, afternoon lee anchorage.\nDay 3 — Ornos or a neighbouring bay, then return before the Meltemi builds.",
    dest16_trip5: "Add a hop toward Paros or Syros for a calmer overnight if the wind is up. Keep Mykonos town as a night-out option, not every evening.",
    dest16_trip7: "Balance two lively Mykonos nights with island lee days and one full spa-at-anchor day. Plan early moves in Meltemi season; reward the group with long swims once the yacht is set.",
    dest16_highlights: "Delos day visit by tender|South-coast swim bay out of the town rush|One Meltemi-smart early hop|Optional Paros/Syros shelter night",

    dest8_trip3: "Day 1 — Meet the yacht near Dubrovnik; sunset walls from the water.\nDay 2 — Lokrum swim and Elafiti lunch anchorage; tender walk on Lopud or Koločep.\nDay 3 — Morning town time ashore, afternoon easy return.",
    dest8_trip5: "Push farther into the Elafiti chain for two quieter nights, then one Dubrovnik waterfront evening. Keep harbour logistics outside the old port when possible.",
    dest8_trip7: "City postcard day, three island nights, one weather buffer, and a final easy swim before flights. Adriatic rhythm: short legs, clear water, stone harbours.",
    dest8_highlights: "City walls from deck at dusk|Lokrum swim stop|Lopud or Koločep shore stroll|Quiet Elafiti overnight away from the old town",

    dest9_trip3: "Day 1 — Board near Hvar Town; Pakleni cove swim before dinner.\nDay 2 — Island hop to a Vis or Brač lunch stop; return to a quieter Hvar bay.\nDay 3 — Stari Grad or Pakleni morning, then disembark.",
    dest9_trip5: "Add Korčula or a full Vis day if the group wants more sailing. Keep Hvar Town for one social night only.",
    dest9_trip7: "Lavender hills, Pakleni coves, one glamorous harbour evening, and three low-key swim days. Mornings for moving; afternoons for water.",
    dest9_highlights: "Pakleni island cove|Hvar Town evening ashore|Vis or Brač lunch hop|South-shore quiet night on the hook",

    dest18_trip3: "Day 1 — Embark an east-coast Phuket marina; shake-down into a nearby bay.\nDay 2 — Koh Racha or Doc Mai snorkel day; marina night.\nDay 3 — Phang Nga karst morning if calm, then return.",
    dest18_trip5: "Two island snorkel days, one Phang Nga lagoon day, and a flexible weather spare. West-coast beaches work best as day visits from a stable east-coast base.",
    dest18_trip7: "Classic Andaman mix: marina comfort, limestone lagoons, reef snorkels, and one lazy beach-club day. Best in the November–April dry window.",
    dest18_highlights: "Phang Nga karst morning|Koh Racha snorkel|East-coast marina logistics|One unhurried beach afternoon",

    dest10_trip3: "Day 1 — Labuan Bajo embark; short run to a park-edge anchorage.\nDay 2 — Komodo / Rinca viewing window with crew-managed tender rules; Pink Beach swim if settled.\nDay 3 — Reef stop and return to Labuan Bajo.",
    dest10_trip5: "More time for currents and dive/snorkel sites inside the park. One buffer day is wise—this coast rewards patience more than rigid schedules.",
    dest10_trip7: "Wilder Indonesia week: dragons, reef passes, strong channels, and nights in approved bays. Less marina polish, more expedition feel.",
    dest10_highlights: "Komodo or Rinca landing window|Pink Beach swim in settled weather|Current-aware channel hop|Labuan Bajo start/finish logistics",

    dest4_trip3: "Day 1 — Meet near Malé; clear the reef into a lagoon berth or anchorage.\nDay 2 — Motu picnic, long swim, sunset on deck.\nDay 3 — Second reef-edge snorkel, then tender back for flights.",
    dest4_trip5: "Two atoll neighbourhoods if passages allow; otherwise deepen the same lagoon with different motu days. Reef passes always on daylight and tide.",
    dest4_trip7: "Slow Maldives rhythm: swim, spa-on-deck, one resort dinner ashore if arranged, and generous weather margins between atolls.",
    dest4_highlights: "Lagoon sand anchorage|Motu picnic day|Daylight reef pass|Resort tender evening (optional)",

    dest12_trip3: "Day 1 — Tortola embark; Norman Island Bight for a first night.\nDay 2 — The Indians snorkel, then Jost Van Dyke afternoon.\nDay 3 — Virgin Gorda baths / North Sound, return toward Tortola.",
    dest12_trip5: "Add Cooper or Peter Island lunch stops and a second North Sound night. Classic BVI: line-of-sight sails and mooring evenings.",
    dest12_trip7: "The friendly trade-wind circuit—Norman, Jost, Virgin Gorda, and spare days for breeze or beach clubs. Ideal first charter week.",
    dest12_highlights: "Norman Island Bight|Jost Van Dyke beach afternoon|Virgin Gorda Baths tender|Easy trade-wind day sail",

    dest15_trip3: "Day 1 — Enter the lagoon, settle the yacht, Motu swim before sunset.\nDay 2 — Full lagoon day: snorkel, beach picnic, quiet night on the hook.\nDay 3 — East or south lagoon corner, then return toward Vaitape for disembark.",
    dest15_trip5: "More Motu variety and one spa-heavy day with almost no relocation. Reef entry/exit remains the serious navigation moment of the week.",
    dest15_trip7: "Postcard Pacific week inside the barrier reef—electric shallows, mountain backdrop, and short lagoon hops. Keep one weather spare for pass timing.",
    dest15_highlights: "Barrier-reef lagoon swim|Motu picnic|Quiet south/east lagoon night|Careful reef-pass timing"
  };

  const zh = {
    dest6_trip3: "第 1 天 — 在索伦托或卡普里附近上船，安顿后于南岸悬崖边傍晚下水。\n第 2 天 — 小艇上岸波西塔诺散步午餐，下午在 Li Galli 一带抛锚。\n第 3 天 — 靠近阿马尔菲喝杯咖啡，再沿海岸返航下船。",
    dest6_trip5: "加半天卡普里（天气允许可看蓝洞），并在索伦托半岛一侧安排更安静的过夜。城镇之间留一天机动，以应对涌浪。",
    dest6_trip7: "波西塔诺、阿马尔菲、卡普里分开安排；留一整天只游泳午餐、不赶港。夜间交替「上岸用餐」与「安静锚泊」。",
    dest6_highlights: "金色时光的波西塔诺岸上漫步|卡普里小艇日 + 悬崖边游泳|Li Galli 午餐锚地|阿马尔菲港口咖啡（不必强求过夜泊位）",

    dest7_trip3: "第 1 天 — 昂蒂布或戛纳上船，短途试航后海湾游泳。\n第 2 天 — 莱兰群岛锚泊午餐，晚上回昂蒂布码头或外锚。\n第 3 天 — 沿费拉角 / 尼斯岸线巡航后返航下船。",
    dest7_trip5: "穿插一个摩纳哥或尼斯水岸夜晚，配两个更安静的湾过夜。航程保持短，兼顾码头气质与轻松节奏。",
    dest7_trip7: "经典蔚蓝海岸：昂蒂布为基地，莱兰、泰乌勒或费拉角湾、一个正装港口夜，再留两天机动。适合既要风景也要服务的客人。",
    dest7_highlights: "莱兰群岛午餐停靠|昂蒂布码头过夜|费拉角岸线巡航|泰乌勒一侧更安静的游泳湾",

    dest16_trip3: "第 1 天 — 米科诺斯上船，南岸游泳远离港口喧闹。\n第 2 天 — 早起小艇去提洛岛 / 里尼亚，下午找背风锚地。\n第 3 天 — Ornos 或邻近湾，Meltemi 增强前返回。",
    dest16_trip5: "风大时可跳到帕罗斯或锡罗斯过夜。米科诺斯镇上只安排一个外出夜，不必每晚都去。",
    dest16_trip7: "两个热闹夜 + 多个背风岛日 + 一天完全躺平游泳。Meltemi 季尽量早起航行，抛好锚再慢慢玩水。",
    dest16_highlights: "提洛岛日访|远离镇上的南岸游泳湾|顺应 Meltemi 的早班跳岛|可选帕罗斯 / 锡罗斯避风夜",

    dest8_trip3: "第 1 天 — 杜布罗夫尼克附近上船，从海上看城墙日落。\n第 2 天 — 洛克鲁姆游泳，埃拉菲蒂群岛午餐锚泊，洛普德或科洛切普上岸散步。\n第 3 天 — 上午上岸看老城，下午轻松返航。",
    dest8_trip5: "在埃拉菲蒂多留两个安静夜，再安排一个城墙水岸夜。物流尽量放在老港之外的码头。",
    dest8_trip7: "一天城市明信片、三个岛夜、一天天气缓冲，起飞前再游一次。亚得里亚节奏：短途、清水、石头港。",
    dest8_highlights: "黄昏从甲板看城墙|洛克鲁姆游泳|洛普德 / 科洛切普岸上散步|远离老城的安静岛夜",

    dest9_trip3: "第 1 天 — 赫瓦尔镇上船，Pakleni 湾先游再晚餐。\n第 2 天 — 跳岛到维斯或布拉奇午餐，夜晚回更安静的赫瓦尔湾。\n第 3 天 — 斯塔里格勒或 Pakleni 早晨，然后下船。",
    dest9_trip5: "想多航行可加科尔丘拉或完整维斯日。赫瓦尔镇只留一个社交夜。",
    dest9_trip7: "薰衣草山丘、Pakleni 湾、一个华丽港口夜，再加三个轻松游泳日。早上移动，下午泡水。",
    dest9_highlights: "Pakleni 岛湾|赫瓦尔镇上岸夜|维斯或布拉奇午餐跳岛|南岸安静过夜锚地",

    dest18_trip3: "第 1 天 — 普吉东岸码头上船，就近海湾适应。\n第 2 天 — 拉查岛或 Doc Mai 浮潜，码头过夜。\n第 3 天 — 天气平静则早上去攀牙湾喀斯特，再返回。",
    dest18_trip5: "两天跳岛浮潜、一天攀牙湾、一天机动。西岸沙滩更适合从东岸基地做日归。",
    dest18_trip7: "安达曼经典组合：码头便利 + 石灰岩潟湖 + 礁石浮潜 + 一天懒沙滩。11–4 月旱季最佳。",
    dest18_highlights: "攀牙湾喀斯特清晨|拉查岛浮潜|东岸码头补给|一个不赶行程的沙滩下午",

    dest10_trip3: "第 1 天 — 拉布安巴乔上船，短途到公园边缘锚地。\n第 2 天 — 科莫多 / 林察登岛窗口（听从船员与园区规则），天气好可游粉红沙滩。\n第 3 天 — 礁区停留后返回拉布安巴乔。",
    dest10_trip5: "多留时间给洋流与浮潜点。建议留一天缓冲——这里更适合弹性，而不是死板时刻表。",
    dest10_trip7: "更野的印尼一周：科莫多龙、过礁、强水道、在批准湾过夜。码头光鲜少，探险感强。",
    dest10_highlights: "科莫多或林察登岛窗口|粉红沙滩（天气允许）|考虑洋流的水道跳岛|拉布安巴乔上下船",

    dest4_trip3: "第 1 天 — 马累附近会合，过礁进入潟湖泊位或锚地。\n第 2 天 — 莫图野餐、长游、甲板日落。\n第 3 天 — 再做一次礁缘浮潜，小艇接驳去机场。",
    dest4_trip5: "航程允许可换两个环礁邻里；否则在同一潟湖换不同莫图日。过礁一律白天 + 潮汐。",
    dest4_trip7: "慢节奏马尔代夫：游泳、甲板休息、可选一个度假村晚餐，环礁之间留足天气余量。",
    dest4_highlights: "潟湖沙地锚泊|莫图野餐日|白天过礁|可选度假村小艇晚餐",

    dest12_trip3: "第 1 天 — 托尔托拉上船，诺曼岛 Bight 过夜。\n第 2 天 — The Indians 浮潜，下午去乔斯特范戴克。\n第 3 天 — 维尔京戈尔达 Baths / North Sound，再返回托尔托拉方向。",
    dest12_trip5: "可加库珀或彼得岛午餐，North Sound 再留一夜。经典 BVI：目视航行 + 系泊浮筒夜。",
    dest12_trip7: "友好信风环线——诺曼、乔斯特、维尔京戈尔达，并留机动日。很适合第一次包船周。",
    dest12_highlights: "诺曼岛 Bight|乔斯特范戴克沙滩下午|维尔京戈尔达 Baths|轻松信风日航",

    dest15_trip3: "第 1 天 — 进入潟湖安顿，日落前莫图游泳。\n第 2 天 — 全日潟湖：浮潜、沙滩野餐、安静锚泊夜。\n第 3 天 — 东南潟湖角落停留，再返回瓦伊塔佩附近下船。",
    dest15_trip5: "换更多莫图，并安排几乎不挪船的放松日。进出礁门仍是本周最关键的导航时刻。",
    dest15_trip7: "堡礁内的明信片一周——电光浅水、火山背景、短途潟湖跳点。为过礁时机留一天机动。",
    dest15_highlights: "堡礁潟湖游泳|莫图野餐|东南潟湖安静夜|谨慎把握过礁时机"
  };

  const zhTW = {
    dest6_trip3: "第 1 天 — 在索倫托或卡普里附近上船，安頓後於南岸懸崖邊傍晚下水。\n第 2 天 — 小艇上岸波西塔諾散步午餐，下午在 Li Galli 一帶拋錨。\n第 3 天 — 靠近阿馬爾菲喝杯咖啡，再沿海岸返航下船。",
    dest6_trip5: "加半天卡普里（天氣允許可看藍洞），並在索倫托半島一側安排更安靜的過夜。城鎮之間留一天機動，以應對湧浪。",
    dest6_trip7: "波西塔諾、阿馬爾菲、卡普里分開安排；留一整天只游泳午餐、不趕港。夜間交替「上岸用餐」與「安靜錨泊」。",
    dest6_highlights: "金色時光的波西塔諾岸上漫步|卡普里小艇日 + 懸崖邊游泳|Li Galli 午餐錨地|阿馬爾菲港口咖啡（不必強求過夜泊位）",

    dest7_trip3: "第 1 天 — 昂蒂布或戛納上船，短途試航後海灣游泳。\n第 2 天 — 萊蘭群島錨泊午餐，晚上回昂蒂布碼頭或外錨。\n第 3 天 — 沿費拉角 / 尼斯岸線巡航後返航下船。",
    dest7_trip5: "穿插一個摩納哥或尼斯水岸夜晚，配兩個更安靜的灣過夜。航程保持短，兼顧碼頭氣質與輕鬆節奏。",
    dest7_trip7: "經典蔚藍海岸：昂蒂布為基地，萊蘭、泰烏勒或費拉角灣、一個正裝港口夜，再留兩天機動。適合既要風景也要服務的客人。",
    dest7_highlights: "萊蘭群島午餐停靠|昂蒂布碼頭過夜|費拉角岸線巡航|泰烏勒一側更安靜的游泳灣",

    dest16_trip3: "第 1 天 — 米科諾斯上船，南岸游泳遠離港口喧鬧。\n第 2 天 — 早起小艇去提洛島 / 里尼亞，下午找背風錨地。\n第 3 天 — Ornos 或鄰近灣，Meltemi 增強前返回。",
    dest16_trip5: "風大時可跳到帕羅斯或錫羅斯過夜。米科諾斯鎮上只安排一個外出夜，不必每晚都去。",
    dest16_trip7: "兩個熱鬧夜 + 多個背風島日 + 一天完全躺平游泳。Meltemi 季盡量早起航行，拋好錨再慢慢玩水。",
    dest16_highlights: "提洛島日訪|遠離鎮上的南岸游泳灣|順應 Meltemi 的早班跳島|可選帕羅斯 / 錫羅斯避風夜",

    dest8_trip3: "第 1 天 — 杜布羅夫尼克附近上船，從海上看城牆日落。\n第 2 天 — 洛克魯姆游泳，埃拉菲蒂群島午餐錨泊，洛普德或科洛切普上岸散步。\n第 3 天 — 上午上岸看老城，下午輕鬆返航。",
    dest8_trip5: "在埃拉菲蒂多留兩個安靜夜，再安排一個城牆水岸夜。物流盡量放在老港之外的碼頭。",
    dest8_trip7: "一天城市明信片、三個島夜、一天天氣緩衝，起飛前再遊一次。亞得里亞節奏：短途、清水、石頭港。",
    dest8_highlights: "黃昏從甲板看城牆|洛克魯姆游泳|洛普德 / 科洛切普岸上散步|遠離老城的安靜島夜",

    dest9_trip3: "第 1 天 — 赫瓦爾鎮上船，Pakleni 灣先游再晚餐。\n第 2 天 — 跳島到維斯或布拉奇午餐，夜晚回更安靜的赫瓦爾灣。\n第 3 天 — 斯塔里格勒或 Pakleni 早晨，然後下船。",
    dest9_trip5: "想多航行可加科爾丘拉或完整維斯日。赫瓦爾鎮只留一個社交夜。",
    dest9_trip7: "薰衣草山丘、Pakleni 灣、一個華麗港口夜，再加三個輕鬆游泳日。早上移動，下午泡水。",
    dest9_highlights: "Pakleni 島灣|赫瓦爾鎮上岸夜|維斯或布拉奇午餐跳島|南岸安靜過夜錨地",

    dest18_trip3: "第 1 天 — 普吉東岸碼頭上船，就近海灣適應。\n第 2 天 — 拉查島或 Doc Mai 浮潛，碼頭過夜。\n第 3 天 — 天氣平靜則早上去攀牙灣喀斯特，再返回。",
    dest18_trip5: "兩天跳島浮潛、一天攀牙灣、一天機動。西岸沙灘更適合從東岸基地做日歸。",
    dest18_trip7: "安達曼經典組合：碼頭便利 + 石灰岩潟湖 + 礁石浮潛 + 一天懶沙灘。11–4 月旱季最佳。",
    dest18_highlights: "攀牙灣喀斯特清晨|拉查島浮潛|東岸碼頭補給|一個不趕行程的沙灘下午",

    dest10_trip3: "第 1 天 — 拉布安巴喬上船，短途到公園邊緣錨地。\n第 2 天 — 科摩多 / 林察登島窗口（聽從船員與園區規則），天氣好可遊粉紅沙灘。\n第 3 天 — 礁區停留後返回拉布安巴喬。",
    dest10_trip5: "多留時間給洋流與浮潛點。建議留一天緩衝——這裡更適合彈性，而不是死板時刻表。",
    dest10_trip7: "更野的印尼一週：科摩多龍、過礁、強水道、在批准灣過夜。碼頭光鮮少，探險感強。",
    dest10_highlights: "科摩多或林察登島窗口|粉紅沙灘（天氣允許）|考慮洋流的水道跳島|拉布安巴喬上下船",

    dest4_trip3: "第 1 天 — 馬累附近會合，過礁進入潟湖泊位或錨地。\n第 2 天 — 莫圖野餐、長游、甲板日落。\n第 3 天 — 再做一次礁緣浮潛，小艇接駁去機場。",
    dest4_trip5: "航程允許可換兩個環礁鄰里；否則在同一潟湖換不同莫圖日。過礁一律白天 + 潮汐。",
    dest4_trip7: "慢節奏馬爾地夫：游泳、甲板休息、可選一個度假村晚餐，環礁之間留足天氣餘量。",
    dest4_highlights: "潟湖沙地錨泊|莫圖野餐日|白天過礁|可選度假村小艇晚餐",

    dest12_trip3: "第 1 天 — 托爾托拉上船，諾曼島 Bight 過夜。\n第 2 天 — The Indians 浮潛，下午去喬斯特范戴克。\n第 3 天 — 維爾京戈爾達 Baths / North Sound，再返回托爾托拉方向。",
    dest12_trip5: "可加庫珀或彼得島午餐，North Sound 再留一夜。經典 BVI：目視航行 + 繫泊浮筒夜。",
    dest12_trip7: "友好信風環線——諾曼、喬斯特、維爾京戈爾達，並留機動日。很適合第一次包船週。",
    dest12_highlights: "諾曼島 Bight|喬斯特范戴克沙灘下午|維爾京戈爾達 Baths|輕鬆信風日航",

    dest15_trip3: "第 1 天 — 進入潟湖安頓，日落前莫圖游泳。\n第 2 天 — 全日潟湖：浮潛、沙灘野餐、安靜錨泊夜。\n第 3 天 — 東南潟湖角落停留，再返回瓦伊塔佩附近下船。",
    dest15_trip5: "換更多莫圖，並安排幾乎不挪船的放鬆日。進出礁門仍是本週最關鍵的導航時刻。",
    dest15_trip7: "堡礁內的明信片一週——電光淺水、火山背景、短途潟湖跳點。為過礁時機留一天機動。",
    dest15_highlights: "堡礁潟湖游泳|莫圖野餐|東南潟湖安靜夜|謹慎把握過礁時機"
  };

  const ms = {
    dest6_trip3: "Hari 1 — Naik berhampiran Sorrento atau Capri, bersantai, kemudian renang petang di tebing selatan.\nHari 2 — Tender ke Positano untuk berjalan dan makan tengah hari; sauh petang di bawah Li Galli.\nHari 3 — Pendekatan pelabuhan Amalfi untuk kopi di darat, kemudian larian pantai terakhir sebelum turun.",
    dest6_trip5: "Tambah pagi Capri (Blue Grotto jika sesuai) dan malam lebih tenang ke arah semenanjung Sorrento. Simpan satu hari fleksibel untuk alun antara bandar.",
    dest6_trip7: "Pisahkan Positano, Amalfi dan Capri; biarkan satu hari penuh renang-dan-makan tanpa kejar pelabuhan. Malam berselang makan di darat dan malam tenang di sauh.",
    dest6_highlights: "Jalan kaki Positano waktu keemasan|Hari tender Capri dengan renang tebing|Sauh Li Galli untuk makan tengah hari|Kopi pelabuhan Amalfi tanpa tekanan berth bermalam",

    dest7_trip3: "Hari 1 — Naik di Antibes atau Cannes; belayar singkat dan renang di teluk.\nHari 2 — Îles de Lérins untuk makan di sauh; petang marina atau roadstead Antibes.\nHari 3 — Larian pantai Cap Ferrat / Nice, kemudian pulang untuk turun.",
    dest7_trip5: "Campur satu malam waterfront Monaco atau Nice dengan dua malam teluk lebih tenang. Kekalkan kaki pendek supaya tetamu nikmati kilauan marina tanpa tekanan harian.",
    dest7_trip7: "Garisan Côte d’Azur klasik: pangkalan Antibes, Lérins, teluk Théoule atau Cap Ferrat, satu malam pelabuhan bergaya, dan dua hari fleksibel. Sesuai untuk tetamu yang mahu pemandangan dan servis sama banyak.",
    dest7_highlights: "Hentian makan Îles de Lérins|Malam marina Antibes|Larian pantai Cap Ferrat|Teluk lebih tenang sebelah Théoule untuk renang",

    dest16_trip3: "Hari 1 — Naik di Mykonos, jauhi pelabuhan sibuk dengan renang pantai selatan.\nHari 2 — Mula awal ke Delos / Rhenia untuk tender budaya, sauh lee petang.\nHari 3 — Ornos atau teluk jiran, pulang sebelum Meltemi menguat.",
    dest16_trip5: "Tambah hop ke Paros atau Syros untuk bermalam lebih tenang jika angin kuat. Jadikan Mykonos town pilihan malam keluar, bukan setiap malam.",
    dest16_trip7: "Imbang dua malam meriah Mykonos dengan hari lee pulau dan satu hari spa-di-sauh. Gerak awal dalam musim Meltemi; ganjar kumpulan dengan renang panjang selepas yat tersusun.",
    dest16_highlights: "Lawatan hari Delos dengan tender|Teluk renang pantai selatan jauh dari bandar|Hop awal pintar Meltemi|Malam perlindungan Paros/Syros pilihan",

    dest8_trip3: "Hari 1 — Jumpa yat berhampiran Dubrovnik; tembok matahari terbenam dari air.\nHari 2 — Renang Lokrum dan sauh makan Elafiti; jalan tender di Lopud atau Koločep.\nHari 3 — Masa pagi di bandar, petang pulang mudah.",
    dest8_trip5: "Masuk lebih jauh ke rantaian Elafiti untuk dua malam tenang, kemudian satu petang waterfront Dubrovnik. Kekalkan logistik pelabuhan di luar pelabuhan lama bila boleh.",
    dest8_trip7: "Hari kad pos bandar, tiga malam pulau, satu penimbal cuaca, dan renang akhir sebelum penerbangan. Rentak Adriatik: kaki pendek, air jernih, pelabuhan batu.",
    dest8_highlights: "Tembok kota dari dek waktu senja|Hentian renang Lokrum|Jalan kaki Lopud atau Koločep|Malam Elafiti tenang jauh dari bandar lama",

    dest9_trip3: "Hari 1 — Naik berhampiran Hvar Town; renang teluk Pakleni sebelum makan malam.\nHari 2 — Hop pulau ke hentian makan Vis atau Brač; kembali ke teluk Hvar lebih tenang.\nHari 3 — Pagi Stari Grad atau Pakleni, kemudian turun.",
    dest9_trip5: "Tambah Korčula atau hari Vis penuh jika kumpulan mahu lebih belayar. Kekalkan Hvar Town untuk satu malam sosial sahaja.",
    dest9_trip7: "Bukit lavender, teluk Pakleni, satu petang pelabuhan glamor, dan tiga hari renang santai. Pagi untuk bergerak; petang untuk air.",
    dest9_highlights: "Teluk pulau Pakleni|Petang di darat Hvar Town|Hop makan Vis atau Brač|Malam tenang pantai selatan di sauh",

    dest18_trip3: "Hari 1 — Naik di marina pantai timur Phuket; masuk teluk berhampiran.\nHari 2 — Hari snorkel Koh Racha atau Doc Mai; malam marina.\nHari 3 — Pagi karst Phang Nga jika tenang, kemudian pulang.",
    dest18_trip5: "Dua hari snorkel pulau, satu hari lagun Phang Nga, dan satu rizab cuaca. Pantai barat paling baik sebagai lawatan harian dari pangkalan timur yang stabil.",
    dest18_trip7: "Campuran Andaman klasik: keselesaan marina, lagun batu kapur, snorkel terumbu, dan satu hari pantai malas. Terbaik dalam tingkap kering November–April.",
    dest18_highlights: "Pagi karst Phang Nga|Snorkel Koh Racha|Logistik marina pantai timur|Petang pantai tanpa tergesa-gesa",

    dest10_trip3: "Hari 1 — Naik di Labuan Bajo; larian singkat ke sauh tepi taman.\nHari 2 — Tingkap lawatan Komodo / Rinca dengan peraturan tender kru; renang Pink Beach jika tenang.\nHari 3 — Hentian terumbu dan pulang ke Labuan Bajo.",
    dest10_trip5: "Lebih masa untuk arus dan tapak snorkel/selam dalam taman. Satu hari penimbal bijak—pantai ini menghargai kesabaran lebih daripada jadual ketat.",
    dest10_trip7: "Minggu Indonesia lebih liar: komodo, laluan terumbu, saluran kuat, dan malam di teluk diluluskan. Kurang kilauan marina, lebih rasa ekspedisi.",
    dest10_highlights: "Tingkap pendaratan Komodo atau Rinca|Renang Pink Beach dalam cuaca tenang|Hop saluran peka arus|Logistik mula/tamat Labuan Bajo",

    dest4_trip3: "Hari 1 — Jumpa berhampiran Malé; masuk terumbu ke berth atau sauh lagun.\nHari 2 — Picnic Motu, renang panjang, matahari terbenam di dek.\nHari 3 — Snorkel tepi terumbu kedua, kemudian tender balik untuk penerbangan.",
    dest4_trip5: "Dua kejiranan atol jika laluan mengizinkan; jika tidak, dalamkan lagun sama dengan hari Motu berbeza. Laluan terumbu sentiasa siang dan ikut air pasang.",
    dest4_trip7: "Rentak Maldives perlahan: renang, spa di dek, satu makan malam resort di darat jika diatur, dan margin cuaca yang luas antara atol.",
    dest4_highlights: "Sauh pasir lagun|Hari picnic Motu|Laluan terumbu siang|Petang tender resort (pilihan)",

    dest12_trip3: "Hari 1 — Naik di Tortola; The Bight Norman Island untuk malam pertama.\nHari 2 — Snorkel The Indians, kemudian petang Jost Van Dyke.\nHari 3 — Baths / North Sound Virgin Gorda, kembali ke arah Tortola.",
    dest12_trip5: "Tambah hentian makan Cooper atau Peter Island dan malam North Sound kedua. BVI klasik: belayar nampak mata dan malam mooring.",
    dest12_trip7: "Litar angin perdagangan mesra—Norman, Jost, Virgin Gorda, dan hari rizab untuk bayu atau kelab pantai. Sesuai untuk minggu charter pertama.",
    dest12_highlights: "The Bight Norman Island|Petang pantai Jost Van Dyke|Tender Baths Virgin Gorda|Day sail angin perdagangan yang mudah",

    dest15_trip3: "Hari 1 — Masuk lagun, settle yat, renang Motu sebelum matahari terbenam.\nHari 2 — Hari lagun penuh: snorkel, picnic pantai, malam tenang di sauh.\nHari 3 — Sudut lagun selatan atau timur, kemudian kembali ke Vaitape untuk turun.",
    dest15_trip5: "Lebih variasi Motu dan satu hari spa hampir tanpa berpindah. Masuk/keluar terumbu kekal saat navigasi serius minggu itu.",
    dest15_trip7: "Minggu Pasifik kad pos di dalam terumbu penghalang—cetek elektrik, latar gunung, dan hop lagun singkat. Simpan satu rizab cuaca untuk masa laluan.",
    dest15_highlights: "Renang lagun terumbu penghalang|Picnic Motu|Malam lagun selatan/timur tenang|Masa laluan terumbu yang berhati-hati"
  };

  const pack = window.__EXTRA || (window.__EXTRA = {});
  function merge(lang, rows) {
    if (!pack[lang]) pack[lang] = {};
    Object.assign(pack[lang], rows);
  }

  merge("en", Object.assign({}, labels.en, en));
  merge("zh", Object.assign({}, labels.zh, zh));
  merge("zh-TW", Object.assign({}, labels["zh-TW"], zhTW));
  merge("ms", Object.assign({}, labels.ms, ms));
})();
