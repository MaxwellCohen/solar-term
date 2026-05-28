export type Season = "spring" | "summer" | "autumn" | "winter";

export type SolarTerm = {
  id: string;
  order: number;
  simplified: string;
  traditional: string;
  pinyin: string;
  englishName: string;
  englishAlt?: string;
  season: Season;
  longitude: number;
  summary: string;
  description: string;
  phenology: string[];
  customs?: string[];
};

export const SOLAR_TERMS: readonly SolarTerm[] = [
  {
    id: "lichun",
    order: 0,
    simplified: "立春",
    traditional: "立春",
    pinyin: "Lìchūn",
    englishName: "Beginning of Spring",
    englishAlt: "Spring Commences",
    season: "spring",
    longitude: 315,
    summary: "The first term of the year marks when yang energy rises and the coldest days begin to ease.",
    description:
      "When the Sun reaches 315° ecliptic longitude, the traditional calendar opens spring. Farmers read this moment as a signal to plan sowing and repair tools, while communities celebrate renewal after winter's stillness.",
    phenology: ["Ice thins on ponds", "Buds swell on early trees", "Migratory birds begin to return north"],
    customs: ["Eating spring pancakes or spring rolls in northern China", "Posting calligraphy for good fortune"]
  },
  {
    id: "yushui",
    order: 1,
    simplified: "雨水",
    traditional: "雨水",
    pinyin: "Yǔshuǐ",
    englishName: "Rain Water",
    season: "spring",
    longitude: 330,
    summary: "Snow gives way to rain as the atmosphere softens and the land drinks more moisture.",
    description:
      "Rain Water arrives when the Sun stands at 330°. Precipitation shifts from frozen to liquid in much of China, nourishing fields that will soon need steady warmth rather than harsh cold.",
    phenology: ["River ice breaks up", "Wild geese fly north", "Hibernating animals stir underground"],
    customs: ["Parents may prepare gifts for married daughters in some regions"]
  },
  {
    id: "jingzhe",
    order: 2,
    simplified: "惊蛰",
    traditional: "驚蟄",
    pinyin: "Jīngzhé",
    englishName: "Awakening of Insects",
    englishAlt: "Insects Waken",
    season: "spring",
    longitude: 345,
    summary: "Thunder and warmth rouse insects and small creatures from winter hiding.",
    description:
      "At 345° longitude, spring's pulse quickens. Ancient observers linked the first rumbling storms to insects emerging, a vivid image of life returning to fields, gardens, and forest floors.",
    phenology: ["Peach and pear blossoms open", "Bees become active", "Snakes and insects surface"],
    customs: ["Beating symbolic 'insects' from old rugs", "Eating pears to soothe the throat"]
  },
  {
    id: "chunfen",
    order: 3,
    simplified: "春分",
    traditional: "春分",
    pinyin: "Chūnfēn",
    englishName: "Spring Equinox",
    englishAlt: "Vernal Equinox",
    season: "spring",
    longitude: 0,
    summary: "Day and night stand nearly equal as spring reaches its balance point.",
    description:
      "The Sun crosses the celestial equator heading north. Equinox days divide light evenly, a milestone for planting schedules and for traditions that honor ancestors under open sky.",
    phenology: ["Swallows return to nest", "Rapeseed fields turn gold in the south", "Willows green along rivers"],
    customs: ["Egg-balancing games", "Sweeping family graves and offering spring sacrifices"]
  },
  {
    id: "qingming",
    order: 4,
    simplified: "清明",
    traditional: "清明",
    pinyin: "Qīngmíng",
    englishName: "Pure Brightness",
    englishAlt: "Bright and Clear",
    season: "spring",
    longitude: 15,
    summary: "Air clears, rain is gentle, and the landscape turns vivid green.",
    description:
      "Qingming follows the equinox with brighter skies and milder rain—ideal for tending graves and walking outdoors. It is both a solar term and the Qingming Festival, when memory and spring outings meet.",
    phenology: ["Poplar and willow catkins drift", "Tea picked for pre-rain harvests", "Wheat enters vigorous growth"],
    customs: ["Tomb-sweeping and honoring ancestors", "Flying kites and eating green rice balls (qingtuan)"]
  },
  {
    id: "guyu",
    order: 5,
    simplified: "谷雨",
    traditional: "穀雨",
    pinyin: "Gǔyǔ",
    englishName: "Grain Rain",
    englishAlt: "Corn Rain",
    season: "spring",
    longitude: 30,
    summary: "Spring rain swells grain crops as the last term of the season closes.",
    description:
      "Grain Rain at 30° signals that moisture is plentiful enough for seedlings to take hold. Tea culture marks this window with final spring pickings before summer heat.",
    phenology: ["Peonies bloom", "Duckweed spreads on ponds", "Silkworms feed on fresh mulberry leaves"],
    customs: ["Drinking spring tea", "Fishing festivals along the Yangtze in some areas"]
  },
  {
    id: "lixia",
    order: 6,
    simplified: "立夏",
    traditional: "立夏",
    pinyin: "Lìxià",
    englishName: "Beginning of Summer",
    englishAlt: "Summer Commences",
    season: "summer",
    longitude: 45,
    summary: "Summer opens as temperatures climb and crops enter rapid growth.",
    description:
      "When the Sun reaches 45°, the calendar declares summer. Fields demand more water and shade, and households shift meals toward lighter, cooling foods.",
    phenology: ["Cicadas heard in the south", "Frogs chorus at dusk", "Early plums ripen"],
    customs: ["Weighing children for good health", "Eating eggs and cold noodles in some regions"]
  },
  {
    id: "xiaoman",
    order: 7,
    simplified: "小满",
    traditional: "小滿",
    pinyin: "Xiǎomǎn",
    englishName: "Grain Buds",
    englishAlt: "Corn Forms",
    season: "summer",
    longitude: 60,
    summary: "Grains plump but are not yet ripe—the name means 'a little full.'",
    description:
      "Small Full at 60° describes grain heads filling with milk before harvest. Farmers watch for pests and water stress because yields are decided in these weeks.",
    phenology: ["Winter wheat turns golden in the north", "Lotus flowers begin", "Fireflies appear on warm nights"],
    customs: ["Eating bitter herbs to clear summer heat"]
  },
  {
    id: "mangzhong",
    order: 8,
    simplified: "芒种",
    traditional: "芒種",
    pinyin: "Mángzhòng",
    englishName: "Grain in Ear",
    englishAlt: "Corn on Ear",
    season: "summer",
    longitude: 75,
    summary: "A busy term when barley and wheat are reaped and rice is transplanted.",
    description:
      "Grain in Ear at 75° is one of the most labor-intensive points on the calendar. Awned crops mature while southern paddies need transplanting before the monsoon rhythm peaks.",
    phenology: ["Awned grains ready for harvest", "Plum rains soak the middle Yangtze", "Cotton and corn shoot up"],
    customs: ["Sending off the Flower God in folk tradition", "Boiling green plums for wine or syrup"]
  },
  {
    id: "xiazhi",
    order: 9,
    simplified: "夏至",
    traditional: "夏至",
    pinyin: "Xiàzhì",
    englishName: "Summer Solstice",
    season: "summer",
    longitude: 90,
    summary: "The longest day in the Northern Hemisphere—yang peaks before it slowly recedes.",
    description:
      "At 90° the Sun stands highest for the year. Ancient calendars treated this as the pivot where growth is abundant but shade and water become precious.",
    phenology: ["Lotus in full bloom", "Deer shed antlers in classical texts", "Cicadas loudest at noon"],
    customs: ["Eating noodles in the north", "Cold soup festivals in parts of the south"]
  },
  {
    id: "xiaoshu",
    order: 10,
    simplified: "小暑",
    traditional: "小暑",
    pinyin: "Xiǎoshǔ",
    englishName: "Minor Heat",
    englishAlt: "Moderate Heat",
    season: "summer",
    longitude: 105,
    summary: "Heat builds but the fiercest days of summer still lie ahead.",
    description:
      "Minor Heat at 105° opens the 'dog days' season. Humidity climbs and thunderstorms become common, testing crops and city dwellers alike.",
    phenology: ["Paddy fields need constant irrigation", "Melons sweeten in the sun", "Crickets sing from doorsteps"],
    customs: ["Eating new rice and lotus root", "Drying books and herbs in the sun"]
  },
  {
    id: "dashu",
    order: 11,
    simplified: "大暑",
    traditional: "大暑",
    pinyin: "Dàshǔ",
    englishName: "Major Heat",
    englishAlt: "Great Heat",
    season: "summer",
    longitude: 120,
    summary: "The hottest stretch of the year—steam, storms, and relentless sun.",
    description:
      "Major Heat at 120° closes summer on the solar calendar. Typhoons brush coasts, lotus ponds peak, and folk medicine emphasizes clearing damp-heat from the body.",
    phenology: ["Tropical fruits ripen", "Fireflies fade in the north", "Autumn tea buds form on high mountains"],
    customs: ["Sending medicinal incense packages", "Cricket fighting as a folk pastime in old cities"]
  },
  {
    id: "liqiu",
    order: 12,
    simplified: "立秋",
    traditional: "立秋",
    pinyin: "Lìqiū",
    englishName: "Beginning of Autumn",
    englishAlt: "Autumn Commences",
    season: "autumn",
    longitude: 135,
    summary: "The calendar enters autumn though heat often lingers for weeks.",
    description:
      "At 135° yang begins to yield to yin. Nights lengthen slightly and traders speak of harvest prices, even when afternoons still feel like midsummer.",
    phenology: ["Cooler mornings in the north", "Cotton bolls open", "Migrating birds gather in flocks"],
    customs: ["Biting autumn—eating watermelon or peaches to shed summer heat", "Weighing oneself again for luck"]
  },
  {
    id: "chushu",
    order: 13,
    simplified: "处暑",
    traditional: "處暑",
    pinyin: "Chǔshǔ",
    englishName: "End of Heat",
    season: "autumn",
    longitude: 150,
    summary: "Scorching days retreat and dry autumn air returns.",
    description:
      "End of Heat at 150° breaks the summer spell. Dew appears, spiders weave, and travelers feel the first honest chill at dawn.",
    phenology: ["Rice heads bow heavy", "Eagles hunt more in open sky", "Lotus seed pods harden"],
    customs: ["Lantern releases on rivers in some regions", "Offering the 'seven treasures' to the Kitchen God"]
  },
  {
    id: "bailu",
    order: 14,
    simplified: "白露",
    traditional: "白露",
    pinyin: "Báilù",
    englishName: "White Dew",
    season: "autumn",
    longitude: 165,
    summary: "Dew whitens grass at dawn—a sign that nights are cooling fast.",
    description:
      "White Dew at 165° brings glittering moisture and clearer skies. Migratory birds begin serious journeys south while orchards perfume the air.",
    phenology: ["Wild geese fly south", "Swallows depart", "Osmanthus fragrance fills cities"],
    customs: ["Collecting dew for tea in folk medicine", "Drinking white wine or pear soup"]
  },
  {
    id: "qiufen",
    order: 15,
    simplified: "秋分",
    traditional: "秋分",
    pinyin: "Qiūfēn",
    englishName: "Autumn Equinox",
    englishAlt: "Autumnal Equinox",
    season: "autumn",
    longitude: 180,
    summary: "Day and night balance again as harvest peaks across the land.",
    description:
      "The Sun crosses the equator heading south. Fields empty into granaries and the mid-autumn festival often falls near this equal-light moment.",
    phenology: ["Thunderstorms lessen", "Chrysanthemums bud", "Spinach and cabbage thrive in cool soil"],
    customs: ["Moon viewing and family reunions", "Erecting egg stands for luck"]
  },
  {
    id: "hanlu",
    order: 16,
    simplified: "寒露",
    traditional: "寒露",
    pinyin: "Hánlù",
    englishName: "Cold Dew",
    season: "autumn",
    longitude: 195,
    summary: "Dew turns chilly; coats appear and frost whispers from the north.",
    description:
      "Cold Dew at 195° deepens autumn's bite. Chrysanthemums become the flower of the moment while farmers rush to finish late harvests.",
    phenology: ["Maple and ginkgo color hills", "Lotus leaves yellow", "Last crickets fall silent"],
    customs: ["Drinking chrysanthemum wine", "Climbing high to enjoy distant views"]
  },
  {
    id: "shuangjiang",
    order: 17,
    simplified: "霜降",
    traditional: "霜降",
    pinyin: "Shuāngjiàng",
    englishName: "Frost's Descent",
    englishAlt: "Frost",
    season: "autumn",
    longitude: 210,
    summary: "First frost touches the ground as autumn closes and winter waits.",
    description:
      "Frost's Descent at 210° is the last autumn term. Leaves fall, persimmons sweeten after frost, and animals store food for the cold ahead.",
    phenology: ["Yellow leaves carpet forests", "Wolves hunt more in classical lore", "Radishes and cabbages peak"],
    customs: ["Eating persimmons and chestnuts", "Honoring medical sages in some provinces"]
  },
  {
    id: "lidong",
    order: 18,
    simplified: "立冬",
    traditional: "立冬",
    pinyin: "Lìdōng",
    englishName: "Beginning of Winter",
    englishAlt: "Winter Commences",
    season: "winter",
    longitude: 225,
    summary: "Winter opens—fields rest and hearths grow busier.",
    description:
      "At 225° the calendar declares winter. People preserve vegetables, pickle greens, and gather around hot pots while trees stand bare.",
    phenology: ["Waterfowl migrate", "Vegetation enters dormancy", "North wind strengthens"],
    customs: ["Eating dumplings in the north, chicken soup in the south", "Starting winter tonics"]
  },
  {
    id: "xiaoxue",
    order: 19,
    simplified: "小雪",
    traditional: "小雪",
    pinyin: "Xiǎoxuě",
    englishName: "Minor Snow",
    englishAlt: "Light Snow",
    season: "winter",
    longitude: 240,
    summary: "Snow begins in the north while the south turns grey and damp.",
    description:
      "Minor Snow at 240° brings the first flurries to high latitudes. Rivers quiet and artisans prepare for year-end festivals.",
    phenology: ["Rainbow pheasants hide in thickets", "Willows lose last leaves", "Camellias bloom in the south"],
    customs: ["Pickling vegetables for the lunar new year", "Making cured meats"]
  },
  {
    id: "daxue",
    order: 20,
    simplified: "大雪",
    traditional: "大雪",
    pinyin: "Dàxuě",
    englishName: "Major Snow",
    englishAlt: "Heavy Snow",
    season: "winter",
    longitude: 255,
    summary: "Snowfall deepens and the world slows under white silence.",
    description:
      "Major Snow at 255° does not always mean blizzards, but it marks the heart of winter storage. Rivers may freeze in the north while citrus ripens in the south.",
    phenology: ["Otters fish at ice holes in folklore", "Tigers mate in classical texts", "Litchi trees rest"],
    customs: ["Snow-viewing gatherings", "Supplementing warming soups and ginger tea"]
  },
  {
    id: "dongzhi",
    order: 21,
    simplified: "冬至",
    traditional: "冬至",
    pinyin: "Dōngzhì",
    englishName: "Winter Solstice",
    season: "winter",
    longitude: 270,
    summary: "The shortest day—yin peaks, yet light begins its slow return.",
    description:
      "At 270° the Sun turns northward again. Families count this as a reunion moment: dumplings in the north, tangyuan in the south, all symbolizing wholeness.",
    phenology: ["Bamboo still greens", "Deer grow new antlers in old texts", "Well water stays warmest underground"],
    customs: ["Ancestor offerings", "Counting nines of winter from this day"]
  },
  {
    id: "xiaohan",
    order: 22,
    simplified: "小寒",
    traditional: "小寒",
    pinyin: "Xiǎohán",
    englishName: "Minor Cold",
    englishAlt: "Moderate Cold",
    season: "winter",
    longitude: 285,
    summary: "Cold strengthens toward the depth of winter.",
    description:
      "Minor Cold at 285° often brings the year's lowest temperatures in China. Markets sell warming herbs and children skate on frozen ponds.",
    phenology: ["Plum blossoms brave the frost", "Pheasants call in snowy hills", "Hawks hunt small birds"],
    customs: ["Eating glutinous rice and eight-treasure porridge", "Preparing new-year decorations"]
  },
  {
    id: "dahan",
    order: 23,
    simplified: "大寒",
    traditional: "大寒",
    pinyin: "Dàhán",
    englishName: "Major Cold",
    englishAlt: "Severe Cold",
    season: "winter",
    longitude: 300,
    summary: "The last term—bitter cold before spring's first breath returns.",
    description:
      "Major Cold at 300° closes the solar cycle. Markets bustle for lunar new year, and every household prepares to welcome 立春 just days or weeks later.",
    phenology: ["Spring thunder still distant but hoped for", "Chickens brood indoors", "Ice sculptures gleam in the north"],
    customs: ["Thorough house cleaning before the new year", "Buying new-year pictures and lanterns"]
  }
] as const;

export const SOLAR_TERM_BY_ID: Record<string, SolarTerm> = Object.fromEntries(
  SOLAR_TERMS.map((t) => [t.id, t])
);

export const SEASON_LABELS: Record<Season, { en: string; zh: string }> = {
  spring: { en: "Spring", zh: "春" },
  summer: { en: "Summer", zh: "夏" },
  autumn: { en: "Autumn", zh: "秋" },
  winter: { en: "Winter", zh: "冬" }
};

export const JIEQI_POEM = {
  simplified:
    "春雨惊春清谷天，夏满芒夏暑相连。秋处露秋寒霜降，冬雪雪冬小大寒。每月两节不变更，最多相差一两天。",
  traditional:
    "春雨驚春清穀天，夏滿芒夏暑相連。秋處露秋寒霜降，冬雪雪冬小大寒。每月兩節不變更，最多相差一兩天。"
};

export function scriptsDiffer(term: SolarTerm): boolean {
  return term.simplified !== term.traditional;
}

export function getAdjacentTerms(term: SolarTerm): { prev: SolarTerm; next: SolarTerm } {
  const prev = SOLAR_TERMS[(term.order + 23) % 24];
  const next = SOLAR_TERMS[(term.order + 1) % 24];
  return { prev, next };
}
