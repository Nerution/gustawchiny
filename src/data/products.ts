import type { L10n } from "@/i18n";

export type Category = "spice" | "base" | "tool" | "kit";

export interface Product {
  id: string;
  cat: Category;
  emoji: string;
  bg: string;
  zh: string;
  heat: number; // 0–5, Gustaw's chili scale
  price: number; // PLN
  score: number; // Gustaw score /10
  tag?: "hot" | "top" | "new";
  origin: string;
  name: L10n;
  sub: L10n;
  desc: L10n;
  tip: L10n;
  related: string[];
}

export const products: Product[] = [
  // ── New after the "BIANG BIANG" episode ──
  {
    id: "olej-biang-biang", cat: "base", emoji: "🌶️", bg: "#f7cdbf", zh: "古斯塔夫油泼辣子", heat: 3, price: 32.9, score: 9.9, tag: "new", origin: "西安 Xi'an → Wrocław",
    name: { pl: "Olej chili do biang biang od Gustawa", en: "Gustaw's biang biang chili oil", zh: "古斯塔夫的油泼辣子" },
    sub: { pl: "Przepis z odcinka · 250 ml", en: "Recipe from the episode · 250 ml", zh: "视频同款配方 · 250毫升" },
    desc: { pl: "Gorący olej wylany na chili, czosnek i pieprz syczuański, dokładnie tak jak w odcinku o biang biang. Polewasz makaron i gotowe.", en: "Hot oil poured over chili, garlic and Sichuan pepper, exactly like in the biang biang episode. Pour it over the noodles and you're done.", zh: "热油泼在辣椒、蒜和花椒上，和视频里做法一模一样。浇在面上就能吃。" },
    tip: { pl: "Szeroki makaron, łyżka oleju, łyżka octu. Tyle wystarczy, żeby poczuć Xi'an we własnej kuchni.", en: "Wide noodles, a spoon of oil, a spoon of vinegar. That's all it takes to taste Xi'an in your own kitchen.", zh: "宽面、一勺油泼辣子、一勺醋，在家就能吃出西安味。" },
    related: ["ocet-shanxi", "przyprawy-biang-biang", "zestaw-biang-biang"],
  },
  {
    id: "ocet-shanxi", cat: "base", emoji: "🍶", bg: "#e3d3c4", zh: "山西老陈醋", heat: 0, price: 21.9, score: 9.4, tag: "new", origin: "山西 Shanxi",
    name: { pl: "Czarny ocet z Shanxi", en: "Shanxi aged black vinegar", zh: "山西老陈醋" },
    sub: { pl: "Leżakowany 5 lat · 420 ml", en: "Aged 5 years · 420 ml", zh: "五年陈酿 · 420毫升" },
    desc: { pl: "Bez niego biang biang to nie biang biang. Łagodnie kwaśny, lekko słodki, z głębokim, słodowym smakiem.", en: "Biang biang isn't biang biang without it. Gently sour, slightly sweet, with a deep malty flavour.", zh: "没有它，油泼面就不完整。酸中带甜，醇厚绵长。" },
    tip: { pl: "Spróbuj też do pierogów zamiast sosu sojowego. Serio.", en: "Try it with pierogi instead of soy sauce. Seriously.", zh: "配波兰饺子代替酱油，试试看。" },
    related: ["olej-biang-biang", "przyprawy-biang-biang", "olej-chili"],
  },
  {
    id: "przyprawy-biang-biang", cat: "spice", emoji: "🧂", bg: "#f2d6c2", zh: "油泼面调料包", heat: 3, price: 18.9, score: 9.3, tag: "new", origin: "陕西 Shaanxi",
    name: { pl: "Mieszanka przypraw do biang biang", en: "Biang biang spice mix", zh: "油泼面调料" },
    sub: { pl: "Chili, pieprz syczuański, kmin, sezam · 80 g", en: "Chili, Sichuan pepper, cumin, sesame · 80 g", zh: "辣椒面、花椒、孜然、芝麻 · 80克" },
    desc: { pl: "Wszystkie suche przyprawy z odcinka w jednej torebce. Sypiesz na makaron, zalewasz gorącym olejem i słuchasz, jak skwierczy.", en: "All the dry spices from the episode in one bag. Sprinkle over the noodles, pour on hot oil and listen to it sizzle.", zh: "视频里用到的干料一包搞定。撒在面上，泼上热油，听它“滋啦”一声。" },
    tip: { pl: "Olej musi dymić. Jak nie skwierczy, to nie jest biang biang.", en: "The oil has to be smoking. If it doesn't sizzle, it isn't biang biang.", zh: "油一定要烧到冒烟，不“滋啦”就不是油泼面。" },
    related: ["olej-biang-biang", "ocet-shanxi", "pieprz-syczuanski"],
  },
  {
    id: "zestaw-biang-biang", cat: "kit", emoji: "🍜", bg: "#f2b632", zh: "古斯塔夫油泼面套装", heat: 3, price: 64.9, score: 10, tag: "new", origin: "西安 Xi'an → Wrocław",
    name: { pl: "Zestaw z odcinka „Biang biang”", en: "\"Biang biang\" episode kit", zh: "“油泼面”同款套装" },
    sub: { pl: "Olej chili od Gustawa + ocet z Shanxi + przyprawy", en: "Gustaw's chili oil + Shanxi vinegar + spice mix", zh: "古斯塔夫油泼辣子 + 山西老陈醋 + 调料" },
    desc: { pl: "Wszystko, czego potrzebujesz, żeby zrobić biang biang jak w filmie. Mąkę i wodę masz w domu.", en: "Everything you need to make biang biang like in the video. You already have the flour and water at home.", zh: "做视频同款油泼面所需的一切。面粉和水家里就有。" },
    tip: { pl: "Ciasto rozciągaj, uderzając nim o blat. Stąd nazwa „biang”!", en: "Stretch the dough by slapping it on the counter. That's where the name \"biang\" comes from!", zh: "拉面时往案板上一摔，“biang”的名字就是这么来的！" },
    related: ["olej-biang-biang", "ocet-shanxi", "przyprawy-biang-biang"],
  },
  {
    id: "baza-mala", cat: "base", emoji: "🍲", bg: "#f7d4c8", zh: "牛油麻辣火锅底料", heat: 5, price: 34.9, score: 9.6, tag: "hot", origin: "重庆 Chongqing",
    name: { pl: "Baza mala na łoju wołowym", en: "Beef-tallow mala hot pot base", zh: "牛油麻辣火锅底料" },
    sub: { pl: "400 g · na 2 kociołki", en: "400 g · makes 2 pots", zh: "400克 · 可做2锅" },
    desc: { pl: "Serce kociołka. Łój wołowy, chili, pieprz syczuański i fermentowana fasola. Rozpuszczasz w wodzie i gotowe.", en: "The heart of hot pot. Beef tallow, chili, Sichuan pepper and fermented beans. Melt it into water and you're done.", zh: "火锅的灵魂。牛油、辣椒、花椒和豆瓣，加水煮开即可。" },
    tip: { pl: "Na pierwszy raz rozcieńcz 1:1,5. Polacy myślą, że lubią ostro, dopóki nie spróbują tego.", en: "First time? Dilute 1:1.5. Poles think they like spicy food until they try this.", zh: "第一次吃建议多加点水。波兰人以为自己能吃辣，直到尝了这个。" },
    related: ["baza-pomidorowa", "sos-sezamowy", "garnek-yuanyang"],
  },
  {
    id: "baza-pomidorowa", cat: "base", emoji: "🍅", bg: "#fbe0cf", zh: "番茄火锅底料", heat: 0, price: 24.9, score: 8.9, origin: "四川 Sichuan",
    name: { pl: "Baza pomidorowa", en: "Tomato hot pot base", zh: "番茄火锅底料" },
    sub: { pl: "Dla dzieci i mam · 300 g", en: "For kids and mums · 300 g", zh: "老少皆宜 · 300克" },
    desc: { pl: "Słodko-kwaśny wywar pomidorowy. Idealny na drugą połowę garnka yuanyang.", en: "Sweet and sour tomato broth. Perfect for the other half of a yuanyang pot.", zh: "酸甜番茄汤底，鸳鸯锅另一半的最佳选择。" },
    tip: { pl: "Na koniec wrzuć makaron. Najlepsza część kolacji.", en: "Throw noodles in at the end. Best part of the meal.", zh: "最后下一把面，最好吃的一口。" },
    related: ["baza-mala", "garnek-yuanyang", "sitka"],
  },
  {
    id: "pieprz-syczuanski", cat: "spice", emoji: "🌸", bg: "#f3d9d0", zh: "汉源红花椒", heat: 2, price: 22.9, score: 9.8, tag: "top", origin: "汉源 Hanyuan",
    name: { pl: "Czerwony pieprz syczuański", en: "Red Sichuan pepper", zh: "汉源红花椒" },
    sub: { pl: "100 g · zbiór 2026", en: "100 g · 2026 harvest", zh: "100克 · 2026年新货" },
    desc: { pl: "To on daje „ma”, czyli drętwienie ust. Ten z Hanyuan to klasa premium, w Polsce zwykle trafia się zwietrzały.", en: "This is what gives the \"ma\", the numbing tingle. Hanyuan is the premium grade; what you find in Poland is usually stale.", zh: "“麻”的来源。汉源花椒是顶级，波兰能买到的大多已经不香了。" },
    tip: { pl: "Upraż na suchej patelni 30 sekund i zmiel. Różnica jak dzień i noc.", en: "Toast it in a dry pan for 30 seconds, then grind. Night and day.", zh: "干锅炒30秒再磨，香味天差地别。" },
    related: ["chili-erjingtiao", "olej-chili", "baza-mala"],
  },
  {
    id: "chili-erjingtiao", cat: "spice", emoji: "🌶️", bg: "#f6c9bf", zh: "二荆条干辣椒", heat: 4, price: 16.9, score: 9.1, origin: "四川 Sichuan",
    name: { pl: "Suszone chili erjingtiao", en: "Erjingtiao dried chilies", zh: "二荆条干辣椒" },
    sub: { pl: "150 g", en: "150 g", zh: "150克" },
    desc: { pl: "Aromatyczne, bardziej pachnące niż ostre. Baza do oleju chili i kurczaka gongbao.", en: "Aromatic: more fragrance than burn. The base for chili oil and kung pao chicken.", zh: "香而不燥，做红油和宫保鸡丁的必备。" },
    tip: { pl: "Nie wyrzucaj pestek. To z nich jest ostrość.", en: "Don't throw out the seeds. That's where the heat is.", zh: "辣椒籽别扔，辣味都在里面。" },
    related: ["pieprz-syczuanski", "wok", "pasta-doubanjiang"],
  },
  {
    id: "pasta-doubanjiang", cat: "base", emoji: "🫘", bg: "#ead1bd", zh: "郫县豆瓣酱", heat: 3, price: 19.9, score: 9.4, origin: "郫县 Pixian",
    name: { pl: "Pasta z bobu Pixian", en: "Pixian broad bean paste", zh: "郫县豆瓣酱" },
    sub: { pl: "Fermentowana 3 lata · 500 g", en: "Aged 3 years · 500 g", zh: "三年陈酿 · 500克" },
    desc: { pl: "„Dusza kuchni syczuańskiej”. Mapo tofu bez tego to po prostu tofu w sosie.", en: "\"The soul of Sichuan cooking\". Mapo tofu without it is just tofu in sauce.", zh: "川菜之魂。没有它的麻婆豆腐只是酱汁豆腐。" },
    tip: { pl: "Smaż na oleju, aż olej zrobi się czerwony. Wtedy wiesz, że jest dobrze.", en: "Fry it in oil until the oil turns red. That's how you know.", zh: "小火炒到出红油就对了。" },
    related: ["wok", "pieprz-syczuanski", "tasak"],
  },
  {
    id: "sos-sezamowy", cat: "base", emoji: "🥣", bg: "#efe0c4", zh: "火锅芝麻蘸料", heat: 0, price: 14.9, score: 8.7, origin: "北京 Beijing",
    name: { pl: "Sos sezamowy do maczania", en: "Sesame dipping sauce", zh: "火锅芝麻蘸料" },
    sub: { pl: "Styl pekiński · 200 g", en: "Beijing style · 200 g", zh: "北京风味 · 200克" },
    desc: { pl: "Klasyczny dip do kociołka. Dodaj czosnek, kolendrę i odrobinę octu.", en: "The classic hot pot dip. Add garlic, coriander and a splash of vinegar.", zh: "经典火锅蘸料，加蒜末、香菜和一点醋。" },
    tip: { pl: "W Chengdu maczają w oleju sezamowym z czosnkiem. Spróbuj obu.", en: "In Chengdu they dip in sesame oil with garlic. Try both.", zh: "成都人蘸香油蒜泥，两种都试试。" },
    related: ["baza-mala", "paleczki", "olej-chili"],
  },
  {
    id: "piec-smakow", cat: "spice", emoji: "⭐", bg: "#f1dcc0", zh: "五香组合", heat: 0, price: 27.9, score: 8.8, origin: "广西 Guangxi",
    name: { pl: "Zestaw 5 smaków", en: "Five-spice set", zh: "五香组合" },
    sub: { pl: "Anyż, cassia, goździki, koper, laur", en: "Star anise, cassia, cloves, fennel, bay", zh: "八角、桂皮、丁香、小茴香、香叶" },
    desc: { pl: "Całe przyprawy do wywarów i duszonego mięsa (hongshao rou!).", en: "Whole spices for broths and braised meat (hongshao rou!).", zh: "整粒香料，煲汤炖肉（红烧肉！）都能用。" },
    tip: { pl: "Dwie gwiazdki anyżu wystarczą. Więcej i wszystko smakuje jak cukierek.", en: "Two star anise pods are enough. Any more and everything tastes like candy.", zh: "八角两颗就够，多了就像吃糖。" },
    related: ["wok", "pasta-doubanjiang", "parowar"],
  },
  {
    id: "olej-chili", cat: "base", emoji: "🫙", bg: "#f4cfc0", zh: "手工红油辣子", heat: 3, price: 29.9, score: 9.5, tag: "hot", origin: "西安 Xi'an",
    name: { pl: "Olej chili robiony ręcznie", en: "Handmade chili oil", zh: "手工红油辣子" },
    sub: { pl: "Z chrupiącym czosnkiem · 250 ml", en: "With crispy garlic · 250 ml", zh: "含脆蒜 · 250毫升" },
    desc: { pl: "Do pierogów. Serio, do polskich pierogów. Gustaw sprawdził.", en: "For pierogi. Seriously, Polish pierogi. Gustaw checked.", zh: "配波兰饺子。真的，古斯塔夫试过。" },
    tip: { pl: "Zamieszaj przed użyciem. Najlepsze jest na dnie.", en: "Stir before using. The best bit sinks to the bottom.", zh: "用前搅一搅，精华在瓶底。" },
    related: ["sos-sezamowy", "parowar", "pieprz-syczuanski"],
  },
  {
    id: "garnek-yuanyang", cat: "tool", emoji: "☯️", bg: "#e6dccc", zh: "鸳鸯火锅", heat: 0, price: 139, score: 9.3, tag: "top", origin: "潮州 Chaozhou",
    name: { pl: "Garnek yuanyang 30 cm", en: "Yuanyang pot 30 cm", zh: "鸳鸯锅 30厘米" },
    sub: { pl: "Stal nierdzewna · indukcja", en: "Stainless steel · induction", zh: "不锈钢 · 电磁炉适用" },
    desc: { pl: "Garnek z przegrodą: ostro po jednej stronie, łagodnie po drugiej. Pokój w rodzinie gwarantowany.", en: "A divided pot: spicy on one side, mild on the other. Family peace guaranteed.", zh: "一锅两味，一边辣一边不辣，全家和睦。" },
    tip: { pl: "Ten sam model, którego używaliśmy w odcinku.", en: "Same model we used in the episode.", zh: "视频里用的就是这款。" },
    related: ["baza-mala", "baza-pomidorowa", "sitka"],
  },
  {
    id: "wok", cat: "tool", emoji: "🥘", bg: "#dcd6cc", zh: "章丘手打铁锅", heat: 0, price: 159, score: 9.7, origin: "章丘 Zhangqiu",
    name: { pl: "Wok kuty ręcznie", en: "Hand-hammered wok", zh: "手打铁锅" },
    sub: { pl: "Stal węglowa · 34 cm", en: "Carbon steel · 34 cm", zh: "碳钢 · 34厘米" },
    desc: { pl: "Kuty 36 000 uderzeń młotka. Po wypaleniu nieprzywierający na całe życie.", en: "Hammered 36,000 times. Once seasoned, non-stick for life.", zh: "万次锻打。开锅后终身不粘。" },
    tip: { pl: "Nigdy w zmywarce. Nigdy. Mama Gustawa się dowiedziała.", en: "Never in the dishwasher. Never. Gustaw's mum found out the hard way.", zh: "千万别放洗碗机。古斯塔夫的妈妈已经吃过亏了。" },
    related: ["tasak", "pasta-doubanjiang", "parowar"],
  },
  {
    id: "tasak", cat: "tool", emoji: "🔪", bg: "#dfe3df", zh: "阳江中式菜刀", heat: 0, price: 119, score: 9.0, origin: "阳江 Yangjiang",
    name: { pl: "Chiński tasak kuchenny", en: "Chinese chef's cleaver", zh: "中式菜刀" },
    sub: { pl: "18 cm", en: "18 cm", zh: "18厘米" },
    desc: { pl: "Jeden nóż do wszystkiego: kroi, miażdży czosnek, przenosi na patelnię.", en: "One knife for everything: slices, crushes garlic, scoops into the pan.", zh: "一把刀搞定一切：切、拍蒜、铲。" },
    tip: { pl: "Czosnek miażdżysz płaską stroną. Brzmi groźnie, działa genialnie.", en: "Crush garlic with the flat side. Looks scary, works brilliantly.", zh: "用刀面拍蒜，看着吓人，超好用。" },
    related: ["wok", "parowar", "piec-smakow"],
  },
  {
    id: "parowar", cat: "tool", emoji: "🧺", bg: "#ece2c9", zh: "双层竹蒸笼", heat: 0, price: 59, score: 8.6, origin: "浙江 Zhejiang",
    name: { pl: "Bambusowy parowar 2 poziomy", en: "Bamboo steamer, 2 tiers", zh: "双层竹蒸笼" },
    sub: { pl: "25 cm · z pokrywką", en: "25 cm · with lid", zh: "25厘米 · 带盖" },
    desc: { pl: "Baozi, pierogi, ryba. Stawiasz na woku i gotowe.", en: "Baozi, dumplings, fish. Set it on the wok and go.", zh: "包子、饺子、鱼，架在铁锅上就能蒸。" },
    tip: { pl: "Wyłóż liśćmi kapusty, żeby nic się nie kleiło. Polski hack!", en: "Line it with cabbage leaves so nothing sticks. A Polish hack!", zh: "垫上白菜叶防粘，波兰妙招！" },
    related: ["wok", "olej-chili", "tasak"],
  },
  {
    id: "sitka", cat: "tool", emoji: "🥄", bg: "#e3e0d6", zh: "火锅漏勺套装", heat: 0, price: 39, score: 8.5, origin: "义乌 Yiwu",
    name: { pl: "Sitka do kociołka, 4 szt.", en: "Hot pot strainer ladles ×4", zh: "火锅漏勺 4只装" },
    sub: { pl: "Każde w innym kolorze", en: "Each a different colour", zh: "四种颜色" },
    desc: { pl: "Każdy ma swoje sitko i nikt już nie kradnie cudzej wołowiny.", en: "Everyone gets their own ladle and nobody steals anyone's beef again.", zh: "一人一个，再也没人偷你的肥牛。" },
    tip: { pl: "Przy kociołku jedna zasada: wrzuciłeś, to pilnujesz.", en: "One rule at hot pot: you dropped it in, you watch it.", zh: "火锅规矩：谁下的谁看着。" },
    related: ["garnek-yuanyang", "paleczki", "baza-mala"],
  },
  {
    id: "paleczki", cat: "tool", emoji: "🥢", bg: "#eadcc6", zh: "枣木火锅长筷", heat: 0, price: 24.9, score: 8.4, origin: "山东 Shandong",
    name: { pl: "Długie pałeczki do kociołka, 5 par", en: "Long hot pot chopsticks, 5 pairs", zh: "火锅加长筷 5双" },
    sub: { pl: "Drewno jujuby · 33 cm", en: "Jujube wood · 33 cm", zh: "枣木 · 33厘米" },
    desc: { pl: "Dłuższe niż zwykłe, żeby sięgnąć na dno garnka i się nie poparzyć.", en: "Longer than usual, so you reach the bottom of the pot without burning yourself.", zh: "比普通筷子长，捞锅底不烫手。" },
    tip: { pl: "Nie wbijaj pionowo w ryż! W Chinach to bardzo zły znak.", en: "Never stick them upright in rice! In China that's a very bad sign.", zh: "千万别插在米饭上！" },
    related: ["sitka", "sos-sezamowy", "garnek-yuanyang"],
  },
  {
    id: "zestaw-z-odcinka", cat: "kit", emoji: "🎁", bg: "#f2b632", zh: "古斯塔夫火锅礼盒", heat: 3, price: 199, score: 10, tag: "hot", origin: "成都 → Polska",
    name: { pl: "Zestaw z odcinka „Chiński kociołek”", en: "\"Chinese hot pot\" episode kit", zh: "“中国火锅”同款礼盒" },
    sub: { pl: "Garnek + 2 bazy + sos + sitka + pałeczki", en: "Pot + 2 bases + dip + ladles + chopsticks", zh: "锅 + 两种底料 + 蘸料 + 漏勺 + 筷子" },
    desc: { pl: "Wszystko z filmu w jednym pudełku. Mięso i warzywa kupujesz w polskim markecie, jak my.", en: "Everything from the video in one box. Buy the meat and veg at a Polish supermarket, like we did.", zh: "视频里的一切，一盒搞定。肉和菜去波兰超市买，就像我们一样。" },
    tip: { pl: "Kup boczek zamiast wołowiny. Polska wersja jest serio dobra.", en: "Use Polish bacon instead of beef. The Polish version is seriously good.", zh: "用波兰培根代替肥牛，波兰版真的好吃。" },
    related: ["pieprz-syczuanski", "olej-chili", "chili-erjingtiao"],
  },
];

export const productById = (id: string) => products.find((p) => p.id === id);

export const FREE_SHIPPING = 249;
export const SHIPPING_COST = { locker: 14.99, courier: 19.99 } as const;

// Titles exactly as published on YouTube (not translated).
export const videos = [
  { id: "aPE7iVz3W9U", title: "Chiński kociołek - zrób go w swoim domu!" },
  { id: "zkORhRp7GVc", title: "TEST CHIŃSKICH RESTAURACJI W KRAKOWIE" },
  { id: "Df7_iXdV9w4", title: "W Poznaniu chyba źle nas zrozumieli" },
];
