const EMBED_MAPS={"mapimg":{"Mirage":"/img/maps/Mirage.jpg","Inferno":"/img/maps/Inferno.jpg","Dust2":"/img/maps/Dust2.jpg"},"radar":{"Mirage":"/img/radar/Mirage.png","Inferno":"/img/radar/Inferno.jpg","Dust2":"/img/radar/Dust2.jpg"},"badge":{"Inferno":"/img/badges/Inferno.png","Dust2":"/img/badges/Dust2.png"}};
const EMBED_POS={"Mirage": [{"x": 42, "y": 45}, {"x": 51, "y": 57}, {"x": 43, "y": 73}, {"x": 42, "y": 62}, {"x": 23, "y": 29}], "Inferno": [{"x": 50.3, "y": 37.3}, {"x": 48.8, "y": 22.1}, {"x": 79.1, "y": 51.9}, {"x": 84.0, "y": 82.7}, {"x": 68.4, "y": 78.8}], "Dust2": [{"x": 85.9, "y": 34.6}, {"x": 62.8, "y": 29.0}, {"x": 45.8, "y": 34.6}, {"x": 12.4, "y": 44.5}, {"x": 18.0, "y": 20.4}]};
const EMBED_LOGOS=[{"n":"Team Vitality","src":"/img/teams/Team-Vitality.png"},{"n":"MOUZ","src":"/img/teams/MOUZ.png"},{"n":"Team Spirit","src":"/img/teams/Team-Spirit.png"},{"n":"Aurora Gaming","src":"/img/teams/Aurora-Gaming.png"},{"n":"Natus Vincere","src":"/img/teams/Natus-Vincere.png"},{"n":"G2 Esports","src":"/img/teams/G2-Esports.png"},{"n":"Team Liquid","src":"/img/teams/Team-Liquid.png"},{"n":"The MongolZ","src":"/img/teams/The-MongolZ.png"},{"n":"Team Falcons","src":"/img/teams/Team-Falcons.png"},{"n":"FaZe Clan","src":"/img/teams/FaZe-Clan.png"},{"n":"3DMAX","src":"/img/teams/3DMAX.png"},{"n":"Virtus.pro","src":"/img/teams/Virtus-pro.png"},{"n":"paiN Gaming","src":"/img/teams/paiN-Gaming.png"},{"n":"FURIA","src":"/img/teams/FURIA.png"},{"n":"MIBR","src":"/img/teams/MIBR.png"},{"n":"M80","src":"/img/teams/M80.png"},{"n":"OG","src":"/img/teams/OG.png"},{"n":"HEROIC","src":"/img/teams/HEROIC.png"},{"n":"Metizport","src":"/img/teams/Metizport.png"},{"n":"Nemiga Gaming","src":"/img/teams/Nemiga-Gaming.png"},{"n":"BetBoom Team","src":"/img/teams/BetBoom-Team.png"},{"n":"B8","src":"/img/teams/B8.png"},{"n":"Complexity","src":"/img/teams/Complexity.png"},{"n":"Wildcard","src":"/img/teams/Wildcard.png"},{"n":"NRG","src":"/img/teams/NRG.png"},{"n":"Imperial Esports","src":"/img/teams/Imperial-Esports.png"},{"n":"Fluxo","src":"/img/teams/Fluxo.png"},{"n":"BESTIA","src":"/img/teams/BESTIA.png"},{"n":"Chinggis Warriors","src":"/img/teams/Chinggis-Warriors.png"},{"n":"Lynn Vision Gaming","src":"/img/teams/Lynn-Vision-Gaming.png"},{"n":"FlyQuest","src":"/img/teams/FlyQuest.png"},{"n":"TYLOO","src":"/img/teams/TYLOO.png"}];

// ===== DADOS + MOTOR =====
// pool Active Duty atual (o Cache entrou no lugar do Overpass em 8/jul/2026; o Train saiu em jan/2026)
const MAPS = ["Ancient", "Anubis", "Cache", "Dust2", "Inferno", "Mirage", "Nuke"];

// Top 200 por Rating 1.0 em hltv.org/stats/players (CS2 + CSGO): nome, país, mapas, K/D, rating
const HLTV_DATA = `ZywOo,FR,1750,1.40,1.27|donk,RU,845,1.30,1.26|s1mple,UA,1955,1.33,1.23|sh1ro,RU,1566,1.43,1.21|m0NESY,RU,992,1.34,1.20|deko,RU,1199,1.34,1.20|d4v41,MY,308,1.27,1.18|molodoy,KZ,540,1.31,1.18|smooya,GB,1427,1.27,1.17|Alv,RU,341,1.27,1.17|try,AR,993,1.28,1.16|SENSEi,UA,623,1.35,1.16|DANK1NG,CN,465,1.25,1.16|cosmeeeN,RO,319,1.20,1.16|degster,RU,1019,1.27,1.16|blameF,DK,1774,1.27,1.16|sterling,NZ,1024,1.28,1.16|kyousuke,RU,496,1.16,1.15|w0nderful,UA,934,1.29,1.15|gr1ks,BY,784,1.27,1.15|XANTARES,TR,2605,1.19,1.15|ANa,RO,380,1.26,1.15|device,DK,2511,1.24,1.15|kaze,MY,1369,1.27,1.15|vicu,PL,347,1.23,1.14|Benkai,SG,603,1.20,1.14|ArtFr0st,RU,995,1.32,1.14|dizzyLife,AU,345,1.22,1.14|NiKo,BA,2376,1.18,1.14|dea,RU,550,1.23,1.14|junior,US,1351,1.27,1.13|mhL,PL,1080,1.21,1.13|regali,RO,769,1.23,1.13|KSCERATO,BR,1710,1.24,1.13|BnTeT,ID,1213,1.20,1.13|Luken,AR,620,1.19,1.13|Texta,AU,820,1.15,1.13|JamYoung,CN,986,1.19,1.13|Pose1doNN,US,437,1.20,1.13|Jame,RU,2087,1.30,1.12|Woro2k,UA,1358,1.20,1.12|XigN,KR,863,1.17,1.12|nettik,NZ,752,1.19,1.12|Chucky,BE,532,1.26,1.12|adeX,RO,309,1.15,1.12|h4rn,BG,1116,1.24,1.12|oskar,CZ,2272,1.19,1.12|torzsi,HU,1222,1.23,1.12|liTTle,RU,458,1.20,1.12|Vej,TR,355,1.18,1.12|forsyy,CZ,1523,1.24,1.12|kennyS,FR,1991,1.20,1.12|FenomeN,BY,958,1.26,1.12|ropz,EE,1938,1.21,1.12|ju1ces,AU,405,1.18,1.12|Jamppi,FI,503,1.16,1.12|wrath,US,525,1.13,1.12|sk0R,MN,871,1.15,1.12|DGL,PL,415,1.21,1.11|Sico,NZ,1048,1.23,1.11|frozen,SK,1972,1.17,1.11|coldzera,BR,2143,1.20,1.11|PTC,TH,476,1.18,1.11|ZELIN,PT,322,1.15,1.11|znxxX,BY,351,1.22,1.11|ICY,KZ,583,1.24,1.11|Freeman,HK,901,1.16,1.11|hype,SE,399,1.19,1.11|jambo,UA,903,1.18,1.11|m1N1,LB,478,1.20,1.11|MartinezSa,ES,889,1.22,1.11|youka,RU,426,1.20,1.11|z4KR,CN,889,1.17,1.11|nawwk,SE,1844,1.23,1.11|z1k4,RU,530,1.19,1.11|dream3r,BG,1429,1.20,1.11|El1an,RU,1899,1.20,1.11|FREDDyFROG,SE,1208,1.18,1.11|splashske,SG,769,1.14,1.11|mantuu,PL,1292,1.19,1.11|r1nkle,UA,952,1.18,1.10|TenZ,CA,401,1.12,1.10|xeta,KR,351,1.16,1.10|topo,RU,348,1.22,1.10|xsepower,RU,1419,1.22,1.10|GuardiaN,SK,1681,1.18,1.10|SunPayus,ES,1016,1.21,1.10|empathy,US,359,1.07,1.10|woxic,TR,1924,1.19,1.10|mertz,DK,995,1.16,1.10|f0rest,SE,2117,1.16,1.10|saffee,BR,1032,1.18,1.10|Olivia,TH,639,1.14,1.10|WARDELL,CA,609,1.17,1.10|dgt,UY,1177,1.19,1.10|HEN1,BR,1808,1.23,1.10|XELLOW,RO,2176,1.15,1.10|lattykk,RU,899,1.21,1.10|vsm,BR,1272,1.13,1.10|headtr1ck,UA,921,1.21,1.10|kNgV-,BR,1044,1.15,1.10|zevy,BR,1158,1.19,1.10|poizon,BG,1141,1.15,1.10|nqz,BR,1040,1.22,1.10|zorte,RU,1703,1.20,1.10|Twistzz,CA,2163,1.16,1.10|INS,AU,1515,1.14,1.10|witz,PH,336,1.17,1.10|XotiC,US,476,1.15,1.10|history,BR,641,1.20,1.10|asap,AU,841,1.15,1.10|decenty,BR,1057,1.16,1.10|podi,FI,886,1.21,1.10|nicoodoz,DK,1735,1.17,1.10|moose,CA,752,1.16,1.10|sl3nd,HU,783,1.20,1.10|chelleos,NZ,1122,1.14,1.10|zAAz,LB,429,1.12,1.10|xccurate,ID,698,1.15,1.09|mixwell,ES,840,1.13,1.09|oSee,US,1744,1.18,1.09|PwnAlone,US,1272,1.16,1.09|ekul,AU,460,1.12,1.09|joel,SE,436,1.12,1.09|swag,US,576,1.17,1.09|slaxz-,DE,1882,1.19,1.09|BiBiAhn,AU,337,1.11,1.09|allu,FI,2097,1.16,1.09|Brehze,US,1584,1.13,1.09|slaxejezzz,RU,359,1.13,1.09|Nivera,BE,414,1.16,1.09|saadzin,BR,895,1.22,1.09|khaN,KZ,856,1.18,1.09|insani,BR,916,1.12,1.09|nilo,SE,1108,1.13,1.09|PALM1,SE,343,1.11,1.09|JUGi,DK,940,1.18,1.09|sliimey,AU,452,1.14,1.09|Vexite,AU,908,1.11,1.09|hades,PL,1544,1.17,1.09|Burmylov,UA,625,1.15,1.09|cass1n,BR,725,1.21,1.09|mag1k3Y,KZ,522,1.19,1.09|ryx,US,491,1.14,1.09|kashl1d,RU,547,1.20,1.09|GeT_RiGhT,SE,1770,1.14,1.09|nardes,BR,335,1.17,1.09|aliStair,AU,1625,1.17,1.09|zehN,FI,1181,1.13,1.09|syrsoN,DE,2050,1.15,1.09|draken,SE,2054,1.17,1.09|shadiy,LV,401,1.14,1.09|flayy,PL,792,1.16,1.09|eraa,SE,1618,1.15,1.09|dumau,BR,1318,1.15,1.09|Jee,CN,540,1.19,1.09|mini,TR,353,1.10,1.09|ScreaM,BE,1440,1.12,1.09|huNter-,BA,2202,1.12,1.09|BL1TZ,AU,740,1.13,1.09|rud,LV,297,1.13,1.09|nex,DE,1074,1.13,1.09|Jimpphat,FI,941,1.17,1.09|GooseBreeder,CA,412,1.13,1.09|lollipop21k,BY,1630,1.11,1.08|erkaSt,MN,1156,1.12,1.08|Sayf,SE,346,1.11,1.08|frontales,RU,411,1.19,1.08|Xeppaa,US,367,1.11,1.08|keiz,BR,325,1.21,1.08|Senzu,MN,638,1.11,1.08|Dawy,UA,521,1.10,1.08|ottoNd,FI,1150,1.16,1.08|Spinx,IL,1171,1.14,1.08|xm1nd,RU,393,1.17,1.08|DJOXiC,RS,489,1.15,1.08|ogwizard,US,480,1.18,1.08|Savage,CN,836,1.14,1.08|fer,BR,1475,1.11,1.08|Machinegun,MN,431,1.09,1.08|cairne,UA,554,1.12,1.08|Ax1Le,RU,1743,1.13,1.08|supLexN1,BR,474,1.17,1.08|Annihilation,MN,576,1.17,1.08|stressarN,MK,437,1.13,1.08|keev,DE,594,1.12,1.08|Farlig,DK,881,1.14,1.08|sergej,FI,776,1.14,1.08|Flierax,UA,525,1.20,1.08|Detrony,ZA,413,1.12,1.08|BOROS,JO,886,1.05,1.08|SNk,KG,334,1.12,1.08|anarkez,IL,1087,1.13,1.08|Kvem,UA,968,1.09,1.08|HeCkBNk,RU,329,1.15,1.08|jayzaR,SE,667,1.10,1.08|ShahZaM,US,966,1.13,1.08|EliGE,US,2315,1.10,1.08|CeRq,BG,1873,1.15,1.08|JBOEN,DK,482,1.14,1.08|FalleN,BR,1900,1.07,1.05|fnx,BR,1100,1.05,1.03|TACO,BR,1500,0.99,0.99|pashaBiceps,PL,1500,1.02,1.01|TaZ,PL,1400,1.00,0.99|NEO,PL,1550,1.06,1.05|Snax,PL,1700,1.08,1.06|olofmeister,SE,1300,1.13,1.10|KRIMZ,SE,2100,1.12,1.07|JW,SE,1600,1.07,1.05|flusha,SE,1400,1.10,1.07|dupreeh,DK,2600,1.09,1.05|Xyp9x,DK,2400,1.05,1.03|gla1ve,DK,2200,0.95,0.96|Magisk,DK,2200,1.12,1.07|karrigan,DK,2600,0.93,0.95|apEX,FR,2400,1.00,0.99|shox,FR,1900,1.09,1.06|NBK-,FR,1700,1.05,1.02|Edward,UA,1700,1.02,1.00|Zeus,UA,1800,0.95,0.96|markeloff,UA,700,1.09,1.06|electronic,RU,2300,1.15,1.11|seized,RU,1300,1.07,1.04|rain,NO,2700,1.08,1.05|NAF,CA,2000,1.17,1.10|stewie2K,US,1500,1.02,1.01|autimatic,US,1300,1.12,1.07|tarik,US,900,1.02,1.00|HObbit,KZ,1500,1.08,1.06|yuurih,BR,1500,1.12,1.08|arT,BR,1600,0.98,0.99|boltz,BR,1100,1.03,1.02|Xizt,SE,1500,0.99,0.99|Hiko,US,600,1.04,1.02`;
// modo Lendas: os nomes mais marcantes do CS:GO e do CS2 (números de carreira aproximados da HLTV)
const LEGENDS = "FalleN GeT_RiGhT coldzera device f0rest ZywOo s1mple dupreeh olofmeister NEO fer markeloff Xyp9x JW stewie2K shox gla1ve electronic Edward TACO fnx NiKo kennyS TaZ pashaBiceps Dosia HObbit sh1ro Magisk Kjaerbye KRIMZ flusha pronax apEX Happy NBK- GuardiaN Zeus KSCERATO yuurih boltz arT VINI YEKINDAR m0NESY JaCkz cadiaN stavn rain jkaem Perfecto Boombl4 flamie NAF Twistzz EliGE nitr0 autimatic AdreN Snax byali sdy Jame Spinx donk SpawN".split(" ").concat(["cogu","KIKO","HeatoN","Potti","elemeNt","bruno","nak","BTT","bit","gaules","fRoD","Ksharp","n0thing","Warden","zet","MJE","Roman R.","REAL","ton"]);
const PEAK = new Set("FalleN fnx TACO pashaBiceps TaZ NEO Snax olofmeister KRIMZ JW flusha dupreeh Xyp9x gla1ve Magisk karrigan apEX shox NBK- Edward Zeus markeloff electronic seized rain NAF stewie2K autimatic tarik HObbit yuurih arT boltz Xizt Hiko".split(" "));
const IGLS = new Set("FalleN TaZ gla1ve karrigan Zeus apEX Xizt seized NBK- boltz arT tarik".split(" "));

// a HLTV não diz a função; marcamos as que conhecemos, o resto é Rifler
const ROLE_SETS = {
  AWP: "FalleN JW markeloff ZywOo s1mple sh1ro m0NESY molodoy smooya degster w0nderful device Jame torzsi kennyS nawwk woxic SunPayus headtr1ck nicoodoz oskar hades syrsoN Jee GuardiaN mantuu saffee cass1n JUGi allu Sico aliStair sterling r1nkle draken CeRq HEN1 lollipop21k ICY",
  Entry: "stewie2K Edward Snax donk XANTARES kyousuke Brehze fer dumau flayy",
  Lurker: "Xyp9x NEO ropz Spinx f0rest GeT_RiGhT",
  Support: "dupreeh Magisk rain NAF autimatic tarik HObbit yuurih boltz flusha TACO pashaBiceps TaZ NBK- Hiko seized Xizt Ax1Le insani nilo Jimpphat karrigan gla1ve Zeus apEX shox",
};
const ROLE_OF = {};
Object.entries(ROLE_SETS).forEach(([r, s]) => s.split(" ").forEach(n => ROLE_OF[n] = r));

const ROLE_PT = { AWP: "AWP", Entry: "Entry", Rifler: "Rifler", Lurker: "Lurker", Support: "Suporte" };
const ROLE_MOD = {
  AWP:    { aim: 2,  sense: 0,  util: -4, clutch: 1,  consist: 2 },
  Entry:  { aim: 3,  sense: -2, util: -1, clutch: -2, consist: -3 },
  Rifler: { aim: 0,  sense: 1,  util: 1,  clutch: 0,  consist: 0 },
  Lurker:  { aim: 0,  sense: 3,  util: -2, clutch: 4,  consist: -1 },
  Support: { aim: -2, sense: 1,  util: 4,  clutch: -1, consist: 2 },
};
// posições: cada mapa tem 5, cada uma de um tipo
const POS_TYPES = {
  meio:      { label: "Meio",          role: "Rifler",  desc: "controle do meio; no TR, abre o mapa pelo meio" },
  angulo:    { label: "Ângulo aberto", role: "Rifler",  desc: "ângulo longo; o lugar natural do AWP" },
  ancora:    { label: "Âncora",        role: "Lurker",  desc: "segura o bomb sozinho; no TR, faz o lurk" },
  rotacao:   { label: "Rotação",       role: "Support", desc: "ajuda os dois bombs; no TR, trade e utilitária" },
  agressivo: { label: "Agressivo",     role: "Entry",   desc: "pega info cedo; no TR, é o entry" },
};
const POS_FIT = {
  AWP:    { meio: 2,  angulo: 2,  agressivo: -1, rotacao: -2, ancora: -3 },
  Entry:  { agressivo: 2, meio: 0, rotacao: 0, angulo: -1, ancora: -3 },
  Rifler: { rotacao: 1, meio: 0, ancora: 0, angulo: 0, agressivo: 0 },
  Lurker:  { ancora: 2, rotacao: 0, angulo: 0, meio: -1, agressivo: -3 },
  Support: { rotacao: 2, meio: 1, ancora: 0, angulo: -2, agressivo: -1 },
};
// planta simplificada de cada mapa (desenho próprio, orientação parecida com o radar do jogo)
const LAYOUT = {
  Mirage: { t: [88, 42], ct: [22, 72], A: [52, 79], B: [22, 26],
    paths: [[[88, 42], [86, 82], [66, 87], [54, 80]], [[88, 42], [76, 60], [62, 71], [52, 79]], [[88, 42], [64, 46], [46, 49], [36, 59], [26, 69]], [[88, 42], [82, 18], [48, 13], [30, 17], [22, 26]], [[46, 49], [36, 39], [24, 31]], [[46, 52], [44, 68], [50, 77]], [[22, 72], [13, 50], [15, 32], [22, 26]], [[22, 72], [40, 78], [52, 79]]],
    routes: { A: [[88, 42], [76, 60], [62, 71], [52, 79]], B: [[88, 42], [82, 18], [48, 13], [22, 26]] } },
  Inferno: { t: [12, 80], ct: [82, 22], A: [76, 58], B: [40, 16],
    paths: [[[12, 80], [22, 58], [30, 38], [38, 22], [40, 16]], [[40, 16], [62, 13], [82, 22]], [[12, 80], [30, 85], [52, 81], [63, 70], [74, 62]], [[12, 80], [36, 70], [54, 60], [70, 57]], [[82, 22], [79, 40], [76, 58]], [[76, 58], [87, 67]]],
    routes: { A: [[12, 80], [36, 70], [54, 60], [76, 58]], B: [[12, 80], [22, 58], [30, 38], [40, 16]] } },
  Dust2: { t: [52, 88], ct: [54, 20], A: [80, 22], B: [18, 20],
    paths: [[[52, 88], [76, 84], [88, 60], [87, 34], [80, 22]], [[52, 88], [50, 70], [56, 50], [67, 36], [80, 22]], [[50, 70], [48, 40], [54, 20]], [[52, 88], [24, 84], [14, 62], [14, 36], [18, 20]], [[54, 20], [32, 19], [18, 20]], [[54, 20], [70, 18], [80, 22]]],
    routes: { A: [[52, 88], [76, 84], [88, 60], [80, 22]], B: [[52, 88], [24, 84], [14, 62], [18, 20]] } },
  Nuke: { t: [8, 56], ct: [90, 50], A: [56, 44], B: [54, 66],
    paths: [[[8, 56], [18, 30], [40, 18], [62, 20], [80, 30], [90, 50]], [[8, 56], [24, 54], [36, 50], [46, 46], [56, 44]], [[8, 56], [22, 64], [34, 74], [46, 72], [54, 66]], [[56, 44], [55, 55], [54, 66]], [[90, 50], [76, 44], [64, 42], [56, 44]], [[90, 50], [82, 62], [70, 74], [60, 70], [54, 66]], [[62, 20], [66, 34], [64, 42]]],
    routes: { A: [[8, 56], [24, 54], [36, 50], [46, 46], [56, 44]], B: [[8, 56], [22, 64], [34, 74], [46, 72], [54, 66]] } },
  Ancient: { t: [52, 90], ct: [56, 13], A: [25, 30], B: [77, 30], mid: [50, 52],
    paths: [[[52, 90], [34, 86], [22, 72], [19, 54], [22, 38], [25, 30]], [[52, 90], [51, 74], [50, 60], [50, 52]], [[50, 58], [40, 52], [32, 44], [27, 36]], [[50, 52], [51, 38], [54, 24], [56, 13]], [[56, 13], [42, 15], [30, 22], [25, 30]], [[52, 90], [68, 86], [79, 74], [82, 58], [79, 40], [77, 30]], [[50, 52], [60, 50], [68, 44], [75, 36]], [[56, 13], [68, 16], [76, 24], [77, 30]]],
    routes: { A: [[52, 90], [34, 86], [22, 72], [19, 54], [22, 38], [25, 30]], B: [[52, 90], [68, 86], [79, 74], [82, 58], [79, 40], [77, 30]] } },
  Anubis: { t: [50, 90], ct: [50, 12], A: [24, 28], B: [77, 26], mid: [50, 50],
    paths: [[[50, 90], [32, 86], [22, 72], [18, 54], [20, 38], [24, 28]], [[50, 90], [68, 86], [79, 72], [83, 54], [80, 38], [77, 26]], [[50, 90], [50, 70], [50, 52], [50, 34], [50, 12]], [[38, 46], [50, 46], [62, 46]], [[50, 40], [40, 36], [30, 32]], [[50, 58], [60, 52], [70, 40], [75, 32]], [[50, 12], [36, 16], [26, 24]], [[50, 12], [64, 15], [75, 22]]],
    routes: { A: [[50, 90], [32, 86], [22, 72], [18, 54], [20, 38], [24, 28]], B: [[50, 90], [68, 86], [79, 72], [83, 54], [80, 38], [77, 26]] } },
  Cache: { t: [9, 50], ct: [90, 50], A: [58, 17], B: [58, 82], mid: [48, 50],
    paths: [[[9, 50], [14, 30], [22, 16], [38, 12], [50, 14], [58, 17]], [[9, 50], [14, 70], [24, 84], [40, 88], [52, 85], [58, 82]], [[9, 50], [26, 50], [40, 50], [48, 50], [62, 50], [74, 50], [90, 50]], [[48, 50], [52, 38], [56, 26], [58, 17]], [[48, 50], [50, 62], [54, 74], [58, 82]], [[90, 50], [86, 30], [74, 18], [58, 17]], [[90, 50], [86, 70], [74, 82], [58, 82]]],
    routes: { A: [[9, 50], [14, 30], [22, 16], [38, 12], [50, 14], [58, 17]], B: [[9, 50], [14, 70], [24, 84], [40, 88], [52, 85], [58, 82]] } },
};
// posições de CT baseadas nos setups mais usados (guias de callouts do CS2)
const MAP_POS = {
  Mirage:  [{ n: "Janela", t: "meio", x: 35, y: 60 }, { n: "Short", t: "agressivo", x: 34, y: 38 }, { n: "Escadas / Ticket (A)", t: "angulo", x: 43, y: 80 }, { n: "Jungle", t: "rotacao", x: 46, y: 70 }, { n: "Van / Banco (B)", t: "ancora", x: 24, y: 28 }],
  Inferno: [{ n: "Topo da Banana", t: "agressivo", x: 34, y: 30 }, { n: "B site (Coffins)", t: "ancora", x: 42, y: 17 }, { n: "Arch / Library", t: "rotacao", x: 79, y: 40 }, { n: "Pit (A)", t: "angulo", x: 87, y: 67 }, { n: "Short (A)", t: "meio", x: 64, y: 67 }],
  Dust2:   [{ n: "Long Corner (A)", t: "angulo", x: 86, y: 36 }, { n: "Catwalk / Short", t: "rotacao", x: 66, y: 36 }, { n: "CT Mid (portas)", t: "meio", x: 48, y: 40 }, { n: "Upper Tunnels", t: "agressivo", x: 14, y: 50 }, { n: "B site (Close / Car)", t: "ancora", x: 20, y: 22 }],
  Nuke:    [{ n: "Outside", t: "angulo", x: 60, y: 21 }, { n: "Heaven (A)", t: "rotacao", x: 52, y: 41 }, { n: "Ramp", t: "agressivo", x: 40, y: 70 }, { n: "B site (Doors / Vents)", t: "ancora", x: 56, y: 66 }, { n: "Garage / Secret", t: "meio", x: 80, y: 33 }],
  Ancient: [{ n: "Sniper's Nest", t: "meio", x: 50, y: 27 }, { n: "Donut", t: "rotacao", x: 36, y: 40 }, { n: "A site (Plat / Temple)", t: "ancora", x: 26, y: 29 }, { n: "Cave", t: "agressivo", x: 66, y: 44 }, { n: "B site (Long)", t: "angulo", x: 80, y: 44 }],
  Anubis:  [{ n: "Bridge (meio)", t: "meio", x: 50, y: 44 }, { n: "Heaven (A)", t: "angulo", x: 26, y: 25 }, { n: "A Connector", t: "rotacao", x: 37, y: 36 }, { n: "B site (Pillars)", t: "ancora", x: 76, y: 28 }, { n: "Water (B Connector)", t: "agressivo", x: 64, y: 50 }],
  Cache:   [{ n: "Z Connector", t: "meio", x: 70, y: 50 }, { n: "A site (Quad)", t: "ancora", x: 52, y: 16 }, { n: "Highway", t: "rotacao", x: 56, y: 32 }, { n: "B site (Headshot)", t: "angulo", x: 62, y: 80 }, { n: "Checkers", t: "agressivo", x: 52, y: 66 }],
};

const ECO_OPTS = { forca: "Força sempre", equil: "Equilibrado", econ: "Quero economizar" };
const T_OPTS = { rush: "Rush", default: "Default", exec: "Exec com utilitária" };
const CT_OPTS = { agressivo: "Agressivo", padrao: "Padrão", retake: "Jogar pro retake" };
const POST_OPTS = { agr: "Agressivo", eq: "Equilibrado", def: "Defensivo", press: "Pressão total" };
const STYLE_OPTS = { eq: "Sem estilo", awp: "Jogo de AWP", util: "Utilitária", aim: "Aim / duelo", lurk: "Lurk", rapido: "Execução rápida" };
const FATIGUE_ROUND = 16; // 2/3 de um MR12: daqui pra frente a pressão total cansa o time
function postBonus(tm, duels, planted, n, oppPost) {
  const p = (tm.tac && tm.tac.post) || "eq";
  let b = 0;
  if (p === "agr") b = duels < 2 ? 4 : -1;
  else if (p === "def") b = planted ? 2 : duels < 2 ? -2.5 : 0.5;
  else if (p === "press") b = n >= FATIGUE_ROUND ? -3.5 : 3;
  const st = (tm.tac && tm.tac.style) || "eq";
  if (st !== "eq" && tm.fit) { const fv = Object.values(tm.fit), mean = fv.reduce((a, x) => a + x, 0) / fv.length; b += (tm.fit[st] - mean) * 0.3; if (st === "lurk" && (oppPost === "agr" || oppPost === "press")) b += 1.5; }
  return b;
}
function autoPost(m, i) {
  const n = m.n + 1, d = m.score[i] - m.score[1 - i];
  if (n < FATIGUE_ROUND - 1 && d <= -4) return "press";
  if (n >= 18 && d >= 3) return "def";
  if (d >= 4) return "agr";
  return "eq";
}
function bestStyle(fit) { return Object.keys(fit).sort((a, b) => fit[b] - fit[a])[0]; }
const MATCHUP = { rush: { agressivo: 5, padrao: -5, retake: 0 }, default: { agressivo: -5, padrao: 0, retake: 5 }, exec: { agressivo: 0, padrao: 5, retake: -5 } };

const SCALE = 26, EQUIP_W = 48;
let CT_EDGE = 5.7, SKILL_W = 0.4;

function hash(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
const hr = s => (hash(s) % 100000) / 100000;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function randn(r) { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function pick(arr, r) { return arr[Math.floor(r() * arr.length)]; }
function wpick(list, w, r) { const t = w.reduce((a, b) => a + b, 0); let x = r() * t; for (let i = 0; i < list.length; i++) { x -= w[i]; if (x <= 0) return list[i]; } return list[list.length - 1]; }

function buildPlayers() {
  return HLTV_DATA.split("|").map(row => {
    const [name, cc, maps, kd, rating] = row.split(",");
    const pk = PEAK.has(name) ? 0.08 : 0; // lendas aposentadas entram no auge, não na média de fim de carreira
    const m = +maps, k = +kd + pk * 0.7, rt = +rating + pk, role = ROLE_OF[name] || "Rifler", mod = ROLE_MOD[role];
    const ovr = clamp(Math.round(72 + (rt - 1.08) / 0.19 * 26), 60, 99);
    const v = (key, extra = 0) => clamp(Math.round(ovr + mod[key] + extra + (hr(name + "|" + key) - 0.5) * 7), 45, 99);
    const aff = {}; MAPS.forEach(mp => aff[mp] = Math.round((hr(name + "@" + mp) - 0.5) * 8));
    return { name, cc, role, ovr, maps: m, kd: +kd, rating: +rating, peak: !!pk,
      aim: v("aim", (k - 1.18) * 18), sense: IGLS.has(name) ? Math.max(v("sense"), 94) : v("sense"), util: v("util"), clutch: v("clutch"),
      consist: clamp(Math.round(68 + (m - 300) / 2300 * 18 + (rt - 1.08) * 50 + (hr(name + "c") - 0.5) * 6), 58, 97), aff };
  });
}
const PLAYERS = buildPlayers();
// cada jogador tem uma posição favorita, sempre uma que combine com a função dele
PLAYERS.forEach(p => { const ok = Object.keys(POS_FIT[p.role]).filter(t => POS_FIT[p.role][t] >= 0); p.fav = ok[hash(p.name + "fav") % ok.length]; });
const PBY = Object.fromEntries(PLAYERS.map(p => [p.name, p]));
// ---------- ranking atual: HLTV Top 30 de 2025 (publicado em jan/2026) ----------
const TOP30_2025 = [["ZywOo",98],["donk",97],["ropz",95],["m0NESY",94],["sh1ro",93],["molodoy",92],["flameZ",91,"IL","Entry"],["frozen",91],["KSCERATO",90],["Spinx",90],["Twistzz",89],["mezii",89,"GB","Support"],["Senzu",89],["XANTARES",88],["YEKINDAR",88,"LV","Entry"],["xertioN",88,"IL","Entry"],["torzsi",88],["NiKo",87],["iM",87,"RO","Rifler"],["b1t",87,"UA","Rifler"],
  ["HeavyGod",86,"IL","Rifler"],["kyousuke",86],["w0nderful",86],["Wicadia",85,"TR","Rifler"],["yuurih",85],["Makazze",85,"XK","Rifler"],["910",85,"MN","AWP"],["MATYS",84,"SK","Rifler"],["tN1R",84,"RU","Rifler"],["LATTO",84,"BR","Rifler"]];
const TOP30_SET = new Set(TOP30_2025.map(x => x[0].toLowerCase()));
const ACTIVE_LEGENDS = new Set(["fallen", "karrigan", "apex", "rain", "elige", "naf"]);
(function applyCurrent() {
  const FAV = { AWP: "angulo", Entry: "agressivo", Rifler: "rotacao", Lurker: "meio", Support: "ancora" };
  TOP30_2025.forEach(([n, ov, cc, role]) => {
    let p = PLAYERS.find(x => x.name.toLowerCase() === n.toLowerCase());
    if (!p) { const h = hash(n); p = { name: n, cc: cc || "", role: role || "Rifler", ovr: ov, maps: 500 + h % 400, kd: +(1 + (ov - 80) / 60).toFixed(2), rating: +(1 + (ov - 80) / 90).toFixed(2), peak: false, aim: ov, sense: ov - 3, util: ov - 6, clutch: ov - 2, consist: 82 + h % 6,
      aff: Object.fromEntries(["Ancient", "Anubis", "Cache", "Dust2", "Inferno", "Mirage", "Nuke"].map((m, k) => [m, ((h >> k) % 7) - 3])), fav: FAV[role || "Rifler"] }; PLAYERS.push(p); PBY[p.name] = p; }
    const d = ov - p.ovr; if (d) { const up = k => p[k] = Math.max(40, Math.min(99, Math.round(p[k] + d * { aim: .9, sense: .7, clutch: .6, util: .4 }[k]))); ["aim", "sense", "clutch", "util"].forEach(up); p.ovr = ov; }
    p.cur = ov;
  });
  [["Dosia","RU","Rifler",86],["Kjaerbye","DK","Entry",86],["pronax","SE","Support",85],["Happy","FR","Entry",87],["VINI","BR","Support",84],["JaCkz","FR","Support",84],["cadiaN","DK","AWP",86],["stavn","DK","Rifler",88],["jkaem","NO","Support",84],["Perfecto","RU","Support",85],["Boombl4","RU","Support",85],["flamie","RU","Rifler",87],["nitr0","US","Support",85],["AdreN","KZ","Rifler",86],["byali","PL","Rifler",86],["sdy","UA","Rifler",84],["SpawN","SE","Entry",88],["cogu","BR","AWP",85],["KIKO","BR","Rifler",83],["HeatoN","SE","Rifler",88],["Potti","SE","Rifler",85],["elemeNt","SE","Rifler",84],["bruno","BR","Rifler",82],["nak","BR","Rifler",83],["BTT","BR","Rifler",82],["bit","BR","Rifler",83],["gaules","BR","Support",84],["fRoD","US","AWP",86],["Ksharp","US","Rifler",82],["n0thing","US","Rifler",85],["Warden","US","Rifler",82],["zet","SE","Rifler",85],["MJE","DK","Rifler",84],["Roman R.","DE","Rifler",83],["REAL","NO","Rifler",82],["ton","","Rifler",82]].forEach(([n, cc, role, ov]) => {
    if (PLAYERS.some(x => x.name.toLowerCase() === n.toLowerCase())) return; const h = hash(n), FV = { AWP: "angulo", Entry: "agressivo", Rifler: "rotacao", Lurker: "meio", Support: "ancora" };
    const p = { name: n, cc, role, ovr: ov, maps: 900 + h % 700, kd: +(1 + (ov - 80) / 60).toFixed(2), rating: +(1 + (ov - 80) / 90).toFixed(2), peak: true, legOnly: true, aim: ov, sense: ov - 1, util: ov - 4, clutch: ov - 2, consist: 83 + h % 6,
      aff: Object.fromEntries(["Ancient", "Anubis", "Cache", "Dust2", "Inferno", "Mirage", "Nuke"].map((m, k) => [m, ((h >> k) % 7) - 3])), fav: FV[role] }; p.cur = 0; PLAYERS.push(p); PBY[p.name] = p; });
  PLAYERS.forEach(p => { if (p.cur == null) p.cur = Math.min(p.ovr, 83); });
  // escala de overall: o pior do pool fica perto de 78, o melhor perto de 97
  const IGL = { FalleN: 87, karrigan: 86, apEX: 85 }, pool = currentPool(), N = pool.length;
  const top = new Map(TOP30_2025.map(([n, v]) => [n.toLowerCase(), v])), rest = pool.filter(p => !top.has(p.name.toLowerCase()) && !IGL[p.name]), M = rest.length;
  pool.forEach(p => { const tv = top.get(p.name.toLowerCase()), r = rest.indexOf(p);
    const ov = IGL[p.name] || (tv != null ? Math.round(97 - (98 - tv) * 0.9) : Math.round(84 - 6 * Math.pow(r / Math.max(1, M - 1), 0.8))), d = ov - p.ovr;
    if (d) ["aim", "sense", "clutch", "util"].forEach(k => p[k] = Math.max(40, Math.min(99, Math.round(p[k] + d * { aim: .8, sense: .7, clutch: .6, util: .5 }[k]))));
    p.ovr = ov; p.cur = ov; if (IGL[p.name]) p.igl = true; });
})();
// pool "Top N": só jogadores em atividade, pelo ranking atual (lendas fora do Top 30 ficam só no modo Lendas)
function currentPool() { const leg = new Set(["s1mple","ZywOo","device","NiKo","coldzera","FalleN","fer","fnx","TACO","KSCERATO","pashaBiceps","TaZ","NEO","Snax","olofmeister","f0rest","GeT_RiGhT","KRIMZ","JW","flusha","dupreeh","Xyp9x","gla1ve","Magisk","karrigan","kennyS","apEX","shox","NBK-","ScreaM","Edward","Zeus","markeloff","electronic","seized","GuardiaN","ropz","rain","Twistzz","EliGE","NAF","stewie2K","autimatic","tarik","HObbit","yuurih","arT","boltz","Xizt","Hiko"].map(n => n.toLowerCase()));
  return PLAYERS.filter(p => { const n = p.name.toLowerCase(); if (p.legOnly) return false; return TOP30_SET.has(n) || ACTIVE_LEGENDS.has(n) || !leg.has(n); }).sort((a, b) => b.cur - a.cur || b.ovr - a.ovr); }


const teamMapAff = (players, map) => players.reduce((s, p) => s + (p.aff[map] || 0), 0) / Math.max(players.length, 1);

// plano de um mapa = 5 posições, na ordem de MAP_POS[map]: [{name, weapon:"AWP"|"Rifle"}]
function weaponFit(p, w) { return w === "AWP" ? (p.role === "AWP" ? 0 : p.role === "Entry" ? -8 : -7) : (p.role === "AWP" ? -3 : 0); }
function posFit(name, type, w) { const p = PBY[name]; return POS_FIT[p.role][type] + (p.fav === type ? 1 : 0) + weaponFit(p, w); }
function planFit(plan, map) { return plan.reduce((s, x, k) => s + (x.name ? posFit(x.name, MAP_POS[map][k].t, x.weapon) : 0), 0); }
const FIT = { AWP: { AWP: 1, Rifler: .78, Entry: .6, Lurker: .7, Support: .72 }, Rifler: { AWP: .62, Rifler: 1, Entry: .88, Lurker: .86, Support: .85 }, Entry: { AWP: .58, Rifler: .9, Entry: 1, Lurker: .72, Support: .8 }, Lurker: { AWP: .64, Rifler: .86, Entry: .74, Lurker: 1, Support: .82 }, Support: { AWP: .55, Rifler: .85, Entry: .78, Lurker: .82, Support: 1 } };
const roleFit = (n, role) => { const nat = (PBY[n] || {}).role || "Rifler"; return role && FIT[nat] && FIT[nat][role] != null ? FIT[nat][role] : 1; };
function roleChances(n, role) { const p = PBY[n] || {}, f = roleFit(n, role), sp = (1 - f);
  const bad = clamp(.16 + sp * .75 + (88 - (p.consist || 85)) * .006, .05, .72), good = clamp(.24 + (p.ovr - 80) * .01 + sp * .12 - sp * .3, .06, .55);
  return { fit: f, good: Math.round(good * 100), bad: Math.round(bad * 100), mid: Math.max(0, 100 - Math.round(good * 100) - Math.round(bad * 100)) }; }
function planRating(plan, map, captain) {
  const ps = plan.filter(x => x.name); if (!ps.length) return 0;
  const awps = ps.filter(x => x.weapon === "AWP").length;
  const v = plan.reduce((s, x, k) => s + (x.name ? PBY[x.name].ovr + posFit(x.name, MAP_POS[map][k].t, x.weapon) * 0.6 + ((PBY[x.name].aff || {})[map] || 0) * 1.2 + (roleFit(x.name, x.role) - 1) * 20 : 0), 0) / ps.length;
  const hasCap = captain && ps.some(x => x.name === captain);
  return +(v + (hasCap ? 0.5 : -1) - (awps === 0 ? 0.6 : awps > 1 ? 0.8 * (awps - 1) : 0)).toFixed(1);
}
function combos(arr, k) { const out = []; const rec = (i, cur) => { if (cur.length === k) { out.push(cur.slice()); return; } for (let j = i; j < arr.length; j++) { cur.push(arr[j]); rec(j + 1, cur); cur.pop(); } }; rec(0, []); return out; }
function bestPlan(names, map) {
  if (names.length > 5) { let best = null, bv = -1e9; for (const c of combos(names, 5)) { const p = bestPlan5(c, map), v = planRating(p, map, true); if (v > bv) { bv = v; best = p; } } return best; }
  return bestPlan5(names, map);
}
function bestPlan5(names, map) {
  const pos = MAP_POS[map], a = names.slice(0, 5); while (a.length < 5) a.push(null);
  const awpers = names.filter(n => PBY[n].role === "AWP").sort((x, y) => PBY[y].aim - PBY[x].aim);
  const main = awpers[0] || null;
  let best = null, bs = -1e9;
  const perm = (arr, l = 0) => {
    if (l === arr.length) {
      const plan = arr.map(n => ({ name: n, weapon: n && n === main ? "AWP" : "Rifle" }));
      const v = planRating(plan, map, true);
      if (v > bs) { bs = v; best = plan; }
      return;
    }
    for (let i = l; i < arr.length; i++) { [arr[l], arr[i]] = [arr[i], arr[l]]; perm(arr, l + 1); [arr[l], arr[i]] = [arr[i], arr[l]]; }
  };
  perm(a);
  return best;
}
function bestPlans(names) { return Object.fromEntries(MAPS.map(m => [m, bestPlan(names, m)])); }
function bestCaptain(names) { const v = n => PBY[n].sense - 0.6 * PBY[n].aim; return names.slice().sort((a, b) => v(b) - v(a))[0] || null; }
function teamNote(plans, captain) { return +(MAPS.reduce((s, m) => s + planRating(plans[m], m, captain), 0) / MAPS.length).toFixed(1); }

function prepTeam(team, map, r) {
  const plan = (team.plans && team.plans[map]) || bestPlan(team.names, map);
  const ps = plan.map((x, k) => x.name && (() => {
    const p = PBY[x.name], cap = x.name === team.captain, t = MAP_POS[map][k].t;
    const rf = roleFit(x.name, x.role), cons = p.consist - (1 - rf) * 30;
    return { ...p, pos: k, slot: x.role || (x.weapon === "AWP" ? "AWP" : POS_TYPES[t].role), roleFit: rf, cap, aim: p.aim + posFit(x.name, t, x.weapon) - (cap ? 3 : 0) + (rf - 1) * 14, consist: cons,
      form: randn(r) * (100 - cons) / 3, usesAwp: x.weapon === "AWP" };
  })()).filter(Boolean);
  const cap = ps.find(p => p.cap);
  const avg = k => ps.reduce((s, p) => s + p[k], 0) / ps.length;
  const awps = ps.filter(p => p.usesAwp).length;
  return { name: team.name, map, ps, awps, callBonus: cap ? 1 + (cap.sense - 84) * 0.25 : -2.5,
    utilBonus: (avg("util") - 82) * 0.3 + (ps.some(p => p.slot === "Support") ? 2.5 : 0),
    fm: (avg("aim") + avg("clutch")) / 2, cons: avg("consist"), tac: team.tac, fit: styleFit(ps) };
}
function styleFit(ps) {
  const avg = (arr, k) => arr.length ? arr.reduce((s, p) => s + p[k], 0) / arr.length : 60;
  const awp = ps.filter(p => p.usesAwp), lurk = ps.filter(p => p.slot === "Lurker"), entry = ps.filter(p => p.slot === "Entry");
  return { awp: awp.length ? Math.max(...awp.map(p => p.aim)) : 55, util: avg(ps, "util"), aim: avg(ps, "aim"),
    lurk: lurk.length ? Math.max(...lurk.map(p => (p.aim + p.sense) / 2)) : 60, rapido: entry.length ? avg(entry, "aim") : 62 };
}

function decideBuy(tm, side, m, pistol, mustWin, savedN, r, keptFull = 0) {
  if (pistol) return { type: "pistol", q: 0.42, spend: m };
  const full = Math.round((side === "T" ? 4300 : 4900) * (1 - 0.15 * Math.min(keptFull, 5)));
  if (m >= full) return { type: "full", q: m >= full + 2500 ? 1.04 : 1, spend: full };
  const e = tm.tac.eco; let force;
  if (e === "forca") force = m >= 1500;
  else if (e === "econ") force = mustWin && m >= 1200;
  else force = m >= 2700 || (mustWin && m >= 1400);
  const sv = Math.min(savedN, 3) * 0.09;
  // as estatísticas do elenco decidem se o force/eco "encaixa"
  const luck = 1 + (tm.fm - 84) / 70 + randn(r) * 0.12 * (1.3 - tm.cons / 100);
  if (force) return { type: "force", q: Math.min(0.95, (0.5 + 0.36 * Math.min(m / full, 1) + sv) * luck), spend: Math.min(Math.round(m * 0.92), 2600), luck };
  return { type: "eco", q: Math.min(0.9, (0.33 + sv) * luck), spend: Math.min(m, 350), luck };
}

function weaponOf(p, side, buy, r) {
  if (buy.type === "pistol") return side === "T" ? "Glock-18" : "USP-S";
  if (buy.type === "eco") return pick(side === "T" ? ["Glock-18", "Desert Eagle", "Tec-9"] : ["USP-S", "Desert Eagle", "Five-SeveN"], r);
  if (buy.type === "force") return pick(side === "T" ? ["Galil AR", "Desert Eagle", "MAC-10"] : ["FAMAS", "MP9", "Desert Eagle"], r);
  if (p.usesAwp) return "AWP";
  return side === "T" ? "AK-47" : (hash(p.name) % 2 ? "M4A1-S" : "M4A4");
}

function power(p, tm, side, q, myAlive, oppAlive, r) {
  let P = SKILL_W * (p.aim * 0.6 + p.sense * 0.25 + p.util * 0.08 + p.clutch * 0.07);
  P += (q - 0.85) * EQUIP_W;
  P += (p.aff[tm.map] || 0) * 0.7 + p.form + tm.callBonus;
  if (p.usesAwp && q >= 0.95) P += side === "CT" ? 5 : (tm.awps >= 2 ? -1 : 2.5);
  if (myAlive === 1 && oppAlive >= 1) P += (p.clutch - 82) * 0.5;
  P += randn(r) * (105 - p.consist) / 7;
  return P;
}

// estado do jogador: BPM alto e pouca energia tiram força; em boa fase ganha um pouco
function stMod(st, n) { const x = st && st[n]; if (!x) return 0; const hot = (x.rk || []).reduce((a, b) => a + b, 0) >= 4; return clamp(-(x.bpm - 95) / 18, -3.5, 1.5) - (1 - x.en) * 5 + (hot ? 1.5 : 0); }
function stLabel(x) { if (!x) return ""; const hot = (x.rk || []).reduce((a, b) => a + b, 0) >= 4; return x.bpm >= 130 ? "😰" : x.en < 0.6 ? "🥱" : hot ? "🔥" : ""; }
function pickDueler(list, side, duels, style, r) {
  const w = list.map(p => {
    let x;
    if (side === "T") { x = { Entry: duels === 0 ? 5 : 2.5, Rifler: 2, AWP: 1.5, Lurker: duels < 2 ? 0.6 : 2, Support: 1.2 }[p.slot]; if (style === "rush" && p.slot === "Entry") x *= 1.5; }
    else x = { AWP: duels === 0 ? 3 : 2, Rifler: 2, Entry: 1.6, Lurker: 1.5, Support: 1.2 }[p.slot];
    return x || 1;
  });
  return wpick(list, w, r);
}

function playRound(T, side, buys, r, extra = {}, n = 1) {
  const ti = side[0] === "T" ? 0 : 1, ci = 1 - ti;
  const alive = [T[0].ps.slice(), T[1].ps.slice()];
  const sT = extra.sT || (r() < 0.75 ? T[ti].tac.T : pick(Object.keys(T_OPTS), r));
  const sC = extra.sC || (r() < 0.75 ? T[ci].tac.CT : pick(Object.keys(CT_OPTS), r));
  const site = extra.site || (r() < 0.5 ? "A" : "B");
  const mu = MATCHUP[sT][sC];
  const inT = n0 => n0 && alive[ti].some(p => p.name === n0) ? n0 : null, inC = n0 => n0 && alive[ci].some(p => p.name === n0) ? n0 : null;
  const lurk = inT(extra.tStar) || inT(T[ti].tac.lurk), anchor = inC(extra.ctStar) || inC(T[ci].tac.anchor), plan = !!extra.tStar;
  const feed = []; let planted = false, duels = 0, winner = -1, reason = "";
  while (alive[0].length && alive[1].length) {
    if (duels > 0) {
      const at = alive[ti].length, ac = alive[ci].length;
      if (!planted && at === 1 && ac >= 3 && buys[ti].type === "full" && r() < 0.4) { winner = ci; reason = "tempo"; feed.push({ ev: "save", team: ti, by: alive[ti][0].name }); break; }
      if (planted && ac === 1 && at >= 3 && buys[ci].type === "full" && r() < 0.4) { winner = ti; reason = "bomba"; feed.push({ ev: "save", team: ci, by: alive[ci][0].name }); break; }
    }
    let a = pickDueler(alive[ti], "T", duels, sT, r); const c = pickDueler(alive[ci], "CT", duels, sC, r);
    if (lurk && a.name === lurk && alive[ti].length > 1 && r() < 0.7) a = pick(alive[ti].filter(p => p.name !== lurk), r);
    let pa = power(a, T[ti], "T", buys[ti].q, alive[ti].length, alive[ci].length, r) + mu * 0.8 + (extra.tBonus || 0) + stMod(extra.st, a.name) + (lurk && a.name === lurk && alive[ti].length === 1 ? (plan ? 3 : 1.5) + (a.clutch - 80) * 0.15 : 0);
    let pc = power(c, T[ci], "CT", buys[ci].q, alive[ci].length, alive[ti].length, r) + CT_EDGE + stMod(extra.st, c.name) + (anchor && c.name === anchor && !planted && duels < 3 ? (plan ? 2.5 : 1.2) : 0);
    pa += postBonus(T[ti], duels, planted, n, (T[ci].tac || {}).post); pc += postBonus(T[ci], duels, planted, n, (T[ti].tac || {}).post);
    if (duels === 0 && a.slot === "Entry") pa += 3;
    if (sT === "exec") pa += T[ti].utilBonus;
    if (planted) { pa += 1.5; pc += sC === "retake" ? 1.5 : -1.5; }
    const tWins = r() < 1 / (1 + Math.exp(-(pa - pc) / SCALE));
    const killer = tWins ? a : c, victim = tWins ? c : a, kt = tWins ? ti : ci, vt = 1 - kt;
    alive[vt].splice(alive[vt].indexOf(victim), 1);
    feed.push({ k: killer.name, v: victim.name, w: weaponOf(killer, tWins ? "T" : "CT", buys[kt], r), team: kt, first: duels === 0, hs: r() < 0.45 });
    duels++;
    if (!planted && alive[ti].length && alive[ci].length) {
      const base = { rush: 0.45, default: 0.25, exec: 0.4 }[sT];
      if (r() < clamp(base * alive[ti].length / (alive[ci].length + 0.5), 0, 0.9)) { planted = true; feed.push({ ev: "plant", team: ti, by: pick(alive[ti], r).name }); }
    }
  }
  if (winner < 0) {
    if (!alive[ci].length) { winner = ti; reason = planted ? "bomba" : "eliminação"; if (planted) feed.push({ ev: "boom", team: ti }); }
    else if (planted) {
      if (alive[ci].length === 1 && r() < 0.12) { winner = ti; reason = "bomba"; feed.push({ ev: "nodefuse", team: ci }); }
      else { winner = ci; reason = "defuse"; feed.push({ ev: "defuse", team: ci, by: pick(alive[ci], r).name }); }
    } else winner = ci, reason = "eliminação";
  }
  return { winner, reason, feed, planted, site, alive: [alive[0].length, alive[1].length], styles: { T: sT, CT: sC }, tIdx: ti, roles: { lurk, anchor, plan }, clutched: !!(lurk && winner === ti && alive[ti].length === 1 && alive[ti][0].name === lurk && feed.filter(f => f.k && f.team === ti).length && feed.filter(f => f.v && f.team === ci).length >= 0), kills: [0, 1].map(i => feed.filter(f => f.k && f.team === i).length) };
}

const LOSS_BONUS = [1400, 1900, 2400, 2900, 3400];

function newMatch(A, B, map, r = Math.random) {
  return { map, names: [A.name, B.name], T: [prepTeam(A, map, r), prepTeam(B, map, r)], score: [0, 0], side: r() < 0.5 ? ["CT", "T"] : ["T", "CT"],
    money: [800, 800], streak: [0, 0], saved: [0, 0], keptFull: [0, 0], target: 13, n: 0, rounds: [], done: false, winner: null };
}
function playNext(m, tacs, r = Math.random, extra = {}) {
  if (m.done) return null;
  m.T[0].tac = tacs[0]; m.T[1].tac = tacs[1];
  const n = ++m.n; let pistol = false;
  if (n === 1 || n === 13) { if (n === 13) m.side = [m.side[1], m.side[0]]; m.money = [800, 800]; m.streak = [0, 0]; m.saved = [0, 0]; m.keptFull = [0, 0]; pistol = true; }
  if (n >= 25) { const k = (n - 25) % 6; if (k === 0 || k === 3) { if (k === 3) m.side = [m.side[1], m.side[0]]; m.money = [10000, 10000]; m.streak = [0, 0]; m.saved = [0, 0]; m.keptFull = [0, 0]; } }
  const buys = [0, 1].map(i => decideBuy(m.T[i], m.side[i], m.money[i], pistol, m.score[1 - i] === m.target - 1, m.saved[i], r, m.keptFull[i]));
  const before = m.money.slice();
  m.money = m.money.map((x, i) => x - buys[i].spend);
  m.st = m.st || {};
  const res = playRound(m.T, m.side, buys, r, Object.assign({}, extra, { st: m.st }), n);
  const w = res.winner, l = 1 - w;
  m.score[w]++;
  m.money[w] += (m.side[w] === "T" && res.reason === "bomba") ? 3500 : 3250;
  m.money[l] += LOSS_BONUS[Math.min(m.streak[l], 4)] + (m.side[l] === "T" && res.planted ? 800 : 0);
  [0, 1].forEach(i => { m.money[i] = Math.min(16000, m.money[i] + res.kills[i] * 60); });
  m.streak[w] = 0; m.streak[l]++;
  m.saved = [0, 1].map(i => buys[i].type === "eco" || buys[i].type === "pistol" ? 0 : res.alive[i]);
  m.keptFull = [0, 1].map(i => buys[i].type === "full" ? res.alive[i] : 0);
  const rd = { n, side: m.side.slice(), buys: buys.map(b => ({ type: b.type, luck: b.luck })), money: before, ...res, score: m.score.slice() };
  m.rounds.push(rd);
  // depois do round: quem morreu fica mais nervoso, quem matou se acalma; todo mundo cansa um pouco
  [0, 1].forEach(t => m.T[t].ps.forEach(p => {
    const base = 86 + (85 - (p.clutch || 82)) * 0.3, x = m.st[p.name] || (m.st[p.name] = { bpm: Math.round(base), en: 1, rk: [] });
    const k = res.feed.filter(f => f.k === p.name).length, d = res.feed.some(f => f.v === p.name);
    let b = x.bpm + (d ? 7 : -2) - k * 3 + (w === t ? -3 : 3) + (isDecisive(m) ? 5 : 0); b += (base - b) * 0.15;
    x.bpm = Math.round(clamp(b, 66, 175)); x.en = +clamp(x.en - 0.014 - (m.T[t].tac.post === "press" ? 0.012 : 0) + (n === 12 ? 0.15 : 0), 0.35, 1).toFixed(3); x.rk = [...x.rk, k].slice(-3);
  }));
  if (m.score[0] >= m.target || m.score[1] >= m.target) { m.done = true; m.winner = m.score[0] > m.score[1] ? 0 : 1; }
  else if (n >= 24 && (n - 24) % 6 === 0 && m.score[0] === m.score[1]) m.target += 3;
  return rd;
}
function simulateMap(A, B, map, r = Math.random) { const m = newMatch(A, B, map, r); [A, B].forEach((t, i) => { if (t.tac && t.tac.auto) t.tac.style = bestStyle(m.T[i].fit); }); while (!m.done) { [A, B].forEach((t, i) => { if (t.tac && t.tac.auto) t.tac.post = autoPost(m, i); }); playNext(m, [A.tac, B.tac], r); } return m; }

function mapStats(rounds, names) {
  const st = {};
  names.forEach((list, i) => list.forEach(n => st[n] = { name: n, team: i, k: 0, d: 0, fk: 0, hs: 0 }));
  rounds.forEach(rd => rd.feed.forEach(f => { if (!f.k) return; if (st[f.k]) { st[f.k].k++; if (f.first) st[f.k].fk++; if (f.hs) st[f.k].hs++; } if (st[f.v]) st[f.v].d++; }));
  const n = Math.max(rounds.length, 1);
  Object.values(st).forEach(s => { s.rating = +(0.6 * (s.k / n) / 0.68 + 0.4 * ((n - s.d) / n) / 0.32).toFixed(2); });
  return st;
}

// ---- IA ----
function cpuVeto(my, opp, avail, action, r) {
  const sc = m => teamMapAff(my, m) - teamMapAff(opp, m) + randn(r) * 0.6;
  const s = avail.slice().sort((a, b) => sc(a) - sc(b));
  return action === "ban" ? s[0] : s[s.length - 1];
}
function cpuTactics(r) { return { eco: wpick(["forca", "equil", "econ"], [1, 2, 1], r), T: pick(Object.keys(T_OPTS), r), CT: pick(Object.keys(CT_OPTS), r), post: "eq", style: "eq", auto: true }; }
function vetoSeq(fmt) {
  if (fmt === "md1") return [[0, "ban"], [1, "ban"], [0, "ban"], [1, "ban"], [0, "ban"], [1, "ban"]];
  if (fmt === "md3") return [[0, "ban"], [1, "ban"], [0, "pick"], [1, "pick"], [0, "ban"], [1, "ban"]];
  return [[0, "ban"], [1, "ban"], [0, "pick"], [1, "pick"], [0, "pick"], [1, "pick"]];
}
const FMT_N = { md1: 1, md3: 3, md5: 5 };
function cpuValue(mgr, p, budgetTotal, slots = 5, gain = null) {
  const base = Math.max(1, Math.pow(Math.max(p.ovr - 70, 0) / 28, 2.2) * 0.9 * budgetTotal * 5 / slots);
  let f = mgr.style || 1;
  const roles = mgr.roster.map(n => PBY[n].role), awps = roles.filter(x => x === "AWP").length;
  if (p.role === "AWP") f *= awps >= 1 ? 0.35 : 1.15;
  if (mgr.roster.length >= 5) f *= 0.4; // reserva vale menos
  if (gain != null) f *= clamp(0.6 + gain * 0.35, 0.5, 1.6); // quanto ele melhora o time
  const left = slots - mgr.roster.length;
  if (left > 0) f *= clamp((mgr.budget / left) / (budgetTotal / slots), 0.6, 1.8);
  return Math.min(base * f, budgetTotal * 0.45);
}

// ===== INTERFACE (v3: tema de game) =====
const PAL = ["#ff8a1f", "#4aa8ff", "#3ddc97", "#ff5d8f", "#ffd23f", "#2ec4c4", "#ff5d5d", "#a3b18a"];
const BUY_PT = { pistol: "Pistol", eco: "Eco", force: "Force", full: "Full buy" };
const REASON = { "bomba": "bomba explodiu", "defuse": "bomba desarmada", "eliminação": "eliminação", "tempo": "tempo acabou" };
const KEY = "leilao-major-cs2-v3";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = v => "$" + v;
const ECO_DESC = { forca: "compra com pouco dinheiro", equil: "força com $2.700+", econ: "só força no match point" };
const POST_DESC = { agr: "ganha a abertura, perde no trade", eq: "sem bônus", def: "segura pós-plant e retake", press: "forte agora, cansa a partir do round 16" };
const STYLE_DESC = { eq: "nenhum", awp: "rende com AWPer bom", util: "rende com utilitária alta", aim: "rende com time de mira", lurk: "pune quem pressiona", rapido: "rende com bons entries" };
const T_DESC = { rush: "pune CT agressivo", default: "pune quem joga pro retake", exec: "quebra o setup padrão" };
const CT_DESC = { agressivo: "pune o default", padrao: "segura o rush", retake: "pune o exec" };
const ICON = {
  bomba: `<svg viewBox="0 0 16 16"><circle cx="8" cy="9" r="5" fill="currentColor"/><path d="M11 4l2-2" stroke="currentColor" stroke-width="1.6"/></svg>`,
  defuse: `<svg viewBox="0 0 16 16"><path d="M3 13 13 3M5 3l8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  "eliminação": `<svg viewBox="0 0 16 16"><circle cx="8" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1v4M8 9v4M2 7h4M10 7h4" stroke="currentColor" stroke-width="1.6"/></svg>`,
  tempo: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4v4l3 2" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>`,
};

function fresh() {
  return { view: "lobby", cfg: { budget: 100, timer: 7.5, pool: 100, subs: 2, groupFmt: "md1", finalFmt: "md3" }, ui: { bidAs: 0, lineupOf: null, sel: null },
    mgrs: [{ name: "Elton", cpu: false, color: 0 }, { name: "Gla1ve Bot", cpu: true, color: 1 }, { name: "Zonic Bot", cpu: true, color: 2 }, { name: "Karrigan Bot", cpu: true, color: 3 }] };
}
function load() { try { const t = localStorage.getItem(KEY); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
function prepForSave() {
  const copy = JSON.parse(JSON.stringify(S));
  if (copy.tour && copy.tour.series) {
    copy.tour.series.forEach(s => {
      if (!s.done) return;
      (s.maps || []).forEach(M => {
        if (!M.res || !M.res.rounds) return;
        if (!M.res.stats) M.res.stats = mapStats(M.res.rounds, M.res.names);
        M.res.rounds = M.res.rounds.map(rd => ({ n: rd.n, winner: rd.winner, reason: rd.reason }));
      });
    });
  }
  return copy;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(prepForSave())); } catch (e) { } }
let S = load() || fresh();
// estados antigos (com Train): recalcula os planos que faltarem pros mapas do pool atual
(S.mgrs || []).forEach(m => { if (m.plans && m.roster && m.roster.length) MAPS.forEach(mp => { if (!m.plans[mp]) m.plans[mp] = bestPlan(m.roster, mp); }); });
if (S.ui && !MAPS.includes(S.ui.lmap)) S.ui.lmap = MAPS[0];
let aTimer = null, lTimer = null, vetoPending = false, askKey = null, toastT = null;

const mgr = i => S.mgrs[i];
const col = i => PAL[mgr(i).color % PAL.length];
const humans = () => S.mgrs.map((m, i) => i).filter(i => !mgr(i).cpu);
const tname = i => `<b style="color:${col(i)}">${esc(mgr(i).name)}</b>`;

// ---------- arte ----------
// fotos que o próprio usuário escolhe no computador dele (ficam só no navegador)
const PIMG_DEF ={"arT":"/img/players/arT.webp","TaZ":"/img/players/TaZ.webp","tarik":"/img/players/tarik.webp","markeloff":"/img/players/markeloff.webp","gla1ve":"/img/players/gla1ve.webp","electronic":"/img/players/electronic.webp","seized":"/img/players/seized.webp","rain":"/img/players/rain.webp","NAF":"/img/players/NAF.webp","boltz":"/img/players/boltz.webp","shox":"/img/players/shox.webp","apEX":"/img/players/apEX.webp","GeT_RiGhT":"/img/players/GeT_RiGhT.webp","Xizt":"/img/players/Xizt.webp","fer":"/img/players/fer.webp","f0rest":"/img/players/f0rest.webp","Xyp9x":"/img/players/Xyp9x.webp","yuurih":"/img/players/yuurih.webp","ScreaM":"/img/players/ScreaM.webp","device":"/img/players/device.webp","stewie2K":"/img/players/stewie2K.webp","fnx":"/img/players/fnx.webp","Edward":"/img/players/Edward.webp","KRIMZ":"/img/players/KRIMZ.webp","Hiko":"/img/players/Hiko.webp","autimatic":"/img/players/autimatic.webp","Zeus":"/img/players/Zeus.webp","olofmeister":"/img/players/olofmeister.webp","karrigan":"/img/players/karrigan.webp","Magisk":"/img/players/Magisk.webp","Twistzz":"/img/players/Twistzz.webp","kennyS":"/img/players/kennyS.webp","flusha":"/img/players/flusha.webp","NiKo":"/img/players/NiKo.webp","FalleN":"/img/players/FalleN.webp","JW":"/img/players/JW.webp","ZywOo":"/img/players/ZywOo.webp","ropz":"/img/players/ropz.webp","KSCERATO":"/img/players/KSCERATO.webp","Snax":"/img/players/Snax.webp","dupreeh":"/img/players/dupreeh.webp","GuardiaN":"/img/players/GuardiaN.webp","coldzera":"/img/players/coldzera.webp","EliGE":"/img/players/EliGE.webp","TACO":"/img/players/TACO.webp","HObbit":"/img/players/HObbit.webp","s1mple":"/img/players/s1mple.webp","NBK-":"/img/players/NBK.webp","NEO":"/img/players/NEO.webp","pashaBiceps":"/img/players/pashaBiceps.webp"};
const PIMG = Object.assign({}, PIMG_DEF);
try { for (let k = 0; k < localStorage.length; k++) { const key = localStorage.key(k); if (key.startsWith("pimg-")) PIMG[key.slice(5)] = localStorage.getItem(key); } } catch (e) { }
const normName = t => String(t).toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const PNORM = Object.fromEntries(PLAYERS.map(p => [normName(p.name), p.name]));
function shrinkImg(file, size, cb) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => { const c = document.createElement("canvas"); c.width = size; c.height = Math.round(size * 1.25); const g = c.getContext("2d");
    const sc = Math.max(c.width / img.width, c.height / img.height), w = img.width * sc, h = img.height * sc;
    g.drawImage(img, (c.width - w) / 2, 0, w, h); URL.revokeObjectURL(url); cb(c.toDataURL("image/jpeg", 0.78)); };
  img.onerror = () => { URL.revokeObjectURL(url); cb(null); };
  img.src = url;
}
function storePhoto(name, data) { if (!data) return false; try { localStorage.setItem("pimg-" + name, data); PIMG[name] = data; return true; } catch (e) { return false; } }
function importPhotos(input) {
  const files = [...(input.files || [])]; let ok = 0, miss = [], left = files.length; if (!left) return;
  files.forEach(f => { const n = PNORM[normName(f.name.replace(/\.[^.]+$/, ""))];
    if (!n) { miss.push(f.name); if (!--left) done(); return; }
    shrinkImg(f, 240, d => { if (storePhoto(n, d)) ok++; else miss.push(f.name); if (!--left) done(); }); });
  function done() { toast(`${ok} foto${ok === 1 ? "" : "s"} carregada${ok === 1 ? "" : "s"}${miss.length ? ` • ${miss.length} sem jogador com esse nome` : ""}`); render(); }
}
function setPlayerPhoto(name, input) { const f = input.files && input.files[0]; if (!f) return; shrinkImg(f, 240, d => { if (storePhoto(name, d)) toast(`Foto de ${esc(name)} salva`); else toast("Não deu pra salvar: navegador sem espaço"); S.view === "auction" ? paintStage() : render(); }); }
function importMapImgs(input) {
  const files = [...(input.files || [])]; let ok = 0, miss = 0, left = files.length; if (!left) return;
  files.forEach(f => { const base = normName(f.name.replace(/\.[^.]+$/, "")).replace(/^de/, "").replace(/radar/, ""); const map = MAPS.find(m => normName(m) === base || base.startsWith(normName(m)));
    if (!map) { miss++; if (!--left) done(); return; }
    const isRadar = /radar/i.test(f.name), img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => { const c = document.createElement("canvas"), w = 900; c.width = w; c.height = isRadar ? w : Math.round(w * img.height / img.width); const g = c.getContext("2d");
      if (isRadar) { const sc = Math.min(w / img.width, w / img.height); g.fillStyle = "#0c1118"; g.fillRect(0, 0, w, w); g.drawImage(img, (w - img.width * sc) / 2, (w - img.height * sc) / 2, img.width * sc, img.height * sc); }
      else g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      try { localStorage.setItem((isRadar ? "radar-" : "mapimg-") + map, c.toDataURL("image/jpeg", 0.82)); ok++; } catch (e) { miss++; } if (!--left) done(); };
    img.onerror = () => { miss++; if (!--left) done(); }; img.src = url; });
  function done() { toast(`${ok} mapa${ok === 1 ? "" : "s"} com imagem nova${miss ? ` • ${miss} arquivo${miss === 1 ? "" : "s"} sem mapa no nome` : ""}`); render(); }
}
const mapImgCount = () => MAPS.filter(m => mapImg(m)).length;
function clearPhotos() { Object.keys(PIMG).forEach(n => { try { localStorage.removeItem("pimg-" + n); } catch (e) { } delete PIMG[n]; }); Object.assign(PIMG, PIMG_DEF); render(); }
function avatar(name, size = 56, extra = "") {
  if (PIMG[name]) return `<span class="av photo ${extra}" style="width:${size}px;height:${size}px"><img src="${PIMG[name]}" alt=""></span>`;
  const h = hash(name);
  const skin = ["#f3cfa8", "#e2ae7b", "#c98c5a", "#8d5a34", "#f7dcc2", "#b77a4c"][h % 6];
  const hair = ["#1f1a16", "#3d2a1c", "#6a4528", "#c8a062", "#2b2b2b", "#8b5a2b"][(h >> 3) % 6];
  const shirt = ["#ff8a1f", "#4aa8ff", "#3ddc97", "#ff5d8f", "#ffd23f", "#2ec4c4", "#e9eef5", "#1b2230"][(h >> 6) % 8];
  const bg = ["#24324a", "#3a2a1d", "#1d3a33", "#3a1f2a", "#2c3340", "#1d3540", "#3a3520", "#2a2f3a"][(h >> 9) % 8];
  const hs = (h >> 12) % 5, beard = (h >> 15) % 4 === 0, cap = (h >> 17) % 6 === 0, set = ["#0b0e14", "#ff8a1f", "#e9eef5", "#4aa8ff"][(h >> 19) % 4];
  const hairs = [
    `<path d="M20 26c0-9 6-14 12-14s12 5 12 14c-2-4-6-7-12-7s-10 3-12 7z" fill="${hair}"/>`,
    `<path d="M20 28c-1-11 5-17 12-17s13 6 12 17c-1-3-3-5-4-6-3 2-12 2-16 0-2 1-3 3-4 6z" fill="${hair}"/>`,
    `<path d="M21 24c1-7 6-11 11-11s10 4 11 11c-3-2-7-3-11-3s-8 1-11 3z" fill="${hair}"/>`,
    `<path d="M19 30c-2-12 4-19 13-19s15 7 13 19l-3-6c-4 2-16 2-20 0z" fill="${hair}"/>`,
    `<path d="M22 22c2-5 6-8 10-8s8 3 10 8c-3-1-6-2-10-2s-7 1-10 2z" fill="${hair}" opacity=".8"/>`][hs];
  return `<span class="av ${extra}" style="width:${size}px;height:${size}px;background:radial-gradient(circle at 50% 30%,${bg},#0b0e14)"><svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M6 66c2-14 13-20 26-20s24 6 26 20z" fill="${shirt}"/>
    <rect x="27" y="38" width="10" height="10" rx="3" fill="${skin}"/>
    <ellipse cx="19.5" cy="31" rx="2.6" ry="3.5" fill="${skin}"/><ellipse cx="44.5" cy="31" rx="2.6" ry="3.5" fill="${skin}"/>
    <ellipse cx="32" cy="29" rx="12" ry="14" fill="${skin}"/>
    ${beard ? `<path d="M21 31c1 9 6 13 11 13s10-4 11-13c-2 4-6 6-11 6s-9-2-11-6z" fill="${hair}" opacity=".85"/>` : ""}
    ${cap ? `<path d="M19 24c0-8 6-13 13-13s13 5 13 13z" fill="${shirt}"/><rect x="30" y="22" width="18" height="3.4" rx="1.7" fill="${shirt}"/>` : hairs}
    <circle cx="27.5" cy="30" r="1.3" fill="#1b1b1b"/><circle cx="36.5" cy="30" r="1.3" fill="#1b1b1b"/>
    <path d="M29 37c2 1.4 4 1.4 6 0" stroke="#7a4a32" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M17 31c0-12 6-19 15-19s15 7 15 19" stroke="${set}" stroke-width="2.6" fill="none"/>
    <rect x="14" y="27" width="6" height="10" rx="2.5" fill="${set}"/><rect x="44" y="27" width="6" height="10" rx="2.5" fill="${set}"/>
    <path d="M17 35c0 5 5 7 10 7" stroke="${set}" stroke-width="1.6" fill="none"/><circle cx="27.5" cy="42" r="1.6" fill="${set}"/>
  </svg></span>`;
}
// emblemas originais (nenhum logo de time real); o técnico também pode enviar uma imagem dele
const EMB = [
  { n: "Escudo", d: c => `<path d="M20 2 36 8v12c0 9-7 16-16 18C11 36 4 29 4 20V8z" fill="${c}"/><path d="M20 6 32 10.5V20c0 7-5 12.5-12 14-7-1.5-12-7-12-14v-9.5z" fill="none" stroke="#0b0e14" stroke-opacity=".35" stroke-width="1.4"/>`, letter: true },
  { n: "Estrela", d: c => `<circle cx="20" cy="20" r="18" fill="${c}"/><path d="m20 8 3.5 7.6 8.3.9-6.2 5.6 1.8 8.2L20 26.1l-7.4 4.2 1.8-8.2-6.2-5.6 8.3-.9z" fill="#0b0e14" fill-opacity=".8"/>` },
  { n: "Hexágono", d: c => `<path d="M20 2 36 11v18L20 38 4 29V11z" fill="${c}"/><path d="M20 7 31.5 13.5v13L20 33 8.5 26.5v-13z" fill="none" stroke="#0b0e14" stroke-opacity=".35" stroke-width="1.4"/>`, letter: true },
  { n: "Raio", d: c => `<rect x="2" y="2" width="36" height="36" rx="10" fill="${c}"/><path d="M23 5 10 22h8l-3 13 14-18h-8z" fill="#0b0e14" fill-opacity=".85"/>` },
  { n: "Mira", d: c => `<circle cx="20" cy="20" r="18" fill="${c}"/><circle cx="20" cy="20" r="9" fill="none" stroke="#0b0e14" stroke-width="2.6"/><path d="M20 4v9M20 27v9M4 20h9M27 20h9" stroke="#0b0e14" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="20" r="2" fill="#0b0e14"/>` },
  { n: "Coroa", d: c => `<path d="M4 12 12 20 20 8l8 12 8-8-3 22H7z" fill="${c}"/><rect x="7" y="31" width="26" height="5" rx="1.5" fill="${c}"/><circle cx="20" cy="24" r="2.6" fill="#0b0e14" fill-opacity=".7"/>` },
  { n: "Chama", d: c => `<path d="M20 2c3 7 12 11 12 21a12 12 0 0 1-24 0c0-6 4-9 5-14 2 3 3 5 3 8 3-4 4-9 4-15z" fill="${c}"/><path d="M20 21c2 3 5 5 5 9a5 5 0 0 1-10 0c0-3 3-5 5-9z" fill="#0b0e14" fill-opacity=".55"/>` },
  { n: "Diamante", d: c => `<path d="M20 2 38 20 20 38 2 20z" fill="${c}"/><path d="M20 9 31 20 20 31 9 20z" fill="none" stroke="#0b0e14" stroke-opacity=".4" stroke-width="1.6"/>`, letter: true },
];
const TEAMS = typeof EMBED_LOGOS !== "undefined" ? EMBED_LOGOS : [];
const teamLogo = n => (TEAMS.find(t => t.n === n) || {}).src;
const teamOwner = (n, except) => S.mgrs.findIndex((m, j) => j !== except && m.team === n);
function setTeam(i, n) {
  const o = teamOwner(n, i); if (o >= 0) { toast(`${n} já é de ${mgr(o).name}`); return; }
  mgr(i).team = mgr(i).team === n ? null : n; save(); render();
}
function emblem(i, size = 30) {
  const m = mgr(i);
  if (m.team && teamLogo(m.team)) return `<span class="emb img team" style="width:${size}px;height:${size}px" title="${esc(m.team)}"><img src="${teamLogo(m.team)}" alt="${esc(m.team)}"></span>`;
  if (m.logoImg) return `<span class="emb img" style="width:${size}px;height:${size}px"><img src="${m.logoImg}" alt=""></span>`;
  const e = EMB[m.logo || 0] || EMB[0], c = col(i), l = esc(((m.name || "?").trim()[0] || "?").toUpperCase());
  return `<span class="emb" style="width:${size}px;height:${size}px"><svg viewBox="0 0 40 40" aria-hidden="true">${e.d(c)}${e.letter ? `<text x="20" y="26" text-anchor="middle" font-size="17" font-weight="800" fill="#0b0e14" font-family="'Red Hat Display',sans-serif">${l}</text>` : ""}</svg></span>`;
}
function openProfile(i) { S.ui.profileOf = i; save(); render(); }
function setLogo(i, k) { mgr(i).logo = k; mgr(i).logoImg = null; mgr(i).team = null; save(); render(); }
function setLogoImg(i, input) {
  const f = input.files && input.files[0]; if (!f) return;
  const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => { const c = document.createElement("canvas"), n = 160; c.width = n; c.height = n; const g = c.getContext("2d"); const sc = Math.min(n / img.width, n / img.height); g.drawImage(img, (n - img.width * sc) / 2, (n - img.height * sc) / 2, img.width * sc, img.height * sc); URL.revokeObjectURL(url);
    mgr(i).logoImg = c.toDataURL("image/png"); mgr(i).team = null; save(); render(); toast("Imagem de perfil salva neste navegador"); };
  img.src = url;
}
function profileModal() {
  const i = S.ui.profileOf; if (i == null || !mgr(i)) return "";
  const m = mgr(i);
  return `<div class="modal" onpointerdown="this._dn=event.target" onclick="if(event.target===this&&this._dn===this){S.ui.profileOf=null;save();render()}"><div class="mbox panel" role="dialog" aria-label="Perfil de ${esc(m.name)}">
    <div class="ph"><div class="tn">${emblem(i, 56)}<div><span class="kicker">Perfil</span><h2>${esc(m.name)}</h2></div></div><button class="x" aria-label="Fechar" onclick="S.ui.profileOf=null;save();render()">×</button></div>
    ${TEAMS.length ? `<h3>Times <small class="mut">cada time só pode ser de um técnico na sala</small></h3><div class="teamgrid">${TEAMS.map(t => { const o = teamOwner(t.n, i), on = m.team === t.n; return `<button class="teamopt ${on ? "on" : ""} ${o >= 0 ? "taken" : ""}" ${o >= 0 ? "disabled" : ""} onclick="setTeam(${i},'${t.n.replace(/'/g, "\\'")}')" title="${esc(t.n)}${o >= 0 ? " • já é de " + esc(mgr(o).name) : ""}"><img src="${t.src}" alt=""><small>${o >= 0 ? esc(mgr(o).name) : esc(t.n)}</small></button>`; }).join("")}</div>` : ""}
    ${TEAMS.length ? "" : `    <h3>Emblema</h3><div class="embgrid">${EMB.map((e, k) => `<button class="embopt ${!m.team && !m.logoImg && (m.logo || 0) === k ? "on" : ""}" onclick="setLogo(${i},${k})"><svg viewBox="0 0 40 40" width="46" height="46">${e.d(col(i))}${e.letter ? `<text x="20" y="26" text-anchor="middle" font-size="17" font-weight="800" fill="#0b0e14">${esc(((m.name || "?").trim()[0] || "?").toUpperCase())}</text>` : ""}</svg><small>${e.n}</small></button>`).join("")}</div>`}
    <h3>Cor</h3><div class="colors big">${PAL.map((c, k) => `<button aria-label="Cor ${k + 1}" class="sw ${m.color === k ? "on" : ""}" style="--sw:${c}" onclick="S.mgrs[${i}].color=${k};save();render()"></button>`).join("")}</div>
    ${TEAMS.length ? "" : `<h3>Imagem própria</h3><p class="mut">Envie um PNG do seu computador (o logo do time que você torce, por exemplo). Ele aparece no lugar do emblema e fica salvo só neste navegador.</p>
    `}<div class="row">${TEAMS.length ? "" : `<label class="btn">Enviar imagem<input type="file" accept="image/*" hidden onchange="setLogoImg(${i},this)"></label>`}${m.logoImg ? `<button class="btn" onclick="mgr(${i}).logoImg=null;save();render()">Usar emblema</button>` : ""}<button class="btn pri" onclick="S.ui.profileOf=null;save();render()">Pronto</button></div>
  </div></div>`;
}
const C4 = `<svg class="c4" viewBox="0 0 320 220" aria-hidden="true">
  <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9bc97"/><stop offset="1" stop-color="#8f845f"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#ff8a1f" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="160" cy="110" rx="160" ry="110" fill="url(#glow)"/>
  <g transform="rotate(-6 160 110)">
    <rect x="30" y="58" width="260" height="120" rx="14" fill="url(#g1)" stroke="#4d4530" stroke-width="3"/>
    <rect x="44" y="70" width="70" height="96" rx="10" fill="#7d7352"/><rect x="206" y="70" width="70" height="96" rx="10" fill="#7d7352"/>
    <path d="M44 88h70M44 108h70M44 128h70M44 148h70M206 88h70M206 108h70M206 128h70M206 148h70" stroke="#5c5439" stroke-width="3"/>
    <rect x="120" y="44" width="80" height="140" rx="10" fill="#1b1f26"/>
    <rect x="128" y="54" width="64" height="34" rx="5" fill="#07140b"/>
    <text x="160" y="79" text-anchor="middle" font-family="'Share Tech Mono',monospace" font-size="24" fill="#5dff7a">$100</text>
    <g fill="#3a404a">${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${133 + c * 19}" y="${96 + r * 22}" width="15" height="16" rx="3"/>`).join("")).join("")}</g>
    <circle cx="186" cy="54" r="5" fill="#ff3b30" class="blink"/>
    <path d="M114 72c-16-6-22 6-34 0M206 150c16 6 22-6 34 0" stroke="#ff5d8f" stroke-width="4" fill="none"/>
    <path d="M114 160c-16 6-22-6-34 0" stroke="#4aa8ff" stroke-width="4" fill="none"/>
  </g></svg>`;

const RM = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
const split = t => { let i = 0; return String(t).split(" ").map(w => `<span class="wd">${[...w].map(c => `<span class="ch" style="--i:${i++}">${esc(c)}</span>`).join("")}</span>`).join(" "); };
function cine(html, ms = 1600, style = "") { if (RM() || S.cfg.noCine) return; const o = document.createElement("div"); o.className = "cine"; o.style.cssText = `--d:${ms}ms;` + style; o.innerHTML = html; document.body.appendChild(o); setTimeout(() => o.remove(), ms); }
const burst = (n = 22) => `<div class="rings"><i></i><i></i><i></i></div><div class="burst">${Array.from({ length: n }, (_, k) => `<i style="--a:${k * 360 / n + (k % 2) * 8}deg;--r:${160 + (k * 37) % 140}px"></i>`).join("")}</div>`;
const confetti = (n = 36) => `<div class="confetti">${Array.from({ length: n }, (_, k) => `<i style="--x:${(k * 53) % 100}%;--t:${2.2 + (k % 5) * .5}s;--dl:${(k % 9) * .25}s;--c:${["#7ef2c8", "#ff9fd0", "#b79cff", "#ffe48a", "#9fd4ff"][k % 5]}"></i>`).join("")}</div>`;
function toast(msg) {
  let t = document.getElementById("toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.innerHTML = msg; t.className = "show"; clearTimeout(toastT); toastT = setTimeout(() => t.className = "", 2400);
}

// ---------- navegação ----------
function nav() {
  const st = S.auction, tour = S.tour, live = S.live && !S.live.over && S.tour;
  const I = { lobby: '<path d="M4 11l8-6.5 8 6.5v8.5a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>', auction: '<path d="M13.5 4.5l6 6M10.5 7.5l6 6M12 6l6 6-2.5 2.5-6-6zM4 20l7-7"/>', lineup: '<circle cx="8.5" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3.5 19.5c.4-3 2.4-5 5-5s4.6 2 5 5M14 15c2.5-.6 5.6.8 6.5 4"/>', tour: '<path d="M8 4h8v5.5a4 4 0 0 1-8 0zM8 6H5.5a2.5 2.5 0 0 0 2.6 4M16 6h2.5a2.5 2.5 0 0 1-2.6 4M12 13.5V17M8.5 20h7"/>', live: '<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>' };
  const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
  const on = v => S.view === v || (v === "tour" && S.view === "series" && !(live && S.cur === S.live.si));
  const item = (v, l, ok, k, click) => `<button class="sn ${on(v) ? "on" : ""}" ${ok ? `onclick="${click || `go('${v}')`}"` : "disabled"} title="${l}">${ic(k)}<span>${l}</span></button>`;
  const liveOn = live && S.view === "series" && S.cur === S.live.si;
  return `<nav class="snav" aria-label="Navegação">
    <button class="sbrand" onclick="go('lobby')"><span class="rmmark"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#bef264" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg></span><span class="sbt"><b>Major dos Amigos</b><small>Leilão de CS2</small></span></button>
    ${live ? `<p class="sl">Partida</p><button class="sn live ${liveOn ? "on" : ""}" onclick="S.cur=S.live.si;go('series')" title="Ao vivo">${ic("live")}<span>Ao vivo</span><i class="dotlive"></i></button>` : ""}
    <p class="sl">Campeonato</p>${item("tour", "Major", !!tour, "tour")}${item("lineup", "Escalação", !!(st && st.done), "lineup")}${item("auction", "Leilão", !!st, "auction")}
    <p class="sl">Sala</p>${item("lobby", "Saguão", true, "lobby")}
    ${(() => { const A = S.auction; if (S.view === "auction" && A && !A.done) return `<button class="sact" onclick="bidInc(1)" aria-label="Dar lance">+1</button>`; if (S.view === "series" && live && S.cur === S.live.si) return `<button class="sact" onclick="document.body.dataset.tac=document.body.dataset.tac==='1'?'':'1'" aria-label="Mudar tática">✦</button>`; if (S.view === "lobby" && !A) return `<button class="sact" onclick="startAuction()" aria-label="Começar leilão">▶</button>`; return ""; })()}
    <div class="sfoot"><button class="sic" onclick="S.cfg.mute=!S.cfg.mute;save();render();if(!S.cfg.mute)sfx('bid')" aria-label="${S.cfg.mute ? "Ligar som" : "Desligar som"}" title="${S.cfg.mute ? "Ligar som" : "Desligar som"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/>${S.cfg.mute ? '<path d="M17 9l5 6M22 9l-5 6"/>' : '<path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a9 9 0 0 1 0 12"/>'}</svg></button><button class="sic smin" onclick="document.documentElement.classList.toggle('navmin')" aria-label="Recolher menu" title="Recolher menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M14 6l-6 6 6 6"/></svg></button></div>
  </nav>`;
}
function mapImgOf(map) { try { return localStorage.getItem("mapimg-" + map) || EMB_MAP("mapimg", map) || EMB_MAP("mapimg", "Mirage"); } catch (e) { return EMB_MAP("mapimg", map) || EMB_MAP("mapimg", "Mirage"); } }
function go(v) { document.body.dataset.nav = ""; if (v !== "series") stopLive(); S.view = v; save(); render(); cam(); window.scrollTo(0, 0); }
function cam() { const m = document.querySelector("main"); if (m) { m.classList.remove("cam"); void m.offsetWidth; m.classList.add("cam"); } }

// ---------- controles ----------
function chips(key, opts, cur, fn) { return `<div class="seg">${Object.entries(opts).map(([v, l]) => `<button class="${String(cur) === String(v) ? "on" : ""}" onclick="${fn}('${key}','${v}')">${l}</button>`).join("")}</div>`; }
function setCfg(k, v) { S.cfg[k] = isNaN(+v) ? v : +v; save(); render(); }
function segTac(i, k, opts, desc) {
  const cur = mgr(i).tac[k];
  return `<div class="seg tac" role="group" data-i="${i}" data-k="${k}">${Object.entries(opts).map(([v, l]) => `<button class="${cur === v ? "on" : ""}" onclick="pickTac(this,${i},'${k}','${v}')"><b>${l}</b><small>${desc[v]}</small></button>`).join("")}</div>`;
}
function pickTac(btn, i, k, v) { mgr(i).tac[k] = v; save(); btn.parentNode.querySelectorAll("button").forEach(b => b.classList.toggle("on", b === btn));
  const pill = btn.closest(".tpill"); if (pill) { pill.classList.remove("open"); window.TAC_OPEN = null; const b = pill.querySelector(".tpb b"); if (b) b.textContent = v === "" ? "Auto" : btn.querySelector("b").textContent; } }
function tacOpen(k) { window.TAC_OPEN = window.TAC_OPEN === k ? null : k; document.querySelectorAll(".tpill").forEach(p => p.classList.toggle("open", p.dataset.k === window.TAC_OPEN)); }
document.addEventListener("pointerdown", e => { if (window.TAC_OPEN && !e.target.closest(".tpill")) tacOpen(window.TAC_OPEN); });
function lvTab(t) { document.body.dataset.lvtab = t; }
function styleSeg(i) {
  const mp = S.live ? S.live.m.map : (S.tour && S.cur != null && curS() && curS().maps.length ? curS().maps[Math.max(0, curMapIdx(curS()))].map : MAPS[0]);
  const f = mgr(i).plans ? prepTeam(teamObj(i), mp, Math.random).fit : null;
  const desc = Object.fromEntries(Object.keys(STYLE_OPTS).map(k => [k, k === "eq" || !f ? STYLE_DESC[k] : `${STYLE_DESC[k]} • seu time: ${(() => { const v = Object.values(f), mean = v.reduce((a, x) => a + x, 0) / v.length; return f[k] >= Math.max(...v) - 0.5 ? "<b>o melhor</b>" : f[k] >= mean ? "combina" : "não combina"; })()}`]));
  return segTac(i, "style", STYLE_OPTS, desc);
}
function tacPanel(i) { const t = mgr(i).tac; if (!t.post) t.post = "eq"; if (!t.style) t.style = "eq"; const tired = S.live && t.post === "press" && S.live.m.n + 1 >= FATIGUE_ROUND;
  if (S.view === "series" && S.live && !S.live.over) {
    const k = curS().a === i ? 0 : 1, names = S.live.m.T[k].ps.map(p => p.name), op = window.TAC_OPEN || "";
    const roleSeg = (key, side) => `<div class="seg tac" role="group" data-i="${i}" data-k="${key}"><button class="${!t[key] || !names.includes(t[key]) ? "on" : ""}" onclick="pickTac(this,${i},'${key}','')"><b>Automático</b><small>${esc(bestRole(names, side))}</small></button>${names.map(n => `<button class="${t[key] === n ? "on" : ""}" onclick="pickTac(this,${i},'${key}','${esc(n)}')"><b>${esc(n)}</b><small>${ROLE_PT[PBY[n]?.role] || ""}</small></button>`).join("")}</div>`;
    const cur = (key, o) => key === "lurk" || key === "anchor" ? (names.includes(t[key]) ? t[key] : "Auto") : o[t[key]];
    const pill = (key, label, o, html) => `<div class="tpill ${op === key ? "open" : ""}" data-k="${key}"><button class="tpb" onclick="tacOpen('${key}')"><small>${label}</small><b>${esc(cur(key, o))}</b></button><div class="tpop">${html}</div></div>`;
    return `<div class="tacgrid tpills">${pill("post", "Postura", POST_OPTS, segTac(i, "post", POST_OPTS, POST_DESC))}${pill("style", "Estilo", STYLE_OPTS, styleSeg(i))}${pill("eco", "Economia", ECO_OPTS, segTac(i, "eco", ECO_OPTS, ECO_DESC))}${pill("T", "Lado TR", T_OPTS, segTac(i, "T", T_OPTS, T_DESC))}${pill("CT", "Lado CT", CT_OPTS, segTac(i, "CT", CT_OPTS, CT_DESC))}${pill("lurk", "Lurker (TR)", null, roleSeg("lurk", "T"))}${pill("anchor", "Âncora (CT)", null, roleSeg("anchor", "CT"))}${tired ? '<span class="warn small">time cansado</span>' : ""}</div>`; }
  return `<div class="tacgrid"><label>Postura</label>${segTac(i, "post", POST_OPTS, POST_DESC)}${tired ? '<p class="warn small">Time cansado: a pressão total agora atrapalha.</p>' : ""}<label>Estilo</label>${styleSeg(i)}<label>Economia</label>${segTac(i, "eco", ECO_OPTS, ECO_DESC)}<label>Lado TR</label>${segTac(i, "T", T_OPTS, T_DESC)}<label>Lado CT</label>${segTac(i, "CT", CT_OPTS, CT_DESC)}</div>`; }

// ---------- SAGUÃO ----------
function viewLobby() {
  const started = !!S.auction;
  const subs = S.cfg.subs ?? 2, nH = S.mgrs.filter(m => !m.cpu).length, nB = S.mgrs.length - nH;
  const fmt = { md1: "MD1", md3: "MD3", md5: "MD5" };
  const POOL_TXT = { 50: "Só os 50 melhores: todo lote é disputado e quase não sobra barganha.", 100: "O equilíbrio padrão. Tem estrela e tem pechincha no fim.", 200: "Muita opção barata. Bom pra quem guarda dinheiro pro final.", lendas: "Pros aposentados, no auge da carreira. Menos jogadores, então cada vaga pesa mais." };
  const rows = S.mgrs.map((m, i) => `<div class="lb-mgr">
      <button class="lb-emb" onclick="openProfile(${i})" aria-label="Personalizar perfil de ${esc(m.name)}" title="Time e emblema">${emblem(i, 40)}</button>
      <div class="lb-mgr-main">
        <input class="lb-name" aria-label="Nome do técnico ${i + 1}" value="${esc(m.name)}" maxlength="18" ${started ? "disabled" : ""} onchange="S.mgrs[${i}].name=this.value.trim()||'Técnico ${i + 1}';save();render()">
        <div class="lb-colors" role="group" aria-label="Cor de ${esc(m.name)}">${PAL.map((c, k) => `<button aria-label="Cor ${k + 1}" aria-pressed="${m.color === k}" class="lb-sw ${m.color === k ? "on" : ""}" style="--sw:${c}" ${started ? "disabled" : ""} onclick="S.mgrs[${i}].color=${k};save();render()"></button>`).join("")}</div>
      </div>
      <button class="lb-kind ${m.cpu ? "bot" : "hum"}" ${started ? "disabled" : ""} onclick="S.mgrs[${i}].cpu=!S.mgrs[${i}].cpu;save();render()" title="Trocar entre humano e bot">${m.cpu ? "Bot" : "Humano"}</button>
      ${S.mgrs.length > 2 && !started ? `<button class="lb-x" aria-label="Remover ${esc(m.name)}" onclick="S.mgrs.splice(${i},1);save();render()">×</button>` : ""}</div>`).join("");
  const rule = (label, chipsHtml, hint) => `<div class="lb-rule"><div class="lb-rule-h"><span>${label}</span>${chipsHtml}</div>${hint ? `<p>${hint}</p>` : ""}</div>`;
  const groupsTxt = S.mgrs.length <= 2 ? "Com 2 técnicos vai direto pra final." : `Todos se enfrentam em ${fmt[S.cfg.groupFmt] || "MD1"} e os 2 melhores fazem a final.`;
  const A = S.auction;
  const st = k => ({ sala: started ? "done" : "on", leilao: A && !A.done ? "on" : A && A.done ? "done" : "", esc: A && A.done && !S.tour ? "on" : S.tour ? "done" : "", major: S.tour ? "on" : "" })[k];
  return `<section class="lb">
    <header class="lb-head">
      <div><p class="lb-eyebrow">Saguão</p><h1>Monte a sua sala</h1>
        <p class="lb-lead">${started ? "O leilão já começou. Dá pra ver as regras, mas não mudar." : "Quem joga, com quanto dinheiro e em que formato. Tudo pode mudar até o leilão começar."}</p></div>
      <ol class="lb-steps" aria-label="Etapas do jogo">
        <li class="${st("sala")}"><b>1</b>Sala</li><li class="${st("leilao")}"><b>2</b>Leilão</li><li class="${st("esc")}"><b>3</b>Escalação</li><li class="${st("major")}"><b>4</b>Major</li>
      </ol>
    </header>
    <div class="lb-grid">
      <div class="lb-card">
        <div class="lb-card-h"><h2>Técnicos</h2><span>${S.mgrs.length} de 8 · ${nH} ${nH === 1 ? "humano" : "humanos"}, ${nB} ${nB === 1 ? "bot" : "bots"}</span></div>
        <div class="lb-mgrs">${rows}</div>
        ${S.mgrs.length < 8 && !started ? `<div class="lb-add"><button class="ui-btn" onclick="S.mgrs.push({name:'Técnico '+(S.mgrs.length+1),cpu:false,color:S.mgrs.length%8});save();render()">+ Humano</button><button class="ui-btn" onclick="S.mgrs.push({name:['Zonic','Gla1ve','Bubzkji','Hooxi','Apex','Snax'][S.mgrs.length%6]+' Bot',cpu:true,color:S.mgrs.length%8});save();render()">+ Bot</button></div>` : ""}
        <p class="lb-note">Humanos no mesmo aparelho revezam o lance. Bots dão lance sozinhos e pagam mais pelo que falta no time deles. Toque no emblema pra escolher o time que você representa.</p>
      </div>
      <div class="lb-card" id="regras">
        <div class="lb-card-h"><h2>Regras</h2><span>${S.mgrs.length * SLOTS()} jogadores serão comprados</span></div>
        ${rule("Leilão", chips("auction", { relampago: "Relâmpago", classico: "Clássico" }, S.cfg.auction || "relampago", "setCfg"), S.cfg.auction === "classico" ? "Um jogador por vez, lance aberto contra o relógio. Mais longo." : "Vários jogadores por rodada, cada um dá um lance secreto em um. Todos jogam ao mesmo tempo: uns 2 minutos.")}
        ${rule("Orçamento", chips("budget", { 100: "$100", 200: "$200", 500: "$500" }, S.cfg.budget, "setCfg"), "Todos começam com o mesmo valor. Mais dinheiro só deixa os lances mais finos.")}
        ${rule("Jogadores", chips("pool", { 50: "Top 50", 100: "Top 100", 200: "Top 200", lendas: "Lendas" }, S.cfg.pool, "setCfg"), POOL_TXT[S.cfg.pool] || "")}
        ${rule("Tempo de lance", chips("timer", { 5: "5s", 7.5: "7,5s", 10: "10s", 15: "15s" }, S.cfg.timer, "setCfg"), "Cada lance novo reinicia o relógio.")}
        ${rule("Reservas", chips("subs", { 0: "0", 1: "1", 2: "2" }, subs, "setCfg"), `Cada time terá ${SLOTS()} jogadores: 5 titulares${subs ? ` e ${subs} ${subs === 1 ? "reserva" : "reservas"} pra trocar a cada mapa` : ""}.`)}
        ${rule("Fase de grupos", chips("groupFmt", { md1: "MD1", md3: "MD3" }, S.cfg.groupFmt, "setCfg"), groupsTxt)}
        ${rule("Final", chips("finalFmt", { md1: "MD1", md3: "MD3", md5: "MD5" }, S.cfg.finalFmt, "setCfg"), "")}
        <label class="lb-test"><input type="checkbox" ${S.cfg.test ? "checked" : ""} onchange="S.cfg.test=this.checked;save();render()"><span><b>Modo teste</b> mostra um painel pra pular etapas</span></label>
      </div>
    </div>
    <aside class="lb-start">
      <div class="lb-sum"><b>$${S.cfg.budget}</b> por técnico <i>·</i> <b>${SLOTS()}</b> vagas <i>·</i> grupos <b>${fmt[S.cfg.groupFmt] || "MD1"}</b> <i>·</i> final <b>${fmt[S.cfg.finalFmt] || "MD3"}</b></div>
      <div class="lb-cta">${started ? `<button class="ui-btn" onclick="go('${S.tour ? "tour" : A.done ? "lineup" : "auction"}')">Voltar pro jogo</button>${askBtn("reset", "Começar outro leilão", "resetAll()", "ui-btn")}` : `<button class="ui-btn" onclick="openGuide('jogar')">Guia do jogo</button><button class="ui-btn pri lb-go" onclick="startAuction()">Começar leilão</button>`}</div>
    </aside>
    <section class="lb-tips" aria-label="Dicas antes do leilão">
      <h2>Antes do primeiro lance</h2>
      <ul>
        <li><b>Divida o dinheiro pelas vagas.</b> Com $${S.cfg.budget} e ${SLOTS()} vagas, dá uns $${Math.round(S.cfg.budget / SLOTS())} por jogador. Pagar o dobro num astro tudo bem, desde que sobre pro resto.</li>
        <li><b>Garanta um AWPer.</b> Sem AWP o time perde nota em todo mapa. Os bots pagam menos por AWP quando já têm um.</li>
        <li><b>Pense no capitão.</b> Um bom IGL dá força nas calls, e time sem capitão joga pior.</li>
        <li><b>Os últimos lotes saem baratos.</b> No fim, quem gastou tudo não consegue disputar.</li>
      </ul>
    </section>
  </section>${S.ui.guide ? guideHtml() : ""}`;
}

function openGuide(t) { S.ui.guide = true; S.ui.gt = t || "jogar"; if (S.view !== "lobby") go("lobby"); else render(); }
function closeGuide() { S.ui.guide = false; render(); }
function hasOwnPhoto(n) { try { return localStorage.getItem("pimg-" + n) != null; } catch (e) { return false; } }
function removePlayerPhoto(name) { try { localStorage.removeItem("pimg-" + name); } catch (e) { } delete PIMG[name]; if (PIMG_DEF[name]) PIMG[name] = PIMG_DEF[name]; render(); }
function guideHtml() {
  const t = S.ui.gt || "jogar", tabs = [["jogar", "Como jogar"], ["atalhos", "Atalhos"], ["fotos", "Fotos"], ["dicas", "Dicas"]];
  const n = Object.keys(PIMG).length;
  const body = {
    jogar: `<ol class="gsteps"><li><i>1</i><div><h4>Monte a sala</h4><p>Crie a sala, mande o código para os amigos e escolha as regras: orçamento, tempo por lance, quantos jogadores e o formato do Major. Quem não aparecer vira técnico bot.</p></div></li>
      <li><i>2</i><div><h4>Dê o lance</h4><p>Cada jogador fica ${S.cfg.timer}s no martelo e todo mundo vê os lances de todo mundo. Cada técnico tem $${S.cfg.budget} e precisa fechar o time inteiro: 5 titulares e as reservas.</p></div></li>
      <li><i>3</i><div><h4>Escale</h4><p>Cada mapa tem 5 posições reais. Escolha quem joga onde, quem leva a AWP e quem é o capitão.</p></div></li>
      <li><i>4</i><div><h4>Dispute o Major</h4><p>Veto de mapas, MD1 a MD5, tática e economia que você muda no meio do mapa. Quem está no seu caminho aparece na tela do Major.</p></div></li></ol>`,
    atalhos: `<p class="mut">No leilão, tudo funciona também pelo teclado:</p><div class="gkeys"><span><kbd>X</kbd>Passar</span><span><kbd>Espaço</kbd>+1</span><span><kbd>Q</kbd>+5</span><span><kbd>W</kbd>+10</span><span><kbd>E</kbd>Digitar outro valor</span><span><kbd>Shift</kbd>+<kbd>A</kbd>All-in</span></div><p class="mut">No celular os lances são só por toque.</p>`,
    fotos: `<p>Cada jogador pode ter uma foto sua. Sem foto, ele aparece com o avatar ilustrado. As fotos ficam guardadas só neste navegador.</p>
      <div class="gblk"><h4>Várias de uma vez</h4><p class="mut">Salve as fotos no computador com o nick no nome do arquivo (por exemplo <b>zywoo.png</b>, <b>s1mple.jpg</b>) e escolha todas juntas.</p>
        <div class="row"><label class="btn">Escolher fotos dos jogadores<input type="file" accept="image/*" multiple hidden onchange="importPhotos(this)"></label><span class="mut">${n} de ${PLAYERS.length} com foto</span></div></div>
      <div class="gblk"><h4>Só um jogador</h4><p class="mut">Na tela do leilão, o cartão do jogador tem os botões <b>Trocar foto</b> e <b>Remover foto</b>.</p></div>
      <div class="gblk"><h4>Mapas</h4><p class="mut">O nome do arquivo é o nome do mapa: <b>mirage.jpg</b> vira a capa e <b>mirage_radar.png</b> vira o radar da escalação e da partida.</p>
        <div class="row"><label class="btn">Escolher imagens dos mapas <small>${mapImgCount()}/7</small><input type="file" accept="image/*" multiple hidden onchange="importMapImgs(this)"></label></div></div>
      <div class="gblk"><h4>Remover</h4><p class="mut">Apaga todas as fotos que você enviou e volta às originais.</p><div class="row">${n ? askBtn("clrp", "Apagar todas as fotos", "clearPhotos()", "btn glass") : '<span class="mut">Nenhuma foto sua para apagar.</span>'}</div></div>`,
    dicas: `<ul class="gtips"><li>Guarde dinheiro para as últimas vagas: a média por vaga aparece em "Seu time".</li><li>O técnico dá alertas durante a partida e guarda o histórico do que mudou.</li><li>No Modo teste (canto da tela) dá para pular lotes, completar o leilão ou simular o Major inteiro.</li><li>Online, o dono da sala controla o ritmo. Quem entra depois acompanha como espectador.</li></ul>`
  }[t];
  return `<div class="gmodal" onclick="if(event.target===this)closeGuide()"><div class="gbox"><div class="gh"><h2>Guia do jogo</h2><button class="btn sm" onclick="closeGuide()" aria-label="Fechar">Fechar</button></div>
    <div class="gtabs">${tabs.map(([k, l]) => `<button class="${k === t ? "on" : ""}" onclick="S.ui.gt='${k}';render()">${l}</button>`).join("")}</div><div class="gbody">${body}</div></div></div>`;
}

const CHAT = [];
function chatPush(m) { CHAT.push({ name: String(m.name || ""), text: String(m.text || ""), me: !!m.me }); if (CHAT.length > 60) CHAT.shift(); paintChat(); }
function paintChat() { const l = document.getElementById("chatlist"); if (!l) return; const on = window.NET && NET.role;
  l.innerHTML = CHAT.length ? CHAT.map(c => `<p><b>${esc(c.name)}</b> ${esc(c.text)}</p>`).join("") : `<p class="mut">${on ? "Ninguém falou ainda. Mande a primeira." : "O chat da sala aparece aqui quando você joga online com os amigos."}</p>`;
  l.scrollTop = l.scrollHeight; const i = document.getElementById("chatin"); if (i) { i.disabled = !on; if (!on) i.placeholder = "Disponível em sala online"; } }
function chatSend() { const i = document.getElementById("chatin"); if (!i) return; const t = i.value.trim(); if (!t || !(window.NET && NET.role) || !window.chatTx) return; i.value = ""; window.chatTx(t); }
function resetAll() { stopAuction(); stopLive(); const keep = S.mgrs.map(m => ({ name: m.name, cpu: m.cpu, color: m.color, logo: m.logo, logoImg: m.logoImg, team: m.team })); S = fresh(); S.mgrs = keep; save(); render(); }

// ---------- LEILÃO ----------
// ---------- SONS (sintetizados na hora, sem arquivos) ----------
// Som: tudo sintetizado na hora (nenhum arquivo), passando por um compressor e um reverb curto.
// Cada som tem ataque suave e cauda natural; nada de bipe seco.
let AC = null, BUS = null;
function ac() {
  if (S.cfg.mute) return null;
  try {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      const comp = AC.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4; comp.attack.value = 0.003; comp.release.value = 0.15;
      const out = AC.createGain(); out.gain.value = 0.9; comp.connect(out).connect(AC.destination);
      // reverb: impulso gerado (sala pequena e escura)
      const n = Math.floor(AC.sampleRate * 1.1), ir = AC.createBuffer(2, n, AC.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
      const verb = AC.createConvolver(); verb.buffer = ir; const vlp = AC.createBiquadFilter(); vlp.type = "lowpass"; vlp.frequency.value = 3200;
      const wet = AC.createGain(); wet.gain.value = 0.22; verb.connect(vlp).connect(wet).connect(comp);
      BUS = { dry: comp, verb };
    }
    if (AC.state === "suspended") AC.resume();
  } catch (e) { return null; }
  return AC;
}
// uma voz: oscilador com envelope (ataque, decaimento), filtro opcional e envio pro reverb
function voice(f, d, o = {}) {
  const a = ac(); if (!a) return; const t = a.currentTime + (o.when || 0), v = o.vol ?? 0.12, atk = o.atk ?? 0.006;
  const osc = a.createOscillator(), g = a.createGain(); osc.type = o.type || "sine"; osc.frequency.setValueAtTime(f, t);
  if (o.slide) osc.frequency.exponentialRampToValueAtTime(o.slide, t + d); if (o.detune) osc.detune.value = o.detune;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + atk); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  let node = osc.connect(g);
  if (o.lp) { const fl = a.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = o.lp; node = node.connect(fl); }
  node.connect(BUS.dry); if (o.rev) { const s = a.createGain(); s.gain.value = o.rev; node.connect(s).connect(BUS.verb); }
  osc.start(t); osc.stop(t + d + 0.05);
}
// ruído filtrado: madeira, ar, impacto
function hiss(d, o = {}) {
  const a = ac(); if (!a) return; const t = a.currentTime + (o.when || 0), len = Math.floor(a.sampleRate * d), b = a.createBuffer(1, len, a.sampleRate), ch = b.getChannelData(0);
  for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, o.curve || 3);
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); src.buffer = b;
  f.type = o.bp ? "bandpass" : o.hp ? "highpass" : "lowpass"; f.frequency.setValueAtTime(o.bp || o.hp || o.lp || 2000, t); f.Q.value = o.q || 0.8;
  if (o.sweep) f.frequency.exponentialRampToValueAtTime(o.sweep, t + d);
  g.gain.value = o.vol ?? 0.2; src.connect(f).connect(g).connect(BUS.dry);
  if (o.rev) { const s = a.createGain(); s.gain.value = o.rev; g.connect(s).connect(BUS.verb); }
  src.start(t);
}
// compatibilidade com quem ainda chama os nomes antigos
const tone = (f, d, type = "sine", v = 0.12, when = 0, slideTo) => voice(f, d, { type, vol: v, when, slide: slideTo });
const noise = (d, v, when = 0) => hiss(d, { vol: v, when, lp: 1800 });
const SFX = {
  // lance dos outros: "toc" de madeira, curto e baixo
  bid: () => { hiss(0.035, { bp: 1900, q: 2.5, vol: 0.22 }); voice(420, 0.09, { vol: 0.07, slide: 380 }); },
  // seu lance: duas notas de vidro subindo
  mybid: () => { voice(784, 0.22, { vol: 0.09, rev: 0.5 }); voice(1568, 0.16, { vol: 0.025, rev: 0.4 }); voice(1175, 0.3, { vol: 0.08, when: 0.07, rev: 0.6 }); },
  // últimos segundos: clique fino de relógio
  tick: () => { hiss(0.018, { hp: 4200, vol: 0.12 }); voice(1350, 0.03, { vol: 0.02 }); },
  // vendido: martelo de madeira (duas batidas) + brilho
  gavel: () => { [0, 0.16].forEach((w, k) => { voice(150 - k * 30, 0.16, { vol: 0.45, slide: 55, when: w, atk: 0.002 }); hiss(0.09, { lp: 1100, vol: 0.5 - k * 0.15, when: w }); hiss(0.02, { bp: 2600, q: 3, vol: 0.18, when: w }); });
    [1046, 1318, 1568].forEach((f, k) => voice(f, 0.9, { vol: 0.035, when: 0.34 + k * 0.03, atk: 0.02, rev: 0.9 })); },
  // ninguém quis: nota abafada descendo
  nobid: () => voice(392, 0.45, { type: "triangle", vol: 0.06, slide: 294, lp: 900, atk: 0.02, rev: 0.3 }),
  // round novo: sopro de ar
  round: () => hiss(0.32, { bp: 500, sweep: 2600, q: 1.2, vol: 0.12, curve: 1.6, rev: 0.4 }),
  // kill: batida seca e grave (toca muito: fica baixa)
  kill: () => { voice(170, 0.07, { vol: 0.09, slide: 70, atk: 0.001 }); hiss(0.02, { hp: 3000, vol: 0.05 }); },
  // vitória: acorde que abre devagar
  win: () => [[523, 0], [659, 0.06], [784, 0.12], [1046, 0.2]].forEach(([f, w]) => { voice(f, 1.4, { type: "triangle", vol: 0.06, when: w, atk: 0.05, lp: 2600, rev: 0.8 }); voice(f / 2, 1.2, { vol: 0.04, when: w, atk: 0.06 }); }),
  // round decisivo: tensão subindo
  clutch: () => { hiss(0.9, { bp: 300, sweep: 3200, q: 2, vol: 0.12, curve: 0.6, rev: 0.5 }); [0, 0.3, 0.6].forEach(w => voice(82, 0.22, { vol: 0.18, when: w, atk: 0.004 })); },
};
function sfx(k) { try { SFX[k] && SFX[k](); } catch (e) { } }
document.addEventListener("pointerdown", () => ac(), { once: true });
function anim(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

// ---------- LEILÃO ----------
const SLOTS = () => 5 + (+S.cfg.subs || 0);
const need = m => SLOTS() - m.roster.length;
const maxBid = m => need(m) <= 0 ? 0 : m.budget - (need(m) - 1);
function startAuction() {
  const poolN = S.cfg.pool === "lendas" ? LEGENDS.filter(n => PBY[n]).length : Math.min(+S.cfg.pool || 100, currentPool().length);
  if (poolN < S.mgrs.length * SLOTS()) { toast("Pool com " + poolN + " jogadores é pouco pra " + S.mgrs.length + " técnicos com " + SLOTS() + " vagas (" + (S.mgrs.length * SLOTS()) + " total). Aumente o pool ou reduza técnicos/reservas."); return; }
  S.mgrs = S.mgrs.map(m => ({ name: m.name, cpu: m.cpu, color: m.color, logo: m.logo, logoImg: m.logoImg, team: m.team, budget: +S.cfg.budget, roster: [], prices: {}, style: 0.85 + Math.random() * 0.35, captain: null, tac: { eco: "equil", T: "default", CT: "padrao" } }));
  const pool = S.cfg.pool === "lendas" ? LEGENDS.map(n => PBY[n]).filter(Boolean) : currentPool().slice(0, +S.cfg.pool || 100);
  // ordem sorteada: todo mundo pode sair a qualquer momento, mas quanto melhor o jogador, menor a chance de ele aparecer cedo (o melhor tem 4x menos chance que o pior)
  const lo = Math.min(...pool.map(p => p.ovr)), hi = Math.max(...pool.map(p => p.ovr)), span = Math.max(1, hi - lo);
  const q = pool.map(p => ({ n: p.name, k: Math.pow(Math.random(), 1 + 3 * (p.ovr - lo) / span) })).sort((a, b) => b.k - a.k).map(x => x.n);
  S.auction = { queue: q, total: q.length, idx: 0, lot: null, log: [], passedPool: [], paused: false, done: false };
  if (S.cfg.auction !== "classico") { Object.assign(S.auction, { mode: "sealed", round: 0, show: [], bids: {}, reveal: null }); nextShow(); }
  S.tour = null; S.view = "auction"; S.ui.bidAs = humans()[0] ?? 0;
  save(); render(); startAuctionTimer();
}
const fastMode = () => !humans().some(h => need(mgr(h)) > 0);
function startAuctionTimer() { stopAuction(); aTimer = setInterval(aTick, 100); }
function stopAuction() { if (aTimer) clearInterval(aTimer); aTimer = null; }
const allFull = () => S.mgrs.every(m => need(m) <= 0);
const lotOpen = () => fastMode() ? 2.5 : +S.cfg.timer || 7.5;
const bidFloor = () => fastMode() ? 2.5 : 4;
function scheduleBots(L) { const now = performance.now(), f = fastMode(); S.mgrs.forEach((m, i) => { if (m.cpu) L.botAt[i] = now + (f ? 120 + Math.random() * 300 : 600 + Math.random() * 1600); }); }
function nextLot() {
  const A = S.auction;
  if (allFull()) return finishAuction();
  if (!A.queue.length) A.queue = A.passedPool.splice(0);
  const name = A.queue.shift(); if (!name) return finishAuction();
  A.idx++;
  A.lot = { name, price: 0, leader: null, t: lotOpen(), total: lotOpen(), passed: [], done: 0, val: {}, botAt: {} };
  scheduleBots(A.lot);
  paintStage();
}
const eligible = L => S.mgrs.map((m, i) => i).filter(i => L.leader !== i && need(mgr(i)) > 0 && maxBid(mgr(i)) >= (L.leader == null ? 1 : L.price + 1));
function aTick() {
  const A = S.auction; if (!A || A.done || A.paused || S.view !== "auction") return;
  if (A.mode === "sealed") return sealedTick();
  const L = A.lot;
  if (!L) { nextLot(); return paintDyn(); }
  const dt = S.cfg.turbo ? 0.4 : 0.1;
  if (L.done) { L.done -= dt; if (L.done <= 0) { A.lot = null; nextLot(); paintDyn(); } return; }
  const before = Math.ceil(L.t); L.t = Math.max(0, L.t - dt); const now = Math.ceil(L.t);
  if (now !== before && now <= 3 && now > 0 && !fastMode()) sfx("tick");
  botsThink();
  if (A.lot !== L || L.done) return;
  if (L.t <= 0 || eligible(L).every(i => L.passed.includes(i))) { closeLot(); paintDyn(); return; }
  paintTimer();
}
function botLimit(i, L) {
  const m = mgr(i), p = PBY[L.name];
  let gain;
  if (m.roster.length < 5) gain = (p.ovr - (S.cfg.pool === "lendas" ? 74 : 82)) / 4;
  else { const ms = [MAPS[S.auction.idx % MAPS.length], MAPS[(S.auction.idx + 3) % MAPS.length]]; const avg = names => ms.reduce((s, mp) => s + planRating(bestPlan(names, mp), mp, true), 0) / ms.length; gain = avg([...m.roster, p.name]) - avg(m.roster); }
  const v = cpuValue(m, p, +S.cfg.budget, SLOTS(), gain) * (0.85 + Math.random() * 0.3);
  // pool curto (ex.: Lendas): se sobram poucos jogadores pras vagas, o bot não deixa a vaga vazia
  const A = S.auction, left = A.queue.length + A.passedPool.length + 1, needAll = S.mgrs.reduce((t, x) => t + Math.max(0, need(x)), 0);
  return need(m) > 0 && (left <= needAll * 2 + 6 || A.passedPool.length >= left - 1) ? Math.max(v, 1) : v;
}
function botsThink() {
  const L = S.auction.lot, now = performance.now();
  for (const i of S.mgrs.map((m, k) => k).sort(() => Math.random() - 0.5)) {
    const m = mgr(i);
    if (!m.cpu || L.leader === i || need(m) <= 0 || L.passed.includes(i) || (L.botAt[i] || 0) > now) continue;
    if (L.val[i] == null) L.val[i] = botLimit(i, L);
    const val = Math.min(L.val[i], maxBid(m)), next = L.leader == null ? 1 : L.price + 1;
    if (next > val) { L.passed.push(i); L.botAt[i] = Infinity; paintDyn(); continue; }
    const gap = val - (L.leader == null ? 0 : L.price);
    const inc = gap > 25 ? 4 + Math.floor(Math.random() * 7) : gap > 10 ? wpick([2, 3, 4, 5], [0.35, 0.3, 0.2, 0.15], Math.random) : wpick([1, 2, 3], [0.62, 0.26, 0.12], Math.random);
    let np = L.leader == null ? (Math.random() < 0.5 ? 1 : Math.max(1, Math.floor(val * 0.25 * Math.random()))) : L.price + inc;
    if (np > val) np = next;
    applyBid(i, np);
    return;
  }
}
function applyBid(i, np) {
  const L = S.auction.lot, prev = L.leader;
  L.price = np; L.leader = i; L.t = Math.max(L.t, bidFloor()); L.passed = L.passed.filter(x => x !== i);
  scheduleBots(L);
  if (!fastMode()) sfx(mgr(i).cpu ? "bid" : "mybid");
  if (prev != null && prev !== i && !mgr(prev).cpu) toast(`${esc(mgr(prev).name)}, você foi superado por ${tname(i)}`);
  bump(); paintDyn(); save();
}
function bid(i, amount) {
  const L = S.auction && S.auction.lot, m = mgr(i);
  if (!L || L.done || L.leader === i || need(m) <= 0) return;
  const np = Math.max(amount, L.leader == null ? 1 : L.price + 1);
  if (np > maxBid(m)) return toast(`Lance máximo de ${esc(m.name)}: ${money(maxBid(m))}`);
  applyBid(i, np);
}
function bidInc(inc) { const L = S.auction.lot; if (!L) return; bid(S.ui.bidAs, L.leader == null ? inc : L.price + inc); }
function bidAll() { bid(S.ui.bidAs, maxBid(mgr(S.ui.bidAs))); }
function bidCustom() { const el = document.getElementById("bidv"); const v = parseInt(el.value, 10); if (!v || v <= 0) return; const L = S.auction && S.auction.lot; if (!L) return; const nxt = L.leader == null ? 1 : L.price + 1; if (v < nxt) { toast("Lance mínimo: " + money(nxt)); return; } bid(S.ui.bidAs, v); el.value = ""; }
function passLot() { const L = S.auction.lot; if (!L || L.done) return; const i = S.ui.bidAs; if (!L.passed.includes(i)) L.passed.push(i); const nx = humans().find(h => h !== i && !L.passed.includes(h) && need(mgr(h)) > 0 && L.leader !== h); if (nx != null) S.ui.bidAs = nx; paintDyn(); save(); }
function setBidder(h) { S.ui.bidAs = h; save(); paintStage(); }
function bump() { anim(document.getElementById("price"), "bump"); anim(document.getElementById("leadtxt"), "slide"); }
function closeLot() {
  const A = S.auction, L = A.lot, f = fastMode();
  if (L.leader != null) {
    const m = mgr(L.leader); m.budget -= L.price; m.roster.push(L.name); m.prices[L.name] = L.price; A.log.unshift({ name: L.name, mgr: L.leader, price: L.price });
    L.done = f ? 0.5 : 1.9; if (!f) sfx("gavel");
  } else { A.passedPool.push(L.name); L.done = f ? 0.3 : 1.3; if (!f) sfx("nobid"); }
  L.t = 0;
  anim(document.querySelector(".hcard"), "shake");
  if (need(mgr(S.ui.bidAs)) <= 0) { const nx = humans().find(h => need(mgr(h)) > 0); if (nx != null) S.ui.bidAs = nx; }
  save();
}
function finishAuction() {
  stopAuction(); const A = S.auction; A.lot = null; A.done = true;
  S.mgrs.forEach(m => { m.plans = bestPlans(m.roster); m.captain = bestCaptain(MAP_POS[MAPS[0]] ? m.plans[MAPS[0]].map(x => x.name).filter(Boolean) : m.roster); if (m.cpu) m.tac = cpuTactics(Math.random); });
  S.ui.lineupOf = humans()[0] ?? 0; save(); toTour(); toast("Escalações automáticas prontas. Você ajusta só os mapas que saírem no veto.");
}
// ---------- LEILÃO RELÂMPAGO ----------
// Vários jogadores aparecem de uma vez. Cada técnico escolhe UM e dá um lance secreto.
// Quando todos mandam (ou o tempo acaba), os lances são revelados: o maior leva e paga o que ofereceu.
// Ninguém espera ninguém e todo mundo decide em toda rodada.
const SEAL_SEC = 12, SEAL_REVEAL = 3200;
const sealed = () => !!(S.auction && S.auction.mode === "sealed");
// quem decide sozinho (o servidor amplia pra quem caiu ou está parado)
function sealedAuto(i) { return mgr(i).cpu; }
function nextShow() {
  const A = S.auction, k = Math.min(6, S.mgrs.length + 2);
  A.round++; A.bids = {}; A.reveal = null;
  // rodadas demais (ninguém quer ninguém): completa os times com o que sobrou, por $1
  if (A.round > SLOTS() * 2 + 2) {
    S.mgrs.forEach((m, i) => { while (need(m) > 0) { if (!A.queue.length) A.queue = A.passedPool.splice(0); const n = A.queue.shift(); if (!n) break; m.budget -= 1; m.roster.push(n); m.prices[n] = 1; A.log.unshift({ name: n, mgr: i, price: 1 }); } });
    return finishAuction();
  }
  if (A.queue.length < k) A.queue.push(...A.passedPool.splice(0));
  A.show = A.queue.splice(0, k); A.idx += A.show.length;
  A.deadline = Date.now() + SEAL_SEC * 1000;
}
function sealedBot(i) {
  const m = mgr(i), A = S.auction;
  const opts = A.show.map(n => ({ n, v: Math.min(botLimit(i, { name: n }), maxBid(m)) * (0.85 + Math.random() * 0.3) })).sort((a, b) => b.v - a.v);
  const o = opts[0]; if (!o) return null;
  return { n: o.n, v: clamp(Math.round(o.v * (0.5 + Math.random() * 0.35)), 1, maxBid(m)) };
}
function sealedBid(i, n, v) {
  const A = S.auction, m = mgr(i); v = Math.floor(+v);
  if (sealed() && !A.reveal && v === 0) { A.bids[i] = { pass: true }; save(); return paintSealed(); }
  if (!sealed() || A.reveal || !A.show.includes(n) || need(m) <= 0 || !(v >= 1)) return;
  if (v > maxBid(m)) return toast("Seu lance máximo: " + money(maxBid(m)));
  A.bids[i] = { n, v }; save(); paintSealed();
}
function sealedTick() {
  const A = S.auction; if (A.done) return;
  if (A.reveal) { if (Date.now() >= A.reveal.until) { if (allFull()) return finishAuction(); nextShow(); if (!A.done) { save(); paintSealed(); } } return; }
  S.mgrs.forEach((m, i) => { if (need(m) > 0 && sealedAuto(i) && !A.bids[i]) { const b = sealedBot(i); if (b) A.bids[i] = b; } });
  const hum = S.mgrs.map((m, i) => i).filter(i => need(mgr(i)) > 0 && !sealedAuto(i));
  if (Date.now() >= A.deadline || hum.every(i => A.bids[i])) return resolveSealed();
  paintSealedTimer();
}
function resolveSealed() {
  const A = S.auction, res = [];
  for (const n of A.show) {
    const offers = Object.entries(A.bids).map(([i, b]) => ({ i: +i, v: b.v, n: b.n })).filter(o => o.n === n && need(mgr(o.i)) > 0 && o.v <= maxBid(mgr(o.i)))
      .sort((a, b) => b.v - a.v || mgr(b.i).budget - mgr(a.i).budget || Math.random() - 0.5);
    const w = offers[0];
    if (w) { const m = mgr(w.i); m.budget -= w.v; m.roster.push(n); m.prices[n] = w.v; A.log.unshift({ name: n, mgr: w.i, price: w.v }); }
    else A.passedPool.push(n);
    res.push({ n, i: w ? w.i : null, v: w ? w.v : 0, all: offers.map(o => ({ i: o.i, v: o.v })) });
  }
  A.reveal = { res, until: Date.now() + SEAL_REVEAL };
  sfx(res.some(r => r.i != null) ? "gavel" : "nobid"); save(); paintSealed();
}
// ----- tela -----
function slCard(n, k) {
  const A = S.auction, p = PBY[n], me = S.ui.bidAs, m = mgr(me), r = A.reveal && A.reveal.res.find(x => x.n === n);
  const my = A.bids[me], mine = my && my.n === n, st = pstats(p);
  const can = m && !m.cpu && m.roster && need(m) > 0 && !(window.NET && NET.role && NET.seat < 0) && !A.reveal;
  const est = m && !m.cpu && m.roster && need(m) > 0 ? Math.max(1, Math.round(Math.min(botLimit(me, { name: n }), maxBid(m)))) : null;
  const nt = m && m.roster && m.roster.length < 6 ? auNoteWith(m, n) : null;
  const rv = r ? (r.i != null ? `<div class="sl-won" style="--c:${col(r.i)}"><small>Vendido</small><span>${money(r.v)}</span><b>${emblem(r.i, 22)}${esc(mgr(r.i).name)}</b>${r.all.length > 1 ? `<em>${r.all.slice(1).map(o => esc(mgr(o.i).name) + " " + money(o.v)).join(" · ")}</em>` : ""}</div>` : `<div class="sl-won none"><small>Sem lances</small><b>Volta pra fila</b></div>`) : "";
  const q = esc(n);
  return `<div class="sl-card pg-${p.role} ${mine ? "mine" : ""} ${r ? "rev" : ""}" style="--d:${k * 50}ms">
    <div class="sl-photo">${avatar(n, 160, "port")}<span class="sl-ovr">${p.ovr}</span><span class="tag r-${p.role}">${ROLE_PT[p.role]}</span>${mine ? `<span class="sl-mybid">seu lance ${money(my.v)}</span>` : ""}</div>
    <div class="sl-info"><b class="sl-name">${q}</b>
      <span class="sl-st"><i><small>Rating</small>${p.rating.toFixed(2)}</i><i><small>K/D</small>${p.kd.toFixed(2)}</i><i><small>ADR</small>${st.adr}</i></span>
      ${est != null ? `<span class="sl-est">vale <b>~${money(est)}</b>${nt != null ? ` · time <b>${nt.toFixed(1)}</b>` : ""}</span>` : ""}
      ${can ? `<div class="sl-btns"><button onclick="slAdd('${q}',1)">+1</button><button onclick="slAdd('${q}',5)">+5</button><button onclick="slAdd('${q}',10)">+10</button><button class="all" onclick="slAdd('${q}','all')">Tudo</button></div>` : ""}</div>${rv}</div>`;
}
// cada toque já é o lance secreto naquele jogador (trocar de jogador começa do zero)
function slAdd(n, inc) {
  const A = S.auction, me = S.ui.bidAs, m = mgr(me), my = A.bids[me];
  const base = my && my.n === n ? my.v : 0, v = inc === "all" ? maxBid(m) : Math.min(base + inc, maxBid(m));
  if (base === v && inc !== "all") return toast("Seu lance máximo: " + money(maxBid(m)));
  sealedBid(me, n, v);
}
function slPass() { sealedBid(S.ui.bidAs, "", 0); }
function paintSealed() {
  const el = document.getElementById("stage"); if (!el) return render();
  const A = S.auction, me = S.ui.bidAs, m = mgr(me), watching = !!(window.NET && NET.role && NET.seat < 0);
  const canBid = m && !m.cpu && !watching && m.roster && need(m) > 0;
  const left = S.mgrs.reduce((s, x) => s + Math.max(0, need(x)), 0), my = A.bids[me];
  const fresh = S.ui.slRound !== A.round; setTimeout(() => { if (S.auction === A) S.ui.slRound = A.round; }, 0);
  const bar = A.reveal ? `<p>Lances revelados. A próxima rodada já vem.</p>`
    : !canBid ? `<p>${m && m.roster && need(m) <= 0 ? "Seu time está completo. Os outros estão fechando os deles." : "Você está assistindo."}</p>`
    : my && my.pass ? `<p>Você passou esta rodada.</p><span class="grow"></span><span class="mut">Toque em +1 num jogador pra voltar</span>`
    : my ? `<p>Seu lance secreto: <b>${money(my.v)}</b> em <b>${esc(my.n)}</b></p><span class="grow"></span><button class="btn sm" onclick="slPass()">Passar a rodada</button>`
    : `<p>Toque em <b>+1</b>, <b>+5</b>, <b>+10</b> ou <b>Tudo</b> embaixo do jogador que você quer. Máximo agora: <b>${money(maxBid(m))}</b>.</p><span class="grow"></span><button class="btn sm" onclick="slPass()">Passar a rodada</button>`;
  el.innerHTML = `<div class="au-main sl">
      <header class="sl-head"><div><span class="kicker">Leilão relâmpago · lance secreto</span><h2>Rodada ${A.round} <small>${left} vaga${left === 1 ? "" : "s"} em aberto</small></h2></div>
        <div class="sl-who" id="slwho"></div><span id="slclock" class="sl-clock"></span><i class="sl-time"><b id="sltime"></b></i></header>
      <div class="sl-grid ${fresh ? "fresh" : ""}">${A.show.map(slCard).join("")}</div>
      <div class="sl-bar">${bar}</div>
      ${window.NET && NET.role ? `<div class="au-chat chat"><div class="chl" id="chatlist"></div><div class="chin"><input id="chatin" maxlength="200" placeholder="Mensagem pra sala" onkeydown="if(event.key==='Enter')chatSend()"><button class="btn sm" onclick="chatSend()">Enviar</button></div></div>` : ""}
    </div>
    ${m && !m.cpu && m.roster ? `<div class="au-you you" style="--c:${col(me)}">
      <section class="au-mine"><header><span class="tn">${emblem(me, 22)}<b>Seu time</b></span><span class="cash">${money(m.budget)}</span></header>
        <div class="bud"><i style="width:${m.budget / S.cfg.budget * 100}%"></i></div><div class="au-budtxt"><span>${Math.max(0, need(m))} vaga${need(m) === 1 ? "" : "s"}</span><span>máx. ${money(maxBid(m))}</span></div>
        ${rosterStrip(me)}<div class="au-note"><span>Nota do time</span><b class="num">${liveNote(m) != null ? liveNote(m).toFixed(1) : "–"}</b></div></section>
    </div>` : ""}`;
  if (typeof paintChat === "function") paintChat();
  paintSealedDyn();
}
function paintSealedDyn() {
  const A = S.auction, $ = id => document.getElementById(id); if (!$("stage")) return render();
  const who = $("slwho"), sent = i => !!A.bids[i] || (A.sub || []).includes(i);
  if (who) { const act = S.mgrs.map((m, i) => i).filter(i => S.mgrs[i].roster && need(S.mgrs[i]) > 0), n = act.filter(sent).length; who.innerHTML = `<span class="sl-cnt">${n}/${act.length} mandaram</span>` + act.map(i => `<span class="${sent(i) ? "ok" : ""}" title="${esc(mgr(i).name)}">${emblem(i, 24)}</span>`).join(""); }
  const t = $("teams");
  if (t) { const k = S.mgrs.map(m => (m.roster || []).length + ":" + m.budget + ":" + m.name).join(","); if (t.dataset.k !== k) { t.dataset.k = k; t.innerHTML = `<section class="au-card"><header><h3>Técnicos</h3></header>${S.mgrs.map((m, i) => `<div class="trow ${i === S.ui.bidAs ? "me" : ""}" style="--c:${col(i)}">${emblem(i, 30)}<div class="tv"><div class="tv-h"><b>${esc(m.name)}</b><span class="cash">${money(m.budget)}</span></div><i class="tv-bud"><b style="width:${m.budget / S.cfg.budget * 100}%"></b></i><div class="mslots">${(m.roster || []).map(n => `<span title="${esc(n)} · ${money(m.prices[n])}">${avatar(n, 22)}</span>`).join("")}${"<span class='e'></span>".repeat(Math.max(0, m.roster ? need(m) : 0))}</div></div></div>`).join("")}</section>`; } }
  const sd = $("side");
  if (sd) { const k = String(A.log.length); if (sd.dataset.k !== k) { sd.dataset.k = k; sd.innerHTML = `<section class="au-card"><header><h3>Últimas compras</h3><span class="mut">${A.log.length}</span></header><ul class="plist">${A.log.slice(0, 8).map((s, j) => `<li class="${j === 0 ? "new" : ""}">${avatar(s.name, 26)}<span><b>${esc(s.name)}</b><small>${tname(s.mgr)}</small></span><em class="cash">${money(s.price)}</em></li>`).join("") || '<li class="mut">Nada vendido ainda.</li>'}</ul></section>`; } }
  paintSealedTimer();
}
function paintSealedTimer() {
  const A = S.auction, el = document.getElementById("slclock"); if (!el || !A) return;
  if (A.reveal) { if (el.textContent !== "revelando") { el.textContent = "revelando"; el.className = "sl-clock rev"; } return; }
  const tb = document.getElementById("sltime"); if (tb) tb.style.width = clamp((A.deadline - Date.now()) / (SEAL_SEC * 1000), 0, 1) * 100 + "%";
  const s = Math.max(0, Math.ceil((A.deadline - Date.now()) / 1000)), tx = s + "s";
  if (el.textContent !== tx) { el.textContent = tx; el.className = "sl-clock" + (s <= 3 ? " hot" : ""); if (s <= 3 && s > 0) sfx("tick"); }
}
function paintTimer() {
  if (sealed()) return paintSealedTimer();
  const L = S.auction.lot, el = document.getElementById("ring"); if (!L || !el || L.done) return;
  el.innerHTML = ring(L.t, L.total || lotOpen());
}

function statusBars(p) {
  const b = (l, v) => `<div class="sb"><span>${l}</span><i><b style="width:${clamp((v - 55) / 44, 0.05, 1) * 100}%"></b></i><em>${Math.round(v)}</em></div>`;
  const aff = Object.entries(p.aff).sort((a, b) => b[1] - a[1]);
  return `<div class="sbars">${b("Mira", p.aim)}${b("Leitura", p.sense)}${b("Utilitária", p.util)}${b("Clutch", p.clutch)}${b("Consistência", p.consist)}</div>
    <div class="mapfit"><span class="up">▲ ${aff[0][0]} • ${aff[1][0]}</span><span class="down">▼ ${aff[6][0]}</span></div>`;
}
function pstats(p) {
  const h = k => hr(p.name + k) - 0.5, c = v => Math.round(clamp(v, 3, 99));
  const kpr = +(0.6 + (p.rating - 1) * 0.95 + h("k") * 0.03).toFixed(2), dpr = +(kpr / p.kd).toFixed(2);
  const awp = p.role === "AWP", e = p.role === "Entry";
  return { kpr, dpr, adr: +(kpr * 104 + h("a") * 4).toFixed(1), kast: +(70.5 + (p.rating - 1) * 38 + h("s") * 2).toFixed(1),
    t: +(p.rating + (awp ? -0.04 : 0.03) + h("t") * 0.06).toFixed(2), ct: +(p.rating + (awp ? 0.06 : -0.02) + h("c") * 0.06).toFixed(2),
    prof: [["Firepower", c((p.aim - 70) * 3.3)], ["Entrying", c(40 + (e ? 35 : p.role === "Rifler" ? 10 : 4) + (p.aim - 85) * 1.5)], ["Trading", c(45 + (p.role === "Rifler" ? 20 : p.role === "Lurker" ? 10 : 4) + (p.sense - 85) * 1.5)],
      ["Opening", c(40 + (e ? 25 : awp ? 20 : 5) + (p.aim - 85) * 2)], ["Clutching", c((p.clutch - 70) * 3)], ["Sniping", awp ? c(60 + (p.aim - 85) * 2.5) : c(8 + (h("n") + 0.5) * 20)], ["Utility", c((p.util - 65) * 2.6)]] };
}
function gauge(v) { const f = clamp((v - 0.9) / 0.45, 0, 1), L = Math.PI * 46; const lab = v >= 1.15 ? "EXCELENTE" : v >= 1.05 ? "BOM" : "MÉDIO";
  return `<svg class="gauge" viewBox="0 0 120 70"><path d="M14 64a46 46 0 0 1 92 0" class="gbg"/><path d="M14 64a46 46 0 0 1 92 0" class="gfg" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - f)}"/><text x="60" y="68" class="glab">${lab}</text><text x="60" y="54" class="gnum">${v.toFixed(2)}</text></svg>`; }
function tile(label, val, unit, pos, good) { return `<div class="htile"><b>${val}${unit ? `<small>${unit}</small>` : ""}</b><i><em style="left:${clamp(pos, 0.03, 0.97) * 100}%"></em><s style="width:${clamp(pos, 0, 1) * 100}%"></s></i><span>${label}</span>${good ? '<u>bom</u>' : ""}</div>`; }
function hltvCard(p) {
  const st = pstats(p);
  return `<div class="hcard pg-${p.role}">
    <div class="hport"><span class="flag">${p.cc}</span>${avatar(p.name, 150, "port")}<span class="nota"><b>${p.ovr}</b>NOTA</span>
      <div class="hpname"><h2 class="pname">${split(p.name)}</h2><span class="tag r-${p.role}">${ROLE_PT[p.role]}</span></div>
      <label class="photo-btn" title="Escolher uma foto do seu computador">${PIMG[p.name] ? "Trocar foto" : "Adicionar foto"}<input type="file" accept="image/*" hidden onchange="setPlayerPhoto('${esc(p.name)}',this)"></label>${hasOwnPhoto(p.name) ? `<button class="photo-btn rm" onclick="removePlayerPhoto('${esc(p.name)}')">Remover foto</button>` : ""}</div>
    <div class="hstats">
      <div class="hrate"><div class="side-r t"><b>${st.t.toFixed(2)}</b><span>Rating TR</span></div>${gauge(p.rating)}<div class="side-r ct"><b>${st.ct.toFixed(2)}</b><span>Rating CT</span></div></div>
      <div class="htiles">${tile("K/D", p.kd.toFixed(2), "", (p.kd - 0.9) / 0.6, p.kd >= 1.15)}${tile("DPR", st.dpr.toFixed(2), "", (0.8 - st.dpr) / 0.25, st.dpr <= 0.62)}${tile("KAST", st.kast, "%", (st.kast - 66) / 14, st.kast >= 74)}
        ${tile("Mapas", p.maps, "", p.maps / 2600, false)}${tile("ADR", st.adr, "", (st.adr - 65) / 30, st.adr >= 80)}${tile("KPR", st.kpr.toFixed(2), "", (st.kpr - 0.55) / 0.35, st.kpr >= 0.75)}</div>
      <div class="hprof">${st.prof.map(([l, v]) => `<div class="pbar"><span>${l}</span><i><b style="width:${v}%"></b></i><em>${v}<small>/100</small></em></div>`).join("")}</div>
      <p class="hsrc">Rating 1.0, K/D e mapas: HLTV (todos os tempos)${p.peak ? ", aproximados. Como lenda, joga no nível do auge da carreira" : ""}. Os outros números são estimativas do jogo.</p>
    </div></div>`;
}
function ring(t, total) { const c = 2 * Math.PI * 26, f = clamp(t / total, 0, 1), sec = Math.ceil(t); return `<svg class="ring ${sec <= 3 ? "hot" : ""}" viewBox="0 0 64 64" aria-label="${sec} segundos"><circle cx="32" cy="32" r="26" class="bgc"/><circle cx="32" cy="32" r="26" class="fgc" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - f)}"/><text x="32" y="40" text-anchor="middle">${Math.max(sec, 0)}</text></svg>`; }
function rosterStrip(i) {
  const m = mgr(i);
  const cells = m.roster.map(n => { const p = PBY[n]; return `<div class="scard"><span class="srole r-${p.role}">${ROLE_PT[p.role]}</span>${avatar(n, 44)}<b>${esc(n)}</b><span class="mut">nota ${p.ovr}</span></div>`; });
  for (let k = m.roster.length; k < SLOTS(); k++) cells.push(`<div class="scard empty ${k >= 5 ? "res" : ""}"><span class="plus">+</span><span class="mut">${k >= 5 ? "reserva" : "titular"}</span></div>`);
  return `<div class="strip" data-k="${esc(m.roster.join(","))}">${cells.join("")}</div>`;
}
function liveNote(m) { const key = m.roster.join(","); if (m._nk !== key) { m._nk = key; m._note = m.roster.length ? teamNote(bestPlans(m.roster), bestCaptain(m.roster)) : null; } return m._note; }
function viewAuction() { return `<div class="draft au"><aside id="teams" class="au-teams"></aside><section id="stage" class="au-stage"></section><aside id="side" class="au-side"></aside></div>`; }

// ---- Técnico do leilão: o que esse lote significa pro SEU time
const AU_NOTE = {};
function auNoteWith(m, name) {
  const key = m.roster.join(",") + "+" + name;
  if (AU_NOTE.k === key) return AU_NOTE.v;
  const names = [...m.roster, name];
  const v = names.length <= 6 ? teamNote(bestPlans(names), bestCaptain(names)) : null;
  AU_NOTE.k = key; AU_NOTE.v = v; return v;
}
function auctionTips(p, i, L) {
  const m = mgr(i), out = [];
  if (!p || !m) return out;
  if (need(m) <= 0) return [{ t: "info", h: "Seu time está completo", b: "Agora é só assistir os outros fecharem o elenco." }];
  const roles = m.roster.map(n => PBY[n].role), hasAwp = roles.includes("AWP"), left = need(m);
  const avg = Math.floor(m.budget / left), fair = Math.max(1, Math.round(cpuValue(m, p, +S.cfg.budget, SLOTS())));
  const price = L && L.leader != null ? L.price : 0;
  // preço
  if (price && price > fair * 1.25) out.push({ t: "bad", h: "Já passou do valor", b: `Estimamos ~${money(fair)} pra esse jogador. Daqui pra cima é pagar caro.` });
  else if (price && price > avg * 2 && left > 1) out.push({ t: "warn", h: "Pesa no orçamento", b: `${money(price)} é mais que o dobro da sua média por vaga (${money(avg)}). Sobram ${left - 1} vagas pra preencher.` });
  else out.push({ t: "info", h: `Valor estimado ~${money(fair)}`, b: `Você tem ${money(avg)} por vaga em média. ${fair > avg ? "Ele vale mais que a sua média: é aposta." : "Cabe no seu orçamento."}` });
  // função
  if (p.role === "AWP" && !hasAwp) out.push({ t: "ok", h: "Seu time precisa de AWPer", b: "Sem AWP o time perde nota em todo mapa." });
  else if (p.role === "AWP" && hasAwp) out.push({ t: "warn", h: "Você já tem AWPer", b: "Um segundo AWP tira nota. Só vale como reserva barato." });
  else if (!hasAwp && left === 1) out.push({ t: "bad", h: "Última vaga e nenhum AWPer", b: "Se fechar sem AWP, o time perde nota em todo mapa." });
  // nota do time
  if (m.roster.length < 5) {
    const now = liveNote(m), next = auNoteWith(m, p.name);
    if (next != null) out.push({ t: now == null || next >= now ? "ok" : "warn", h: `Nota do time: ${now == null ? "–" : now} → ${next}`, b: now == null ? "Seria o primeiro titular do seu time." : next >= now ? "Ele entra como titular e melhora o time." : "Entraria, mas puxa a média pra baixo." });
  } else out.push({ t: "info", h: "Seria reserva", b: "Seus 5 titulares já estão definidos. Reserva só entra se você trocar no mapa." });
  // perfil
  const aff = Object.entries(p.aff).sort((a, b) => b[1] - a[1]);
  const traits = [];
  if (p.sense >= 92) traits.push("ótima leitura de jogo, bom capitão");
  if (p.consist < 76) traits.push("instável, alterna jogos muito bons e muito ruins");
  if (p.clutch >= 92) traits.push("decide no 1 contra vários");
  out.push({ t: "info", h: `Brilha em ${aff[0][0]} e ${aff[1][0]}`, b: traits.length ? traits[0][0].toUpperCase() + traits.join("; ").slice(1) + "." : `Rende menos em ${aff[6][0]}.` });
  return out.slice(0, 4);
}
const tipHtml = tips => tips.map(x => `<li class="tip ${x.t}"><b>${x.h}</b><span>${x.b}</span></li>`).join("");

function paintStage() {
  if (S.view !== "auction") return;
  if (sealed()) return paintSealed();
  const el = document.getElementById("stage"); if (!el) return render();
  const A = S.auction, L = A.lot, p = L && PBY[L.name], me = S.ui.bidAs, m = mgr(me);
  const hs = humans().filter(h => need(mgr(h)) > 0);
  if (A.done) { el.innerHTML = `<div class="au-main au-done"><p class="au-k">Leilão encerrado</p><h2>Todos os times estão fechados.</h2><p class="mut">Agora escolha onde cada jogador joga em cada mapa.</p><button class="btn pri big" onclick="go('lineup')">Ir pra escalação</button></div>`; paintChat(); paintDyn(); return; }
  const bidder = hs.length > 1 ? `<div class="au-who"><span>Lance de</span><div class="seg">${hs.map(h => `<button class="${h === me ? "on" : ""}" onclick="setBidder(${h})">${esc(mgr(h).name)}</button>`).join("")}</div></div>` : "";
  const st = p ? pstats(p) : null;
  const online = !!(window.NET && NET.role);
  const player = p ? `<article class="au-player pg-${p.role}">
      <div class="au-photo">${avatar(p.name, 220, "port")}
        <label class="photo-btn" title="Escolher uma foto do seu computador">${PIMG[p.name] ? "Trocar foto" : "Adicionar foto"}<input type="file" accept="image/*" hidden onchange="setPlayerPhoto('${esc(p.name)}',this)"></label>${hasOwnPhoto(p.name) ? `<button class="photo-btn rm" onclick="removePlayerPhoto('${esc(p.name)}')">Remover foto</button>` : ""}</div>
      <div class="au-pinfo">
        <div class="au-ptags"><span class="tag r-${p.role}">${ROLE_PT[p.role]}</span><span>${p.cc || ""}</span><span>${p.maps} mapas</span>${p.peak ? "<span>Lenda</span>" : ""}</div>
        <h1 class="au-pname">${esc(p.name)}</h1>
        <dl class="au-stats">
          <div class="big"><dt>Nota</dt><dd>${p.ovr}</dd></div>
          <div><dt>Rating</dt><dd>${p.rating.toFixed(2)}</dd></div><div><dt>K/D</dt><dd>${p.kd.toFixed(2)}</dd></div>
          <div><dt>ADR</dt><dd>${st.adr}</dd></div><div><dt>KAST</dt><dd>${st.kast}%</dd></div>
        </dl>
        <div class="au-bars">${[["Mira", p.aim], ["Leitura", p.sense], ["Utilitária", p.util], ["Clutch", p.clutch], ["Consistência", p.consist]].map(([l, v]) => `<div><span>${l}</span><i><b style="width:${clamp((v - 55) / 44, .05, 1) * 100}%"></b></i><em>${Math.round(v)}</em></div>`).join("")}</div>
      </div></article>` : `<article class="au-player empty"><span class="mut">Chamando o próximo jogador…</span></article>`;
  el.innerHTML = `<div class="au-main">
      <header class="au-bar"><b>Leilão</b><span id="lotinfo"></span><span class="grow"></span><button class="btn sm" onclick="togglePauseA()" id="pauseA"></button></header>
      ${player}
      <div class="au-bid"><div id="stampbox"></div>
        <div class="au-price"><div><small>Lance atual</small><b id="price" class="price">$0</b><span id="leadtxt"></span></div><div id="ring"></div></div>
        ${bidder}
        <div id="btns" class="au-btns"></div>
        <div class="au-custom"><input id="bidv" type="number" inputmode="numeric" placeholder="Outro valor" aria-label="Valor do lance" onkeydown="if(event.key==='Enter')bidCustom()"><button class="btn" id="bidc" onclick="bidCustom()">Dar lance</button></div>
        <p class="au-keys">Atalhos: <kbd>Espaço</kbd> +1 · <kbd>Q</kbd> +5 · <kbd>W</kbd> +10 · <kbd>X</kbd> passar · <kbd>E</kbd> valor</p>
      </div>
      ${online ? `<div class="au-chat chat"><div class="chl" id="chatlist"></div><div class="chin"><input id="chatin" maxlength="200" placeholder="Mensagem pra sala" onkeydown="if(event.key==='Enter')chatSend()"><button class="btn sm" onclick="chatSend()">Enviar</button></div></div>` : ""}
    </div>
    ${m && !m.cpu ? `<div class="au-you you" style="--c:${col(me)}">
      <section class="au-coach"><header><span class="au-coach-k">Técnico</span><span class="mut">sobre este lote</span></header><ul id="autip"></ul></section>
      <section class="au-mine"><header><span class="tn">${emblem(me, 22)}<b>Seu time</b></span><span id="youcash" class="cash"></span></header>
        <div class="bud"><i id="budbar"></i></div><div class="au-budtxt" id="budtxt"></div>
        ${rosterStrip(me)}<div class="au-note"><span>Nota média do time</span><b class="num" id="trate"></b></div></section>
    </div>` : ""}`;
  paintChat();
  paintDyn();
}
document.addEventListener("keydown", e => { if (S.view !== "auction" || e.target.matches("input,textarea,select") || e.repeat) return; const k = e.key.toLowerCase(), c = id => { const b = document.querySelector(id); if (b && !b.disabled) b.click(); };
  if (k === " ") { e.preventDefault(); c("#btns [data-inc='1']"); } else if (k === "q") c("#btns [data-inc='5']"); else if (k === "w") c("#btns [data-inc='10']"); else if (k === "x") c("#passb"); else if (k === "e") { e.preventDefault(); document.getElementById("bidv")?.focus(); } else if (k === "a" && e.shiftKey) c("#btns .au-all"); });
function togglePauseA() { S.auction.paused = !S.auction.paused; save(); paintDyn(); }
function paintDyn() {
  if (S.view !== "auction") return;
  if (sealed()) return paintSealedDyn();
  const A = S.auction, L = A.lot, me = S.ui.bidAs, m = mgr(me), $ = id => document.getElementById(id);
  if (!$("stage")) return render();
  const left = S.mgrs.reduce((s, x) => s + Math.max(0, need(x)), 0);
  if ($("lotinfo")) $("lotinfo").textContent = `Lote ${A.idx} · ${left} vaga${left === 1 ? "" : "s"} restante${left === 1 ? "" : "s"}${fastMode() && !A.done ? " · bots terminando" : ""}`;
  if ($("pauseA")) $("pauseA").textContent = A.paused ? "Continuar" : "Pausar";
  if (L && $("ring")) {
    $("ring").innerHTML = L.done ? `<div class="sold-ic">${L.leader != null ? "✓" : "–"}</div>` : ring(L.t, L.total || lotOpen());
    const sb = $("stampbox"), sk = L.done ? L.name + (L.leader ?? "x") : "";
    if (sb && sb.dataset.k !== sk) { sb.dataset.k = sk; sb.innerHTML = L.done ? (L.leader != null ? `<div class="stamp2" style="--c:${col(L.leader)}"><b>Vendido</b><span>${tname(L.leader)} por <strong>${money(L.price)}</strong></span></div>` : `<div class="stamp2 none"><b>Sem lances</b><span>volta pro fim da fila</span></div>`) : ""; }
    $("leadtxt").innerHTML = L.done ? (L.leader != null ? `Vendido pra ${tname(L.leader)}` : "Ninguém quis. Volta pro fim da fila.") : L.leader == null ? "Sem lances ainda" : L.leader === me ? "Você lidera" : `${tname(L.leader)} lidera`;
    $("price").textContent = money(L.leader == null ? 0 : L.price);
    $("price").classList.toggle("mine", L.leader === me);
    const can = !L.done && L.leader !== me && need(m) > 0 && !m.cpu, mx = maxBid(m), nxt = L.leader == null ? 1 : L.price + 1;
    const bk = (inc, k, cls) => { const v = L.leader == null ? inc : L.price + inc; return `<button class="btn ${cls}" data-inc="${inc}" ${can && v <= mx ? "" : "disabled"} onclick="bidInc(${inc})"><span>+${inc}</span><kbd>${k}</kbd></button>`; };
    const bk$ = `${can}|${mx}|${nxt}|${L.passed.includes(me)}`;
    if ($("btns").dataset.k !== bk$) {
      $("btns").dataset.k = bk$;
      $("btns").innerHTML = `<button class="btn au-pass" id="passb" onclick="passLot()"><span>Passar</span><kbd>X</kbd></button>${bk(1, "Espaço", "")}${bk(5, "Q", "pri")}${bk(10, "W", "")}<button class="btn au-all" ${can && mx >= nxt ? "" : "disabled"} onclick="bidAll()"><span>Tudo</span><kbd>${money(mx)}</kbd></button>`;
      $("passb").disabled = !can || L.passed.includes(me);
    }
    $("bidc").disabled = !can; $("bidv").disabled = !can;
    $("bidv").min = nxt; $("bidv").max = mx;
    const tip = $("autip"), p = PBY[L.name];
    if (tip) { const tips = auctionTips(p, me, L), tk = tips.map(x => x.h).join("|"); if (tip.dataset.k !== tk) { tip.dataset.k = tk; tip.innerHTML = tipHtml(tips); } }
  } else if ($("btns")) { $("btns").innerHTML = ""; $("btns").dataset.k = ""; }
  if (m && $("youcash")) {
    $("youcash").textContent = money(m.budget); $("budbar").style.width = (m.budget / S.cfg.budget * 100) + "%";
    $("budtxt").innerHTML = `<span>${money(m.budget)} pra ${need(m)} vaga${need(m) === 1 ? "" : "s"}</span><span>${need(m) ? `média de ${money(Math.floor(m.budget / need(m)))} por vaga` : "time completo"}</span>`;
    $("trate").textContent = liveNote(m) ?? "–";
    const strip = document.querySelector(".au-you .strip");
    if (strip && strip.dataset.k !== m.roster.join(",")) strip.outerHTML = rosterStrip(me);
  }
  $("teams").innerHTML = `<section class="au-card"><header><h3>Técnicos</h3></header>${S.mgrs.map((r, i) => {
    const stt = L && !L.done ? (L.leader === i ? `<span class="st lead">lidera ${money(L.price)}</span>` : L.passed.includes(i) ? `<span class="st">passou</span>` : need(r) <= 0 ? `<span class="st">completo</span>` : "") : need(r) <= 0 ? `<span class="st">completo</span>` : "";
    return `<div class="trow ${L && L.leader === i ? "on" : ""} ${i === me ? "me" : ""}" style="--c:${col(i)}">${emblem(i, 30)}<div class="tv"><div class="tv-h"><b>${esc(r.name)}</b><span class="cash">${money(r.budget)}</span></div>
      <i class="tv-bud"><b style="width:${r.budget / S.cfg.budget * 100}%"></b></i>
      <div class="mslots">${r.roster.map(n => `<span title="${esc(n)} · ${money(r.prices[n])}">${avatar(n, 22)}</span>`).join("")}${"<span class='e'></span>".repeat(Math.max(0, need(r)))}</div>${stt}</div></div>`;
  }).join("")}</section>`;
  const rem = [...A.queue, ...A.passedPool];
  const poolHtml = Object.keys(ROLE_PT).map(r => `<li><span class="tag r-${r}">${ROLE_PT[r]}</span><b class="num">${rem.filter(n => PBY[n]?.role === r).length}</b></li>`).join("");
  const log = A.log.slice(0, 6).map((s, j) => `<li class="${j === 0 ? "new" : ""}">${avatar(s.name, 26)}<span><b>${esc(s.name)}</b><small>${tname(s.mgr)}</small></span><em class="cash">${money(s.price)}</em></li>`).join("");
  const lk = rem.length + "|" + A.log.length;
  if ($("side").dataset.k !== lk) {
    $("side").dataset.k = lk;
    $("side").innerHTML = `<section class="au-card"><header><h3>Restantes</h3><span class="mut">${rem.length} jogadores</span></header><ul class="au-pool">${poolHtml}</ul><p class="au-small">A ordem dos próximos lotes é segredo.</p></section>
    <section class="au-card"><header><h3>Últimas compras</h3><span class="mut">${A.log.length}</span></header><ul class="plist">${log || '<li class="mut">Nada vendido ainda.</li>'}</ul></section>`;
  }
}

// ---------- ESCALAÇÃO ----------
// ---------- ARTE DOS MAPAS ----------
// ilustrações próprias de cada mapa; o jogador pode trocar por uma imagem dele (fica só no navegador dele)
function mapArt(map) {
  const custom = mapImg(map);
  const bd = EMB_MAP("badge", map);
  if (custom) return `<img class="mapimg" src="${custom}" alt="">${bd ? `<img class="mapbadge" src="${bd}" alt="">` : ""}`;
  return `<svg class="mapart plan" viewBox="0 6 100 88" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${planSvg(map, true)}</svg>`;
}
// paleta de cada mapa (chão, parede, destaque, fundo) pra planta desenhada
const MAP_PAL = { Ancient: ["#4f6d45", "#1b2a1c", "#a6e39a", "#0f1a12"], Anubis: ["#8a7146", "#2b2214", "#4fd1c5", "#16130c"], Cache: ["#5a5f55", "#1d201c", "#e8c547", "#121411"], Nuke: ["#4a5b78", "#151b27", "#9fd4ff", "#0d121b"],
  Mirage: ["#7a5a44", "#24190f", "#ffb978", "#140f0a"], Inferno: ["#7d4a3a", "#26140f", "#ff9a6b", "#150c09"], Dust2: ["#8c7148", "#2a2012", "#ffd27a", "#15110a"] };
// planta vista de cima: corredores com parede, chão e luz; bombs marcados; spawns
function planSvg(map, art) {
  const L = LAYOUT[map] || LAYOUT.Mirage, [floor, wall, acc, bg] = MAP_PAL[map] || MAP_PAL.Nuke, pl = pts => pts.map(p => p.join(",")).join(" "), id = "pl-" + map + (art ? "a" : "r");
  let s = `<defs><radialGradient id="${id}" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="${floor}" stop-opacity=".35"/><stop offset="1" stop-color="${bg}"/></radialGradient></defs><rect x="-10" y="-10" width="120" height="120" fill="${bg}"/><rect x="-10" y="-10" width="120" height="120" fill="url(#${id})"/>`;
  for (let k = 10; k < 100; k += 10) s += `<path d="M${k} 0V100M0 ${k}H100" stroke="#fff" stroke-opacity=".03" stroke-width=".25"/>`;
  s += L.paths.map(ps => `<polyline points="${pl(ps)}" fill="none" stroke="${wall}" stroke-width="9.5" stroke-linejoin="round" stroke-linecap="round"/>`).join("");
  s += L.paths.map(ps => `<polyline points="${pl(ps)}" fill="none" stroke="${floor}" stroke-width="6.6" stroke-linejoin="round" stroke-linecap="round"/>`).join("");
  s += L.paths.map(ps => `<polyline points="${pl(ps)}" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" transform="translate(-.6 -.8)"/>`).join("");
  s += ["A", "B"].map(k => `<rect x="${L[k][0] - 8.5}" y="${L[k][1] - 7.5}" width="17" height="15" rx="3" fill="${floor}" stroke="${wall}" stroke-width="1.6"/><rect x="${L[k][0] - 7}" y="${L[k][1] - 6}" width="14" height="12" rx="2" fill="${acc}" fill-opacity=".14" stroke="${acc}" stroke-opacity=".7" stroke-width=".5" stroke-dasharray="1.6 1.2"/>${art ? "" : `<text x="${L[k][0]}" y="${L[k][1] + 3.2}" class="site">${k}</text>`}`).join("");
  if (art) return s + `<rect x="-10" y="-10" width="120" height="120" fill="url(#${id})" opacity=".25"/>`;
  s += `<circle cx="${L.t[0]}" cy="${L.t[1]}" r="4.6" fill="#3a3216" stroke="#f2b134" stroke-width=".8"/><text x="${L.t[0]}" y="${L.t[1] + 1.3}" class="sp t">TR</text>`;
  s += `<circle cx="${L.ct[0]}" cy="${L.ct[1]}" r="4.6" fill="#13283d" stroke="#4aa8ff" stroke-width=".8"/><text x="${L.ct[0]}" y="${L.ct[1] + 1.3}" class="sp ct">CT</text>`;
  return s;
}
const EMB_MAP = (k, map) => (typeof EMBED_MAPS !== "undefined" && EMBED_MAPS[k] && EMBED_MAPS[k][map]) || null;
function mapImg(map) { try { return localStorage.getItem("mapimg-" + map) || EMB_MAP("mapimg", map); } catch (e) { return EMB_MAP("mapimg", map); } }
function setMapImg(map, input) {
  const f = input.files && input.files[0]; if (!f) return;
  const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => {
    const c = document.createElement("canvas"), w = 900, h = Math.round(w * img.height / img.width); c.width = w; c.height = h;
    c.getContext("2d").drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
    try { localStorage.setItem("mapimg-" + map, c.toDataURL("image/jpeg", 0.8)); toast(`Imagem do ${map} salva neste navegador`); } catch (e) { toast("A imagem é grande demais pra guardar no navegador"); }
    render();
  };
  img.src = url;
}
function clearMapImg(map) { try { localStorage.removeItem("mapimg-" + map); } catch (e) { } render(); }

// ---------- ESCALAÇÃO POR MAPA ----------
function posOf(map, k) { const o = (S.posxy && S.posxy[map] && S.posxy[map][k]) || (typeof EMBED_POS !== "undefined" && !localStorage.getItem("radar-" + map) && EMBED_POS[map] && EMBED_POS[map][k]); const b = MAP_POS[map][k]; return o ? { ...b, x: o.x, y: o.y } : b; }
const lmap = () => S.ui.lmap && MAPS.includes(S.ui.lmap) ? S.ui.lmap : MAPS[0];
function curPlan() { return mgr(S.ui.lineupOf ?? 0).plans[lmap()]; }
function posClick(k) { const m = mgr(S.ui.lineupOf ?? 0); if (m.cpu) return; const plan = curPlan(); if (S.ui.sel == null || S.ui.sel === k) S.ui.sel = S.ui.sel === k ? null : k; else { [plan[S.ui.sel], plan[k]] = [plan[k], plan[S.ui.sel]]; S.ui.sel = null; } save(); render(); }
let drag = null;
function dragStart(e, k) {
  const box = document.getElementById("posmap"); if (!box || mgr(S.ui.lineupOf ?? 0).cpu) return;
  const r = box.getBoundingClientRect(), el = e.currentTarget; drag = { k, el, r, sx: e.clientX, sy: e.clientY, moved: false };
  el.setPointerCapture(e.pointerId);
  el.onpointermove = ev => { if (!drag) return; if (Math.hypot(ev.clientX - drag.sx, ev.clientY - drag.sy) > 6) drag.moved = true; if (!drag.moved || !S.ui.freeDrag) return;
    const x = clamp((ev.clientX - r.left) / r.width * 100, 3, 97), y = clamp((ev.clientY - r.top) / r.height * 100, 3, 97); el.style.left = x + "%"; el.style.top = y + "%"; drag.x = x; drag.y = y; };
  el.onpointerup = () => { el.onpointermove = el.onpointerup = null; const d = drag; drag = null; if (!d) return;
    if (d.moved && S.ui.freeDrag && d.x != null) { const mp = lmap(); S.posxy = S.posxy || {}; S.posxy[mp] = S.posxy[mp] || {}; S.posxy[mp][d.k] = { x: +d.x.toFixed(1), y: +d.y.toFixed(1) }; save(); render(); }
    else if (!d.moved) posClick(d.k); };
}
function resetPosxy() { const mp = lmap(); if (S.posxy) delete S.posxy[mp]; save(); render(); }
function setRadar(map, input) { const f = input.files && input.files[0]; if (!f) return; const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => { const c = document.createElement("canvas"), w = 900; c.width = w; c.height = w; const g = c.getContext("2d"); const sc = Math.min(w / img.width, w / img.height); g.fillStyle = "#0c1118"; g.fillRect(0, 0, w, w); g.drawImage(img, (w - img.width * sc) / 2, (w - img.height * sc) / 2, img.width * sc, img.height * sc); URL.revokeObjectURL(url);
    try { localStorage.setItem("radar-" + map, c.toDataURL("image/jpeg", 0.85)); S.ui.freeDrag = true; toast(`Radar do ${map} salvo. Arraste as posições pro lugar certo.`); } catch (e) { toast("Imagem grande demais pro navegador"); } render(); };
  img.src = url; }
function clearRadar(map) { try { localStorage.removeItem("radar-" + map); } catch (e) { } render(); }
function setPosPlayer(k, name) {
  const plan = curPlan(), j = plan.findIndex(x => x.name === name); if (j === k) return;
  if (j < 0) { const t = MAP_POS[lmap()][k].t; plan[k] = { name, weapon: PBY[name].role === "AWP" && (t === "meio" || t === "angulo") ? "AWP" : "Rifle" }; } // reserva entra
  else [plan[j], plan[k]] = [plan[k], plan[j]];
  S.ui.sel = null; save(); render();
}
function benchClick(name) { if (S.ui.sel == null) { toast("Toque primeiro na posição que o reserva vai ocupar"); return; } setPosPlayer(S.ui.sel, name); }
function setRole(k, r) { const x = curPlan()[k]; if (!x || !ROLE_PT[r]) return; x.role = r === PBY[x.name].role ? undefined : r; if (!x.role) delete x.role; save(); render(); }
function setWeapon(k, w) { curPlan()[k].weapon = w; save(); render(); }
function autoPlan(all) { const m = mgr(S.ui.lineupOf ?? 0); (all ? MAPS : [lmap()]).forEach(mp => m.plans[mp] = bestPlan(m.roster, mp)); S.ui.sel = null; save(); render(); toast(all ? "Escalação automática em todos os mapas" : `Escalação automática no ${lmap()}`); }
function copyPlan() { const m = mgr(S.ui.lineupOf ?? 0), src = {}; MAP_POS[lmap()].forEach((p, k) => src[p.t] = { ...curPlan()[k] }); MAPS.forEach(mp => { if (mp !== lmap()) m.plans[mp] = MAP_POS[mp].map(p => ({ ...src[p.t] })); }); save(); render(); toast(`Funções do ${lmap()} copiadas pros outros mapas`); }
function fitBadge(f) { return `<span class="fitb ${f > 0 ? "g" : f < 0 ? "b" : ""}">${f > 0 ? "+" : ""}${f}</span>`; }
function viewLineup() {
  const i = S.ui.lineupOf ?? 0, m = mgr(i), map = lmap(), plan = m.plans[map], pos = MAP_POS[map];
  const r = planRating(plan, map, m.captain), best = planRating(bestPlan(m.roster, map), map, m.captain);
  const tabs = S.mgrs.map((x, k) => `<button class="${k === i ? "on" : ""}" onclick="S.ui.lineupOf=${k};S.ui.sel=null;save();render()">${esc(x.name)}${x.cpu ? " • bot" : ""}</button>`).join("");
  const mtabs = MAPS.map(mp => { const v = planRating(m.plans[mp], mp, m.captain); return `<button class="mtab ${mp === map ? "on" : ""}" onclick="S.ui.lmap='${mp}';S.ui.sel=null;save();render()">${mapArt(mp)}<span>${mp}</span><small class="num">${v.toFixed(1)}</small></button>`; }).join("");
  const marks = pos.map((ps0, k) => {
    const ps = posOf(map, k), x = plan[k], p = x.name && PBY[x.name], f = p ? posFit(x.name, ps.t, x.weapon) : 0;
    return `<button class="pmark ${S.ui.sel === k ? "sel" : ""} ${f < 0 ? "bad" : f > 0 ? "good" : ""}" style="left:${ps.x}%;top:${ps.y}%" data-k="${k}" onpointerdown="dragStart(event,${k})" ${m.cpu ? "disabled" : ""} aria-label="${esc(ps.n)}: ${esc(x.name || "vazio")}">
      ${p ? avatar(p.name, 46) : '<span class="plus">+</span>'}${x.weapon === "AWP" ? '<span class="awpt">AWP</span>' : ""}<b>${esc(x.name || "")}</b><small>${esc(ps.n)}</small></button>`;
  }).join("");
  const rows = pos.map((ps, k) => {
    const x = plan[k], p = PBY[x.name], f = posFit(x.name, ps.t, x.weapon);
    return `<div class="prow2 ${S.ui.sel === k ? "sel" : ""}" onclick="if(event.target===this)posClick(${k})"><div class="pinfo2"><span class="tn">${avatar(x.name, 30)}<b>${esc(ps.n)}</b></span><span class="tag t-${ps.t}" title="${POS_TYPES[ps.t].desc}">${POS_TYPES[ps.t].label}</span></div>
      <select aria-label="Jogador em ${esc(ps.n)}" ${m.cpu ? "disabled" : ""} onchange="setPosPlayer(${k},this.value)">${m.roster.map(n => `<option value="${esc(n)}" ${n === x.name ? "selected" : ""}>${esc(n)} (${ROLE_PT[PBY[n].role]})</option>`).join("")}</select>
      <div class="seg sm">${["Rifle", "AWP"].map(w => `<button class="${x.weapon === w ? "on" : ""}" ${m.cpu ? "disabled" : ""} onclick="setWeapon(${k},'${w}')">${w === "AWP" ? "AWP" : "Fuzil"}</button>`).join("")}</div>
      <span title="Favorita de ${esc(x.name)}: ${POS_TYPES[p.fav].label}">${fitBadge(f)}</span>
      ${(() => { const rl = x.role || p.role, ch = roleChances(x.name, rl), fp = Math.round(ch.fit * 100); return `<div class="rolebox"><label>Função<select ${m.cpu ? "disabled" : ""} onchange="setRole(${k},this.value)">${Object.entries(ROLE_PT).map(([rk, rn]) => `<option value="${rk}" ${rk === rl ? "selected" : ""}>${rn}${rk === p.role ? " (natural)" : ""}</option>`).join("")}</select></label>
        <span class="fitp ${fp >= 95 ? "g" : fp < 75 ? "b" : "m"}">encaixe ${fp}%</span><span class="chs"><i class="g" style="flex:${ch.good}">${ch.good}%</i><i class="m" style="flex:${ch.mid}">${ch.mid}%</i><i class="b" style="flex:${ch.bad}">${ch.bad}%</i></span></div>`; })()}</div>`;
  }).join("");
  const elenco = m.roster.map(n => { const p = PBY[n]; return `<tr><td><span class="tn">${avatar(n, 32)}<b>${esc(n)}</b></span></td><td><span class="tag r-${p.role}">${ROLE_PT[p.role]}</span></td><td><span class="tag t-${p.fav}">${POS_TYPES[p.fav].label}</span></td><td class="r num">${p.ovr}</td><td class="r num">${p.rating.toFixed(2)}</td><td class="r num">${money(m.prices[n])}</td><td class="r num">${MAPS.filter(mp => m.plans[mp].some(x => x.name === n)).length}/${MAPS.length}</td>
      <td class="r"><button class="capbtn ${m.captain === n ? "on" : ""}" ${m.cpu ? "disabled" : ""} aria-label="Capitão: ${esc(n)}" onclick="mgr(${i}).captain='${esc(n)}';save();render()">★</button></td></tr>`; }).join("");
  const awps = plan.filter(x => x.weapon === "AWP").length;
  return `<div class="wrap lu"><header class="lu-head"><div><p class="lb-eyebrow">Escalação</p><h1>Cada mapa, um time</h1><p class="lb-lead">Escolha quem joga onde, com que arma e em que função. A nota muda a cada troca.</p></div>${S.mgrs.length > 1 ? `<div class="seg">${tabs}</div>` : ""}</header>${quickLineup(S.ui.lineupOf ?? 0)}
    <div class="panel"><div class="ph"><h2>Escalação por mapa</h2><span class="mut">Nota média nos 7 mapas <b class="num big">${teamNote(m.plans, m.captain).toFixed(1)}</b></span></div>
      <div class="mtabs">${mtabs}</div>
      <div class="lgrid2"><div class="posmap" id="posmap"><svg viewBox="0 0 100 100" aria-hidden="true">${radarArt(map)}</svg>${marks}<span class="pm-map">${map}</span></div>
        <div><div class="noteb"><div><span class="kicker">${map}</span><b class="num ${r < best - 0.05 ? "down" : "up"}">${r.toFixed(1)}</b></div><span class="mut">${r < best - 0.05 ? `dá pra chegar a <b>${best.toFixed(1)}</b> com outra escalação` : "sua escalação está no máximo pra esse elenco"}${awps === 0 ? " • sem AWP: CT mais fraco" : awps > 1 ? " • 2 AWPs: TR mais fraco" : ""}</span></div>
          ${m.cpu ? "" : `<section class="rr2-coach lu-coach"><header><span class="au-coach-k">Técnico</span><span class="mut">${map}</span></header><ul class="tips">${tipHtml(prematchTips(i, null, map))}</ul></section>`}
          ${rows}
          ${(() => { const bench = m.roster.filter(n => !plan.some(x => x.name === n)); return bench.length ? `<div class="bench"><span class="kicker">Reservas neste mapa</span><div class="row">${bench.map(n => `<button class="benchp" ${m.cpu ? "disabled" : ""} onclick="benchClick('${esc(n)}')">${avatar(n, 34)}<span><b>${esc(n)}</b><small>${ROLE_PT[PBY[n].role]} • nota ${PBY[n].ovr}</small></span></button>`).join("")}</div><p class="mut small">Toque numa posição e depois no reserva pra colocar ele em campo.</p></div>` : ""; })()}
          ${m.cpu ? '<p class="mut">O bot já escalou o time.</p>' : `<div class="row"><button class="btn sm" onclick="autoPlan(false)">Automático neste mapa</button><button class="btn sm" onclick="autoPlan(true)">Automático em todos</button><button class="btn sm" onclick="copyPlan()">Copiar pros outros mapas</button></div>
          <p class="mut small">Toque em duas posições no radar pra trocar os jogadores. O número ao lado é o encaixe: função + posição favorita + arma. Negativo derruba a nota.</p>`}
          <div class="imgrow"><label class="btn sm">Usar meu radar do ${map}<input type="file" accept="image/*" hidden onchange="setRadar('${map}',this)"></label>${radarImg(map) ? `<button class="btn sm" onclick="clearRadar('${map}')">Voltar pro radar desenhado</button>` : ""}
            <label class="btn sm">Usar minha imagem de capa<input type="file" accept="image/*" hidden onchange="setMapImg('${map}',this)"></label>${mapImg(map) ? `<button class="btn sm" onclick="clearMapImg('${map}')">Voltar pra ilustração</button>` : ""}</div>
          <div class="imgrow"><label class="testtog sm"><input type="checkbox" ${S.ui.freeDrag ? "checked" : ""} onchange="S.ui.freeDrag=this.checked;save();render()"> <span><b>Mover posições no radar</b><small class="mut">arraste cada jogador pro ponto certo do mapa</small></span></label>${S.posxy && S.posxy[map] ? `<button class="btn sm" onclick="resetPosxy()">Posições originais</button>` : ""}</div></div></div></div>
    <div class="grid2"><div class="panel"><div class="ph"><h3>Elenco</h3><span class="mut">★ capitão faz as calls</span></div>
      <div class="scroll"><table class="tbl"><thead><tr><th>Jogador</th><th>Função</th><th>Favorita</th><th class="r">Nota</th><th class="r">Rating</th><th class="r">Pago</th><th class="r">Titular</th><th class="r">Cap.</th></tr></thead><tbody>${elenco}</tbody></table></div></div>
      <div class="panel"><div class="ph"><h3>Tática inicial</h3><span class="mut">muda no meio do mapa também</span></div>${m.cpu ? '<p class="mut">Tática do bot é segredo.</p>' : tacPanel(i)}</div></div>
    <div class="row center">${S.ui.backSeries != null && S.tour ? `<button class="btn pri big" onclick="backToSeries()">Voltar pra série</button>` : `<button class="btn pri big" onclick="toTour()">Ir pro Major</button>`}</div></div>`;
}
// ---------- escalação rápida ----------
// Três decisões que valem pra todos os mapas. O resto o técnico automático já deixa no ponto;
// quem quiser mexe mapa por mapa logo abaixo.
function quickLineup(i) {
  const m = mgr(i); if (!m || !m.roster || !m.plans) return "";
  const ed = canEditTeam(i), awp = (() => { const c = {}; MAPS.forEach(mp => (m.plans[mp] || []).forEach(x => { if (x.weapon === "AWP") c[x.name] = (c[x.name] || 0) + 1; })); return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || ""; })();
  const opt = (v, l, on) => `<option value="${esc(v)}" ${on ? "selected" : ""}>${esc(l)}</option>`;
  return `<section class="ql"><div class="ql-h"><span class="kicker">Escalação rápida</span><span class="mut">vale pra todos os mapas</span></div>
    <div class="ql-row"><label>Estilo do time</label><div class="seg">${Object.entries(STYLE_OPTS).map(([k, l]) => `<button class="${(m.tac.style || "eq") === k ? "on" : ""}" ${ed ? "" : "disabled"} onclick="qlStyle(${i},'${k}')">${l}</button>`).join("")}</div></div>
    <div class="ql-row"><label>Capitão</label><select ${ed ? "" : "disabled"} onchange="qlCap(${i},this.value)">${m.roster.map(n => opt(n, n + " · leitura " + PBY[n].sense, n === m.captain)).join("")}</select>
      <label>AWP</label><select ${ed ? "" : "disabled"} onchange="qlAwp(${i},this.value)">${opt("", "Sem AWP", !awp)}${m.roster.map(n => opt(n, n + (PBY[n].role === "AWP" ? " · AWPer" : ""), n === awp)).join("")}</select>
      <button class="btn sm" ${ed ? "" : "disabled"} onclick="qlAuto(${i})">Montar o melhor</button></div></section>`;
}
function qlStyle(i, v) { if (!canEditTeam(i) || !STYLE_OPTS[v]) return; mgr(i).tac.style = v; save(); render(); }
function qlCap(i, n) { const m = mgr(i); if (!canEditTeam(i) || !m.roster.includes(n)) return; m.captain = n; save(); render(); toast("Capitão: " + esc(n)); }
function qlAwp(i, n) {
  const m = mgr(i); if (!canEditTeam(i)) return;
  MAPS.forEach(mp => { const pl = m.plans[mp]; if (!pl) return; pl.forEach(x => x.weapon = x.name === n ? "AWP" : "Rifle"); });
  save(); render(); toast(n ? esc(n) + " com a AWP em todos os mapas" : "Time sem AWP");
}
function qlAuto(i) { const m = mgr(i); if (!canEditTeam(i)) return; m.plans = bestPlans(m.roster); m.captain = bestCaptain(m.roster); save(); render(); toast("Melhor escalação em todos os mapas"); }
function backToSeries() { S.cur = S.ui.backSeries; S.ui.backSeries = null; S.view = "series"; save(); render(); }
function editPlan(i, map) { S.ui.backSeries = S.cur; S.ui.lineupOf = i; S.ui.lmap = map; go("lineup"); }

// ---------- MAJOR ----------
function newSeries(a, b, fmt, stage) { return { a, b, fmt, stage, veto: { step: 0, status: {}, picks: [] }, maps: [], wins: [0, 0], done: false, winner: null }; }
function toTour() {
  if (!S.tour) {
    const n = S.mgrs.length, ser = [];
    if (n === 2) ser.push(newSeries(0, 1, S.cfg.finalFmt, "Final"));
    else { for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) ser.push(newSeries(i, j, S.cfg.groupFmt, "Grupo")); ser.sort(() => Math.random() - 0.5); }
    S.tour = { series: ser, champion: null };
  }
  go("tour");
}
function standings() {
  const by = S.tour.byes || {}, st = S.mgrs.map((m, i) => ({ i, sw: by[i] || 0, sl: 0, mw: 0, ml: 0, rd: 0 }));
  for (const s of S.tour.series) {
    if (s.stage !== "Grupo") continue;
    for (const M of s.maps) { if (!M.res) continue; const [x, y] = M.res.score; st[s.a].rd += x - y; st[s.b].rd += y - x; st[M.res.winner === 0 ? s.a : s.b].mw++; st[M.res.winner === 0 ? s.b : s.a].ml++; }
    if (s.done) { st[s.winner].sw++; st[s.winner === s.a ? s.b : s.a].sl++; }
  }
  return st.sort((a, b) => b.sw - a.sw || (b.mw - b.ml) - (a.mw - a.ml) || b.rd - a.rd);
}
function maybeFinal() {
  const ser = S.tour.series, n = S.mgrs.length;
  if (S.tour.swiss && S.tour.swiss.round < S.tour.swiss.total) return;
  if (n >= 4) {
    if (!ser.some(s => s.stage === "Semifinal") && ser.filter(s => s.stage === "Grupo").every(s => s.done)) {
      const st = standings();
      ser.push(newSeries(st[0].i, st[3].i, S.cfg.finalFmt, "Semifinal"));
      ser.push(newSeries(st[1].i, st[2].i, S.cfg.finalFmt, "Semifinal"));
    }
    const semis = ser.filter(s => s.stage === "Semifinal");
    if (!ser.some(s => s.stage === "Final") && semis.length === 2 && semis.every(s => s.done)) {
      const lo = s => s.winner === s.a ? s.b : s.a;
      ser.push(newSeries(semis[0].winner, semis[1].winner, S.cfg.finalFmt, "Final"));
      ser.push(newSeries(lo(semis[0]), lo(semis[1]), S.cfg.groupFmt, "3º lugar")); // joga junto com a final
    }
  } else if (n === 3 && !ser.some(s => s.stage === "Final") && ser.every(s => s.done)) {
    const st = standings(); ser.push(newSeries(st[0].i, st[1].i, S.cfg.finalFmt, "Final"));
  }
  const f = ser.find(s => s.stage === "Final"), t3 = ser.find(s => s.stage === "3º lugar");
  if (f && f.done && (!t3 || t3.done)) S.tour.champion = f.winner;
}
function tourAwards(T) {
  if (T.champion == null) return "";
  const agg = {};
  T.series.forEach(s => s.maps.forEach(m => {
    if (!m.res) return;
    const st = m.res.stats || mapStats(m.res.rounds, m.res.names);
    Object.values(st).forEach(x => {
      const mi = x.team === 0 ? s.a : s.b;
      const t = agg[x.name] = agg[x.name] || { name: x.name, mgr: mi, k: 0, d: 0, r: 0, n: 0 };
      t.k += x.k; t.d += x.d; t.r += x.rating; t.n++;
    });
  }));
  const list = Object.values(agg);
  if (!list.length) return "";
  const mvp = list.slice().sort((a, b) => (b.r / b.n) - (a.r / a.n))[0];
  const kd = list.slice().sort((a, b) => (b.k / Math.max(b.d, 1)) - (a.k / Math.max(a.d, 1)))[0];
  const kills = list.slice().sort((a, b) => b.k - a.k)[0];
  const barganha = S.mgrs.flatMap((m, mi) => m.roster.map(n => ({ name: n, mgr: mi, ovr: PBY[n].ovr, price: m.prices[n] || 1 })))
    .sort((a, b) => (b.ovr / b.price) - (a.ovr / a.price))[0];
  const card = (title, p, val) => `<div class="mvp" style="--c:${col(p.mgr)}">${avatar(p.name, 48)}<div><span class="kicker">${title}</span><b>${esc(p.name)}</b><span class="mut small">${esc(mgr(p.mgr).name)} • <b class="num">${val}</b></span></div></div>`;
  return `<div class="panel"><div class="ph"><h3>Prêmios do Major</h3></div><div class="row" style="gap:14px;flex-wrap:wrap">${card("MVP", mvp, (mvp.r / mvp.n).toFixed(2) + " rating")}${card("Melhor K/D", kd, (kd.k / Math.max(kd.d, 1)).toFixed(2))}${card("Mais kills", kills, kills.k + " kills")}${barganha ? card("Melhor barganha", barganha, barganha.ovr + " OVR por " + money(barganha.price)) : ""}</div></div>`;
}
function podium(T, st) {
  const f = T.series.find(x => x.stage === "Final"), c = T.champion, sec = f ? (f.a === c ? f.b : f.a) : null;
  const t3 = T.series.find(x => x.stage === "3º lugar");
  const thr = t3 && t3.done ? t3.winner : st ? st.map(x => x.i).find(i => i !== c && i !== sec) : null;
  const sc = f ? (() => { const w = [0, 0]; f.maps.forEach(X => { if (X.res) w[X.res.winner]++; }); return Math.max(...w) + "–" + Math.min(...w); })() : "";
  // pódio: emblema do time sobre um pedestal na cor dele; o 1º ganha o troféu
  const TROPHY = `<svg class="pd-tro" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 8h28v14a14 14 0 01-28 0z" fill="url(#tro)"/><path d="M18 12H9v4a10 10 0 0010 10M46 12h9v4a10 10 0 01-10 10" stroke="#f5c84c" stroke-width="3" fill="none"/><path d="M28 36h8v10h-8z" fill="#c99a2e"/><path d="M20 46h24v6H20z" fill="#f5c84c"/><defs><linearGradient id="tro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset="1" stop-color="#d9a531"/></linearGradient></defs></svg>`;
  const col3 = (i, k) => i == null ? `<div class="pd"></div>` : `<div class="pd p${k}" style="--c:${col(i)}">${k === 1 ? TROPHY : ""}<div class="pd-emb">${emblem(i, k === 1 ? 72 : 56)}</div><b>${esc(mgr(i).name)}</b><div class="pd-step"><span>${k}º</span></div></div>`;
  return `<div class="rmpod">${confetti()}<span class="kicker">Major dos Amigos</span><h2>Campeão do Major</h2><p class="mut">Final ${sc} · ${esc(mgr(c).name)} venceu ${sec != null ? esc(mgr(sec).name) : ""}</p><div class="pds">${col3(sec, 2)}${col3(c, 1)}${col3(thr, 3)}</div></div>`;
}
function myMgr() { const h = humans(); return (typeof canEditTeam === "function" ? h.find(i => canEditTeam(i)) : null) ?? h[0]; }
function pathHtml(T) {
  const me = myMgr(); if (me == null) return "";
  const list = T.series.map((x, k) => ({ x, k })).filter(o => o.x.a === me || o.x.b === me);
  if (!list.length) return "";
  const nxt = list.find(o => !o.x.done), side = j => j % 2 ? "r" : "l";
  const sw = x => { const w = [0, 0]; x.maps.forEach(M => { if (M.res) w[M.res.winner]++; }); return x.a === me ? w : [w[1], w[0]]; };
  const nodes = list.map((o, j) => { const x = o.x, op = x.a === me ? x.b : x.a, w = sw(x);
    if (x.done) { const won = x.winner === me; return `<li class="pn ${side(j)} ${won ? "won" : "lost"}"><span class="pdot">${won ? "✓" : "×"}</span><span class="ptx"><small>${esc(x.stage)}</small><b>${w[0]}–${w[1]} vs ${esc(mgr(op).name)}</b></span></li>`; }
    if (o === nxt) return `<li class="pn ${side(j)} now"><button class="pdot play" onclick="openSeries(${o.k})" aria-label="Jogar contra ${esc(mgr(op).name)}"><svg viewBox="0 0 24 24" width="22" height="22" fill="#0a0c08" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button><span class="ptx card"><small>Próxima · ${x.fmt.toUpperCase()}</small><b>vs ${esc(mgr(op).name)}</b><em>${esc(x.stage)}${w[0] + w[1] ? ` · você ${w[0]}–${w[1]}` : ""}</em></span></li>`;
    return `<li class="pn ${side(j)} lock"><span class="pdot">🔒︎</span><span class="ptx"><small>${esc(x.stage)}</small><b>vs ${esc(mgr(op).name)}</b></span></li>`; }).join("");
  const won = list.filter(o => o.x.done && o.x.winner === me).length, lost = list.filter(o => o.x.done && o.x.winner !== me).length;
  return `<div class="panel rmpath"><div class="ph"><div><span class="kicker">Seu caminho</span><h3>${nxt ? esc(nxt.x.stage) : T.champion === me ? "Campeão" : "Fim da campanha"}</h3></div><span class="mut">V/D <b>${won}–${lost}</b></span></div><ol class="pth">${nodes}<li class="pn end"><span class="pdot">🏆︎</span><span class="ptx"><small>Final</small><b>Troféu</b></span></li></ol>${nxt ? nextOppTip(me, nxt.x.a === me ? nxt.x.b : nxt.x.a) : ""}</div>`;
}
function viewTour() {
  const T = S.tour, st = S.mgrs.length > 2 ? standings() : null, qual = S.mgrs.length >= 4 ? 4 : 2;
  const champ = T.champion != null ? podium(T, st) : "";
  const awards = tourAwards(T);
  const table = st ? `<div class="panel"><div class="ph"><h3>Fase de grupos</h3><span class="mut">${S.mgrs.length >= 4 ? "4 primeiros vão pra semifinal" : "2 primeiros vão pra final"}</span></div><table class="tbl"><thead><tr><th>#</th><th>Time</th><th class="r">Séries</th><th class="r">Mapas</th><th class="r">Rounds</th></tr></thead><tbody>
    ${st.map((r, k) => `<tr class="${k < qual ? "q" : ""}"><td class="num">${k + 1}</td><td><span class="tn">${emblem(r.i, 22)} ${esc(mgr(r.i).name)}</span></td><td class="r num">${r.sw}-${r.sl}</td><td class="r num">${r.mw}-${r.ml}</td><td class="r num">${r.rd > 0 ? "+" : ""}${r.rd}</td></tr>`).join("")}</tbody></table></div>` : "";
  const games = T.series.map((s, k) => {
    const both = mgr(s.a).cpu && mgr(s.b).cpu, played = s.maps.some(m => m.res);
    return `<div class="match ${s.done ? "done" : ""} ${s.stage === "Final" ? "final" : ""}"><div class="mmeta"><span class="tag">${s.stage}</span><span class="tag">${s.fmt.toUpperCase()}</span></div>
      <div class="mteams"><span class="tn ${s.done && s.winner === s.a ? "w" : ""}">${emblem(s.a, 26)}${esc(mgr(s.a).name)}</span><b class="num msc">${played ? `${s.wins[0]} : ${s.wins[1]}` : "vs"}</b><span class="tn r ${s.done && s.winner === s.b ? "w" : ""}">${esc(mgr(s.b).name)}${emblem(s.b, 26)}</span></div>
      <div class="mact">${s.done ? `<button class="btn sm" onclick="openSeries(${k})">Ver</button>` : both ? `<button class="btn sm" onclick="simSeries(${k})">Simular</button><button class="btn dark sm" onclick="openSeries(${k})">Assistir</button>` : `<button class="btn pri sm" onclick="openSeries(${k})">Jogar</button>`}</div></div>`;
  }).join("");
  const rost = S.mgrs.map((m, i) => `<div class="rost" style="--c:${col(i)}"><div class="row between"><span class="tn">${emblem(i, 24)} <b>${esc(m.name)}</b></span><span class="mut">nota <b class="num">${teamNote(m.plans, m.captain).toFixed(1)}</b> • sobrou ${money(m.budget)}</span></div>
    <div class="rpl">${m.roster.map(n => `<span>${avatar(n, 36)}<b>${esc(n)}</b><em>${ROLE_PT[PBY[n].role]}${n === m.captain ? " ★" : ""}</em></span>`).join("")}</div></div>`).join("");
  const path = T.champion == null ? pathHtml(T) : "";
  return `<div class="wrap">${champ}${path}${awards}<div class="grid2"><div>${table}<div class="panel"><div class="ph"><h3>Jogos</h3></div>${games}</div></div><div class="panel"><div class="ph"><h3>Elencos</h3></div>${rost}</div></div>
    <div class="row center">${askBtn("tour", "Novo Major com os mesmos times", "S.tour=null;toTour()", "btn glass")}${askBtn("reset2", "Novo leilão", "resetAll();go('lobby')", "btn glass")}</div></div>`;
}

// ---------- SÉRIE / VETO ----------
const curS = () => S.tour.series[S.cur];
const curMapIdx = s => s.maps.findIndex(m => !m.res);
function openSeries(k) { S.cur = k; S.ui.showTac = {}; S.view = "series"; save(); render(); cam(); window.scrollTo(0, 0); }
function vetoAct(map) {
  const s = curS(), seq = vetoSeq(s.fmt);
  if (s.veto.step >= seq.length || s.veto.status[map]) return;
  const [who, act] = seq[s.veto.step];
  s.veto.status[map] = { t: act, by: who }; if (act === "pick") s.veto.picks.push(map);
  (s.veto.order = s.veto.order || []).push(map); sfx(act === "ban" ? "nobid" : "mybid");
  s.veto.step++;
  if (s.veto.step >= seq.length) { const left = MAPS.filter(m => !s.veto.status[m])[0]; s.veto.status[left] = { t: "decider" }; (s.veto.order = s.veto.order || []).push(left); s.maps = (s.fmt === "md1" ? [left] : [...s.veto.picks, left]).map(m => ({ map: m, res: null })); }
  save(); render();
}
function autoVeto(s) { const seq = vetoSeq(s.fmt); while (s.veto.step < seq.length) { const [who, act] = seq[s.veto.step]; const ti = who ? s.b : s.a, oi = who ? s.a : s.b; const m = vetoPick(ti, oi, MAPS.filter(x => !s.veto.status[x]), act); s.veto.status[m] = { t: act, by: who }; if (act === "pick") s.veto.picks.push(m); (s.veto.order = s.veto.order || []).push(m); s.veto.step++; } const left = MAPS.filter(m => !s.veto.status[m])[0]; s.veto.status[left] = { t: "decider" }; (s.veto.order = s.veto.order || []).push(left); s.maps = (s.fmt === "md1" ? [left] : [...s.veto.picks, left]).map(m => ({ map: m, res: null })); }
function cpuVetoHook() {
  if (S.view !== "series" || vetoPending) return;
  const s = curS(), seq = vetoSeq(s.fmt); if (s.veto.step >= seq.length) return;
  const [who, act] = seq[s.veto.step], ti = who ? s.b : s.a, oi = who ? s.a : s.b;
  if (!mgr(ti).cpu) return;
  vetoPending = true;
  setTimeout(() => { vetoPending = false; if (S.view !== "series" || curS() !== s) return; vetoAct(vetoPick(ti, oi, MAPS.filter(m => !s.veto.status[m]), act)); }, 800);
}
const teamObj = i => ({ name: mgr(i).name, names: mgr(i).roster, plans: mgr(i).plans, captain: mgr(i).captain, tac: mgr(i).tac });
const mapNote = (i, mp) => planRating(mgr(i).plans[mp], mp, mgr(i).captain) + teamMapAff(mgr(i).roster.map(n => PBY[n]), mp) * 0.5;
function vetoPick(ti, oi, avail, act) { const sc = m => mapNote(ti, m) - mapNote(oi, m) + (Math.random() - 0.5) * 0.8; const a = avail.slice().sort((x, y) => sc(x) - sc(y)); return act === "ban" ? a[0] : a[a.length - 1]; }
function recordMap(s, M, m) {
  const names = [m.T[0].ps.map(p => p.name), m.T[1].ps.map(p => p.name)];
  M.res = { score: m.score.slice(), winner: m.winner, rounds: m.rounds, names, stats: mapStats(m.rounds, names) };
  s.wins[m.winner]++;
  const needW = Math.ceil(FMT_N[s.fmt] / 2);
  if (s.wins[0] >= needW || s.wins[1] >= needW) { s.done = true; s.winner = s.wins[0] > s.wins[1] ? s.a : s.b; maybeFinal(); }
}
function simSeries(k) {
  const s = S.tour.series[k];
  if (!s.maps.length) autoVeto(s);
  while (!s.done) { const M = s.maps[curMapIdx(s)]; [s.a, s.b].forEach(i => { if (mgr(i).cpu) mgr(i).tac = cpuTactics(Math.random); }); recordMap(s, M, simulateMap(teamObj(s.a), teamObj(s.b), M.map)); }
  save(); render();
}
let vTimer = null;
function vetoClock() {
  clearInterval(vTimer); vTimer = null;
  if (S.view !== "series" || !S.tour) return;
  const s = curS(), seq = vetoSeq(s.fmt); if (s.maps.length || s.veto.step >= seq.length) return;
  const [who, act] = seq[s.veto.step], ti = who ? s.b : s.a; if (mgr(ti).cpu) return;
  if (!s.veto.deadline || s.veto.deadlineStep !== s.veto.step) { s.veto.deadline = Date.now() + 30000; s.veto.deadlineStep = s.veto.step; }
  vTimer = setInterval(() => {
    const el = document.getElementById("vtime"); const left = Math.max(0, Math.ceil((s.veto.deadline - Date.now()) / 1000));
    if (el) { el.textContent = left + "s"; el.classList.toggle("hot", left <= 5); }
    if (left <= 0) { clearInterval(vTimer); vTimer = null; toast("Tempo esgotado: veto automático"); vetoAct(vetoPick(ti, who ? s.a : s.b, MAPS.filter(m => !s.veto.status[m]), act)); }
  }, 250);
}
// Técnico do veto: onde você ganha e onde perde em relação ao adversário
function vetoAdvice(s, me, act) {
  if (me == null) return null;
  const opp = me === s.a ? s.b : s.a;
  const free = MAPS.filter(m => !s.veto.status[m]);
  if (!free.length) return null;
  const d = free.map(m => ({ m, d: mapNote(me, m) - mapNote(opp, m) })).sort((a, b) => a.d - b.d);
  const worst = d[0], best = d[d.length - 1];
  const pick = act === "ban" ? worst : best;
  const f = x => (x >= 0 ? "+" : "") + x.toFixed(1);
  const head = act === "ban" ? `Bana ${pick.m}` : `Escolha ${pick.m}`;
  const why = act === "ban"
    ? (pick.d < 0 ? `É onde o adversário é mais forte que você (${f(pick.d)}).` : `Você é melhor em todos os mapas que sobraram. ${pick.m} é o que dá menos vantagem (${f(pick.d)}).`)
    : (pick.d > 0 ? `É onde seu time é mais forte que o adversário (${f(pick.d)}).` : `Nenhum mapa livre te favorece. ${pick.m} é o menos ruim (${f(pick.d)}).`);
  return { map: pick.m, head, why, diffs: Object.fromEntries(d.map(x => [x.m, x.d])) };
}
function vetoView(s) {
  const seq = vetoSeq(s.fmt), done = s.veto.step >= seq.length, order = s.veto.order || [];
  const cur = done ? null : seq[s.veto.step], curT = cur ? (cur[0] ? s.b : s.a) : null, human = cur && !mgr(curT).cpu;
  const me = human ? curT : ([s.a, s.b].find(i => !mgr(i).cpu) ?? null);
  const adv = cur && human ? vetoAdvice(s, curT, cur[1]) : null;
  const diffs = me != null ? Object.fromEntries(MAPS.map(m => [m, mapNote(me, m) - mapNote(me === s.a ? s.b : s.a, m)])) : {};
  const side = (i, k) => `<div class="vt ${k} ${curT === i ? "turn" : ""}" style="--c:${col(i)}">${emblem(i, 40)}<div><b>${esc(mgr(i).name)}</b><span>${curT === i ? (mgr(i).cpu ? "pensando…" : "sua vez") : done ? "pronto" : "aguardando"}</span></div></div>`;
  const steps = seq.map(([w, a], k) => `<li class="${a} ${k < s.veto.step ? "done" : k === s.veto.step ? "now" : ""}" style="--c:${col(w ? s.b : s.a)}">${a === "ban" ? "Ban" : "Pick"}</li>`).join("") + `<li class="dec ${done ? "done" : ""}">Decider</li>`;
  const cards = MAPS.map(m => {
    const st = s.veto.status[m], fa = mapNote(s.a, m), fb = mapNote(s.b, m), byI = st && st.by != null ? (st.by ? s.b : s.a) : null;
    const order2 = st && st.t === "pick" ? s.veto.picks.indexOf(m) + 1 : null;
    const band = st ? (st.t === "ban" ? `<span class="vb ban" style="--c:${col(byI)}">${emblem(byI, 18)}Banido</span>` : st.t === "pick" ? `<span class="vb pick" style="--c:${col(byI)}">${emblem(byI, 18)}Mapa ${order2}</span>` : `<span class="vb dec">Decider</span>`) : "";
    const dd = diffs[m], sug = adv && adv.map === m && !st;
    return `<button class="vc ${st ? st.t : "free"} ${human && !st ? "can act-" + cur[1] : ""} ${sug ? "sug" : ""}" ${!st && human ? `onclick="vetoAct('${m}')"` : "disabled"} aria-label="${m}${sug ? " (sugestão do técnico)" : ""}">
      <span class="vc-art">${mapArt(m)}</span>${band}${sug ? `<span class="vb sugb">Sugestão</span>` : ""}
      <span class="vc-foot"><b>${m}</b><span class="vc-notes"><i style="color:${col(s.a)}">${fa.toFixed(1)}</i><i style="color:${col(s.b)}">${fb.toFixed(1)}</i></span>
      ${dd != null ? `<em class="vc-d ${dd >= 0.3 ? "up" : dd <= -0.3 ? "down" : ""}">${dd >= 0 ? "+" : ""}${dd.toFixed(1)} pra você</em>` : ""}</span></button>`;
  }).join("");
  const log = order.map((m, k) => { const st = s.veto.status[m]; const byI = st.by != null ? (st.by ? s.b : s.a) : null; return `<li><span class="num">${k + 1}</span>${byI != null ? `${tname(byI)} ${st.t === "ban" ? "baniu" : "escolheu"}` : "Sobrou"} <b>${m}</b>${st.t === "decider" ? " (decider)" : ""}</li>`; }).join("");
  return `<section class="vx">
    <header class="vx-head">${side(s.a, "a")}
      <div class="vx-mid"><p class="vx-k">Veto de mapas · ${s.fmt.toUpperCase()}</p>
        ${cur ? `<p class="vx-act">${tname(curT)} vai <b>${cur[1] === "ban" ? "banir" : "escolher"}</b>${human ? ` <span id="vtime" class="vtime num">30s</span>` : ""}</p>` : `<p class="vx-act">Veto concluído</p>`}
        <ol class="vx-steps">${steps}</ol></div>${side(s.b, "b")}</header>
    ${adv ? `<div class="vx-coach"><span class="au-coach-k">Técnico</span><b>${adv.head}.</b> <span>${adv.why}</span></div>` : ""}
    <div class="vx-cards">${cards}</div>
    <footer class="vx-foot"><p>Os números são a nota de cada time no mapa, já com a escalação. ${me != null ? "O valor embaixo mostra a sua vantagem (verde) ou desvantagem (vermelho)." : ""} Depois do veto dá pra ajustar a escalação dos mapas que saírem.</p>${log ? `<ol class="vx-log">${log}</ol>` : ""}</footer>
  </section>`;
}

function seriesHead(s) {
  const needW = Math.ceil(FMT_N[s.fmt] / 2);
  return `<header class="sx-head"><button class="btn sm" onclick="go('tour')">← Major</button><span class="sx-meta">${s.stage} · ${s.fmt.toUpperCase()} · primeiro a ${needW}</span></header>
    <div class="sx-score"><div class="sx-t a" style="--c:${col(s.a)}">${emblem(s.a, 40)}<b>${esc(mgr(s.a).name)}</b></div><div class="sx-n num">${s.wins[0]}<i>:</i>${s.wins[1]}</div><div class="sx-t b" style="--c:${col(s.b)}"><b>${esc(mgr(s.b).name)}</b>${emblem(s.b, 40)}</div></div>
    ${s.maps.length ? `<div class="sx-maps">${s.maps.map((m, k) => `<span class="${m.res ? "done" : ""}">${k + 1}. ${m.map}${m.res ? ` <b class="num">${m.res.score[0]}–${m.res.score[1]}</b>` : ""}</span>`).join("")}</div>` : ""}`;
}

// Técnico antes do mapa: a escalação está no ponto?
function prematchTips(i, opp, map) {
  const m = mgr(i), out = [], plan = m.plans[map] || [];
  const cur = planRating(plan, map, m.captain), bp = bestPlan(m.roster, map), best = planRating(bp, map, bestCaptain(m.roster));
  if (best - cur >= 0.5) out.push({ t: "warn", h: `Escalação rende ${cur.toFixed(1)}, a melhor dá ${best.toFixed(1)}`, b: "Toque em Ajustar e use a sugestão automática, ou troque posições e funções." });
  else out.push({ t: "ok", h: `Escalação no ponto (${cur.toFixed(1)})`, b: "Posições, armas e funções estão perto do melhor possível." });
  const awps = plan.filter(x => x.name && x.weapon === "AWP").length;
  if (awps === 0) out.push({ t: "bad", h: "Ninguém de AWP", b: "Time sem AWP perde nota. Dê a AWP pra alguém em Ajustar." });
  else if (awps > 1) out.push({ t: "warn", h: `${awps} jogadores de AWP`, b: "Cada AWP extra tira nota do time." });
  if (!m.captain || !plan.some(x => x.name === m.captain)) out.push({ t: "warn", h: "Sem capitão em campo", b: "Sem capitão o time perde força nas calls." });
  const ps = plan.filter(x => x.name).map(x => PBY[x.name]).sort((a, b) => (b.aff[map] || 0) - (a.aff[map] || 0));
  if (ps.length) { const top = ps[0], low = ps[ps.length - 1];
    out.push({ t: "info", h: `${top.name} gosta de ${map}`, b: (low.aff[map] || 0) < 0 ? `${low.name} costuma render menos aqui.` : "Ninguém do seu time rende mal neste mapa." }); }
  if (opp == null) return out.slice(0, 4);
  const d = mapNote(i, map) - mapNote(opp, map);
  out.push({ t: d >= 0.3 ? "ok" : d <= -0.3 ? "warn" : "info", h: d >= 0.3 ? `Você chega ${d.toFixed(1)} melhor` : d <= -0.3 ? `Adversário chega ${(-d).toFixed(1)} melhor` : "Jogo equilibrado", b: d <= -0.3 ? "Uma tática que bata a jogada dele pode virar o jogo. Acompanhe os alertas do Técnico na partida." : "Na partida, o Técnico avisa quando a tática parar de funcionar." });
  return out.slice(0, 4);
}
function tacBox(i, hsLen) {
  if (hsLen <= 1) return tacPanel(i);
  const open = S.ui.showTac && S.ui.showTac[i];
  return `<div class="row"><button class="btn sm" onclick="S.ui.showTac=S.ui.showTac||{};S.ui.showTac[${i}]=!S.ui.showTac[${i}];render()">${open ? "Esconder tática de " + esc(mgr(i).name) : "Revelar tática de " + esc(mgr(i).name)}</button></div>${open ? tacPanel(i) : '<p class="mut small">Tática oculta para o adversário.</p>'}`;
}
function viewSeries() {
  const s = curS();
  if (!s.maps.length) return `<div class="wrap">${seriesHead(s)}${vetoView(s)}</div>`;
  if (S.live && S.live.si === S.cur) return S.live.over ? `<div class="wrap">${seriesHead(s)}${liveShell(s)}</div>` : `<div class="lv4wrap">${liveShell(s)}</div>`;
  if (s.done) {
    const tot = {}; s.maps.filter(m => m.res).forEach(m => Object.values(m.res.stats || mapStats(m.res.rounds, m.res.names)).forEach(x => { const t = tot[x.name] = tot[x.name] || { ...x, r: 0, n: 0 }; t.r += x.rating; t.n++; }));
    const mvp = Object.values(tot).sort((a, b) => b.r / b.n - a.r / a.n)[0];
    return `<div class="wrap">${seriesHead(s)}<div class="champ">${confetti(24)}${emblem(s.winner, 52)}<div><span class="kicker">Venceu a série</span><h2>${esc(mgr(s.winner).name)}</h2></div>${mvp ? `<div class="mvp">${avatar(mvp.name, 60)}<div><span class="kicker">MVP</span><b>${esc(mvp.name)}</b><span class="num">${(mvp.r / mvp.n).toFixed(2)} rating</span></div></div>` : ""}</div>
      ${s.maps.filter(m => m.res).map(m => `<div class="rs-grid"><section class="rr2-coach rs-coach"><header><span class="au-coach-k">Técnico</span><span class="mut">resumo do ${m.map}</span></header><ul class="tips">${tipHtml(mapReview(m.res.rounds, s, m.res.names, m.res.stats))}</ul></section><div class="panel rs-panel"><div class="ph"><h3>${m.map}</h3><b class="num">${m.res.score[0]} : ${m.res.score[1]}</b></div>${roundChips(m.res.rounds, s)}${scoreTable(m.res.rounds, s, m.res.names, m.res.stats)}</div></div>`).join("")}
      <div class="row center"><button class="btn pri big" onclick="go('tour')">Voltar ao Major</button></div></div>`;
  }
  const mi = curMapIdx(s), M = s.maps[mi], hs = [s.a, s.b].filter(i => !mgr(i).cpu);
  const na = mapNote(s.a, M.map), nb = mapNote(s.b, M.map), me = myMgr(), opp = me === s.a ? s.b : s.a;
  const pa = Math.max(12, Math.min(88, 50 + (na - nb) * 6)), dn = Math.abs(na - nb);
  const fav = dn < 0.6 ? "Jogo equilibrado no " + M.map + "." : esc(mgr(na > nb ? s.a : s.b).name) + " chega um pouco melhor no " + M.map + ".";
  const tside = (i, n, k) => `<div class="rr2-t ${k}" style="--c:${col(i)}">${emblem(i, 40)}<div><b>${esc(mgr(i).name)}</b><span>nota <em class="num">${n.toFixed(1)}</em></span></div></div>`;
  const panels = hs.map(i => `<div class="rr2-p" style="--c:${col(i)}"><div class="rr2-ph"><span class="tn">${emblem(i, 22)}<b>${hs.length > 1 ? esc(mgr(i).name) + " · " : ""}Sua escalação</b></span><button class="btn sm rr2-edit" onclick="editPlan(${i},'${M.map}')">Ajustar</button></div>
      <div class="rr2-line">${mgr(i).plans[M.map].map((x, k) => x.name ? `<span>${avatar(x.name, 36)}<b>${esc(x.name)}</b><em>${MAP_POS[M.map][k].n}${x.weapon === "AWP" ? " · AWP" : ""}</em></span>` : "").join("")}</div>
      <section class="rr2-coach"><header><span class="au-coach-k">Técnico</span><span class="mut">antes do ${M.map}</span></header><ul class="tips">${tipHtml(prematchTips(i, i === s.a ? s.b : s.a, M.map))}</ul></section>
       <div class="rr2-ph sub"><b>Tática</b><span class="mut small">já vem montada, mexe só se quiser</span></div>${tacBox(i, hs.length)}</div>`).join("");
  return `<div class="wrap">${seriesHead(s)}<section class="rr2 ${panels ? "" : "solo"} m-${M.map}">
    <div class="rr2-hero">${mapArt(M.map)}<div class="rr2-shade"></div>
      <span class="rr2-k">${esc(s.stage)} · ${s.fmt.toUpperCase()} · Mapa ${mi + 1}</span>
      <div class="rr2-body"><h2 class="rr2-map">${M.map}</h2>
        <div class="rr2-vs">${tside(s.a, na, "a")}<div class="rr2-bar" aria-hidden="true"><i style="width:${pa}%;background:${col(s.a)}"></i><i style="background:${col(s.b)}"></i></div>${tside(s.b, nb, "b")}</div>
        <p class="rr2-fav">${fav}</p>
        <button class="btn pri rr2-go" onclick="startLive()">${hs.length ? "Estou pronto" : "Assistir partida"}</button></div></div>
    ${panels ? `<aside class="rr2-side">${panels}</aside>` : ""}</section></div>`;
}

// ---------- PARTIDA AO VIVO ----------
const CT_SPOTS = { padrao: [[20, 22], [28, 28], [80, 22], [72, 28], [50, 30]], agressivo: [[24, 24], [76, 24], [48, 54], [30, 44], [68, 50]], retake: [[22, 24], [78, 24], [44, 10], [56, 10], [50, 14]] };
const T_SPAWN = [[38, 86], [44, 90], [50, 84], [56, 90], [62, 86]];
const ROUTE = { A: [[50, 86], [14, 76], [14, 46], [22, 24]], B: [[50, 86], [86, 76], [86, 46], [78, 24]] };
const SITE = { A: [21, 21], B: [79, 21] };
function along(path, t) { t = clamp(t, 0, 1); const seg = path.length - 1, x = t * seg, i = Math.min(Math.floor(x), seg - 1), f = x - i; return [path[i][0] + (path[i + 1][0] - path[i][0]) * f, path[i][1] + (path[i + 1][1] - path[i][1]) * f]; }
function startLive() {
  const s = curS(), mi = curMapIdx(s), M = s.maps[mi];
  S.ui.showTac = {};
  [s.a, s.b].forEach(i => { if (mgr(i).cpu) mgr(i).tac = cpuTactics(Math.random); });
  S.live = { si: S.cur, mi, m: newMatch(teamObj(s.a), teamObj(s.b), M.map), rd: null, ev: -1, end: false, speed: S.speed || 1, paused: false, pos: {} };
  [s.a, s.b].forEach((i, k) => { if (mgr(i).cpu) mgr(i).tac.style = bestStyle(S.live.m.T[k].fit); });
  save(); render();
  cine(`<div class="mi-art">${mapArt(M.map)}</div><div class="mapintro m-${M.map}"><span class="kicker">Mapa ${mi + 1} • ${s.fmt.toUpperCase()}</span><h2>${M.map}</h2><p>${esc(mgr(s.a).name)} × ${esc(mgr(s.b).name)}</p></div>`, 2300);
  S.live.paused = true; updLive(); setTimeout(() => { if (S.live && !S.live.over) { S.live.paused = false; runLive(); } }, RM() ? 0 : 1900);
}
function runLive() { stopLive(); lTimer = setInterval(() => { const C = S.live && S.live.clutch; if (C) { liveTick(); } else if (!S.live || !S.live._skip) liveTick(); }, 720 / (S.live.speed || 1)); }
function stopLive() { if (lTimer) clearInterval(lTimer); lTimer = null; }
function setSpeed(v) { S.live.speed = v; S.speed = v; save(); runLive(); updLive(); }
function togglePause() { S.live.paused = !S.live.paused; save(); updLive(); }
function initPositions(L) {
  const m = L.m, rd = L.rd, pos = {};
  [0, 1].forEach(t => { const side = rd.side[t]; m.T[t].ps.forEach((p, k) => {
    let x, y; const LY = LP(m.map); if (side === "T") { [x, y] = navNear(m.map, LY.t[0] + (k - 2) * 1.6, LY.t[1] + ((k % 2) ? 1.6 : -1.6)); }
    else { const ps = posOf(m.map, p.pos); x = ps.x; y = ps.y; if (rd.styles.CT === "agressivo" && (ps.t === "agressivo" || ps.t === "meio")) y += 12; if (rd.styles.CT === "retake" && ps.t !== "ancora") y = Math.max(8, y - 10); }
    pos[p.name] = { x, y, t, dead: false, side }; }); });
  L.pos = pos;
}
function applyEvent(L) {
  const rd = L.rd, f = rd.feed[L.ev], kills = rd.kn || rd.feed.filter(x => x.k).length || 1; // kn: total do round quando o online manda só o começo
  const ks = rd.feed.slice(0, L.ev + 1).filter(x => x.k).length, planted = rd.feed.slice(0, L.ev + 1).some(x => x.ev === "plant");
  const prog = planted ? 1 : clamp(0.3 + 0.6 * ks / kills, 0, 0.92);
  const LY = LP(L.m.map), trail = (n, q) => { const back = ((hash(n) % 5) - 2) * 0.035; return routeAt(L.m.map, rd, clamp(q - Math.abs(back), 0, 1)); };
  const ro = rd.roles || {}, other = rd.site === "A" ? "B" : "A";
  Object.entries(L.pos).forEach(([n, p]) => { if (p.dead || p.side !== "T") return; if (n === ro.lurk && !planted) { const q = routeAt(L.m.map, Object.assign({}, rd, { site: other }), clamp(prog * 0.55, 0, 0.6)); [p.x, p.y] = navNear(L.m.map, q[0], q[1]); return; } const [x, y] = trail(n, prog); [p.x, p.y] = navNear(L.m.map, x + ((hash(n) % 5) - 2) * 0.9, y + ((hash(n + "y") % 5) - 2) * 0.9); });
  if (ro.anchor && L.pos[ro.anchor] && !L.pos[ro.anchor].dead && !planted) { const a = L.pos[ro.anchor]; [a.x, a.y] = navNear(L.m.map, (a.x + LY[rd.site][0]) / 2, (a.y + LY[rd.site][1]) / 2); }
  if (planted) Object.values(L.pos).forEach(p => { if (!p.dead && p.side === "CT") { [p.x, p.y] = navNear(L.m.map, p.x + (LY[rd.site][0] - p.x) * 0.35, p.y + (LY[rd.site][1] - p.y) * 0.35); } });
  L.flash = null;
  if (f.k) {
    const v = L.pos[f.v], k = L.pos[f.k], c = planted ? LY[rd.site] : routeAt(L.m.map, rd, prog);
    if (v) { [v.x, v.y] = navNear(L.m.map, c[0] + ((hash(f.v + L.ev) % 7) - 3), c[1] + ((hash(f.v + "q" + L.ev) % 7) - 3)); v.dead = true; }
    if (k) { [k.x, k.y] = navNear(L.m.map, k.x + (c[0] - k.x) * 0.45, k.y + (c[1] - k.y) * 0.45); }
    L.flash = f.k;
  }
}

// ---------- MAPA AO VIVO: andar dentro do mapa ----------
// Cada radar vira uma grade de 100x100 com o que é chão e o que é parede.
// Os jogadores andam pelo chão (A*), então ninguém atravessa parede, e o
// movimento é calculado em cada navegador a partir do mesmo estado: todo mundo vê igual.
const NAV_N = 100, NAV = {};
const RADAR_FIX = { Mirage: { ct: [26, 70] }, Inferno: { A: [81, 69], B: [49, 22], mid: [50, 70] }, Dust2: { A: [79, 17], B: [20, 13], mid: [50, 52] } };
function embRadar(map) { try { return !localStorage.getItem("radar-" + map) && !!EMB_MAP("radar", map); } catch (e) { return !!EMB_MAP("radar", map); } }
function LP(map) { const b = LAYOUT[map] || LAYOUT.Mirage, f = embRadar(map) && RADAR_FIX[map]; return f ? Object.assign({}, b, f) : b; }
function navKeep(w) {
  const lab = new Int32Array(NAV_N * NAV_N); let best = 0, bl = 0, c = 0;
  for (let i = 0; i < w.length; i++) if (w[i] && !lab[i]) {
    c++; const q = [i]; lab[i] = c; let n = 0;
    while (q.length) { const k = q.pop(); n++; const x = k % NAV_N, y = (k / NAV_N) | 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const nx = x + dx, ny = y + dy, j = ny * NAV_N + nx; if (nx >= 0 && ny >= 0 && nx < NAV_N && ny < NAV_N && w[j] && !lab[j]) { lab[j] = c; q.push(j); } }); }
    if (n > best) { best = n; bl = c; }
  }
  for (let i = 0; i < w.length; i++) w[i] = lab[i] === bl ? 1 : 0;
  return w;
}
function navSchematic(map) {
  const L = LAYOUT[map] || LAYOUT.Mirage, w = new Uint8Array(NAV_N * NAV_N);
  const segD = (px, py, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], l = vx * vx + vy * vy || 1, t = clamp(((px - a[0]) * vx + (py - a[1]) * vy) / l, 0, 1); return Math.hypot(px - a[0] - vx * t, py - a[1] - vy * t); };
  for (let y = 0; y < NAV_N; y++) for (let x = 0; x < NAV_N; x++) {
    const px = x + 0.5, py = y + 0.5; let ok = false;
    for (const ps of L.paths) { for (let k = 0; k < ps.length - 1 && !ok; k++) if (segD(px, py, ps[k], ps[k + 1]) <= 3.6) ok = true; if (ok) break; }
    ["A", "B"].forEach(k => { if (Math.abs(px - L[k][0]) <= 8 && Math.abs(py - L[k][1]) <= 7) ok = true; });
    ["t", "ct"].forEach(k => { if (Math.hypot(px - L[k][0], py - L[k][1]) <= 5) ok = true; });
    w[y * NAV_N + x] = ok ? 1 : 0;
  }
  return navKeep(w);
}
function navBuild(map) {
  if (NAV[map] && NAV[map].src === (radarImg(map) || "")) return;
  const src = radarImg(map) || "";
  NAV[map] = { src, w: null, routes: {} };
  if (!src) { NAV[map].w = navSchematic(map); return; }
  const im = new Image();
  im.onload = () => {
    try {
      const R = 300, c = document.createElement("canvas"); c.width = c.height = R; const x = c.getContext("2d");
      const k = Math.min(R / im.width, R / im.height), w0 = im.width * k, h0 = im.height * k;
      x.fillStyle = "#0c1118"; x.fillRect(0, 0, R, R); x.drawImage(im, (R - w0) / 2, (R - h0) / 2, w0, h0);
      const d = x.getImageData(0, 0, R, R).data, cnt = {};
      for (let i = 0; i < R; i += 6) [[i, 0], [i, R - 1], [0, i], [R - 1, i]].forEach(([a, b]) => { const o = (b * R + a) * 4, key = (d[o] >> 3) + "," + (d[o + 1] >> 3) + "," + (d[o + 2] >> 3); cnt[key] = (cnt[key] || 0) + 1; });
      const bk = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0].split(",").map(v => v * 8 + 4);
      const w = new Uint8Array(NAV_N * NAV_N), cs = R / NAV_N;
      for (let cy = 0; cy < NAV_N; cy++) for (let cx = 0; cx < NAV_N; cx++) {
        let dark = 0, wall = 0, tot = 0;
        for (let yy = 0; yy < cs; yy++) for (let xx = 0; xx < cs; xx++) { const o = ((cy * cs + yy) * R + cx * cs + xx) * 4; tot++; if (Math.abs(d[o] - bk[0]) + Math.abs(d[o + 1] - bk[1]) + Math.abs(d[o + 2] - bk[2]) < 26) dark++; const mx = Math.max(d[o], d[o + 1], d[o + 2]), mn = Math.min(d[o], d[o + 1], d[o + 2]); if (mx > 185 && mx - mn < 45) wall++; }
        w[cy * NAV_N + cx] = dark / tot < 0.45 && wall < 2 ? 1 : 0;
      }
      NAV[map].w = navKeep(w);
    } catch (e) { NAV[map].w = navSchematic(map); }
  };
  im.onerror = () => { NAV[map].w = navSchematic(map); };
  im.src = src;
}
const navW = map => { navBuild(map); return NAV[map] && NAV[map].w; };
function navSnap(w, x, y) {
  let cx = clamp(Math.floor(x), 0, NAV_N - 1), cy = clamp(Math.floor(y), 0, NAV_N - 1);
  if (w[cy * NAV_N + cx]) return [cx, cy];
  for (let r = 1; r < 40; r++) { let best = null, bd = 1e9;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= NAV_N || ny >= NAV_N || !w[ny * NAV_N + nx]) continue; const dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = [nx, ny]; } }
    if (best) return best; }
  return [cx, cy];
}
function navSee(w, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.ceil(Math.hypot(dx, dy) * 2.5) || 1;
  for (let i = 0; i <= n; i++) { const x = Math.floor(a[0] + dx * i / n), y = Math.floor(a[1] + dy * i / n); if (!w[y * NAV_N + x]) return false; }
  return true;
}
// devolve uma lista de pontos (coordenadas 0–100) que vai de a até b só pelo chão
function navPath(map, a, b) {
  const w = navW(map); if (!w) return [b];
  const s0 = navSnap(w, a[0], a[1]), g0 = navSnap(w, b[0], b[1]);
  const S0 = s0[1] * NAV_N + s0[0], G = g0[1] * NAV_N + g0[0];
  const end = [g0[0] + 0.5 + clamp(b[0] - g0[0] - 0.5, -0.45, 0.45), g0[1] + 0.5 + clamp(b[1] - g0[1] - 0.5, -0.45, 0.45)];
  if (S0 === G) return [end];
  const gs = new Float32Array(NAV_N * NAV_N).fill(1e9), from = new Int32Array(NAV_N * NAV_N).fill(-1), shut = new Uint8Array(NAV_N * NAV_N);
  const heap = [], push = (k, f) => { heap.push([f, k]); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = i * 2 + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  const hh = k => { const dx = Math.abs(k % NAV_N - g0[0]), dy = Math.abs(((k / NAV_N) | 0) - g0[1]); return Math.max(dx, dy) + 0.414 * Math.min(dx, dy); };
  gs[S0] = 0; push(S0, hh(S0)); let ok = false, guard = 0;
  while (heap.length && guard++ < 20000) {
    const [, k] = pop(); if (shut[k]) continue; shut[k] = 1; if (k === G) { ok = true; break; }
    const x = k % NAV_N, y = (k / NAV_N) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue; const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= NAV_N || ny >= NAV_N) continue;
      const j = ny * NAV_N + nx; if (!w[j] || shut[j]) continue;
      if (dx && dy && (!w[y * NAV_N + nx] || !w[ny * NAV_N + x])) continue;
      const g = gs[k] + (dx && dy ? 1.414 : 1); if (g < gs[j]) { gs[j] = g; from[j] = k; push(j, g + hh(j)); }
    }
  }
  if (!ok) return [end];
  const cells = []; for (let k = G; k !== -1 && k !== S0; k = from[k]) cells.push([k % NAV_N + 0.5, ((k / NAV_N) | 0) + 0.5]);
  cells.reverse(); cells[cells.length - 1] = end;
  const out = []; let cur = [s0[0] + 0.5, s0[1] + 0.5], i = 0;
  while (i < cells.length) { let j = cells.length - 1; while (j > i && !navSee(w, cur, cells[j])) j--; out.push(cells[j]); cur = cells[j]; i = j + 1; }
  return out;
}
// rota dos TR até o bomb (às vezes passando pelo meio), sempre pelo chão
function tRoute(map, site, viaMid) {
  const w = navW(map); if (!w) return null;
  const key = site + (viaMid ? "m" : ""), N = NAV[map]; if (N.routes[key]) return N.routes[key];
  const P = LP(map), mid = P.mid || [50, 50];
  let pts = viaMid ? [P.t, ...navPath(map, P.t, mid), ...navPath(map, mid, P[site])] : [P.t, ...navPath(map, P.t, P[site])];
  return N.routes[key] = pts.length > 1 ? pts : null;
}
const viaMid = rd => hash(String(rd.n) + rd.site + (rd.styles ? rd.styles.T : "")) % 3 === 0;
function routeAt(map, rd, prog) {
  const r = tRoute(map, rd.site, viaMid(rd));
  if (!r) return along((LAYOUT[map] || LAYOUT.Mirage).routes[rd.site], prog);
  let tot = 0; const seg = []; for (let k = 0; k < r.length - 1; k++) { const d = Math.hypot(r[k + 1][0] - r[k][0], r[k + 1][1] - r[k][1]); seg.push(d); tot += d; }
  let want = clamp(prog, 0, 1) * tot;
  for (let k = 0; k < seg.length; k++) { if (want <= seg[k] || k === seg.length - 1) { const f = seg[k] ? clamp(want / seg[k], 0, 1) : 1; return [r[k][0] + (r[k + 1][0] - r[k][0]) * f, r[k][1] + (r[k + 1][1] - r[k][1]) * f]; } want -= seg[k]; }
  return r[r.length - 1];
}
function navNear(map, x, y) { const w = navW(map); if (!w) return [x, y]; const c = navSnap(w, x, y); return [c[0] + 0.5, c[1] + 0.5]; }

// animação: cada navegador anda os bonecos até onde o estado diz que eles estão
const ANIM = { raf: 0, key: "", p: {}, last: 0, ev: "", fx: [] };
function animKick() { if (!ANIM.raf) ANIM.raf = requestAnimationFrame(animFrame); }
function animFrame(ts) {
  ANIM.raf = 0;
  const L = S.live, g = document.getElementById("dots");
  if (!L || L.over || !g || S.view !== "series") { ANIM.key = ""; return; }
  const map = L.m.map, ids = (() => { const s = curS(); return s ? [s.a, s.b] : [0, 1]; })();
  const dt = ANIM.last ? Math.min(0.1, (ts - ANIM.last) / 1000) : 0; ANIM.last = ts;
  const key = map + "#" + L.si + "#" + L.mi + "#" + L.m.rounds.length;
  const pos = L.pos || {};
  if (key !== ANIM.key || g.childNodes.length !== Object.keys(pos).length) {
    ANIM.key = key; ANIM.p = {}; ANIM.fx = []; g.innerHTML = "";
    const P = LP(map), cts = navNear(map, P.ct[0], P.ct[1]);
    Object.entries(pos).forEach(([n, p], k) => {
      const start = p.side === "CT" && L.rd && L.ev < 0 ? [cts[0] + ((hash(n) % 7) - 3) * 0.8, cts[1] + ((hash(n + "c") % 7) - 3) * 0.8] : navNear(map, p.x, p.y);
      const el = document.createElementNS("http://www.w3.org/2000/svg", "g");
      el.setAttribute("class", "pl " + (p.side === "T" ? "t" : "ct"));
      el.innerHTML = `<title>${esc(n)}</title><path class="cone" d="M0 0L7 -2.6A7.5 7.5 0 0 1 7 2.6Z" fill="${col(ids[p.t])}"/>${L.rd && L.rd.roles && (L.rd.roles.lurk === n || L.rd.roles.anchor === n) ? '<circle class="role" r="3.4" fill="none" stroke="#fff" stroke-width=".45" stroke-dasharray="1 .8"/>' : ""}<circle r="2.1" fill="${col(ids[p.t])}" stroke="${p.side === "T" ? "#f2b134" : "#4aa8ff"}" stroke-width=".8"/><text y="1" text-anchor="middle">${esc(n.slice(0, 2).toUpperCase())}</text><path class="x" d="M-1.5-1.5l3 3M1.5-1.5l-3 3"/><text class="nm" y="-3.4" text-anchor="middle">${esc(n)}</text>`;
      g.appendChild(el);
      ANIM.p[n] = { x: start[0], y: start[1], tx: null, ty: null, path: [], v: 0, dir: p.side === "T" ? Math.atan2(P.A[1] - start[1], P.A[0] - start[0]) : Math.atan2(P.t[1] - start[1], P.t[0] - start[0]), dead: false, el, h: hash(n) % 628 / 100 };
    });
  }
  const run = !L.paused, sp = L.speed || 1, tick = 0.72 / sp;
  // tiro: linha do atirador até quem caiu
  const fk = L.rd && L.ev >= 0 ? L.rd.feed[L.ev] : null, evk = key + ":" + L.ev;
  if (fk && evk !== ANIM.ev) { ANIM.ev = evk; if (fk.k && ANIM.p[fk.k] && ANIM.p[fk.v]) ANIM.fx.push({ a: ANIM.p[fk.k], b: ANIM.p[fk.v], t: ts, c: col(ids[fk.team]) }); }
  Object.entries(pos).forEach(([n, p]) => {
    const st = ANIM.p[n]; if (!st) return;
    if (p.x !== st.tx || p.y !== st.ty) {
      st.tx = p.x; st.ty = p.y; st.path = navPath(map, [st.x, st.y], [p.x, p.y]);
      let need = 0, c = [st.x, st.y]; st.path.forEach(q => { need += Math.hypot(q[0] - c[0], q[1] - c[1]); c = q; });
      st.v = Math.max(7 * sp, need / (tick * (p.dead ? 0.35 : 0.8)));
    }
    if (run && st.path.length) {
      let left = st.v * dt;
      while (left > 0 && st.path.length) { const q = st.path[0], dx = q[0] - st.x, dy = q[1] - st.y, d = Math.hypot(dx, dy);
        if (d > 0.05) st.dir = Math.atan2(dy, dx);
        if (d <= left) { st.x = q[0]; st.y = q[1]; st.path.shift(); left -= d; } else { st.x += dx / d * left; st.y += dy / d * left; left = 0; } }
    }
    if (p.dead && !st.dead && (!st.path.length || !run)) st.dead = true;
    if (!p.dead && st.dead) st.dead = false;
    let x = st.x, y = st.y, ang = st.dir;
    if (!st.dead && !st.path.length) { x += Math.sin(ts / 900 + st.h) * 0.25; y += Math.cos(ts / 1100 + st.h) * 0.25; ang += Math.sin(ts / 1500 + st.h) * 0.5; }
    st.el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    st.el.querySelector(".cone").setAttribute("transform", `rotate(${(ang * 180 / Math.PI).toFixed(1)})`);
    st.el.classList.toggle("dead", st.dead); st.el.classList.toggle("flash", L.flash === n && !!L.rd);
    st.rx = x; st.ry = y;
  });
  const fx = document.getElementById("fx");
  if (fx) { ANIM.fx = ANIM.fx.filter(f => ts - f.t < 420);
    fx.innerHTML = ANIM.fx.map(f => { const o = 1 - (ts - f.t) / 420; return `<line x1="${(f.a.rx ?? f.a.x).toFixed(1)}" y1="${(f.a.ry ?? f.a.y).toFixed(1)}" x2="${(f.b.rx ?? f.b.x).toFixed(1)}" y2="${(f.b.ry ?? f.b.y).toFixed(1)}" stroke="#ffe7a3" stroke-width=".55" stroke-linecap="round" opacity="${o.toFixed(2)}"/><circle cx="${(f.a.rx ?? f.a.x).toFixed(1)}" cy="${(f.a.ry ?? f.a.y).toFixed(1)}" r="${(1.6 + 2 * (1 - o)).toFixed(1)}" fill="${f.c}" opacity="${(o * 0.7).toFixed(2)}"/>`; }).join(""); }
  ANIM.raf = requestAnimationFrame(animFrame);
}
setTimeout(() => MAPS.forEach(m => { try { navBuild(m); } catch (e) { } }), 300);


// ---------- TÉCNICO: lê a partida e dá dicas pros dois times ----------
const canEditTeam = i => !mgr(i).cpu && (typeof NET === "undefined" || !NET.role || NET.seat === i);
const TT_SEC = 15;
function coachNotes(L, k) {
  const s = curS(), m = L.m, i = [s.a, s.b][k], tac = mgr(i).tac, out = [], done = L.rd && !L.end ? m.rounds.slice(0, -1) : m.rounds;
  const sd = nextSides(m)[k], os = sd === "T" ? "CT" : "T", cur = tac[sd], opts = sd === "T" ? T_OPTS : CT_OPTS;
  const recent = done.slice(-4), oppSt = recent.map(r => r.styles[os]), cnt = {}; oppSt.forEach(x => cnt[x] = (cnt[x] || 0) + 1);
  const X = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
  const score = c => sd === "T" ? MATCHUP[c][X] : -MATCHUP[X][c];
  if (X && recent.length >= 3) {
    const best = Object.keys(opts).sort((a, b) => score(b) - score(a))[0], mine = done.filter(r => r.side[k] === sd && r.styles[sd] === cur).slice(-4), won = mine.filter(r => r.winner === k).length;
    if (best !== cur && ((mine.length >= 3 && won * 2 < mine.length) || (score(cur) < 0 && mine.length >= 2 && won * 2 < mine.length))) out.push({ lvl: "bad", t: `${opts[cur]} perdendo (${won} de ${mine.length})`, d: `O adversário tem jogado ${(os === "T" ? T_OPTS : CT_OPTS)[X]}. Troque pra ${opts[best]}.`, fix: [sd, best, opts[best]] });
    else if (mine.length >= 3 && won * 2 >= mine.length + 1) out.push({ lvl: "good", t: `${opts[cur]} funcionando (${won} de ${mine.length})`, d: "Mantenha a jogada." });
  }
  const last2 = done.slice(-2);
  if (last2.length === 2 && last2.every(r => r.buys[k].type === "force" && r.winner !== k) && tac.eco !== "econ") out.push({ lvl: "warn", t: "Forçou e perdeu 2 seguidos", d: "Economize um round pra comprar tudo no próximo.", fix: ["eco", "econ", "Quero economizar"] });
  const lr = done[done.length - 1];
  if (lr && lr.buys[1 - k].type === "eco" && tac.eco === "econ") out.push({ lvl: "good", t: "Adversário em eco", d: "Boa hora pra forçar.", fix: ["eco", "forca", "Força sempre"] });
  if (tac.post === "press" && m.n + 1 >= FATIGUE_ROUND) out.push({ lvl: "warn", t: "Pressão total cansando o time", d: "A partir do round 16 ela atrapalha.", fix: ["post", "eq", "Equilibrado"] });
  const st = m.st || {}, names = m.T[k].ps.map(p => p.name);
  const nerv = names.filter(n => st[n] && st[n].bpm >= 130), tired = names.filter(n => st[n] && st[n].en < 0.6), hot = names.filter(n => st[n] && (st[n].rk || []).reduce((a, b) => a + b, 0) >= 4);
  const lurk = tac.lurk && names.includes(tac.lurk) ? tac.lurk : null;
  if (nerv.length) { const alt = bestRole(names.filter(n => !nerv.includes(n)), "T"); out.push({ lvl: "warn", t: `${nerv.join(", ")} nervoso${nerv.length > 1 ? "s" : ""}`, d: nerv.includes(lurk) ? `Seu lurker está tremendo. Troque pro ${alt}.` : "Erram mais enquanto o BPM não baixar.", fix: nerv.includes(lurk) && alt ? ["lurk", alt, `Lurker: ${alt}`] : null }); }
  if (tired.length) out.push({ lvl: "warn", t: `${tired.join(", ")} cansado${tired.length > 1 ? "s" : ""}`, d: "Energia baixa tira força. Recupera na troca de lado." });
  if (hot.length) out.push({ lvl: "good", t: `${hot.join(", ")} em boa fase`, d: "Ganham força nos duelos." });
  return out.slice(0, 3);
}
function coachFix(i, key, val) { if (!canEditTeam(i)) return; mgr(i).tac[key] = val; save(); toast("Tática trocada"); const c = document.getElementById("coach"); if (c) c.dataset.k = ""; updLive(); }
function spark(vals, w, h, col1) { if (vals.length < 2) return `<svg viewBox="0 0 ${w} ${h}" class="spk"></svg>`; const mx = Math.max(1, ...vals.map(Math.abs)), x = j => (j / (vals.length - 1)) * w, y = v => h / 2 - (v / mx) * (h / 2 - 3);
  const d = vals.map((v, j) => `${j ? "L" : "M"}${x(j).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  return `<svg viewBox="0 0 ${w} ${h}" class="spk"><line x1="0" x2="${w}" y1="${h / 2}" y2="${h / 2}" stroke="rgba(255,255,255,.12)" stroke-dasharray="3 3"/><path d="${d} L${w} ${h / 2} L0 ${h / 2}Z" fill="${col1}" opacity=".14"/><path d="${d}" fill="none" stroke="${col1}" stroke-width="2" stroke-linejoin="round"/><circle cx="${x(vals.length - 1)}" cy="${y(vals[vals.length - 1])}" r="3.5" fill="${col1}"/></svg>`; }
function coachHtml(L, s) {
  const m = L.m, ids = [s.a, s.b], done = L.rd && !L.end ? m.rounds.slice(0, -1) : m.rounds;
  const diff = [0, ...done.map(r => r.score[0] - r.score[1])], last5 = done.slice(-5), d5 = last5.filter(r => r.winner === 0).length - last5.filter(r => r.winner === 1).length;
  const lead = diff[diff.length - 1], lc = lead >= 0 ? col(s.a) : col(s.b);
  const money = t => done.map(r => r.money[t]);
  const card = (k, n) => `<div class="cn ${n.lvl}"><b>${n.lvl === "bad" ? "●" : n.lvl === "warn" ? "●" : "●"} ${esc(n.t)}</b><p>${esc(n.d)}</p>${n.fix && canEditTeam(ids[k]) && mgr(ids[k]).tac[n.fix[0]] !== n.fix[1] ? `<button class="cfix" onclick="coachFix(${ids[k]},'${n.fix[0]}','${esc(n.fix[1])}')">Trocar agora: ${esc(n.fix[2])}</button>` : ""}</div>`;
  const team = k => { const ns = coachNotes(L, k); return `<div class="ct" style="--c:${col(ids[k])}"><span class="ctn">${emblem(ids[k], 18)}${esc(mgr(ids[k]).name)}</span>${ns.length ? ns.map(n => card(k, n)).join("") : `<div class="cn"><p>Nada de especial por enquanto.</p></div>`}</div>`; };
  const log = done.slice(-6).reverse().map(r => { const w = ids[r.winner], kills = {}; r.feed.forEach(f => { if (f.k) kills[f.k] = (kills[f.k] || 0) + 1; }); const top = Object.entries(kills).sort((a, b) => b[1] - a[1])[0];
    return `<li style="--c:${col(w)}"><i>R${r.n}</i><span><b>${esc(mgr(w).name)}</b> · ${REASON[r.reason]}${top && top[1] >= 2 ? ` · ${esc(top[0])} ${top[1]} kills` : ""}${r.clutched ? " · clutch!" : ""}</span></li>`; }).join("");
  return `<div class="chd"><span class="ctag">✦ Técnico</span><button class="l3ic cclose" onclick="document.body.dataset.coach=''" aria-label="Fechar">×</button></div>
    <div class="cgrid"><div class="cm"><small>Momento</small><b style="color:${lc}">${lead > 0 ? esc(mgr(s.a).name) + " +" + lead : lead < 0 ? esc(mgr(s.b).name) + " +" + (-lead) : "Empatado"}</b><span class="pill ${d5 > 0 ? "g" : d5 < 0 ? "b" : ""}">${d5 > 0 ? "+" : ""}${d5} nos últimos 5</span>${spark(diff, 240, 56, lc)}</div>
    <div class="cm"><small>Economia</small><div class="ecor"><span style="color:${col(s.a)}">${money(0).length ? money(0)[money(0).length - 1] : 800}</span><span style="color:${col(s.b)}">${money(1).length ? money(1)[money(1).length - 1] : 800}</span></div>${spark(done.map(r => (r.money[0] - r.money[1]) / 1000), 240, 40, "#cfd6e3")}</div></div>
    ${team(0)}${team(1)}<p class="clh">O que aconteceu</p><ul class="clog">${log || "<li><span>Os rounds aparecem aqui.</span></li>"}</ul>`;
}
function updCard4(L, s) {
  const mc = document.getElementById("momcard"), cc = document.getElementById("coachcard"); if (!mc || !cc) return;
  const m = L.m, done = L.rd && !L.end ? m.rounds.slice(0, -1) : m.rounds, diff = [0, ...done.map(r => r.score[0] - r.score[1])], lead = diff[diff.length - 1], l5 = done.slice(-5);
  const lw = lead >= 0 ? 0 : 1, wins5 = l5.filter(r => r.winner === lw).length, lc = col([s.a, s.b][lw]);
  const mk = done.length + "|" + lead; if (mc.dataset.k !== mk) { mc.dataset.k = mk; mc.innerHTML = `<small>Momento</small><div class="v">${lead === 0 ? "Empate" : (lead > 0 ? "+" : "+") + Math.abs(lead)}</div><span class="pill ${wins5 >= 3 ? "g" : ""}">${lead === 0 ? "jogo parelho" : `${esc(mgr([s.a, s.b][lw]).name)} · ${wins5} dos últimos ${l5.length}`}</span>${spark(diff.map(v => lw ? -v : v), 140, 50, lc)}`; }
  const me0 = [s.a, s.b].find(i => canEditTeam(i)), k = me0 != null ? (s.a === me0 ? 0 : 1) : 0, ns = coachNotes(L, k), i = [s.a, s.b][k];
  const ck = JSON.stringify(ns) + JSON.stringify(mgr(i).tac) + L.m.money[k]; if (cc.dataset.k === ck) return; cc.dataset.k = ck;
  const T = { bad: "bad", warn: "warn", good: "ok" };
  const fix = n => n.fix && canEditTeam(i) && mgr(i).tac[n.fix[0]] !== n.fix[1] ? `<button class="btn sm pri cfix" onclick="coachFix(${i},'${n.fix[0]}','${esc(n.fix[1])}')">Trocar: ${esc(n.fix[2])}</button>` : "";
  const calm = () => { const pl = L.m.T[k].ps.map(x => x.name), st = L.m.st || {}, best = pl.slice().sort((a, b) => ((st[b] || {}).rk || []).reduce((x, y) => x + y, 0) - ((st[a] || {}).rk || []).reduce((x, y) => x + y, 0))[0], cash = L.m.money[k];
    return `<li class="tip ok"><b>Sem alertas</b><span>${cash >= 4000 ? "Dinheiro dá pra comprar tudo no próximo round." : "Caixa curto: economizar agora garante a compra cheia depois."} Destaque até aqui: ${esc(best)}.</span></li>`; };
  cc.innerHTML = `<header><span class="au-coach-k">Técnico</span><button class="lv-more" onclick="document.body.dataset.coach='1'">Histórico</button></header><ul class="tips">${ns.length ? ns.map(n => `<li class="tip ${T[n.lvl] || "info"}"><b>${esc(n.t)}</b><span>${esc(n.d)}</span>${fix(n)}</li>`).join("") : calm()}</ul>`;
}
function updPZ() { const z = document.getElementById("playzone"); if (!z || !S.live) return; const i = z.dataset.i === "" ? null : +z.dataset.i, s = curS(), t = i != null && mgr(i) ? JSON.stringify(mgr(i).tac) : "";
  const kz = [t, nextSides(S.live.m).join(), S.live.paused, S.live.speed, S.live.m.rounds.length].join("|"); if (z.dataset.k === kz) return; z.dataset.k = kz; z.innerHTML = playzoneHtml(i); const st = document.getElementById("spdtop"); if (st) st.innerHTML = speedCtl(S.live).replace('<small>Partida</small>', ""); }
function updCoach() {
  const L = S.live, el = document.getElementById("coach"); if (!L || !el) return; const s = curS();
  const k = [L.m.rounds.length, L.end, JSON.stringify(mgr(s.a).tac), JSON.stringify(mgr(s.b).tac), JSON.stringify(L.m.st || {})].join("|");
  if (el.dataset.k === k) return; el.dataset.k = k; el.innerHTML = coachHtml(L, s);
  const bad = [0, 1].some(t => coachNotes(L, t).some(n => n.lvl === "bad")), b = document.querySelector(".coachbtn"); if (b) b.classList.toggle("alert", bad);
}
// tempo técnico: alerta vermelho num time humano pausa pros dois escolherem (uma vez por time por metade)
function winOdds(L) { const s = curS(), sd = nextSides(L.m), ti = sd[0] === "T" ? 0 : 1, ci = 1 - ti, tT = mgr([s.a, s.b][ti]).tac.T, tC = mgr([s.a, s.b][ci]).tac.CT, mon = (L.m.money[ti] - L.m.money[ci]) / 4000;
  return Math.round(100 / (1 + Math.exp(-(MATCHUP[tT][tC] / 5 * 0.45 + mon * 0.5 - 0.1)))); }
function maybeTimeout(L) {
  const s = curS(), ids = [s.a, s.b], half = L.m.n < 12 ? 0 : L.m.n < 24 ? 1 : 2 + Math.floor((L.m.n - 24) / 3); L.ttUsed = L.ttUsed || {};
  for (const k of [0, 1]) { if (mgr(ids[k]).cpu || L.ttUsed[k] === half) continue; const bad = coachNotes(L, k).find(n => n.lvl === "bad");
    if (bad) { L.ttUsed[k] = half; L.tt = { team: k, deadline: Date.now() + TT_SEC * 1000, ready: {}, odds0: winOdds(L), why: bad.t }; sfx("clutch"); return true; } }
  return false;
}
function ttReady(k) { const L = S.live; if (!L || !L.tt) return; L.tt.ready[k] = true; if ([0, 1].every(t => mgr([curS().a, curS().b][t]).cpu || L.tt.ready[t])) L.tt = null; updTT(); save(); }
function updTT() {
  const el = document.getElementById("ttbox"); if (!el) return; if (el.parentNode !== document.body) { document.querySelectorAll("body > #ttbox").forEach(x => x !== el && x.remove()); document.body.appendChild(el); } const L = S.live, T = L && L.tt; el.className = T ? "ttbox on" : "ttbox"; if (!T) { el.innerHTML = ""; return; }
  const s = curS(), ids = [s.a, s.b], left = Math.max(0, (T.deadline - Date.now()) / 1000), od = winOdds(L), my = [0, 1].filter(t => canEditTeam(ids[t]));
  const head = `<div class="row between"><span class="kicker">Tempo técnico • ${esc(mgr(ids[T.team]).name)}</span><b class="cltime num ${left <= 4 ? "hot" : ""}">${left.toFixed(1)}s</b></div><h3>${esc(T.why)}</h3>
    <div class="ttodds"><span>Chance dos TR no próximo round</span><b>${T.odds0}% <i>→</i> <em class="${od > T.odds0 ? "g" : od < T.odds0 ? "b" : ""}">${od}%</em></b></div>`;
  const k0 = my.map(t => t + ":" + T.ready[t]).join(",") + "|" + T.team;
  if (el.dataset.k === k0 && el.querySelector(".tthead")) { el.querySelector(".tthead").innerHTML = head; const bar = el.querySelector(".clbar b"); if (bar) bar.style.width = (left / TT_SEC * 100) + "%"; return; }
  el.dataset.k = k0;
  el.innerHTML = `<div class="clbox tt"><div class="tthead">${head}</div>${my.map(t => `<div class="ttteam" style="--c:${col(ids[t])}">${my.length > 1 ? `<b>${esc(mgr(ids[t]).name)}</b>` : ""}${tacPanelTT(ids[t])}<button class="btn pri sm" ${T.ready[t] ? "disabled" : ""} onclick="ttReady(${t})">${T.ready[t] ? "Pronto ✓" : "Pronto"}</button></div>`).join("") || `<p class="mut">Os técnicos estão escolhendo. A escolha de cada um fica escondida.</p>`}<i class="clbar"><b style="width:${left / TT_SEC * 100}%"></b></i></div>`;
}
function tacPanelTT(i) { const sd = nextSides(S.live.m)[curS().a === i ? 0 : 1]; return `<div class="tacgrid"><label>${sd === "T" ? "Lado TR" : "Lado CT"}</label>${sd === "T" ? segTac(i, "T", T_OPTS, T_DESC) : segTac(i, "CT", CT_OPTS, CT_DESC)}<label>Economia</label>${segTac(i, "eco", ECO_OPTS, ECO_DESC)}</div>`; }
// ficha do jogador
function openPCard(n) { window.PCARD = n; window.PCARD_SC = window.PCARD_SC || "mapa"; drawPCard(); }
function drawPCard() {
  const n = window.PCARD; let el = document.getElementById("pcard"); if (!n) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement("div"); el.id = "pcard"; el.onpointerdown = e => el._dn = e.target; el.onclick = e => { if (e.target === el && el._dn === el) { window.PCARD = null; drawPCard(); } }; document.body.appendChild(el); }
  const p = PBY[n] || {}, L = S.live, s = curS(), z = (L && L.m.st && L.m.st[n]) || { bpm: 88, en: 1, rk: [] }, sc = window.PCARD_SC;
  let rows = []; if (sc === "mapa" && L) rows = [{ rounds: L.m.rounds, names: [L.m.T[0].ps.map(x => x.name), L.m.T[1].ps.map(x => x.name)] }]; else { s.maps.filter(M => M.res).forEach(M => rows.push({ rounds: M.res.rounds, names: M.res.names })); if (L && !L.over) rows.push({ rounds: L.m.rounds, names: [L.m.T[0].ps.map(x => x.name), L.m.T[1].ps.map(x => x.name)] }); }
  const agg = { k: 0, d: 0, fk: 0, r: 0, n: 0 }; rows.forEach(R => { const x = mapStats(R.rounds, R.names)[n]; if (x) { agg.k += x.k; agg.d += x.d; agg.fk += x.fk; agg.r += x.rating; agg.n++; } });
  const form = (z.rk || []).reduce((a, b) => a + b, 0), tile = (ic, l, v, pct, c) => `<div class="pt"><i>${ic}</i><small>${l}</small><span class="pbar"><b style="width:${Math.max(4, Math.min(100, pct))}%;background:${c}"></b></span><em>${v}</em></div>`;
  const line = (l, v, pct) => `<div class="pl2"><span>${l}</span><em>${v}</em><span class="pbar"><b style="width:${Math.max(3, Math.min(100, pct))}%"></b></span></div>`;
  el.innerHTML = `<div class="pcbox"><button class="l3ic pcx" onclick="window.PCARD=null;drawPCard()" aria-label="Fechar">×</button><div class="pch">${avatar(n, 72)}<div><h2>${esc(n)}</h2><span class="tag r-${p.role}">${ROLE_PT[p.role] || ""}</span> <span class="mut">nota ${p.ovr || "–"}</span></div></div>
    <div class="pts">${tile("🎯", "Mira", p.aim || "–", ((p.aim || 70) - 60) * 2.6, "#fff")}${tile("❤", "Nervos", z.bpm + " bpm", (z.bpm - 60) / 1.1, z.bpm >= 130 ? "#ff5d5d" : z.bpm >= 112 ? "#ffc04d" : "#3ddc97")}${tile("🔋", "Energia", Math.round(z.en * 100) + "%", z.en * 100, z.en < 0.6 ? "#ffc04d" : "#3ddc97")}${tile("🔥", "Forma", form + " kills", form * 20, form >= 4 ? "#ff9a3c" : "#cfd6e3")}</div>
    <div class="seg pcseg"><button class="${sc === "mapa" ? "on" : ""}" onclick="window.PCARD_SC='mapa';drawPCard()">Este mapa</button><button class="${sc === "serie" ? "on" : ""}" onclick="window.PCARD_SC='serie';drawPCard()">Série inteira</button></div>
    <div class="pls">${line("Kills", agg.k, agg.k * 4)}${line("Mortes", agg.d, agg.d * 4)}${line("Primeira kill", agg.fk, agg.fk * 12)}${line("Rating", agg.n ? (agg.r / agg.n).toFixed(2) : "–", agg.n ? agg.r / agg.n * 60 : 0)}${line("Clutch", p.clutch || "–", ((p.clutch || 70) - 60) * 2.6)}</div></div>`;
}
// ---------- CLUTCH (round decisivo) ----------
const CL_T = { rush: ["Rush no bomb", "entra rápido com tudo"], lento: ["Default lento", "abre o mapa e escolhe tarde"], fake: ["Fake e rotação", "faz barulho num bomb, bate no outro"] };
const CL_CT = { stack: ["Empilhar um bomb", "aposta num bomb com 3"], retake: ["Jogar pro retake", "cede o bomb e volta junto"], info: ["Info agressiva", "sai cedo atrás de pick"] };
const CL_M = { rush: { stack: -9, retake: 0, info: 9 }, lento: { stack: 9, retake: -9, info: 0 }, fake: { stack: 0, retake: 9, info: -9 } };
function nextSides(m) { const n = m.n + 1; let sd = m.side.slice(); if (n === 13 || (n >= 25 && (n - 25) % 6 === 3)) sd = [sd[1], sd[0]]; return sd; }
function isDecisive(m) { const [a, b] = m.score, t = m.target; return Math.max(a, b) === t - 1 || m.n >= 24 || (Math.min(a, b) >= 10 && Math.abs(a - b) <= 1); }
// quem joga o round decisivo: cada jogada puxa um atributo diferente
const CL_STAT = { rush: ["aim", "entrada"], lento: ["sense", "leitura"], fake: ["util", "utilitária"], stack: ["aim", "mira"], retake: ["util", "utilitária"], info: ["sense", "leitura"] };
const roleScore = (n, side) => { const p = PBY[n] || {}; return side === "T" ? (p.clutch || 80) * 0.7 + (p.sense || 80) * 0.3 + (p.role === "Lurker" ? 8 : 0) : (p.clutch || 80) * 0.4 + (p.aim || 80) * 0.6 + (p.role === "AWP" ? 4 : 0); };
const bestRole = (names, side) => names.slice().sort((a, b) => roleScore(b, side) - roleScore(a, side))[0];
const clScore = (n, k) => { const p = PBY[n] || {}; return (p.clutch || 80) * 0.5 + (p[CL_STAT[k][0]] || 80) * 0.5 + (p.role === "AWP" && (k === "info" || k === "stack") ? 3 : 0) + (p.role === "Entry" && k === "rush" ? 3 : 0); };
function clLineup(L, t) { return L.m.T[t].ps.map(p => p.name); }
function clBest(L, t, k) { return bestRole(clLineup(L, t), (L.clutch ? L.clutch.sides : nextSides(L.m))[t]); }
function maybeClutch(L) {
  const s = curS(), ids = [s.a, s.b], hum = [0, 1].filter(t => !mgr(ids[t]).cpu);
  if (!hum.length || !isDecisive(L.m) || Math.random() > 0.7) return false;
  const sides = nextSides(L.m), picks = {};
  [0, 1].forEach(t => { if (mgr(ids[t]).cpu) { const k = pick(Object.keys(sides[t] === "T" ? CL_T : CL_CT), Math.random); picks[t] = { k, n: clBest(L, t, k) }; } });
  L.clutch = { sides, picks, queue: hum, deadline: Date.now() + 12000, reveal: 0 };
  sfx("clutch"); return true;
}
// v = "jogada" ou "jogada|jogador"
function clutchPick(v) {
  const C = S.live && S.live.clutch; if (!C || C.reveal) return;
  const t = C.queue[0], [k, n0] = String(v).split("|"), opts = C.sides[t] === "T" ? CL_T : CL_CT; if (!opts[k]) return;
  const n = clLineup(S.live, t).includes(n0) ? n0 : clBest(S.live, t, k);
  C.picks[t] = { k, n }; C.queue.shift(); window.CL_SEL = null;
  if (C.queue.length) { C.deadline = Date.now() + 12000; C.handoff = true; } else resolveClutch();
  updClutch();
}
function resolveClutch() {
  const C = S.live.clutch, ti = C.sides[0] === "T" ? 0 : 1, ci = 1 - ti;
  C.queue.forEach(t => { const k = pick(Object.keys(C.sides[t] === "T" ? CL_T : CL_CT), Math.random); C.picks[t] = { k, n: clBest(S.live, t, k) }; }); C.queue = [];
  const T = C.picks[ti], CT = C.picks[ci], read = CL_M[T.k][CT.k], duel = clamp((roleScore(T.n, "T") - roleScore(CT.n, "CT")) / 4, -4, 4);
  C.read = read; C.duel = +duel.toFixed(1); C.bonus = clamp(read + duel, -14, 14); C.reveal = Date.now() + 3400;
  sfx(C.bonus ? "mybid" : "bid");
}
function clutchSel(n) { window.CL_SEL = n; updClutch(); }
function updClutch() {
  const el = document.getElementById("clutch"); if (!el) return;
  const L = S.live, C = L && L.clutch; if (!C) { el.innerHTML = ""; el.className = ""; el.dataset.k = ""; return; }
  if (C.reveal || C.handoff) el.dataset.k = "";
  const s = curS(), ids = [s.a, s.b];
  el.className = "clutch on";
  if (C.reveal) {
    const ti = C.sides[0] === "T" ? 0 : 1, ci = 1 - ti, b = C.bonus, T = C.picks[ti], CT = C.picks[ci];
    const msg = C.read > 0 ? `${esc(mgr(ids[ti]).name)} leu o CT.` : C.read < 0 ? `${esc(mgr(ids[ci]).name)} leu a jogada.` : "Ninguém leu ninguém.";
    const duel = ` ${esc(T.n)} fica de lurker, ${esc(CT.n)} segura o bomb.`;
    const card = (t, side, pk, opts) => `<div class="clp" style="--c:${col(ids[t])}">${avatar(pk.n, 54)}<small>${side} • ${esc(mgr(ids[t]).name)}</small><b>${esc(pk.n)}</b><em>${opts[pk.k][0]}</em></div>`;
    el.innerHTML = `<div class="clbox rev"><span class="kicker">Round decisivo</span><div class="clvs">${card(ti, "TR", T, CL_T)}<i>×</i>${card(ci, "CT", CT, CL_CT)}</div><p class="clmsg ${b > 0 ? "t" : b < 0 ? "ct" : ""}">${msg}${duel} ${b > 2 ? "Vantagem TR!" : b < -2 ? "Vantagem CT!" : "Round no braço."}</p></div>`;
    return;
  }
  const t = C.queue[0], side = C.sides[t], opts = side === "T" ? CL_T : CL_CT, left = Math.max(0, (C.deadline - Date.now()) / 1000);
  if (C.handoff) { el.innerHTML = `<div class="clbox"><span class="kicker">Round decisivo</span><h3>Passe pra ${tname(ids[t])}</h3><p class="mut">O outro técnico já escolheu. Não olhe!</p><button class="btn pri" onclick="S.live.clutch.handoff=false;S.live.clutch.deadline=Date.now()+12000;updClutch()">Sou eu, mostrar</button></div>`; return; }
  const ln = clLineup(L, t), sel = ln.includes(window.CL_SEL) ? window.CL_SEL : null, ck = [L.si, L.mi, L.m.n, t, side, sel].join("|");
  if (el.dataset.k === ck && el.querySelector(".clwho")) { const tm = el.querySelector(".cltime"), bar = el.querySelector(".clbar b"); if (tm) { tm.textContent = left.toFixed(1) + "s"; tm.classList.toggle("hot", left <= 3); } if (bar) bar.style.width = (left / 12 * 100) + "%"; return; }
  el.dataset.k = ck;
  el.innerHTML = `<div class="clbox"><div class="row between"><span class="kicker">Plano do round decisivo • ${tname(ids[t])} de ${side === "T" ? "TR" : "CT"}</span><b class="cltime num ${left <= 3 ? "hot" : ""}">${left.toFixed(1)}s</b></div>
    <p class="clstep">1. ${side === "T" ? "Quem fica de lurker? <small>fica pra trás e guarda a vida pro clutch</small>" : "Quem segura o bomb sozinho? <small>a âncora não sai do bomb</small>"}</p>
    <div class="clwho">${ln.map(n => `<button class="${n === sel ? "on" : ""}" onclick="clutchSel('${esc(n)}')">${avatar(n, 40)}<b>${esc(n)}</b></button>`).join("")}</div>
    <p class="clstep">2. ${side === "T" ? "Qual a jogada?" : "Como vocês defendem?"}</p>
    <div class="clopts">${Object.entries(opts).map(([k, [l, d]]) => { const who = sel || clBest(L, t, k); return `<button class="clopt" onclick="clutchPick('${k}|${esc(who)}')"><b>${l}</b><small>${d} • puxa ${CL_STAT[k][1]}</small><small class="clby">${side === "T" ? "lurker" : "âncora"}: ${esc(who)}${sel ? "" : " (sugerido)"}</small></button>`; }).join("")}</div>
    <p class="mut small">Sem escolha em 12s, o bot escolhe por você.</p>
    <i class="clbar"><b style="width:${left / 12 * 100}%"></b></i></div>`;
}
// cinemática do round decisivo: radar escurece, C4 contando, câmera lenta e o resultado
function clutchFx() {
  const L = S.live, box = document.querySelector(".radarbox"); if (!box) return;
  let el = document.getElementById("c4fx"); if (!el) { el = document.createElement("div"); el.id = "c4fx"; box.appendChild(el); }
  const on = L && !L.over && L.cl && ((L.rd && L.rd.n === L.cl.n) || (L.cl.hold && L.m.rounds.length && L.m.rounds[L.m.rounds.length - 1].n === L.cl.n));
  box.classList.toggle("clutchmode", !!on);
  if (!on) { el.innerHTML = ""; return; }
  const rd = L.rd || L.m.rounds[L.m.rounds.length - 1], ids = (() => { const s = curS(); return [s.a, s.b]; })();
  const n = rd.feed.length, shown = L.rd ? rd.feed.slice(0, L.ev + 1) : rd.feed, planted = shown.some(f => f.ev === "plant");
  const fin = !L.rd || L.end;
  let txt = "", cls = "";
  if (fin) {
    const ti = rd.side[0] === "T" ? 0 : 1, w = rd.winner;
    txt = rd.clutched && rd.roles && rd.roles.lurk ? `CLUTCH DO ${rd.roles.lurk.toUpperCase()}!` : rd.reason === "bomba" ? "BOMBA EXPLODIU" : rd.reason === "defuse" ? "DEFUSE!" : w === ti ? "OS TR LEVARAM!" : "SEGUROU!";
    cls = w === ti ? "t" : "ct";
  }
  const prog = fin ? 1 : n ? (L.ev + 1) / n : 0;
  el.dataset.prog = prog; el.dataset.planted = planted ? 1 : 0; el.dataset.fin = fin ? 1 : 0;
  if (!el.querySelector(".c4clk")) el.innerHTML = `<div class="c4clk"><span class="c4lbl">ROUND DECISIVO</span><b class="c4t num">40.0</b><i class="c4led"></i></div><div class="c4res"></div>`;
  const res = el.querySelector(".c4res");
  if (fin && !res.dataset.done) { res.dataset.done = 1; res.className = "c4res show " + cls; res.innerHTML = `<b>${txt}</b><small style="color:${col(ids[rd.winner])}">${esc(mgr(ids[rd.winner]).name)}</small>`; el.classList.add("zero"); sfx(cls === "t" ? "win" : "mybid"); }
  if (!fin) { res.dataset.done = ""; res.className = "c4res"; res.innerHTML = ""; el.classList.remove("zero"); }
  if (!el._raf) { const tick = () => { el._raf = 0; if (!el.isConnected) return; const p = +el.dataset.prog || 0, f = el.dataset.fin === "1";
      const sec = f ? 0 : Math.max(0.1, 40 * (1 - p) - ((performance.now() / 1000) % 0.72) * 2.2);
      const t = el.querySelector(".c4t"); if (t) { t.textContent = sec.toFixed(1); t.classList.toggle("red", f || sec < 10 || el.dataset.planted === "1"); }
      el._raf = requestAnimationFrame(tick); }; el._raf = requestAnimationFrame(tick); }
}
// ---------- CARTAS: uma decisão secreta por round ----------
// Antes de cada round, cada técnico escolhe uma carta pro seu lado, sem ver a do outro.
// TR escolhe onde e como entra; CT escolhe onde reforça. Ler o adversário vale muito
// (o TR que entra no bomb vazio ganha força; o que entra no stack perde).
const CARD_SEC = 6;
const CARD_T = { rushA: { l: "Rush A", d: "rápido e direto no A", s: "rush", site: "A" }, rushB: { l: "Rush B", d: "rápido e direto no B", s: "rush", site: "B" },
  execA: { l: "Exec A", d: "granadas e entrada no A", s: "exec", site: "A" }, execB: { l: "Exec B", d: "granadas e entrada no B", s: "exec", site: "B" },
  mid: { l: "Default", d: "espalha, lê e decide no fim", s: "default", site: null } };
const CARD_CT = { stackA: { l: "Stack A", d: "3 no A, aposta que vem lá", s: "padrao", stack: "A" }, stackB: { l: "Stack B", d: "3 no B, aposta que vem lá", s: "padrao", stack: "B" },
  agro: { l: "Agressivo", d: "busca informação cedo", s: "agressivo", stack: null }, retake: { l: "Retake", d: "cede o bomb e volta junto", s: "retake", stack: null } };
const cardsOn = () => S.cfg.cards !== false;
const cardSet = side => side === "T" ? CARD_T : CARD_CT;
function cardBot(L, t) {
  const side = L.card.sides[t], last = L.m.rounds.slice(-3);
  if (side === "T") {
    // TR: evita o site que o CT andou empilhando
    const st = last.map(r => r.cards && r.cards.ctStack).filter(Boolean), hot = st.length ? st[st.length - 1] : null;
    const site = hot ? (hot === "A" ? "B" : "A") : (Math.random() < 0.5 ? "A" : "B");
    return Math.random() < 0.2 ? "mid" : (Math.random() < 0.5 ? "rush" : "exec") + site;
  }
  // CT: empilha onde o TR mais entrou
  const sites = last.map(r => r.site), a = sites.filter(x => x === "A").length, b = sites.length - a;
  if (sites.length && Math.random() < 0.55) return a >= b ? "stackA" : "stackB";
  return pick(Object.keys(CARD_CT), Math.random);
}
function cardPick(t, key) {
  const L = S.live, C = L && L.card; if (!C || !cardSet(C.sides[t])[key]) return;
  C.picks[t] = key; sfx("mybid"); updCards(); save();
}
// junta as duas cartas num round: estilos, site e o bônus da leitura
function cardExtra(L) {
  const C = L.card, ti = C.sides[0] === "T" ? 0 : 1, ci = 1 - ti;
  [0, 1].forEach(t => { if (!C.picks[t]) C.picks[t] = cardBot(L, t); });
  const tc = CARD_T[C.picks[ti]], cc = CARD_CT[C.picks[ci]];
  const site = tc.site || (cc.stack ? (cc.stack === "A" ? "B" : "A") : (Math.random() < 0.5 ? "A" : "B"));
  const read = cc.stack ? (tc.site ? (cc.stack === tc.site ? -8 : 6) : -2) : 0;
  return { x: { sT: tc.s, sC: cc.s, site, tBonus: read }, info: { t: C.picks[ti], ct: C.picks[ci], ctStack: cc.stack, read } };
}
function updCards() {
  const el = document.getElementById("cards"); if (!el) return;
  const L = S.live, C = L && !L.over && L.card, s = curS(), ids = [s.a, s.b];
  if (!C) {
    const rd = L && L.rd, cd = rd && rd.cards;
    const k = cd ? "rev" + rd.n : "";
    if (el.dataset.k === k) return; el.dataset.k = k;
    if (!cd) { el.className = ""; el.innerHTML = ""; return; }
    const ti = rd.side[0] === "T" ? 0 : 1, msg = cd.read > 0 ? `${esc(mgr(ids[ti]).name)} leu o CT` : cd.read < 0 ? `${esc(mgr(ids[1 - ti]).name)} leu o TR` : "ninguém leu ninguém";
    el.className = "cards rev " + (cd.read > 0 ? "t" : cd.read < 0 ? "ct" : "");
    el.innerHTML = `<span><small>TR</small>${CARD_T[cd.t].l}</span><i>×</i><span><small>CT</small>${CARD_CT[cd.ct].l}</span><b>${msg}</b>`;
    return;
  }
  const mineT = [0, 1].find(t => canEditTeam(ids[t])), left = Math.max(0, (C.deadline - Date.now()) / 1000);
  const k = ["pick", L.m.n, mineT, C.picks[mineT] || "", Math.ceil(left)].join("|");
  if (el.dataset.k === k) return; el.dataset.k = k;
  el.className = "cards on";
  const head = `<div class="cd-h"><span class="kicker">Round ${L.m.n + 1} · sua carta</span><b class="num ${left <= 2 ? "hot" : ""}">${Math.ceil(left)}s</b></div>`;
  if (mineT == null) { el.innerHTML = `${head}<p class="mut">Os técnicos estão escolhendo as cartas. Ninguém vê a do outro.</p>`; return; }
  const side = C.sides[mineT], set = cardSet(side), mine = C.picks[mineT];
  el.innerHTML = `${head}<p class="cd-side">Você joga de <b>${side === "T" ? "TR" : "CT"}</b>${mine ? " · escolhida, dá pra trocar" : ""}</p>
    <div class="cd-grid">${Object.entries(set).map(([key, c]) => `<button class="cd ${mine === key ? "on" : ""}" onclick="cardPick(${mineT},'${key}')"><b>${c.l}</b><small>${c.d}</small></button>`).join("")}</div>`;
}
function liveTick() {
  const L = S.live; if (!L || L.paused || S.view !== "series") return;
  if (L.clutch) {
    const C = L.clutch;
    if (C.reveal) { if (Date.now() > C.reveal) { const ti = C.sides[0] === "T" ? 0 : 1; L.extra = { tBonus: C.bonus, tStar: C.picks[ti].n, ctStar: C.picks[1 - ti].n }; L.cl = { n: L.m.n + 1, hold: 0 }; L.clutch = null; updClutch(); } else return; }
    else { if (!C.handoff && Date.now() > C.deadline) resolveClutch(); updClutch(); return; }
  }
  if (L.tt) { if (Date.now() > L.tt.deadline) { L.tt = null; save(); } updTT(); if (L.tt) return; }
  if (L.cl && L.rd && L.rd.n === L.cl.n && !L.end && (L._sk = !L._sk)) { clutchFx(); return; }
  if (L.cl && L.rd && L.rd.n === L.cl.n && L.end && L.cl.hold < 4) { L.cl.hold++; updLive(); return; }
  if (L.cl && !L.rd && L.cl.n < L.m.n) L.cl = null;
  if (!L.rd) {
    if (L.m.done) return finishLive();
    let cardInfo = null;
    if (cardsOn()) {
      const ids0 = [curS().a, curS().b];
      if (!L.card) { L.card = { sides: nextSides(L.m), picks: {}, deadline: Date.now() + CARD_SEC * 1000 }; [0, 1].forEach(t => { if (mgr(ids0[t]).cpu) L.card.picks[t] = cardBot(L, t); }); if ([0, 1].some(t => !mgr(ids0[t]).cpu)) { updCards(); save(); return; } }
      const hum = [0, 1].filter(t => !mgr(ids0[t]).cpu);
      if (!hum.every(t => L.card.picks[t]) && Date.now() < L.card.deadline) { updCards(); return; }
      const ce = cardExtra(L); L.extra = Object.assign({}, L.extra || {}, ce.x); cardInfo = ce.info; L.card = null;
    } else {
    if (!L.extra && maybeClutch(L)) { updClutch(); return; }
    if (!L.extra && maybeTimeout(L)) { updTT(); save(); return; }
    }
    const s = curS(); [s.a, s.b].forEach((i, k) => { const t = mgr(i).tac; if (mgr(i).cpu) { t.post = autoPost(L.m, k); } }); L.rd = playNext(L.m, [mgr(s.a).tac, mgr(s.b).tac], Math.random, L.extra || {}); if (cardInfo) L.rd.cards = cardInfo; L.extra = null; L.ev = -1; L.end = false; initPositions(L); roundCard(L.rd); sfx("round");
  }
  else if (L.ev < L.rd.feed.length - 1) { L.ev++; applyEvent(L); if (L.rd.feed[L.ev].k) sfx("kill"); }
  else if (!L.end) { L.end = true; }
  else { L.rd = null; if (L.cl) L.cl = null; save(); if (L.m.done) return finishLive(); return liveTick(); }
  updLive();
}
function roundCard(rd) {
  const el = document.getElementById("rcard"); if (!el) return;
  const sub = rd.n === 1 ? "Pistol round" : rd.n === 13 ? "Troca de lado • pistol" : rd.n > 24 ? "Overtime" : rd.buys.some(b => b.type === "eco") ? "Rodada de eco" : "Round";
  el.innerHTML = `<small>${sub}</small>${rd.n}`; el.classList.remove("go"); void el.offsetWidth; el.classList.add("go");
}
function skipLive() { const L = S.live, s = curS(); L.card = null; L.clutch = null; L.extra = null; L.cl = null; L.tt = null; while (!L.m.done) { [s.a, s.b].forEach((i, k) => { if (mgr(i).cpu) mgr(i).tac.post = autoPost(L.m, k); }); playNext(L.m, [mgr(s.a).tac, mgr(s.b).tac]); } L.rd = null; finishLive(); }
function finishLive() { sfx("win"); stopLive(); const L = S.live, s = S.tour.series[L.si], M = s.maps[L.mi]; if (!M.res) recordMap(s, M, L.m); L.over = true; save(); render();
  const w = L.m.winner ? s.b : s.a, lo = w === s.a ? s.b : s.a, me = [s.a, s.b].filter(i => !mgr(i).cpu).find(i => canEditTeam(i)), win = me == null || me === w;
  const sw = [0, 0]; s.maps.forEach(X => { if (X.res) sw[X.res.winner]++; });
  const sc = `${Math.max(...L.m.score)}–${Math.min(...L.m.score)}`, ttl = me == null ? esc(mgr(w).name) : win ? "Vitória" : "Derrota";
  const ico = win ? `<svg class="rmtro" viewBox="0 0 120 130" aria-hidden="true"><path d="M30 10h60v30a30 30 0 01-60 0z" fill="#bef264"/><path d="M30 18H14v8a16 16 0 0016 16M90 18h16v8a16 16 0 01-16 16" stroke="#bef264" stroke-width="6" fill="none"/><path d="M52 70h16v22H52z" fill="#84a83a"/><path d="M36 92h48v12H36z" fill="#bef264"/><path d="M28 104h64v12H28z" fill="#4d6b1c"/></svg>` : `<svg class="rmshd" viewBox="0 0 120 140" aria-hidden="true"><path d="M60 6l46 16v40c0 34-22 58-46 70-24-12-46-36-46-70V22z" fill="#121215" stroke="#fb7185" stroke-width="4"/><path d="M62 30l-12 30 16 8-10 34" stroke="#fb7185" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  cine(`<div class="rmres ${win ? "w" : "l"}"><i class="sp s1"></i><i class="sp s2"></i><i class="sp s3"></i>${ico}<h2>${ttl}</h2><p>${esc(mgr(w).name)} vence ${M.map} por ${sc} contra ${esc(mgr(lo).name)}</p><div class="rmst"><span><small>Placar</small><b>${sc}</b></span><span><small>Série · ${esc(s.stage)}</small><b>${sw[0]}–${sw[1]}</b></span><span><small>Status</small><b>${s.done ? (s.winner === me ? "Avançou" : me == null ? "Encerrada" : "Eliminado") : "Em jogo"}</b></span></div></div>`, 3200, `--c:${col(w)}`); }
function nextAfterLive() { S.live = null; save(); render(); }

function liveShell(s) {
  const L = S.live, hs = [s.a, s.b].filter(i => !mgr(i).cpu);
  if (L.over) {
    const m = L.m, w = m.winner ? s.b : s.a;
    return `<div class="champ">${emblem(w, 52)}<div><span class="kicker">${m.map}</span><h2>${esc(mgr(w).name)} venceu <span class="num">${Math.max(...m.score)}–${Math.min(...m.score)}</span></h2></div><button class="btn pri big" onclick="nextAfterLive()">${s.done ? "Ver resultado da série" : "Próximo mapa"}</button></div>
      <div class="rs-grid"><section class="rr2-coach rs-coach"><header><span class="au-coach-k">Técnico</span><span class="mut">resumo do ${m.map}</span></header><ul class="tips">${tipHtml(mapReview(m.rounds, s, [m.T[0].ps.map(p => p.name), m.T[1].ps.map(p => p.name)]))}</ul></section>
      <div class="panel rs-panel">${roundChips(m.rounds, s)}${scoreTable(m.rounds, s, [m.T[0].ps.map(p => p.name), m.T[1].ps.map(p => p.name)])}</div></div>`;
  }
  const mi = (S.live && S.live.mi) || 0, me0 = hs.find(i => canEditTeam(i)) ?? hs[0];
  const col4 = (k, i) => `<section class="c4col" style="--c:${col(i)}"><div class="c4h"><i></i><b>${esc(mgr(i).name)}</b><span class="c4alive" id="alive${k}"></span><em>K / D</em></div><div class="c4rows" id="hpl${k}"></div></section>`;
  const tm = (k, i) => `<div class="c4tm" style="--c:${col(i)}"><small><i></i>${esc(mgr(i).name)} · <span id="side${k}" class="side"></span></small><span class="c4num num" id="sc${k === "a" ? "A" : "B"}">0</span><b id="mon${k}"></b></div>`;
  return `<div class="lv4">
    <div class="c4top"><span class="crumb">Major<i>/</i>${esc(s.stage)}<i>/</i><b>Mapa ${mi + 1} · ${S.live ? S.live.m.map : ""}</b></span><span class="grow"></span><span class="c4live"><i></i><span id="lmeta"></span></span><div id="spdtop" class="c4spd"></div><button class="btn sm" onclick="document.body.dataset.coach=document.body.dataset.coach==='1'?'':'1'">✦ Técnico · histórico</button><button class="l3ic" onclick="go('tour')" aria-label="Voltar pro Major">←</button></div>
    <div class="c4hero"><div class="c4score">${tm("a", s.a)}<span class="c4dash">–</span>${tm("b", s.b)}<div class="c4odds"><span>Chance do próximo round</span><div class="obar"><b id="oddsbar"></b></div><span id="oddstxt"></span>${FMT_N[s.fmt] > 1 ? `<small>série ${s.wins[0]}–${s.wins[1]}</small>` : ""}</div></div>
</div>
    <div class="c4board"><div class="lv-left">${col4("a", s.a)}${col4("b", s.b)}<div class="c4card" id="momcard"></div></div><div class="c4map"><div class="radarbox"><svg id="radar" viewBox="0 0 100 100" role="img" aria-label="Radar da partida">${radarArt(S.live && S.live.m ? S.live.m.map : "Mirage")}<g id="bomb"></g><g id="dots"></g><g id="fx"></g></svg><div id="rcard" class="rcard"></div><div id="clutch"></div><div id="cards"></div><div id="banner" class="rbanner"></div><ul id="kfeed" class="kfeed" aria-live="polite"></ul></div><div class="c4rounds"><span id="rtitle" hidden></span><span id="rstyle" hidden></span><div id="rchips"></div></div></div>
      <div class="lv-right"><div class="c4card c4coach" id="coachcard"></div><div class="c4pz" id="playzone" data-i="${me0 ?? ""}"></div></div></div>
    ${hs.map(i => `<span class="tinfo" data-i="${i}" hidden></span>`).join("")}
    <aside class="l3coach" id="coach"></aside><div id="ttbox" class="ttbox"></div><div id="lboard" hidden></div>
    <div hidden><button id="pbtn"></button><div id="spd"></div></div></div>`;
}
// playzone: todos os comandos do seu time
function playzoneHtml(i) {
  const L = S.live, s = curS(); if (i == null || i === "" || !L) return `<div class="pzh"><b>Assistindo</b><small>você não tem time nesta partida</small></div>`;
  const k = s.a === i ? 0 : 1, t = mgr(i).tac, sd = nextSides(L.m)[k], names = L.m.T[k].ps.map(p => p.name), ed = canEditTeam(i);
  const notes = coachNotes(L, k), fix = notes.find(n => n.lvl === "bad" && n.fix), bad = notes.find(n => n.lvl === "bad");
  const dl = pzDeltas(i, k, sd), tagD = d => d == null ? "" : `<em class="dl ${d > 0 ? "g" : d < 0 ? "b" : ""}">${d > 0 ? "+" : d < 0 ? "−" : "±"}${Math.abs(d)}%</em>`;
  const seg = (key, opts) => `<div class="sg">${Object.entries(opts).map(([v, l]) => `<button class="${t[key] === v ? "on" : ""} ${fix && fix[0] === key && fix[1] === v ? "hint" : ""} ${bad && t[key] === v && (key === "T" || key === "CT") ? "bad" : ""}" ${ed ? `onclick="pzSet(${i},'${key}','${v}')"` : "disabled"}>${l}${t[key] === v ? "" : tagD((dl[key] || {})[v])}</button>`).join("")}</div>`;
  const roleKey = sd === "T" ? "lurk" : "anchor", cur = names.includes(t[roleKey]) ? t[roleKey] : bestRole(names, sd);
  const POST = { agr: "Agressivo", eq: "Equilibrado", def: "Defensivo", press: "Pressão" }, ECO = { forca: "Força", equil: "Normal", econ: "Economizar" };
  return `<div class="pzh" style="--c:${col(i)}"><i></i><b>Sua jogada</b><small>próximo round</small></div>
    <div class="grp"><small>Postura</small>${seg("post", POST)}</div>
    <div class="grp"><small>Jogada (${sd === "T" ? "TR" : "CT"})</small>${seg(sd === "T" ? "T" : "CT", sd === "T" ? { rush: "Rush", default: "Default", exec: "Exec" } : { agressivo: "Agressivo", padrao: "Padrão", retake: "Retake" })}</div>
    <div class="grp"><small>Economia</small>${seg("eco", ECO)}</div>
    <div class="grp"><small>${sd === "T" ? "Lurker" : "Âncora"}</small><div class="lk">${names.map(n => { const d = Math.round((roleScore(n, sd) - roleScore(cur, sd)) / 6); return `<button class="${n === cur ? "on" : ""}" title="${esc(n)}${n === cur ? "" : ` (${d > 0 ? "+" : ""}${d}% no clutch)`}" ${ed ? `onclick="pzSet(${i},'${roleKey}','${esc(n)}')"` : "disabled"}>${avatar(n, 30)}${n === cur ? "" : `<em class="dl ${d > 0 ? "g" : d < 0 ? "b" : ""}">${d > 0 ? "+" : d < 0 ? "−" : "±"}${Math.abs(d)}</em>`}</button>`; }).join("")}</div></div>
`;
}
// quanto cada opção muda a chance de ganhar o próximo round (estimativa, pela mesma conta do jogo)
function pzDeltas(i, k, sd) {
  const L = S.live, s = curS(), m = L.m, t = mgr(i).tac, opp = mgr([s.a, s.b][1 - k]).tac, ti = nextSides(m)[0] === "T" ? 0 : 1;
  const myT = sd === "T", oT = myT ? t.T : opp.T, oC = myT ? opp.CT : t.CT, money = (m.money[k] - m.money[1 - k]) / 4000;
  const p = (tt, cc) => { const x = 100 / (1 + Math.exp(-(MATCHUP[tt][cc] / 5 * 0.45 + (myT ? money : -money) * 0.5 - 0.1))); return myT ? x : 100 - x; };
  const base = p(oT, oC), out = { T: {}, CT: {}, eco: {}, post: {} };
  if (myT) Object.keys(T_OPTS).forEach(v => out.T[v] = Math.round(p(v, oC) - base)); else Object.keys(CT_OPTS).forEach(v => out.CT[v] = Math.round(p(oT, v) - base));
  const cash = m.money[k], late = m.n + 1 >= FATIGUE_ROUND, ecoV = { forca: cash < 3500 ? 3 : 1, equil: 0, econ: cash < 3500 ? -4 : -1 }, postV = { agr: m.n < 12 ? 2 : 1, eq: 0, def: m.n >= 12 ? 1 : -1, press: late ? -4 : 3 };
  const rel = (o, key) => { const b = o[t[key]] || 0; Object.keys(o).forEach(v => out[key][v] = o[v] - b); };
  rel(ecoV, "eco"); rel(postV, "post"); return out;
}
function speedCtl(L) { return `<div class="grp ctl"><small>Partida</small><div class="sg"><button onclick="togglePause()">${L && L.paused ? "▶" : "❚❚"}</button>${(S.cfg.test ? [1, 2, 4, 8] : [1, 2, 4]).map(v => `<button class="${L && L.speed === v ? "on" : ""}" onclick="setSpeed(${v})">${v}x</button>`).join("")}<button onclick="skipLive()">Pular</button></div></div>`; }
function pzSet(i, k, v) { if (!canEditTeam(i)) return; mgr(i).tac[k] = v; save(); const z = document.getElementById("playzone"); if (z) z.dataset.k = ""; updLive(); }
function radarImg(map) { try { return localStorage.getItem("radar-" + map) || EMB_MAP("radar", map); } catch (e) { return EMB_MAP("radar", map); } }
function radarArt(map) {
  const img = map && radarImg(map);
  if (img) return `<rect width="100" height="100" fill="#0c1118"/><image href="${img}" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid meet"/>`;
  return planSvg(map, false);
}
function updLive() {
  const L = S.live; if (!L || L.over) return;
  const s = curS(), m = L.m, rd = L.rd || m.rounds[m.rounds.length - 1], ids = [s.a, s.b];
  const $ = id => document.getElementById(id); if (!$("radar")) return;
  const sc = L.rd && !L.end ? (m.rounds.length > 1 ? m.rounds[m.rounds.length - 2].score : [0, 0]) : (rd ? rd.score : [0, 0]);
  [["scA", 0], ["scB", 1]].forEach(([id, t]) => { const el = $(id), v = String(sc[t]);
    if (el.textContent !== v) { const up = +v > +el.textContent && el.dataset.k === m.map + L.si; el.textContent = v; el.dataset.k = m.map + L.si;
      if (up) { anim(el, "flip"); const f = document.createElement("b"); f.className = "plus1"; f.textContent = "+1"; f.style.color = col(ids[t]); f.style[t ? "right" : "left"] = "18%"; el.parentNode.appendChild(f); setTimeout(() => f.remove(), 1300); } } });
  // time embalado: 3+ rounds seguidos acende o lado dele
  const doneR = L.rd && !L.end ? m.rounds.slice(0, -1) : m.rounds; let run = 0; const lw = doneR.length ? doneR[doneR.length - 1].winner : null;
  for (let k = doneR.length - 1; k >= 0 && doneR[k].winner === lw; k--) run++;
  ["a", "b"].forEach((k, t) => { const h = document.querySelector(".hteam." + k); if (h) { h.classList.toggle("hot", lw === t && run >= 3); h.dataset.run = lw === t && run >= 3 ? run + " seguidos" : ""; } });
  let odds = "";
  if (L.rd && !L.end) { const ti = L.rd.side[0] === "T" ? 0 : 1, al = t => Object.values(L.pos).filter(p => p.t === t && !p.dead).length, pl = L.rd.feed.slice(0, L.ev + 1).some(f => f.ev === "plant");
    const pT = 1 / (1 + Math.exp(-((al(ti) - al(1 - ti)) * 0.6 + (pl ? 0.7 : 0) - 0.15))); odds = ` • chance TR ${Math.round(pT * 100)}%`; }
  $("lmeta").textContent = `Ao vivo · round ${rd ? rd.n : 1}`;
  { const oT = L.rd && !L.end ? +(odds.match(/\d+/) || [winOdds(L)])[0] : winOdds(L), ob = $("oddsbar"), ot = $("oddstxt"); if (ob) ob.style.width = oT + "%"; if (ot) ot.innerHTML = `<b>TR ${oT}%</b> · CT ${100 - oT}%`; }
  updCard4(L, s); updPZ();
  document.querySelectorAll(".tinfo").forEach(el => { const i = +el.dataset.i, k = s.a === i ? 0 : 1, tac = mgr(i).tac, sd = nextSides(m)[k], cur = tac[sd === "T" ? "T" : "CT"], used = m.rounds.filter(r0 => r0.side[k] === sd && r0.styles[sd] === cur), won = used.filter(r0 => r0.winner === k).length;
    const lastEco = m.rounds.slice(-2).filter(r0 => r0.buys[k].type === "force" && r0.winner !== k).length;
    const nm = (sd === "T" ? T_OPTS : CT_OPTS)[cur], txt = used.length < 2 ? `${nm}: ainda testando` : won * 2 >= used.length ? `✅ ${nm} funcionando: ${won} de ${used.length}` : `⚠️ ${nm} perdendo: ${won} de ${used.length}. Tente outra jogada`;
    el.textContent = txt + (lastEco >= 2 ? " • ⚠️ forçou e perdeu 2 seguidos: melhor economizar" : ""); el.className = "tinfo " + (txt.startsWith("⚠") || lastEco >= 2 ? "bad" : txt.startsWith("✅") ? "good" : ""); });
  if (rd) {
    ["a", "b"].forEach((k, t) => {
      const sd = rd.side[t], lk = rd.buys[t].luck;
      $("side" + k).textContent = sd === "CT" ? "CT" : "TR"; $("side" + k).className = "side " + sd;
      $("mon" + k).textContent = `${money(rd.money[t])} · ${{ pistol: "pistol", eco: "economizando", force: "forçou", full: "comprou tudo" }[rd.buys[t].type] || BUY_PT[rd.buys[t].type]}`;
      const kd = mapStats(doneR, [m.T[0].ps.map(p => p.name), m.T[1].ps.map(p => p.name)]), live = L.rd && !L.end ? L.rd.feed.slice(0, L.ev + 1) : [];
      const ro = (L.rd || rd).roles || {};
      const hk = m.T[t].ps.map(p => { const x = kd[p.name] || { k: 0, d: 0, rating: 1 }, dead = L.rd ? !!L.pos[p.name]?.dead : false, kk = x.k + live.filter(f => f.k === p.name).length, dd = x.d + live.filter(f => f.v === p.name).length, z = (m.st || {})[p.name] || { bpm: 88, en: 1, rk: [] }; return [p.name, dead, kk, dd, z.bpm, Math.round(z.en * 100), stLabel(z)]; });
      const aliveN = hk.filter(h => !h[1]).length; if ($("alive" + k)) $("alive" + k).textContent = `${aliveN} vivo${aliveN === 1 ? "" : "s"}`;
      if ($("hpl" + k).dataset.k !== JSON.stringify(hk)) { $("hpl" + k).dataset.k = JSON.stringify(hk); $("hpl" + k).innerHTML = hk.map(([n, dead, kk, dd, bpm, en, fm]) => {
        const mood = dead ? "morreu" : bpm >= 130 ? "nervoso" : en < 60 ? "cansado" : bpm >= 112 ? "tenso" : fm === "🔥" ? "em boa fase" : "calmo", perf = kk - dd >= 3 || (fm === "🔥" && kk >= dd) ? "good" : dd - kk >= 3 ? "bad" : "";
        return `<div class="pc4 ${perf} ${dead ? "dead" : ""}" onclick="openPCard('${esc(n)}')">${avatar(n, 36)}<span class="pn"><b>${esc(n)}</b><small>${mood}${dead ? "" : ` · ${bpm} bpm`}</small></span><span class="kd"><b>${kk}</b><i>/${dd}</i></span></div>`; }).join(""); }
    });
    $("rtitle").textContent = `Round ${rd.n}`;
    $("rstyle").textContent = L.end ? `TR ${T_OPTS[rd.styles.T]} × CT ${CT_OPTS[rd.styles.CT]}` : "Round em andamento";
    const shown = L.rd ? rd.feed.slice(0, L.ev + 1) : rd.feed;
    const kf = $("kfeed"), base = rd.n + ":" + Math.max(0, shown.length - 6), seen = new Set((kf.dataset.keys || "").split("|"));
    const kk = shown.slice(-6).map((f, j) => rd.n + ":" + (shown.length - Math.min(6, shown.length) + j));
    if (kf.dataset.keys !== kk.join("|")) { kf.dataset.keys = kk.join("|"); kf.innerHTML = shown.slice(-6).map((f, j) => (f.k ? `<li><b style="color:${col(ids[f.team])}">${esc(f.k)}</b><span class="wpn">${f.w}${f.hs ? " ⌖" : ""}</span><b style="color:${col(ids[1 - f.team])}">${esc(f.v)}</b></li>`
      : `<li class="ev">${{ plant: `Bomba plantada no ${rd.site}`, defuse: `${esc(f.by || "")} desarmou`, nodefuse: "Não deu tempo de desarmar", save: `${esc(f.by || "")} salvou a arma`, boom: "A bomba explodiu" }[f.ev]}</li>`).replace("<li", `<li data-x="${seen.has(kk[j]) ? 1 : 0}"`)).join(""); }
    if (L.rd) {
      animKick();
      const planted = shown.some(f => f.ev === "plant"), def = shown.some(f => f.ev === "defuse");
      const bp = navNear(L.m.map, LP(L.m.map)[rd.site][0], LP(L.m.map)[rd.site][1]);
      $("bomb").innerHTML = planted ? `<g transform="translate(${bp[0]},${bp[1]})"><circle r="5" fill="${def ? "#8a96a8" : "#ff3b30"}" opacity=".25" class="${def ? "" : "pulse"}"/><rect x="-2.4" y="-1.6" width="4.8" height="3.2" rx=".6" fill="${def ? "#8a96a8" : "#ff3b30"}"/></g>` : "";
    }
    $("banner").innerHTML = L.end && L.rd ? `<span style="--c:${col(ids[rd.winner])}">${esc(mgr(ids[rd.winner]).name)} venceu o round <small>${REASON[rd.reason]}</small></span>` : "";
  }
  clutchFx(); updCoach(); updTT();
  $("pbtn").textContent = L.paused ? "▶" : "❚❚";
  document.querySelectorAll("#spd button").forEach(b => b.classList.toggle("on", +b.dataset.v === L.speed));
  const done = L.rd && !L.end ? m.rounds.slice(0, -1) : m.rounds;
  { const rh = document.querySelector(".c4rounds") ? `<div class="rchips">${done.map(r => `<span class="n4" title="Round ${r.n}: ${esc(mgr(ids[r.winner]).name)} · ${REASON[r.reason]}" style="--c:${col(ids[r.winner])}">${r.n}</span>`).join("")}${L.rd && !L.end ? `<span class="now">${L.rd.n}</span>` : ""}</div>` : roundChips(done, s).replace(/<\/div>$/, L.rd && !L.end ? `<span class="now" title="Round ${L.rd.n} em andamento">${L.rd.n}</span></div>` : "</div>"); if ($("rchips").dataset.h !== rh) { $("rchips").dataset.h = rh; $("rchips").innerHTML = rh; } }
  $("lboard").innerHTML = scoreTable(done, s, [m.T[0].ps.map(p => p.name), m.T[1].ps.map(p => p.name)]);
  updCards();
}
function roundChips(rounds, s) {
  const ids = [s.a, s.b];
  return `<div class="rchips">${rounds.map((rd, k) => `${k === 12 ? '<i class="half">|</i>' : k >= 24 && (k - 24) % 3 === 0 ? '<i class="half ot">OT</i>' : ""}<span title="Round ${rd.n}: ${esc(mgr(ids[rd.winner]).name)} (${rd.reason})" style="--c:${col(ids[rd.winner])}">${ICON[rd.reason]}</span>`).join("") || '<span class="mut">os rounds aparecem aqui</span>'}</div>`;
}
function scoreTable(rounds, s, names, stats) {
  const st = stats || mapStats(rounds, names || [mgr(s.a).roster, mgr(s.b).roster]);
  const tb = (side, i) => `<div class="scroll"><table class="tbl sbt" style="--c:${col(i)}"><thead><tr><th><span class="tn">${emblem(i, 18)} ${esc(mgr(i).name)}</span></th><th class="r">K</th><th class="r">D</th><th class="r">±</th><th class="r">FK</th><th class="r">Rating*</th></tr></thead><tbody>${Object.values(st).filter(x => x.team === side).sort((a, b) => b.rating - a.rating).map(x => `<tr><td><span class="tn">${avatar(x.name, 26)} ${esc(x.name)}</span></td><td class="r num">${x.k}</td><td class="r num">${x.d}</td><td class="r num">${x.k - x.d > 0 ? "+" : ""}${x.k - x.d}</td><td class="r num">${x.fk}</td><td class="r num rt ${x.rating >= 1.1 ? "g" : x.rating < 0.9 ? "b" : ""}">${x.rating.toFixed(2)}</td></tr>`).join("")}</tbody></table></div>`;
  return `<div class="grid2 tables">${tb(0, s.a)}${tb(1, s.b)}</div><p class="mut small">*Rating simplificado: kills e sobrevivência por round. FK = primeira kill do round.</p>`;
}

// ---------- MODO TESTE ----------
function testSkipLot() { const L = S.auction && S.auction.lot; if (!L || L.done) return; L.t = 0; closeLot(); paintDyn(); }
function testFinishAuction() {
  const A = S.auction; if (!A || A.done) return; stopAuction();
  let guard = 0;
  while (!allFull() && guard++ < 3000) {
    if (!A.queue.length) A.queue = A.passedPool.splice(0);
    const n = A.queue.shift(); if (!n) break; A.idx++;
    const L = { name: n, price: 0, leader: null, t: 1, total: 1, passed: [], done: 0, val: {}, botAt: {} }; A.lot = L;
    const bids = S.mgrs.map((m, i) => i).filter(i => need(mgr(i)) > 0).map(i => ({ i, v: Math.min(botLimit(i, L), maxBid(mgr(i))) })).filter(x => x.v >= 1).sort((a, b) => b.v - a.v);
    if (!bids.length) { A.passedPool.push(n); continue; }
    const w = bids[0], price = Math.max(1, Math.min(Math.floor(w.v), bids[1] ? Math.floor(bids[1].v) + 1 : 1));
    const m = mgr(w.i); m.budget -= price; m.roster.push(n); m.prices[n] = price; A.log.unshift({ name: n, mgr: w.i, price });
  }
  A.lot = null; finishAuction(); toast("Leilão completado automaticamente");
}
function testSimCur() { if (S.cur != null) { stopLive(); S.live = null; simSeries(S.cur); toast("Série simulada"); } }
function testSimGroups() { stopLive(); S.live = null; S.tour.series.forEach((s, k) => { if (s.stage === "Grupo" && !s.done) simSeries(k); }); toast("Fase de grupos simulada"); }
function testSimAll() {
  if (S.auction && !S.auction.done) testFinishAuction();
  if (!S.tour) toTour();
  stopLive(); S.live = null; let g = 0;
  while (S.tour.champion == null && g++ < 60) { const k = S.tour.series.findIndex(s => !s.done); if (k < 0) break; simSeries(k); }
  go("tour"); toast("Major simulado até o campeão");
}
function testSkipRound() { const L = S.live; if (!L || L.over || !L.rd) return; L.ev = L.rd.feed.length - 1; applyEvent(L); L.end = true; updLive(); }
function testFastLive() { if (S.live) { S.live.speed = 8; runLive(); updLive(); } }
function dock() {
  if (!S.cfg.test) return "";
  const v = S.view, A = S.auction, b = (label, fn, dis) => `<button class="btn sm" ${dis ? "disabled" : ""} onclick="${fn}">${label}</button>`;
  let acts = [];
  if (v === "auction" && A && !A.done) acts = [b("Pular lote", "testSkipLot()"), b(S.cfg.turbo ? "Turbo: ligado" : "Turbo: desligado", "S.cfg.turbo=!S.cfg.turbo;save();startAuctionTimer();render()"), b("Completar leilão", "testFinishAuction()")];
  if (v === "lineup") acts = [b("Automático em todos", "autoPlan(true)"), b("Ir pro Major", "toTour()"), b("Simular Major inteiro", "testSimAll()")];
  if (v === "tour" && S.tour) acts = [b("Simular grupos", "testSimGroups()", !S.tour.series.some(s => s.stage === "Grupo" && !s.done)), b("Simular até o campeão", "testSimAll()", S.tour.champion != null)];
  if (v === "series" && S.tour) {
    const L = S.live;
    acts = [b("Vetar automático", "autoVeto(curS());save();render()", curS().maps.length > 0)];
    if (L && !L.over) acts.push(b("Pular round", "testSkipRound()"), b("Velocidade 8x", "testFastLive()"), b("Terminar mapa", "skipLive()"));
    acts.push(b("Simular série", "testSimCur()", curS().done));
  }
  if (v === "lobby") acts = [b("Pular leilão (times sorteados)", "if(!S.auction)startAuction();testFinishAuction()"), b("Começar e simular tudo", "if(!S.auction)startAuction();testSimAll()")];
  acts.push(b(S.cfg.noCine ? "Cinema: desligado" : "Cinema: ligado", "S.cfg.noCine=!S.cfg.noCine;save();render()"));
  return `<div class="dock ${S.ui.dockOpen === false ? "min" : ""}"><button class="dock-h" onclick="S.ui.dockOpen=S.ui.dockOpen===false;save();render()" aria-expanded="${S.ui.dockOpen !== false}">Modo teste</button><div class="dock-b">${acts.join("")}</div></div>`;
}

// ---------- util ----------
function ask(key, fn) { if (askKey === key) { askKey = null; fn(); return; } askKey = key; render(); setTimeout(() => { if (askKey === key) { askKey = null; render(); } }, 4000); }
const askBtn = (key, label, code, cls) => `<button class="${cls} ${askKey === key ? "warn" : ""}" onclick="ask('${key}',()=>{${code}})">${askKey === key ? "Clique de novo pra confirmar" : label}</button>`;
// Destaque da interface = cor do seu time.
function setAccent() {
  const i = typeof myMgr === "function" ? myMgr() : null;
  const hex = (i != null && S.mgrs[i]) ? col(i) : PAL[0];
  const n = parseInt(hex.slice(1), 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const st = document.documentElement.style;
  st.setProperty("--acc", hex); st.setProperty("--acc-rgb", r + "," + g + "," + b);
  st.setProperty("--acc-ink", lum > 0.55 ? "#111" : "#fff");
}
// ---------- desenho sem pisca ----------
// Em vez de jogar a tela inteira fora a cada atualização, compara o HTML novo com o que já
// está na tela e muda só o que mudou. Elementos que continuam iguais não são recriados,
// então animações de entrada não recomeçam, o scroll fica onde estava e nada pisca.
function morph(el, html) {
  const t = document.createElement("template"); t.innerHTML = html;
  morphKids(el, t.content);
}
function morphAttrs(x, y) {
  for (const a of [...x.attributes]) if (!y.hasAttribute(a.name)) x.removeAttribute(a.name);
  for (const a of [...y.attributes]) if (x.getAttribute(a.name) !== a.value) x.setAttribute(a.name, a.value);
}
function morphKids(a, b) {
  const an = [...a.childNodes], bn = [...b.childNodes];
  for (let i = 0; i < bn.length; i++) {
    const x = an[i], y = bn[i];
    if (!x) { a.appendChild(y); continue; }
    if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { a.replaceChild(y, x); continue; }
    if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; }
    if (x.isEqualNode(y)) continue;
    morphAttrs(x, y);
    const tag = x.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") { if (document.activeElement !== x) { if (x.value !== y.value) x.value = y.value; x.checked = y.checked; } continue; }
    morphKids(x, y);
    if (tag === "SELECT" && document.activeElement !== x && x.value !== y.value) x.value = y.value;
  }
  for (let i = an.length - 1; i >= bn.length; i--) a.removeChild(an[i]);
}
function render() {
  const v = { lobby: viewLobby, auction: viewAuction, lineup: viewLineup, tour: viewTour, series: viewSeries }[S.view] || viewLobby;
  document.documentElement.dataset.theme = "cs2";
  setAccent();
  const bgm = (S.live && S.live.m && S.live.m.map) || (S.view === "lineup" && S.ui.lmap) || (S.tour && S.cur != null && S.tour.series[S.cur] && S.tour.series[S.cur].maps[0] && S.tour.series[S.cur].maps[0].map) || "Mirage", bgi = mapImgOf(bgm);
  document.documentElement.style.setProperty("--bgimg", bgi ? `url("${bgi}")` : "none");
  morph(document.getElementById("app"), `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rm-mblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="46 7"/></filter></svg><div class="bgmap" aria-hidden="true"></div><div class="blobs" aria-hidden="true"><i></i><i></i><i></i><i></i></div><button class="mnavbtn" aria-label="Abrir menu" onclick="document.body.dataset.nav=document.body.dataset.nav==='1'?'':'1'"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h16"/></svg></button><div class="mnavbg" onclick="document.body.dataset.nav=''"></div>` + nav() + `<main class="v-${S.view}">${v()}</main>` + dock() + profileModal());
  if (S.view === "auction") paintStage();
  if (S.view === "series") { cpuVetoHook(); vetoClock(); if (S.live && !S.live.over && S.live.si === S.cur) { updLive(); if (!lTimer) runLive(); } }
}
window.addEventListener("DOMContentLoaded", () => {
  if (S.view === "series" && (S.cur == null || !S.tour)) S.view = S.tour ? "tour" : "lobby";
  if (S.live && !S.live.over) S.live.paused = true;
  render();
  if (S.auction && !S.auction.done) startAuctionTimer();
});

// gaveta do histórico do técnico: fecha clicando fora ou com Esc
document.addEventListener("click", e => { if (document.body.dataset.coach === "1" && !e.target.closest(".l3coach,.lv-more,[onclick*='dataset.coach']")) document.body.dataset.coach = ""; });
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.dataset.coach === "1") document.body.dataset.coach = ""; });

// Técnico depois do mapa: por que ganhou ou perdeu, e o que levar pro próximo
function mapReview(rounds, s, names, stats) {
  const ids = [s.a, s.b], me = [s.a, s.b].find(i => !mgr(i).cpu) ?? s.a, k = ids.indexOf(me), o = 1 - k;
  const won = r => r.winner === k, out = [];
  if (!rounds.length) return out;
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  // pistols
  const pist = rounds.filter(r => r.n === 1 || r.n === 13), pw = pist.filter(won).length;
  if (pist.length) out.push({ t: pw === pist.length ? "ok" : pw === 0 ? "bad" : "info", h: `Pistols: ${pw} de ${pist.length}`, b: pw === 0 ? "Perder os dois pistols custa a economia dos rounds seguintes." : pw === pist.length ? "Ganhar os pistols deu folga no dinheiro." : "Um pistol pra cada lado." });
  // lados
  const side = sd => { const rs = rounds.filter(r => r.side && r.side[k] === sd); return { n: rs.length, w: rs.filter(won).length }; };
  const T = side("T"), C = side("CT");
  if (T.n && C.n) { const weak = pct(T.w, T.n) < pct(C.w, C.n) ? ["TR", T] : ["CT", C], strong = weak[0] === "TR" ? ["CT", C] : ["TR", T];
    out.push({ t: pct(weak[1].w, weak[1].n) < 40 ? "warn" : "info", h: `Lado ${strong[0]} ${strong[1].w}/${strong[1].n}, lado ${weak[0]} ${weak[1].w}/${weak[1].n}`,
      b: pct(weak[1].w, weak[1].n) < 40 ? `No ${weak[0]} o time sofreu. No próximo mapa, teste outra jogada nesse lado.` : "Os dois lados renderam parecido." }); }
  // compra forçada
  const forced = rounds.filter(r => r.buys && r.buys[k] && r.buys[k].type === "force"), fw = forced.filter(won).length;
  if (forced.length >= 2) out.push({ t: fw * 2 >= forced.length ? "ok" : "warn", h: `Forçou ${forced.length} vezes, ganhou ${fw}`, b: fw * 2 >= forced.length ? "Os forces valeram a pena." : "Forçar quase sempre deu errado. Economizar garante a compra cheia depois." });
  // eco do adversário
  const oppEco = rounds.filter(r => r.buys && r.buys[o] && r.buys[o].type === "eco"), ew = oppEco.filter(won).length;
  if (oppEco.length >= 2 && ew < oppEco.length) out.push({ t: "warn", h: `Perdeu ${oppEco.length - ew} round${oppEco.length - ew > 1 ? "s" : ""} contra eco`, b: "Contra adversário sem dinheiro, jogar com calma evita surpresas." });
  // jogadores
  const st = stats || mapStats(rounds, names);
  const mine = Object.values(st).filter(x => x.team === k).sort((a, b) => b.rating - a.rating);
  if (mine.length) { const top = mine[0], low = mine[mine.length - 1];
    out.push({ t: "info", h: `Destaque: ${top.name} (${top.rating.toFixed(2)})`, b: low.rating < 0.9 ? `${low.name} ficou abaixo (${low.rating.toFixed(2)}). Vale ver a posição ou a função dele na escalação.` : "O time todo jogou acima de 0.90." }); }
  return out.slice(0, 5);
}

// Técnico no Major: como você chega contra o próximo adversário
function nextOppTip(me, op) {
  const d = MAPS.map(m => ({ m, d: mapNote(me, m) - mapNote(op, m) })).sort((a, b) => b.d - a.d);
  const good = d.filter(x => x.d >= 0.3).slice(0, 2).map(x => x.m), bad = d.filter(x => x.d <= -0.3).slice(-2).map(x => x.m);
  const nm = liveNote(mgr(me)), no = liveNote(mgr(op));
  const head = nm != null && no != null ? (nm - no >= 0.3 ? `Você chega melhor (${nm} contra ${no})` : no - nm >= 0.3 ? `${esc(mgr(op).name)} chega melhor (${no} contra ${nm})` : `Times parelhos (${nm} contra ${no})`) : "Próximo adversário";
  const body = [good.length ? `No veto, puxe pra ${good.join(" ou ")}.` : "Nenhum mapa te favorece com folga.", bad.length ? `Bana ${bad.join(" ou ")}, onde ele é mais forte.` : ""].filter(Boolean).join(" ");
  return `<div class="vx-coach pth-coach"><span class="au-coach-k">Técnico</span><b>${head}.</b> <span>${body}</span></div>`;
}
