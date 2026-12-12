(function () {
  // Long coast detail copy. Merges into __EXTRA before i18n.js runs.
  // English is the fallback for every other language.
  const labels = {
    en: {
      coast_scenery: "Scenery",
      coast_harbours: "Harbours",
      coast_sailing: "Sailing character",
      coast_season: "Best season",
      coast_anchorages: "Nearby anchorages",
      see_yachts_here: "See yachts on this coast"
    },
    zh: {
      coast_scenery: "风光",
      coast_harbours: "港口",
      coast_sailing: "航行气质",
      coast_season: "最佳季节",
      coast_anchorages: "附近锚地",
      see_yachts_here: "查看此海岸的游艇"
    },
    "zh-TW": {
      coast_scenery: "風光",
      coast_harbours: "港口",
      coast_sailing: "航行氣質",
      coast_season: "最佳季節",
      coast_anchorages: "附近錨地",
      see_yachts_here: "查看此海岸的遊艇"
    },
    ms: {
      coast_scenery: "Pemandangan",
      coast_harbours: "Pelabuhan",
      coast_sailing: "Watak pelayaran",
      coast_season: "Musim terbaik",
      coast_anchorages: "Sauh berdekatan",
      see_yachts_here: "Lihat yat di pantai ini"
    }
  };

  const en = {
    dest1_scenery: "Cinque Terre stacks painted villages on steep Ligurian cliffs, with terraced vineyards dropping toward a deep blue sea. Between Vernazza, Manarola and Riomaggiore the shore is rocky, intimate and almost theatrical at sunset.",
    dest1_harbours: "The village quays are tiny and often swell-exposed. Most charters treat Portovenere or La Spezia as the working base, then tender into the Cinque Terre harbours for lunch and walks ashore.",
    dest1_sailing: "Days are short coastal hops rather than open-ocean miles. Expect light morning air, a building afternoon breeze, and a few more open stretches when the Scirocco lifts the swell along the cliffs.",
    dest1_season: "May to early October works best. Late May–June and September feel calmer than crowded July and August, with warm swimming water and clearer evenings.",
    dest1_anchorages: "Use the Portovenere roadstead, approaches near the Cinque Terre marine park, and sheltered corners of the Gulf of La Spezia when overnight protection matters.",

    dest2_scenery: "Santorini’s caldera wall drops sheer into deep Aegean water, with white villages perched high above. From the sea the island reads as a volcanic amphitheatre—black rock, pale towns, and a wide blue bowl between Thira and the outer islets.",
    dest2_harbours: "Athens and nearby islands handle heavy marina traffic; Santorini itself is often a tender or short stop rather than a long alongside berth. Vlychada and the caldera approaches are the practical yacht gateways.",
    dest2_sailing: "Meltemi winds can make channels lively in summer. Routes are usually island-hopping days with careful lee planning, then calmer evenings once you are tucked under the cliffs or across in a quieter bay.",
    dest2_season: "Late May through early October. June and September often give the best mix of warm water and manageable wind; midsummer needs an earlier start and a solid plan for shelter.",
    dest2_anchorages: "Caldera roadsteads in settled weather, Vlychada for more protection, and short hops to Ios, Folegandros or Amorgos when you want quieter overnight water.",

    dest3_scenery: "Phang Nga Bay is a forest of limestone karsts rising from jade water—sheer cliffs, hidden lagoons and mangrove edges that feel almost prehistoric in the morning calm.",
    dest3_harbours: "Phuket’s marinas and Ao Po / Yacht Haven area are the usual charter bases. Day trips push into the bay; overnight stays favour quieter edges away from the busiest tourist long-tail routes.",
    dest3_sailing: "Most days are gentle motor-sail or motoring between karsts in flat water. Navigation is visual and careful around shallow patches and park restrictions rather than hard windward work.",
    dest3_season: "November to April is the classic dry season. December–March usually brings the clearest mornings and the most reliable calm for photo-perfect lagoon days.",
    dest3_anchorages: "Settled weather spots under the karsts, Koh Panak approaches, and quieter corners toward Koh Yao when you want an overnight away from the day-boat rush.",

    dest4_scenery: "The Maldives are low coral atolls ringed by pale sand and turquoise lagoons. From deck the horizon is almost nothing but reef, sky and water changing shade with every metre of depth.",
    dest4_harbours: "Male’ and nearby resorts handle arrivals; yachts typically stay outside reefs or in designated lagoon berths rather than classic town quays. Tender runs are part of every day’s rhythm.",
    dest4_sailing: "Passages between atolls can be open and rolly, then suddenly glassy inside the lagoon. Crews time reef passes with light and tide; once inside, days are short hops and long swims.",
    dest4_season: "Roughly December to April for the driest northeast monsoon period. Shoulder months can still be excellent if you accept a few more clouds and occasional rain cells.",
    dest4_anchorages: "Protected lagoon sand patches inside the reef line, resort-adjacent overnight spots arranged in advance, and calm corners chosen for holding and swing room.",

    dest5_scenery: "Nusa Penida’s south and west coasts rise in pale cliffs above a deep channel from Bali, with white beaches tucked under green hills and clear water that shifts from turquoise to indigo.",
    dest5_harbours: "Most charters base around Bali’s south or east coast and day-sail or overnight toward Penida. Local jetties are small; tendering to beach landings is common.",
    dest5_sailing: "The Bali–Penida channel can run a strong current. Plan crossings for kinder windows, then enjoy shorter coastal legs and snorkel stops once in the lee of the island.",
    dest5_season: "Dry season around April–October is favoured. Mornings are often the calmest; afternoons can freshen, especially on more exposed shores.",
    dest5_anchorages: "Crystal Bay and neighbouring west-coast coves in settled weather, plus returns toward Nusa Lembongan or Bali’s east coast when overnight shelter is needed.",

    dest6_scenery: "The Amalfi Coast stacks pastel towns on vertical rock above a glittering Tyrrhenian Sea. Lemon terraces, cliff roads and tiny beaches sit almost on top of one another between Positano, Amalfi and Capri’s silhouette offshore.",
    dest6_harbours: "Amalfi, Positano and Capri fill quickly in high season. Many yachts stand off and tender in, using Sorrento, Capri or Salerno as more practical overnight options when quay space is gone.",
    dest6_sailing: "Short, scenic hops with spectacular views and occasional swell on open stretches. Days are about timing harbour approaches and finding a quiet swim stop between busy towns.",
    dest6_season: "May–June and September–early October are the sweet spots. July–August are beautiful but crowded; book berths early or plan to tender.",
    dest6_anchorages: "Capri’s south and north roadsteads in settled weather, Li Galli approaches, and sheltered corners toward the Sorrento peninsula overnight.",

    dest7_scenery: "The French Riviera runs from pine-backed coves to grand waterfronts—Antibes, Cannes and the open bay light that turns gold in the evening. Hills step back from the water with villas and yacht masts in the foreground.",
    dest7_harbours: "Antibes, Cannes, Nice and Monaco offer full marina services, but peak weeks are competitive. A Riviera week often mixes one or two marina nights with quieter bay stays.",
    dest7_sailing: "Coastal days with reliable summer breeze and a polished, busy feel. You can keep legs short and social, or stretch west and east along a classic Côte d’Azur line.",
    dest7_season: "May through October. June and September often balance warm swimming with slightly less harbour pressure than the height of July and August.",
    dest7_anchorages: "Îles de Lérins approaches, Antibes roadstead edges, and quieter coves toward Théoule or Cap Ferrat when the main waterfronts feel too lively.",

    dest8_scenery: "Dubrovnik’s stone walls rise straight from the Adriatic, with terracotta roofs, island silhouettes and clear water that turns almost glass-green in the morning light.",
    dest8_harbours: "The old harbour is atmospheric but tight; ACI and nearby marinas handle most yacht logistics. Elafiti islands become the natural next stop once you leave the city wall postcard.",
    dest8_sailing: "Classic Adriatic island-hopping: short legs, clear water, and stone harbours. Winds are often gentle in the morning with a reliable afternoon maestral in summer.",
    dest8_season: "May–October. June and September are especially pleasant; July–August bring the fullest quays and the warmest swimming.",
    dest8_anchorages: "Lokrum approaches, Koločep and Lopud bays, and quieter Elafiti corners when you want an overnight away from the old town buzz.",

    dest9_scenery: "Hvar mixes lavender hills, pine shade and a glamorous harbour town facing the Pakleni islands. Water is famously clear; the shoreline shifts from busy waterfront to empty coves within a short tender ride.",
    dest9_harbours: "Hvar Town is the social hub and fills early in peak weeks. Stari Grad and quieter island quays give more breathing room for overnight stays.",
    dest9_sailing: "Easy island days with short hops to Vis, Korčula or Brač. Afternoons can freshen; mornings are often perfect for swim-and-move routing.",
    dest9_season: "Late May to early October. Shoulder weeks feel more spacious; midsummer is lively and best with a flexible harbour plan.",
    dest9_anchorages: "Pakleni island coves, Palmižana approaches, and settled-weather bays on Hvar’s south shore for quieter nights.",

    dest10_scenery: "Komodo’s dry hills and ochre slopes meet strong blue channels and reefs close to shore. The landscape feels wilder than soft-lagoon tropics—dragons on land, current lines at sea, and dramatic light at dusk.",
    dest10_harbours: "Labuan Bajo is the usual gateway. Out in the park, yachts use designated anchorages and tender carefully; this is not a marina-hopping coast.",
    dest10_sailing: "Currents matter as much as wind. Days are planned around passes, dive sites and park rules, with spectacular but sometimes lively water between islands.",
    dest10_season: "April–November is the typical charter window, with April–June and September–November often favoured for conditions and fewer crowds.",
    dest10_anchorages: "Park-approved bays near Rinca and Komodo, Pink Beach approaches in settled weather, and returns toward Labuan Bajo when logistics or weather demand it.",

    dest11_scenery: "Seychelles pair huge granite boulders with pale beaches and jungle green behind them. Islands feel close yet distinct—each anchorage a postcard of rock, sand and turquoise shallows.",
    dest11_harbours: "Mahé’s marinas and Victoria area handle arrivals and provisioning. Outer islands are more about settled-weather anchorages and resort tenders than long quay stays.",
    dest11_sailing: "Short passages between the inner islands in usually pleasant trade conditions. Visibility is excellent; reefs ask for daylight arrivals and a careful eye on the plotter.",
    dest11_season: "Roughly April–May and October–November for lighter transitions; the southeast trades dominate much of the year and shape which coasts feel most comfortable.",
    dest11_anchorages: "Beau Vallon and Anse Lazio approaches in the right conditions, Praslin and La Digue roadsteads, and sandy patches chosen for holding inside the reef fringe.",

    dest12_scenery: "The British Virgin Islands are a compact archipelago of green hills, pale beaches and protected sounds. Almost every horizon holds another island, so the week feels like a chain of easy, beautiful rooms.",
    dest12_harbours: "Road Town, Tortola and nearby marinas are the classic start. Many nights are spent on moorings in famous bays rather than tight alongside berths.",
    dest12_sailing: "Trade-wind sailing at its friendliest: line-of-sight passages, steady breeze, and plenty of lunch stops. Ideal for guests who want sailing without long, hard days.",
    dest12_season: "December through April is peak trade-wind season. Early and late winter can be superb; always watch tropical storm timing at the edges of the season.",
    dest12_anchorages: "The Bight at Norman Island, Virgin Gorda’s North Sound, Jost Van Dyke’s White Bay approaches, and countless sound moorings between them.",

    dest13_scenery: "Antigua offers open bays, rolling hills and a coastline famous for having a beach for every mood—from lively English Harbour to quiet windward coves with trade-wind whitecaps offshore.",
    dest13_harbours: "English Harbour and Falmouth are the historic yacht centres with full services. From there a week can stay local or stretch toward neighbouring islands.",
    dest13_sailing: "Steady trades and room to stretch legs. You can keep a gentle bay-hopping pace or enjoy longer day sails when guests want more wind and water.",
    dest13_season: "December–April is the classic window. Shoulder months can still be excellent with warm water and slightly quieter harbours.",
    dest13_anchorages: "English Harbour approaches, Nonsuch Bay in settled weather, and west-coast bays when you want flatter overnight water.",

    dest14_scenery: "Fiji spreads reef passes, green volcanic islands and village harbours across a wide ocean group. Water clarity and the scale of the lagoons make even short hops feel like a proper expedition day.",
    dest14_harbours: "Denarau and Viti Levu bases handle most charter logistics. Outer islands mix resort docks with village landings—permission and local etiquette matter.",
    dest14_sailing: "Pass planning and reef navigation define the week. Inside lagoons the water can be calm; outside, trades and swell remind you this is open Pacific sailing.",
    dest14_season: "May–October is the favoured dry season. Mornings often give the best visibility for reef passes.",
    dest14_anchorages: "Mamanuca and Yasawa chain bays in settled weather, sand patches inside reef lines, and returns to more protected Viti Levu waters when needed.",

    dest15_scenery: "Bora Bora’s lagoon sits inside a barrier reef with Motu islets and a towering volcanic core. The palette is almost unreal—electric turquoise shallows against deep passes and green peaks.",
    dest15_harbours: "Vaitape is the main village gateway. Many yachts prefer lagoon anchorages and Motu tender days over busy quay life.",
    dest15_sailing: "Once inside the reef, days are gentle lagoon sails and swim stops. Entering and leaving the pass is the serious navigation moment of the week.",
    dest15_season: "May–October generally brings more settled dry-season patterns. The lagoon stays swimmable much of the year in good weather windows.",
    dest15_anchorages: "Lagoon sand holding near Motu edges, south and east lagoon corners away from traffic, and careful spacing from resort zones.",

    dest16_scenery: "Mykonos shows whitewashed harbours, windmills and a busy waterfront, then opens into windy Aegean channels and quieter coves a short hop away. The light is hard and brilliant; nights can feel electric in town.",
    dest16_harbours: "Tourlos and the old harbour area handle yacht traffic, but summer berths are contested. Many itineraries use Mykonos as a glamorous waypoint rather than a long stay.",
    dest16_sailing: "Meltemi can make this a lively sailing ground. Plan earlier starts, choose lee shores carefully, and reward guests with calm swim stops once the yacht is tucked in.",
    dest16_season: "Late May–early October. June and September often feel kinder than peak Meltemi weeks in July–August.",
    dest16_anchorages: "Ornos and nearby south-coast bays in the right wind, Rhenia / Delos approaches for day visits, and hops toward Paros or Syros for overnight shelter.",

    dest17_scenery: "Split’s Roman harbour front faces a chain of Adriatic islands—Brač, Hvar and beyond—under clear light and stone waterfronts. The city feels alive; twenty minutes out, the water turns quiet and green-blue.",
    dest17_harbours: "Split and nearby ACI marinas are excellent logistics hubs. Guests can enjoy the palace waterfront, then leave quickly for island nights.",
    dest17_sailing: "Textbook Adriatic charter rhythm: short island hops, swim stops, and harbour dinners. Afternoon breeze is common; mornings are often glassy.",
    dest17_season: "May–October. June and September are widely loved for warmth without the fullest midsummer crush.",
    dest17_anchorages: "Brač’s south and north bays, Šolta’s quieter coves, and classic Hvar approaches once you leave the city behind.",

    dest18_scenery: "Phuket’s west and east coasts mix Andaman beaches, limestone cliffs and busy yacht infrastructure. From the water you see jungle hills, long sand arcs and the karst silhouettes that lead toward Phang Nga.",
    dest18_harbours: "Yacht Haven, Ao Po and other east-coast marinas are the practical charter bases. West-coast beaches are often day destinations rather than overnight quay stays.",
    dest18_sailing: "Easy day sails to islands and bays, with monsoon direction shaping which coast feels comfortable. Most weeks combine marina comfort with scenic lunch anchors.",
    dest18_season: "November–April is the prime dry season on the Andaman side. Christmas through March is especially popular for clear mornings.",
    dest18_anchorages: "Koh Racha and Koh Doc Mai approaches, east-coast corners near the marinas, and Phang Nga day stops when the forecast is settled.",

    dest19_scenery: "St. Barths rises in green Caribbean hills above turquoise water, with chic harbour life in Gustavia and open beach runs a short motor away. The island feels polished without losing its blue-water drama.",
    dest19_harbours: "Gustavia is the iconic harbour and can be tightly packed in peak weeks. Many yachts mix a harbour night with tender days to the island’s famous beaches.",
    dest19_sailing: "Short, stylish runs in trade-wind conditions. Easy to keep the week local, or extend toward Anguilla, St. Martin and neighbouring islands.",
    dest19_season: "December–April is high season. Shoulder periods can be calmer in the harbours while still offering warm swimming.",
    dest19_anchorages: "Gustavia approaches, Colombier in settled weather, and short hops to neighbouring island roadsteads when you want a change of pace.",

    dest20_scenery: "Raiatea sits at the heart of the Society Islands, with a vast lagoon, Motu edges and a cultural weight that feels different from postcard-only Bora Bora. Peaks, reef and village shores share the same horizon.",
    dest20_harbours: "Uturoa is the main town and yacht service centre. Many charters start here, then range through the shared lagoon toward Taha’a and beyond.",
    dest20_sailing: "Lagoon sailing at its best—protected water, Motu picnic days, and reef-pass discipline when you head outside. Ideal for guests who want Pacific beauty with manageable daily legs.",
    dest20_season: "May–October is the usual dry-season preference. Lagoon conditions can be excellent across a wider window when weather cooperates.",
    dest20_anchorages: "Motu edges inside the Raiatea–Taha’a lagoon, sandy patches with good holding, and quieter corners away from ferry routes for overnight calm."
  };

  const zh = {
    dest1_scenery: "五渔村把彩色小镇叠在利古里亚陡峭悬崖上，梯田葡萄园一路落到深蓝海面。维尔纳扎、马纳罗拉与里奥马焦雷之间，岸线岩石嶙峋，亲密而戏剧化，日落时尤其动人。",
    dest1_harbours: "村镇码头极小，且常受涌浪影响。多数包船以波特韦内雷或拉斯佩齐亚为作业基地，再以小艇进入五渔村港口午餐、上岸散步。",
    dest1_sailing: "行程以短途沿岸航段为主，而非远洋里程。清晨风力偏轻，午后海风渐起；当西洛可风抬高涌浪时，崖岸外偶有更开阔的航段。",
    dest1_season: "五月至十月初最合适。五月末至六月、九月通常比七月八月更安静，海水温暖，傍晚光线也更清透。",
    dest1_anchorages: "可用波特韦内雷锚地、五渔村海洋保护区附近航道，以及需要过夜掩护时拉斯佩齐亚湾内更避风的角落。",

    dest2_scenery: "圣托里尼的火山口岩壁近乎垂直坠入爱琴海深水，白色小镇高悬其上。从海上望去，岛屿像一座火山圆形剧场——黑岩、浅色城镇，以及锡拉与外岛之间宽阔的蓝色盆地。",
    dest2_harbours: "雅典与邻近岛屿承接大量码头交通；圣托里尼本身更常作为小艇接驳或短停，而非长时间靠泊。弗利哈达与火山口附近是更实用的游艇入口。",
    dest2_sailing: "夏季梅尔泰米风可能让水道活跃。航线多为跳岛日程，需谨慎规划下风侧，傍晚进入崖下或对岸更安静的海湾后通常会平复。",
    dest2_season: "五月末至十月初。六月与九月常兼顾温暖海水与更可控的风力；盛夏需要更早启航，并备好可靠的避风计划。",
    dest2_anchorages: "天气稳定时可在火山口锚地，弗利哈达更有掩护；若想过夜更安静，可短途前往伊奥斯、福莱甘德罗斯或阿莫尔戈斯。",

    dest3_scenery: "攀牙湾是一片从碧绿水面升起的石灰岩峰林——峭壁、隐秘潟湖与红树林边缘，在清晨平静时几乎有史前感。",
    dest3_harbours: "普吉的码头与 Ao Po / Yacht Haven 一带通常是包船基地。白天驶入海湾；过夜则偏好避开最热闹长尾船线路的安静边缘。",
    dest3_sailing: "多数日子在平水峰林间轻柔机帆或机动。导航靠目视，并小心浅滩与园区限制，而非艰苦的迎风航行。",
    dest3_season: "十一月至四月是经典旱季。十二月至三月通常清晨最清澈，最适合拍出明信片般的潟湖日。",
    dest3_anchorages: "天气稳定时可在峰林下抛锚，帕纳克岛附近，以及想避开日游船潮时靠近科尧的安静角落过夜。",

    dest4_scenery: "马尔代夫是低矮珊瑚环礁，环绕浅色沙滩与青绿潟湖。从甲板望去，地平线几乎只剩礁盘、天空，以及随水深每一米变化的水色。",
    dest4_harbours: "马累与附近度假村处理抵达；游艇通常停在礁外或指定潟湖泊位，而非传统城镇码头。小艇往返是每天的节奏。",
    dest4_sailing: "环礁之间航段可能开阔且颠簸，进入潟湖后又突然如镜。船员会按光线与潮汐把握过礁；进潟湖后则是短途跳岛与长时间游泳。",
    dest4_season: "大约十二月至四月是较干的东北季风期。肩季仍可很好，只需接受更多云量与偶发雨胞。",
    dest4_anchorages: "礁线内侧受保护的潟湖沙地、提前安排的度假村附近过夜点，以及按抓力和回转空间挑选的平静角落。",

    dest5_scenery: "努沙佩尼达南岸与西岸以浅色悬崖升出海面，与巴厘岛之间是深水道；白沙滩藏在绿丘之下，海水从青绿转为靛蓝。",
    dest5_harbours: "多数包船以巴厘岛南岸或东岸为基地，日航或过夜前往佩尼达。当地码头很小，常见小艇登滩。",
    dest5_sailing: "巴厘—佩尼达水道可能有强流。选择较温和窗口过峡，进入岛屿背风侧后再享受更短的沿岸航段与浮潜停留。",
    dest5_season: "四月至十月左右的旱季更受青睐。清晨通常最平静；午后尤其在更暴露岸段可能增强。",
    dest5_anchorages: "天气稳定时可用水晶湾及西岸邻近海湾，需要过夜掩护时可回到伦邦岸岛或巴厘岛东岸。",

    dest6_scenery: "阿马尔菲海岸把粉彩小镇叠在陡峭岩石上，第勒尼安海波光粼粼。柠檬梯田、崖边公路与细小海滩几乎层层相叠，波西塔诺、阿马尔菲与海上卡普里的轮廓同框。",
    dest6_harbours: "阿马尔菲、波西塔诺与卡普里在旺季很快客满。许多游艇外抛再小艇上岸，码头没有空位时，以索伦托、卡普里或萨莱诺作为更实际的过夜选择。",
    dest6_sailing: "短途风景航段，视野极佳，开阔处偶有涌浪。日子的重点是把握进港时机，并在热闹小镇之间找到安静的游泳停留。",
    dest6_season: "五月至六月、九月至十月初是甜蜜点。七八月依旧美丽但拥挤；请尽早订泊位，或计划外抛接驳。",
    dest6_anchorages: "天气稳定时卡普里南北锚地、利加利群岛附近，以及索伦托半岛方向更有掩护的过夜角落。",

    dest7_scenery: "法国里维埃拉从松林环抱的小湾延伸到宏伟滨水——昂蒂布、戛纳，以及傍晚变成金色的开阔海湾光线。山丘从水面后退，别墅与桅杆在前景。",
    dest7_harbours: "昂蒂布、戛纳、尼斯与摩纳哥提供完整码头服务，但高峰周竞争激烈。里维埃拉一周常混合一两次码头过夜与更安静的海湾停留。",
    dest7_sailing: "沿岸日程，夏季海风可靠，气质精致而热闹。可保持短途社交航段，也可沿经典蓝色海岸线向西或向东延展。",
    dest7_season: "五月至十月。六月与九月常兼顾温暖游泳与比七八月略轻的码头压力。",
    dest7_anchorages: "莱兰群岛附近、昂蒂布锚地边缘，以及主滨水过于热闹时靠近泰乌勒或费拉角的安静小湾。",

    dest8_scenery: "杜布罗夫尼克的石墙几乎从亚得里亚海升起，红瓦屋顶、岛屿轮廓，以及晨光中近乎玻璃般青绿的清澈海水。",
    dest8_harbours: "老港气氛十足但空间紧；ACI 与附近码头处理多数游艇后勤。离开城墙明信片场景后，埃拉菲蒂群岛是自然的下一站。",
    dest8_sailing: "经典亚得里亚跳岛：短航段、清澈海水与石砌港口。夏季清晨风力偏轻，午后常有可靠的西北风。",
    dest8_season: "五月至十月。六月与九月尤其舒适；七八月码头最满、游泳也最暖。",
    dest8_anchorages: "洛克鲁姆附近、科洛切普与洛普德海湾，以及想远离老城喧闹过夜时更安静的埃拉菲蒂角落。",

    dest9_scenery: "赫瓦尔混合薰衣草山丘、松荫与面向帕克莱尼群岛的华丽港镇。海水以清澈闻名；从热闹滨水到空旷小湾，一小段小艇即可抵达。",
    dest9_harbours: "赫瓦尔镇是社交中心，旺季周很早客满。旧城港与更安静的岛屿码头过夜更宽裕。",
    dest9_sailing: "轻松跳岛日，短途可至维斯、科尔丘拉或布拉奇。午后可能增强；清晨常适合游泳—再移动的节奏。",
    dest9_season: "五月末至十月初。肩季更宽敞；盛夏热闹，最好保持灵活的港口计划。",
    dest9_anchorages: "帕克莱尼群岛小湾、帕尔米扎纳附近，以及赫瓦尔南岸天气稳定时的过夜海湾。",

    dest10_scenery: "科莫多干燥山丘与赭色坡地遇见强劲蓝色水道，礁盘贴近岸边。风景比柔和潟湖热带更野性——陆上有科莫多龙，海上有流线，黄昏光线戏剧化。",
    dest10_harbours: "拉布安巴焦通常是门户。进入园区后，游艇使用指定锚地并谨慎小艇上岸；这里不是码头跳转式海岸。",
    dest10_sailing: "海流与风同样重要。日程围绕水道、潜水点与园区规则规划，岛屿之间海水壮观，有时也较活跃。",
    dest10_season: "四月至十一月是典型包船窗口，四月至六月与九月至十一月常因条件与人潮更受青睐。",
    dest10_anchorages: "林察与科莫多附近园区核准海湾、天气稳定时粉红沙滩附近，以及后勤或天气需要时回到拉布安巴焦。",

    dest11_scenery: "塞舌尔把巨大花岗岩与浅色沙滩、背后丛林绿意搭配在一起。岛屿彼此相近却各有性格——每个锚地都是岩石、沙滩与青绿浅滩的明信片。",
    dest11_harbours: "马埃岛码头与维多利亚一带处理抵达与补给。外岛更多是天气稳定时的锚地与度假村小艇，而非长时间靠泊。",
    dest11_sailing: "内岛之间短途航段，信风条件通常宜人。能见度极好；过礁需要白天抵达，并仔细看海图。",
    dest11_season: "大约四月至五月与十月至十一月过渡期更轻柔；一年中多数时间东南信风主导，决定哪一侧海岸更舒适。",
    dest11_anchorages: "条件合适时的博瓦隆与安斯拉齐奥附近、普拉兰与拉迪格锚地，以及礁缘内侧抓力良好的沙地。",

    dest12_scenery: "英属维尔京群岛是紧凑的绿色山丘群岛，浅色沙滩与受保护海峡相连。几乎每个地平线都有另一座岛，一周像穿过一连串轻松美丽的房间。",
    dest12_harbours: "托尔托拉罗德城与附近码头是经典起点。许多夜晚停在著名海湾的系泊浮筒上，而非紧凑靠泊。",
    dest12_sailing: "信风航行中最友善的一种：视线可及的航段、稳定风力与大量午餐停留。适合想要航行体验又不想漫长辛苦日的客人。",
    dest12_season: "十二月至四月是信风旺季。冬初与冬末可以极好；季节边缘仍需留意热带风暴时段。",
    dest12_anchorages: "诺曼岛 Bight、维尔京戈达北湾、约斯特范戴克白湾附近，以及其间无数海峡系泊点。",

    dest13_scenery: "安提瓜有开阔海湾、起伏山丘，以及以“每种心情都有一片沙滩”闻名的岸线——从热闹的英港到迎风侧安静小湾，外海有信风白浪。",
    dest13_harbours: "英港与法尔茅斯是历史悠久的游艇中心，服务齐全。从那里一周可留在本地，也可伸向邻近岛屿。",
    dest13_sailing: "稳定信风，有空间拉长航段。可保持温和跳湾节奏，也可在客人想要更多风与水时享受更长日航。",
    dest13_season: "十二月至四月是经典窗口。肩季仍可很好，海水温暖，港口略安静。",
    dest13_anchorages: "英港附近、天气稳定时的农萨奇湾，以及想要更平过夜水面时的西岸海湾。",

    dest14_scenery: "斐济把礁门、绿色火山岛与村落港口铺展在广阔大洋群岛上。水的清澈与潟湖尺度，让即使短途跳岛也像一次正经远征日。",
    dest14_harbours: "德纳劳与维提岛基地处理多数包船后勤。外岛混合度假村码头与村落登岸——许可与当地礼仪很重要。",
    dest14_sailing: "过礁规划与礁盘导航定义这一周。潟湖内可平静；出潟湖后信风与涌浪提醒你这是开阔太平洋航行。",
    dest14_season: "五月至十月是更受青睐的旱季。清晨通常能见度最好，适合过礁。",
    dest14_anchorages: "天气稳定时的马马努卡与亚萨瓦链海湾、礁线内侧沙地，以及需要时回到维提岛更受保护的水域。",

    dest15_scenery: "波拉波拉的潟湖坐落在堡礁之内，小岛与高耸火山核心同框。色彩几乎不真实——电光青绿浅滩对照深水道与绿峰。",
    dest15_harbours: "瓦伊塔佩是主要村镇入口。许多游艇更偏好潟湖锚地与小岛小艇日，而非热闹码头生活。",
    dest15_sailing: "进入礁环后，日子是轻柔潟湖航行与游泳停留。进出礁门则是一周中真正严肃的导航时刻。",
    dest15_season: "五月至十月通常带来更稳定的旱季模式。天气窗口好时，潟湖一年多数时候都适合游泳。",
    dest15_anchorages: "小岛边缘的潟湖沙地抓力点、南侧与东侧远离交通的潟湖角落，以及与度假村区域保持谨慎间距。",

    dest16_scenery: "米科诺斯有白墙港口、风车与热闹滨水，再往外是多风的爱琴海水道与短途可达的安静小湾。光线硬而明亮；镇上的夜晚可以很有电感。",
    dest16_harbours: "图尔洛斯与老港一带承接游艇交通，但夏季泊位争夺激烈。许多行程把米科诺斯当作华丽航点，而非长时间停留。",
    dest16_sailing: "梅尔泰米风可让这里成为活跃的航行场。计划更早启航，谨慎选择下风岸，等船停妥后再用平静游泳点犒劳客人。",
    dest16_season: "五月末至十月初。六月与九月通常比七八月梅尔泰米高峰周更友善。",
    dest16_anchorages: "风向合适时的奥尔诺斯及南岸邻近海湾、提洛/里尼亚日访附近，以及过夜掩护可跳往帕罗斯或锡罗斯。",

    dest17_scenery: "斯普利特的罗马港前面向布拉奇、赫瓦尔及更远的亚得里亚岛链，光线清澈，石砌滨水。城市充满生气；出海二十分钟，水面便安静成青绿蓝色。",
    dest17_harbours: "斯普利特与附近 ACI 码头是出色的后勤枢纽。客人可享受宫殿滨水，再迅速离开去岛屿过夜。",
    dest17_sailing: "教科书式亚得里亚包船节奏：短途跳岛、游泳停留与港口晚餐。午后常有海风；清晨往往如镜。",
    dest17_season: "五月至十月。六月与九月因温暖又不至于盛夏最拥挤而广受喜爱。",
    dest17_anchorages: "布拉奇南北海湾、绍尔塔更安静的小湾，以及离开城市后经典的赫瓦尔方向。",

    dest18_scenery: "普吉东西岸混合安达曼沙滩、石灰岩悬崖与完备游艇基建。从海上可见丛林山丘、长沙滩弧线，以及通向攀牙湾的峰林轮廓。",
    dest18_harbours: "Yacht Haven、Ao Po 与其他东岸码头是实用的包船基地。西岸沙滩多为日游目的地，而非过夜靠泊。",
    dest18_sailing: "轻松日航前往岛屿与海湾，季风方向决定哪一侧更舒适。多数周会把码头舒适与风景午餐锚地结合。",
    dest18_season: "十一月至四月是安达曼一侧的主要旱季。圣诞至三月因清晨清澈特别受欢迎。",
    dest18_anchorages: "拉查岛与 Doc Mai 附近、码头附近的东岸角落，以及预报稳定时的攀牙日停点。",

    dest19_scenery: "圣巴泰勒米在加勒比碧水之上升起绿色山丘，古斯塔维亚有精致港口生活，著名沙滩短途即可抵达。岛屿精致却不丢失蓝色水域的戏剧感。",
    dest19_harbours: "古斯塔维亚是标志性港口，旺季周可能排得很满。许多游艇混合一晚港口与小岛著名沙滩的小艇日。",
    dest19_sailing: "信风条件下短而有风格的航段。一周可留在本地，也可延伸至安圭拉、圣马丁与邻近岛屿。",
    dest19_season: "十二月至四月是旺季。肩季港口可稍安静，游泳依旧温暖。",
    dest19_anchorages: "古斯塔维亚附近、天气稳定时的科隆比耶，以及想换节奏时短途前往邻近岛屿锚地。",

    dest20_scenery: "赖阿特阿位于社会群岛核心，拥有广阔潟湖、小岛边缘，以及不同于纯明信片波拉波拉的文化分量。山峰、礁盘与村落岸线共享同一地平线。",
    dest20_harbours: "乌图罗阿是主要城镇与游艇服务中心。许多包船从这里启程，再经共享潟湖前往塔哈阿及更远。",
    dest20_sailing: "潟湖航行的最佳形态——受保护水面、小岛野餐日，以及出海时的过礁纪律。适合想要太平洋美景、每日航程又可控的客人。",
    dest20_season: "五月至十月通常是更偏好的旱季。天气配合时，潟湖条件在更宽窗口内也可很好。",
    dest20_anchorages: "赖阿特阿—塔哈阿潟湖内的小岛边缘、抓力良好的沙地，以及远离渡轮航线、适合过夜平静的角落。"
  };

  const zhTW = {
    dest1_scenery: "五漁村把彩色小鎮疊在利古里亞陡峭懸崖上，梯田葡萄園一路落到深藍海面。維爾納扎、馬納羅拉與里奧馬焦雷之間，岸線岩石嶙峋，親密而戲劇化，日落時尤其動人。",
    dest1_harbours: "村鎮碼頭極小，且常受湧浪影響。多數包船以波特韋內雷或拉斯佩齊亞為作業基地，再以小艇進入五漁村港口午餐、上岸散步。",
    dest1_sailing: "行程以短途沿岸航段為主，而非遠洋里程。清晨風力偏輕，午後海風漸起；當西洛可風抬高湧浪時，崖岸外偶有更開闊的航段。",
    dest1_season: "五月至十月初最適合。五月末至六月、九月通常比七月八月更安靜，海水溫暖，傍晚光線也更清透。",
    dest1_anchorages: "可用波特韋內雷錨地、五漁村海洋保護區附近航道，以及需要過夜掩護時拉斯佩齊亞灣內更避風的角落。",

    dest2_scenery: "聖托里尼的火山口岩壁近乎垂直墜入愛琴海深水，白色小鎮高懸其上。從海上望去，島嶼像一座火山圓形劇場——黑岩、淺色城鎮，以及錫拉與外島之間寬闊的藍色盆地。",
    dest2_harbours: "雅典與鄰近島嶼承接大量碼頭交通；聖托里尼本身更常作為小艇接駁或短停，而非長時間靠泊。弗利哈達與火山口附近是更實用的遊艇入口。",
    dest2_sailing: "夏季梅爾泰米風可能讓水道活躍。航線多為跳島日程，需謹慎規劃下風側，傍晚進入崖下或對岸更安靜的海灣後通常會平復。",
    dest2_season: "五月末至十月初。六月與九月常兼顧溫暖海水與更可控的風力；盛夏需要更早啟航，並備好可靠的避風計劃。",
    dest2_anchorages: "天氣穩定時可在火山口錨地，弗利哈達更有掩護；若想過夜更安靜，可短途前往伊奧斯、福萊甘德羅斯或阿莫爾戈斯。",

    dest3_scenery: "攀牙灣是一片從碧綠水面升起的石灰岩峰林——峭壁、隱祕潟湖與紅樹林邊緣，在清晨平靜時幾乎有史前感。",
    dest3_harbours: "普吉的碼頭與 Ao Po / Yacht Haven 一帶通常是包船基地。白天駛入海灣；過夜則偏好避開最熱鬧長尾船線路的安靜邊緣。",
    dest3_sailing: "多數日子在平水峰林間輕柔機帆或機動。導航靠目視，並小心淺灘與園區限制，而非艱苦的迎風航行。",
    dest3_season: "十一月至四月是經典旱季。十二月至三月通常清晨最清澈，最適合拍出明信片般的潟湖日。",
    dest3_anchorages: "天氣穩定時可在峰林下拋錨，帕納克島附近，以及想避開日遊船潮時靠近科堯的安靜角落過夜。",

    dest4_scenery: "馬爾地夫是低矮珊瑚環礁，環繞淺色沙灘與青綠潟湖。從甲板望去，地平線幾乎只剩礁盤、天空，以及隨水深每一米變化的水色。",
    dest4_harbours: "馬累與附近度假村處理抵達；遊艇通常停在礁外或指定潟湖泊位，而非傳統城鎮碼頭。小艇往返是每天的節奏。",
    dest4_sailing: "環礁之間航段可能開闊且顛簸，進入潟湖後又突然如鏡。船員會按光線與潮汐把握過礁；進潟湖後則是短途跳島與長時間游泳。",
    dest4_season: "大約十二月至四月是較乾的東北季風期。肩季仍可很好，只需接受更多雲量與偶發雨胞。",
    dest4_anchorages: "礁線內側受保護的潟湖沙地、提前安排的度假村附近過夜點，以及按抓力和迴轉空間挑選的平靜角落。",

    dest5_scenery: "努沙佩尼達南岸與西岸以淺色懸崖升出海面，與峇里島之間是深水道；白沙灘藏在綠丘之下，海水從青綠轉為靛藍。",
    dest5_harbours: "多數包船以峇里島南岸或東岸為基地，日航或過夜前往佩尼達。當地碼頭很小，常見小艇登灘。",
    dest5_sailing: "峇里—佩尼達水道可能有強流。選擇較溫和窗口過峽，進入島嶼背風側後再享受更短的沿岸航段與浮潛停留。",
    dest5_season: "四月至十月左右的旱季更受青睞。清晨通常最平靜；午後尤其在更暴露岸段可能增強。",
    dest5_anchorages: "天氣穩定時可用水晶灣及西岸鄰近海灣，需要過夜掩護時可回到倫邦岸島或峇里島東岸。",

    dest6_scenery: "阿馬爾菲海岸把粉彩小鎮疊在陡峭岩石上，第勒尼安海波光粼粼。檸檬梯田、崖邊公路與細小海灘幾乎層層相疊，波西塔諾、阿馬爾菲與海上卡普里的輪廓同框。",
    dest6_harbours: "阿馬爾菲、波西塔諾與卡普里在旺季很快客滿。許多遊艇外拋再小艇上岸，碼頭沒有空位時，以索倫托、卡普里或薩萊諾作為更實際的過夜選擇。",
    dest6_sailing: "短途風景航段，視野極佳，開闊處偶有湧浪。日子的重點是把握進港時機，並在熱鬧小鎮之間找到安靜的游泳停留。",
    dest6_season: "五月至六月、九月至十月初是甜蜜點。七八月依舊美麗但擁擠；請儘早訂泊位，或計劃外拋接駁。",
    dest6_anchorages: "天氣穩定時卡普里南北錨地、利加利群島附近，以及索倫托半島方向更有掩護的過夜角落。",

    dest7_scenery: "法國里維埃拉從松林環抱的小灣延伸到宏偉濱水——昂蒂布、坎城，以及傍晚變成金色的開闊海灣光線。山丘從水面後退，別墅與桅杆在前景。",
    dest7_harbours: "昂蒂布、坎城、尼斯與摩納哥提供完整碼頭服務，但高峰週競爭激烈。里維埃拉一週常混合一兩次碼頭過夜與更安靜的海灣停留。",
    dest7_sailing: "沿岸日程，夏季海風可靠，氣質精緻而熱鬧。可保持短途社交航段，也可沿經典藍色海岸線向西或向東延展。",
    dest7_season: "五月至十月。六月與九月常兼顧溫暖游泳與比七八月略輕的碼頭壓力。",
    dest7_anchorages: "萊蘭群島附近、昂蒂布錨地邊緣，以及主濱水過於熱鬧時靠近泰烏勒或費拉角的安靜小灣。",

    dest8_scenery: "杜布羅夫尼克的石牆幾乎從亞得里亞海升起，紅瓦屋頂、島嶼輪廓，以及晨光中近乎玻璃般青綠的清澈海水。",
    dest8_harbours: "老港氣氛十足但空間緊；ACI 與附近碼頭處理多數遊艇後勤。離開城牆明信片場景後，埃拉菲蒂群島是自然的下一站。",
    dest8_sailing: "經典亞得里亞跳島：短航段、清澈海水與石砌港口。夏季清晨風力偏輕，午後常有可靠的西北風。",
    dest8_season: "五月至十月。六月與九月尤其舒適；七八月碼頭最滿、游泳也最暖。",
    dest8_anchorages: "洛克魯姆附近、科洛切普與洛普德海灣，以及想遠離老城喧鬧過夜時更安靜的埃拉菲蒂角落。",

    dest9_scenery: "赫瓦爾混合薰衣草山丘、松蔭與面向帕克萊尼群島的華麗港鎮。海水以清澈聞名；從熱鬧濱水到空曠小灣，一小段小艇即可抵達。",
    dest9_harbours: "赫瓦爾鎮是社交中心，旺季週很早客滿。舊城港與更安靜的島嶼碼頭過夜更寬裕。",
    dest9_sailing: "輕鬆跳島日，短途可至維斯、科丘拉或布拉奇。午後可能增強；清晨常適合游泳—再移動的節奏。",
    dest9_season: "五月末至十月初。肩季更寬敞；盛夏熱鬧，最好保持靈活的港口計劃。",
    dest9_anchorages: "帕克萊尼群島小灣、帕爾米扎納附近，以及赫瓦爾南岸天氣穩定時的過夜海灣。",

    dest10_scenery: "科摩多乾燥山丘與赭色坡地遇見強勁藍色水道，礁盤貼近岸邊。風景比柔和潟湖熱帶更野性——陸上有科摩多龍，海上有流線，黃昏光線戲劇化。",
    dest10_harbours: "拉布安巴焦通常是門戶。進入園區後，遊艇使用指定錨地並謹慎小艇上岸；這裡不是碼頭跳轉式海岸。",
    dest10_sailing: "海流與風同樣重要。日程圍繞水道、潛水點與園區規則規劃，島嶼之間海水壯觀，有時也較活躍。",
    dest10_season: "四月至十一月是典型包船窗口，四月至六月與九月至十一月常因條件與人潮更受青睞。",
    dest10_anchorages: "林察與科摩多附近園區核准海灣、天氣穩定時粉紅沙灘附近，以及後勤或天氣需要時回到拉布安巴焦。",

    dest11_scenery: "塞席爾把巨大花崗岩與淺色沙灘、背後叢林綠意搭配在一起。島嶼彼此相近卻各有性格——每個錨地都是岩石、沙灘與青綠淺灘的明信片。",
    dest11_harbours: "馬埃島碼頭與維多利亞一帶處理抵達與補給。外島更多是天氣穩定時的錨地與度假村小艇，而非長時間靠泊。",
    dest11_sailing: "內島之間短途航段，信風條件通常宜人。能見度極好；過礁需要白天抵達，並仔細看海圖。",
    dest11_season: "大約四月至五月與十月至十一月過渡期更輕柔；一年中多數時間東南信風主導，決定哪一側海岸更舒適。",
    dest11_anchorages: "條件合適時的博瓦隆與安斯拉齊奧附近、普拉蘭與拉迪格錨地，以及礁緣內側抓力良好的沙地。",

    dest12_scenery: "英屬維京群島是緊湊的綠色山丘群島，淺色沙灘與受保護海峽相連。幾乎每個地平線都有另一座島，一週像穿過一連串輕鬆美麗的房間。",
    dest12_harbours: "托爾托拉羅德城與附近碼頭是經典起點。許多夜晚停在著名海灣的繫泊浮筒上，而非緊湊靠泊。",
    dest12_sailing: "信風航行中最友善的一種：視線可及的航段、穩定風力與大量午餐停留。適合想要航行體驗又不想漫長辛苦日的客人。",
    dest12_season: "十二月至四月是信風旺季。冬初與冬末可以極好；季節邊緣仍需留意熱帶風暴時段。",
    dest12_anchorages: "諾曼島 Bight、維京戈達北灣、約斯特范戴克白灣附近，以及其間無數海峽繫泊點。",

    dest13_scenery: "安地卡有開闊海灣、起伏山丘，以及以「每種心情都有一片沙灘」聞名的岸線——從熱鬧的英港到迎風側安靜小灣，外海有信風白浪。",
    dest13_harbours: "英港與法爾茅斯是歷史悠久的遊艇中心，服務齊全。從那裡一週可留在本地，也可伸向鄰近島嶼。",
    dest13_sailing: "穩定信風，有空間拉長航段。可保持溫和跳灣節奏，也可在客人想要更多風與水時享受更長日航。",
    dest13_season: "十二月至四月是經典窗口。肩季仍可很好，海水溫暖，港口略安靜。",
    dest13_anchorages: "英港附近、天氣穩定時的農薩奇灣，以及想要更平過夜水面時的西岸海灣。",

    dest14_scenery: "斐濟把礁門、綠色火山島與村落港口鋪展在廣闊大洋群島上。水的清澈與潟湖尺度，讓即使短途跳島也像一次正經遠征日。",
    dest14_harbours: "德納勞與維提島基地處理多數包船後勤。外島混合度假村碼頭與村落登岸——許可與當地禮儀很重要。",
    dest14_sailing: "過礁規劃與礁盤導航定義這一週。潟湖內可平靜；出潟湖後信風與湧浪提醒你這是開闊太平洋航行。",
    dest14_season: "五月至十月是更受青睞的旱季。清晨通常能見度最好，適合過礁。",
    dest14_anchorages: "天氣穩定時的馬馬努卡與亞薩瓦鏈海灣、礁線內側沙地，以及需要時回到維提島更受保護的水域。",

    dest15_scenery: "波拉波拉的潟湖坐落在堡礁之內，小島與高聳火山核心同框。色彩幾乎不真實——電光青綠淺灘對照深水道與綠峰。",
    dest15_harbours: "瓦伊塔佩是主要村鎮入口。許多遊艇更偏好潟湖錨地與小島小艇日，而非熱鬧碼頭生活。",
    dest15_sailing: "進入礁環後，日子是輕柔潟湖航行與游泳停留。進出礁門則是一週中真正嚴肅的導航時刻。",
    dest15_season: "五月至十月通常帶來更穩定的旱季模式。天氣窗口好時，潟湖一年多數時候都適合游泳。",
    dest15_anchorages: "小島邊緣的潟湖沙地抓力點、南側與東側遠離交通的潟湖角落，以及與度假村區域保持謹慎間距。",

    dest16_scenery: "米科諾斯有白牆港口、風車與熱鬧濱水，再往外是多風的愛琴海水道與短途可達的安靜小灣。光線硬而明亮；鎮上的夜晚可以很有電感。",
    dest16_harbours: "圖爾洛斯與老港一帶承接遊艇交通，但夏季泊位爭奪激烈。許多行程把米科諾斯當作華麗航點，而非長時間停留。",
    dest16_sailing: "梅爾泰米風可讓這裡成為活躍的航行場。計劃更早啟航，謹慎選擇下風岸，等船停妥後再用平靜游泳點犒勞客人。",
    dest16_season: "五月末至十月初。六月與九月通常比七八月梅爾泰米高峰週更友善。",
    dest16_anchorages: "風向合適時的奧爾諾斯及南岸鄰近海灣、提洛/里尼亞日訪附近，以及過夜掩護可跳往帕羅斯或錫羅斯。",

    dest17_scenery: "史普利特的羅馬港前面向布拉奇、赫瓦爾及更遠的亞得里亞島鏈，光線清澈，石砌濱水。城市充滿生氣；出海二十分鐘，水面便安靜成青綠藍色。",
    dest17_harbours: "史普利特與附近 ACI 碼頭是出色的後勤樞紐。客人可享受宮殿濱水，再迅速離開去島嶼過夜。",
    dest17_sailing: "教科書式亞得里亞包船節奏：短途跳島、游泳停留與港口晚餐。午後常有海風；清晨往往如鏡。",
    dest17_season: "五月至十月。六月與九月因溫暖又不至於盛夏最擁擠而廣受喜愛。",
    dest17_anchorages: "布拉奇南北海灣、紹爾塔更安靜的小灣，以及離開城市後經典的赫瓦爾方向。",

    dest18_scenery: "普吉東西岸混合安達曼沙灘、石灰岩懸崖與完備遊艇基建。從海上可見叢林山丘、長沙灘弧線，以及通向攀牙灣的峰林輪廓。",
    dest18_harbours: "Yacht Haven、Ao Po 與其他東岸碼頭是實用的包船基地。西岸沙灘多為日遊目的地，而非過夜靠泊。",
    dest18_sailing: "輕鬆日航前往島嶼與海灣，季風方向決定哪一側更舒適。多數週會把碼頭舒適與風景午餐錨地結合。",
    dest18_season: "十一月至四月是安達曼一側的主要旱季。聖誕至三月因清晨清澈特別受歡迎。",
    dest18_anchorages: "拉查島與 Doc Mai 附近、碼頭附近的東岸角落，以及預報穩定時的攀牙日停點。",

    dest19_scenery: "聖巴泰勒米在加勒比碧水之上升起綠色山丘，古斯塔維亞有精緻港口生活，著名沙灘短途即可抵達。島嶼精緻卻不丟失藍色水域的戲劇感。",
    dest19_harbours: "古斯塔維亞是標誌性港口，旺季週可能排得很滿。許多遊艇混合一晚港口與小島著名沙灘的小艇日。",
    dest19_sailing: "信風條件下短而有風格的航段。一週可留在本地，也可延伸至安圭拉、聖馬丁與鄰近島嶼。",
    dest19_season: "十二月至四月是旺季。肩季港口可稍安靜，游泳依舊溫暖。",
    dest19_anchorages: "古斯塔維亞附近、天氣穩定時的科隆比耶，以及想換節奏時短途前往鄰近島嶼錨地。",

    dest20_scenery: "賴阿特阿位於社會群島核心，擁有廣闊潟湖、小島邊緣，以及不同於純明信片波拉波拉的文化分量。山峰、礁盤與村落岸線共享同一地平線。",
    dest20_harbours: "烏圖羅阿是主要城鎮與遊艇服務中心。許多包船從這裡啟程，再經共享潟湖前往塔哈阿及更遠。",
    dest20_sailing: "潟湖航行的最佳形態——受保護水面、小島野餐日，以及出海時的過礁紀律。適合想要太平洋美景、每日航程又可控的客人。",
    dest20_season: "五月至十月通常是更偏好的旱季。天氣配合時，潟湖條件在更寬窗口內也可很好。",
    dest20_anchorages: "賴阿特阿—塔哈阿潟湖內的小島邊緣、抓力良好的沙地，以及遠離渡輪航線、適合過夜平靜的角落。"
  };

  const ms = {
    dest1_scenery: "Cinque Terre menyusun kampung berwarna di tebing Liguria yang curam, dengan kebun anggur berteres menurun ke laut biru dalam. Antara Vernazza, Manarola dan Riomaggiore, pantai berbatu, intim dan hampir teaterikal semasa matahari terbenam.",
    dest1_harbours: "Jeti kampung sangat kecil dan sering terdedah kepada alun. Kebanyakan charter menjadikan Portovenere atau La Spezia sebagai pangkalan kerja, kemudian tender ke pelabuhan Cinque Terre untuk makan tengah hari dan berjalan di darat.",
    dest1_sailing: "Hari-hari ialah hop pantai pendek, bukan batu laut terbuka. Jangka udara pagi ringan, bayu petang yang menguat, dan beberapa bahagian lebih terbuka apabila Scirocco mengangkat alun di sepanjang tebing.",
    dest1_season: "Mei hingga awal Oktober paling sesuai. Akhir Mei–Jun dan September biasanya lebih tenang daripada Julai–Ogos yang sesak, dengan air mandi hangat dan petang yang lebih jernih.",
    dest1_anchorages: "Gunakan roadstead Portovenere, pendekatan berhampiran taman laut Cinque Terre, dan sudut terlindung Teluk La Spezia apabila perlindungan bermalam penting.",

    dest2_scenery: "Dinding kaldera Santorini menjunam ke air Aegean yang dalam, dengan kampung putih tinggi di atas. Dari laut, pulau itu seperti amfiteater gunung berapi—batu hitam, bandar pucat, dan mangkuk biru antara Thira dan pulau luar.",
    dest2_harbours: "Athens dan pulau berdekatan mengendalikan trafik marina berat; Santorini sendiri sering jadi tender atau hentian singkat. Vlychada dan pendekatan kaldera ialah pintu masuk yat yang praktikal.",
    dest2_sailing: "Angin Meltemi boleh menjadikan saluran meriah pada musim panas. Laluan biasanya hop pulau dengan perancangan lee yang teliti, kemudian petang lebih tenang selepas bersembunyi di bawah tebing atau di teluk lebih sunyi.",
    dest2_season: "Akhir Mei hingga awal Oktober. Jun dan September sering memberi campuran terbaik air hangat dan angin yang boleh diurus; pertengahan musim panas perlukan mula lebih awal dan pelan perlindungan yang kukuh.",
    dest2_anchorages: "Roadstead kaldera dalam cuaca tenang, Vlychada untuk lebih perlindungan, dan hop singkat ke Ios, Folegandros atau Amorgos untuk air bermalam yang lebih sunyi.",

    dest3_scenery: "Teluk Phang Nga ialah hutan karst batu kapur yang bangkit dari air hijau jade—tebing curam, lagun tersembunyi dan tepi bakau yang hampir purba dalam ketenangan pagi.",
    dest3_harbours: "Marina Phuket dan kawasan Ao Po / Yacht Haven biasanya jadi pangkalan charter. Lawatan harian masuk ke teluk; bermalam lebih suka tepi yang tenang jauh dari laluan long-tail paling sibuk.",
    dest3_sailing: "Kebanyakan hari ialah motor-sail lembut atau bermotor antara karst di air rata. Navigasi visual dan berhati-hati tentang cetek serta sekatan taman, bukan kerja windward yang keras.",
    dest3_season: "November hingga April ialah musim kering klasik. Disember–Mac biasanya membawa pagi paling jernih dan ketenangan paling boleh diharap untuk hari lagun yang sempurna.",
    dest3_anchorages: "Tempat cuaca tenang di bawah karst, pendekatan Koh Panak, dan sudut tenang ke arah Koh Yao apabila anda mahu bermalam jauh dari kerumunan bot harian.",

    dest4_scenery: "Maldives ialah atol karang rendah dikelilingi pasir pucat dan lagun biru kehijauan. Dari dek, ufuk hampir hanya terumbu, langit dan air yang berubah warna dengan setiap meter kedalaman.",
    dest4_harbours: "Male’ dan resort berdekatan mengendalikan ketibaan; yat biasanya tinggal di luar terumbu atau di berth lagun yang ditetapkan. Larian tender ialah irama setiap hari.",
    dest4_sailing: "Laluan antara atol boleh terbuka dan bergoyang, kemudian tiba-tiba licin di dalam lagun. Kru masa laluan terumbu dengan cahaya dan air pasang; selepas masuk, hari ialah hop singkat dan renang panjang.",
    dest4_season: "Lebih kurang Disember hingga April untuk tempoh monsun timur laut paling kering. Bulan bahu masih boleh cemerlang jika anda terima lebih awan dan sel hujan sekali-sekala.",
    dest4_anchorages: "Tompok pasir lagun dilindungi di dalam garisan terumbu, tempat bermalam berhampiran resort yang diatur awal, dan sudut tenang dipilih untuk pegangan dan ruang swing.",

    dest5_scenery: "Pantai selatan dan barat Nusa Penida bangkit sebagai tebing pucat di atas saluran dalam dari Bali, dengan pantai putih di bawah bukit hijau dan air jernih yang bertukar dari biru kehijauan ke nila.",
    dest5_harbours: "Kebanyakan charter berpangkalan di pantai selatan atau timur Bali dan day-sail atau bermalam ke Penida. Jeti tempatan kecil; tender ke pendaratan pantai biasa.",
    dest5_sailing: "Saluran Bali–Penida boleh mengalir deras. Rancang lintasan untuk tingkap yang lebih baik, kemudian nikmati kaki pantai lebih pendek dan hentian snorkel setelah di lee pulau.",
    dest5_season: "Musim kering sekitar April–Oktober digemari. Pagi sering paling tenang; petang boleh menguat, terutamanya di pantai lebih terdedah.",
    dest5_anchorages: "Crystal Bay dan teluk pantai barat berdekatan dalam cuaca tenang, serta pulangan ke Nusa Lembongan atau pantai timur Bali apabila perlindungan bermalam diperlukan.",

    dest6_scenery: "Pantai Amalfi menyusun bandar pastel di batu menegak di atas Laut Tyrrhenian yang berkilau. Teras lemon, jalan tebing dan pantai kecil hampir bertindih antara Positano, Amalfi dan siluet Capri di luar pantai.",
    dest6_harbours: "Amalfi, Positano dan Capri cepat penuh pada musim puncak. Banyak yat berdiri di luar dan tender masuk, menggunakan Sorrento, Capri atau Salerno sebagai pilihan bermalam lebih praktikal apabila ruang jeti habis.",
    dest6_sailing: "Hop pendek yang indah dengan pemandangan spektakular dan alun sekali-sekala di bahagian terbuka. Hari tentang masa pendekatan pelabuhan dan mencari hentian renang tenang antara bandar sibuk.",
    dest6_season: "Mei–Jun dan September–awal Oktober ialah titik manis. Julai–Ogos cantik tetapi sesak; tempah berth awal atau rancang untuk tender.",
    dest6_anchorages: "Roadstead selatan dan utara Capri dalam cuaca tenang, pendekatan Li Galli, dan sudut terlindung ke arah semenanjung Sorrento untuk bermalam.",

    dest7_scenery: "Riviera Perancis berjalan dari teluk bersandar pain ke waterfront megah—Antibes, Cannes dan cahaya teluk terbuka yang bertukar emas pada petang. Bukit undur dari air dengan villa dan tiang yat di latar depan.",
    dest7_harbours: "Antibes, Cannes, Nice dan Monaco menawarkan perkhidmatan marina penuh, tetapi minggu puncak kompetitif. Minggu Riviera sering campur satu atau dua malam marina dengan tinggalan teluk yang lebih tenang.",
    dest7_sailing: "Hari pantai dengan bayu musim panas yang boleh diharap dan rasa digilap, sibuk. Anda boleh kekalkan kaki pendek dan sosial, atau regangkan barat dan timur sepanjang garisan Côte d’Azur klasik.",
    dest7_season: "Mei hingga Oktober. Jun dan September sering mengimbang renang hangat dengan tekanan pelabuhan sedikit kurang daripada kemuncak Julai dan Ogos.",
    dest7_anchorages: "Pendekatan Îles de Lérins, tepi roadstead Antibes, dan teluk lebih tenang ke arah Théoule atau Cap Ferrat apabila waterfront utama terlalu meriah.",

    dest8_scenery: "Tembok batu Dubrovnik bangkit terus dari Adriatik, dengan bumbung terracotta, siluet pulau dan air jernih yang hampir hijau kaca dalam cahaya pagi.",
    dest8_harbours: "Pelabuhan lama penuh suasana tetapi sempit; ACI dan marina berdekatan mengendalikan kebanyakan logistik yat. Pulau Elafiti menjadi hentian semula jadi seterusnya selepas kad pos tembok kota.",
    dest8_sailing: "Hop pulau Adriatik klasik: kaki pendek, air jernih, dan pelabuhan batu. Angin pagi sering lembut dengan maestral petang yang boleh diharap pada musim panas.",
    dest8_season: "Mei–Oktober. Jun dan September sangat menyenangkan; Julai–Ogos membawa jeti paling penuh dan renangan paling hangat.",
    dest8_anchorages: "Pendekatan Lokrum, teluk Koločep dan Lopud, dan sudut Elafiti lebih tenang apabila anda mahu bermalam jauh dari hiruk-pikuk bandar lama.",

    dest9_scenery: "Hvar mencampur bukit lavender, teduhan pain dan bandar pelabuhan glamor menghadap pulau Pakleni. Air terkenal jernih; garis pantai bertukar dari waterfront sibuk ke teluk kosong dalam tender singkat.",
    dest9_harbours: "Hvar Town ialah hab sosial dan penuh awal pada minggu puncak. Stari Grad dan jeti pulau yang lebih tenang memberi lebih ruang untuk bermalam.",
    dest9_sailing: "Hari pulau mudah dengan hop singkat ke Vis, Korčula atau Brač. Petang boleh menguat; pagi sering sempurna untuk laluan renang-dan-gerak.",
    dest9_season: "Akhir Mei hingga awal Oktober. Minggu bahu terasa lebih lapang; pertengahan musim panas meriah dan terbaik dengan pelan pelabuhan yang fleksibel.",
    dest9_anchorages: "Teluk pulau Pakleni, pendekatan Palmižana, dan teluk cuaca tenang di pantai selatan Hvar untuk malam lebih sunyi.",

    dest10_scenery: "Bukit kering dan cerun oker Komodo bertemu saluran biru kuat dan terumbu dekat pantai. Landskap terasa lebih liar daripada tropika lagun lembut—komodo di darat, garis arus di laut, dan cahaya dramatik semasa senja.",
    dest10_harbours: "Labuan Bajo biasanya pintu masuk. Di dalam taman, yat menggunakan sauh yang ditetapkan dan tender dengan berhati-hati; ini bukan pantai hop marina.",
    dest10_sailing: "Arus sama pentingnya dengan angin. Hari dirancang sekitar laluan, tapak selam dan peraturan taman, dengan air spektakular tetapi kadang-kadang meriah antara pulau.",
    dest10_season: "April–November ialah tingkap charter tipikal, dengan April–Jun dan September–November sering digemari untuk keadaan dan kurang orang.",
    dest10_anchorages: "Teluk diluluskan taman berhampiran Rinca dan Komodo, pendekatan Pink Beach dalam cuaca tenang, dan pulangan ke Labuan Bajo apabila logistik atau cuaca menuntut.",

    dest11_scenery: "Seychelles memasangkan batu granit besar dengan pantai pucat dan hijau hutan di belakangnya. Pulau terasa dekat tetapi berbeza—setiap sauh kad pos batu, pasir dan cetek biru kehijauan.",
    dest11_harbours: "Marina Mahé dan kawasan Victoria mengendalikan ketibaan dan bekalan. Pulau luar lebih tentang sauh cuaca tenang dan tender resort daripada tinggalan jeti panjang.",
    dest11_sailing: "Laluan singkat antara pulau dalam dengan keadaan perdagangan biasanya menyenangkan. Jarak pandang cemerlang; terumbu meminta ketibaan siang dan mata teliti pada plotter.",
    dest11_season: "Lebih kurang April–Mei dan Oktober–November untuk peralihan lebih ringan; perdagangan tenggara mendominasi sebahagian besar tahun dan membentuk pantai mana yang paling selesa.",
    dest11_anchorages: "Pendekatan Beau Vallon dan Anse Lazio dalam keadaan betul, roadstead Praslin dan La Digue, dan tompok pasir dipilih untuk pegangan di dalam pinggir terumbu.",

    dest12_scenery: "Kepulauan Virgin British ialah kepulauan padat bukit hijau, pantai pucat dan selat terlindung. Hampir setiap ufuk memegang pulau lain, jadi minggu terasa seperti rantaian bilik yang mudah dan indah.",
    dest12_harbours: "Road Town, Tortola dan marina berdekatan ialah permulaan klasik. Banyak malam dihabiskan pada mooring di teluk terkenal, bukan berth rapat di sisi.",
    dest12_sailing: "Pelayaran angin perdagangan paling mesra: laluan nampak mata, bayu stabil, dan banyak hentian makan tengah hari. Sesuai untuk tetamu yang mahu belayar tanpa hari panjang yang sukar.",
    dest12_season: "Disember hingga April ialah musim perdagangan puncak. Awal dan akhir musim sejuk boleh sangat baik; sentiasa pantau masa ribut tropika di tepi musim.",
    dest12_anchorages: "The Bight di Norman Island, North Sound Virgin Gorda, pendekatan White Bay Jost Van Dyke, dan mooring selat yang tidak terkira di antaranya.",

    dest13_scenery: "Antigua menawarkan teluk terbuka, bukit bergulung dan garis pantai terkenal mempunyai pantai untuk setiap mood—dari English Harbour yang meriah ke teluk tenang angin perdagangan dengan buih putih di luar.",
    dest13_harbours: "English Harbour dan Falmouth ialah pusat yat bersejarah dengan perkhidmatan penuh. Dari situ seminggu boleh kekal tempatan atau regang ke pulau jiran.",
    dest13_sailing: "Perdagangan stabil dan ruang untuk regangkan kaki. Anda boleh kekalkan rentak hop teluk lembut atau nikmati day sail lebih panjang apabila tetamu mahu lebih angin dan air.",
    dest13_season: "Disember–April ialah tingkap klasik. Bulan bahu masih boleh cemerlang dengan air hangat dan pelabuhan sedikit lebih tenang.",
    dest13_anchorages: "Pendekatan English Harbour, Nonsuch Bay dalam cuaca tenang, dan teluk pantai barat apabila anda mahu air bermalam lebih rata.",

    dest14_scenery: "Fiji merebakkan laluan terumbu, pulau gunung berapi hijau dan pelabuhan kampung merentasi kumpulan lautan yang luas. Kejernihan air dan skala lagun menjadikan hop singkat pun seperti hari ekspedisi yang sebenar.",
    dest14_harbours: "Pangkalan Denarau dan Viti Levu mengendalikan kebanyakan logistik charter. Pulau luar campur dok resort dengan pendaratan kampung—keizinan dan adab tempatan penting.",
    dest14_sailing: "Perancangan laluan dan navigasi terumbu mentakrifkan minggu. Di dalam lagun air boleh tenang; di luar, perdagangan dan alun mengingatkan ini pelayaran Pasifik terbuka.",
    dest14_season: "Mei–Oktober ialah musim kering yang digemari. Pagi sering memberi jarak pandang terbaik untuk laluan terumbu.",
    dest14_anchorages: "Teluk rantaian Mamanuca dan Yasawa dalam cuaca tenang, tompok pasir di dalam garisan terumbu, dan pulangan ke air Viti Levu lebih terlindung apabila diperlukan.",

    dest15_scenery: "Lagun Bora Bora duduk di dalam terumbu penghalang dengan pulau Motu dan teras gunung berapi yang menjulang. Palet hampir tidak nyata—cetek biru elektrik berbanding laluan dalam dan puncak hijau.",
    dest15_harbours: "Vaitape ialah pintu masuk kampung utama. Banyak yat lebih suka sauh lagun dan hari tender Motu daripada kehidupan jeti yang sibuk.",
    dest15_sailing: "Setelah di dalam terumbu, hari ialah layar lagun lembut dan hentian renang. Memasuki dan meninggalkan laluan ialah saat navigasi serius minggu itu.",
    dest15_season: "Mei–Oktober umumnya membawa corak musim kering lebih tenang. Lagun kekal sesuai renang sebahagian besar tahun dalam tingkap cuaca baik.",
    dest15_anchorages: "Pegangan pasir lagun berhampiran tepi Motu, sudut lagun selatan dan timur jauh dari trafik, dan jarak berhati-hati dari zon resort.",

    dest16_scenery: "Mykonos menunjukkan pelabuhan putih, kincir angin dan waterfront sibuk, kemudian membuka ke saluran Aegean berangin dan teluk lebih tenang hop singkat jauh. Cahaya keras dan cemerlang; malam di bandar boleh terasa elektrik.",
    dest16_harbours: "Tourlos dan kawasan pelabuhan lama mengendalikan trafik yat, tetapi berth musim panas diperebutkan. Banyak jadual menggunakan Mykonos sebagai titik glamor, bukan tinggalan panjang.",
    dest16_sailing: "Meltemi boleh menjadikan ini medan belayar yang meriah. Rancang mula lebih awal, pilih pantai lee dengan teliti, dan ganjar tetamu dengan hentian renang tenang setelah yat tersusun.",
    dest16_season: "Akhir Mei–awal Oktober. Jun dan September sering terasa lebih baik daripada minggu Meltemi puncak Julai–Ogos.",
    dest16_anchorages: "Ornos dan teluk pantai selatan berdekatan dalam angin yang betul, pendekatan Rhenia / Delos untuk lawatan harian, dan hop ke Paros atau Syros untuk perlindungan bermalam.",

    dest17_scenery: "Hadapan pelabuhan Rom Split menghadapi rantaian pulau Adriatik—Brač, Hvar dan seterusnya—di bawah cahaya jernih dan waterfront batu. Bandar terasa hidup; dua puluh minit keluar, air bertukar tenang dan hijau-biru.",
    dest17_harbours: "Split dan marina ACI berdekatan ialah hab logistik cemerlang. Tetamu boleh nikmati waterfront istana, kemudian cepat berlepas untuk malam pulau.",
    dest17_sailing: "Rentak charter Adriatik buku teks: hop pulau singkat, hentian renang, dan makan malam pelabuhan. Bayu petang biasa; pagi sering seperti kaca.",
    dest17_season: "Mei–Oktober. Jun dan September digemari luas kerana kehangatan tanpa kesesakan penuh pertengahan musim panas.",
    dest17_anchorages: "Teluk selatan dan utara Brač, teluk lebih tenang Šolta, dan pendekatan Hvar klasik setelah meninggalkan bandar.",

    dest18_scenery: "Pantai barat dan timur Phuket mencampur pantai Andaman, tebing batu kapur dan infrastruktur yat yang sibuk. Dari air anda melihat bukit hutan, lengkok pasir panjang dan siluet karst yang menuju Phang Nga.",
    dest18_harbours: "Yacht Haven, Ao Po dan marina pantai timur lain ialah pangkalan charter praktikal. Pantai barat sering destinasi harian, bukan tinggalan jeti bermalam.",
    dest18_sailing: "Day sail mudah ke pulau dan teluk, dengan arah monsun membentuk pantai mana yang selesa. Kebanyakan minggu menggabungkan keselesaan marina dengan sauh makan tengah hari yang indah.",
    dest18_season: "November–April ialah musim kering utama di sisi Andaman. Krismas hingga Mac sangat popular untuk pagi yang jernih.",
    dest18_anchorages: "Pendekatan Koh Racha dan Koh Doc Mai, sudut pantai timur berhampiran marina, dan hentian harian Phang Nga apabila ramalan tenang.",

    dest19_scenery: "St. Barths bangkit dalam bukit Caribbean hijau di atas air biru kehijauan, dengan kehidupan pelabuhan chic di Gustavia dan larian pantai terbuka sekejap bermotor jauh. Pulau terasa digilap tanpa hilang drama air biru.",
    dest19_harbours: "Gustavia ialah pelabuhan ikonik dan boleh padat pada minggu puncak. Banyak yat campur malam pelabuhan dengan hari tender ke pantai terkenal pulau.",
    dest19_sailing: "Larian pendek bergaya dalam keadaan perdagangan. Mudah kekalkan minggu tempatan, atau lanjut ke Anguilla, St. Martin dan pulau jiran.",
    dest19_season: "Disember–April ialah musim tinggi. Tempoh bahu boleh lebih tenang di pelabuhan sambil masih menawarkan renang hangat.",
    dest19_anchorages: "Pendekatan Gustavia, Colombier dalam cuaca tenang, dan hop singkat ke roadstead pulau jiran apabila anda mahu tukar rentak.",

    dest20_scenery: "Raiatea duduk di jantung Society Islands, dengan lagun luas, tepi Motu dan berat budaya yang berbeza daripada Bora Bora kad pos sahaja. Puncak, terumbu dan pantai kampung berkongsi ufuk yang sama.",
    dest20_harbours: "Uturoa ialah bandar utama dan pusat perkhidmatan yat. Banyak charter bermula di sini, kemudian merentasi lagun dikongsi ke arah Taha’a dan seterusnya.",
    dest20_sailing: "Pelayaran lagun terbaik—air terlindung, hari picnic Motu, dan disiplin laluan terumbu apabila keluar. Sesuai untuk tetamu yang mahu keindahan Pasifik dengan kaki harian yang boleh diurus.",
    dest20_season: "Mei–Oktober biasanya keutamaan musim kering. Keadaan lagun boleh cemerlang merentas tingkap lebih luas apabila cuaca bekerjasama.",
    dest20_anchorages: "Tepi Motu di dalam lagun Raiatea–Taha’a, tompok pasir dengan pegangan baik, dan sudut lebih tenang jauh dari laluan feri untuk ketenangan bermalam."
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
