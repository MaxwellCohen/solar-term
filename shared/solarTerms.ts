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
    summary: "The calendar's first term: yang stirs and winter loosens its hold, though frost may still silver the mornings.",
    description:
      "Lichun marks the traditional start of spring. Farmers plan sowing and repair tools; families post auspicious couplets and share spring foods. The season turns in the books before every valley feels warm.",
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
    summary: "Snow yields to rain as the sky softens and the ground holds more moisture.",
    description:
      "Yushui is when frozen precipitation gives way to soaking showers across much of China. Fields and orchards drink deeply, and the landscape shifts from winter grey toward the green of the coming season.",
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
    summary: "Thunder and warmer soil wake insects and other creatures from winter stillness.",
    description:
      "Jingzhe—the 'waking of insects'—names the moment when spring storms rumble and hibernating life stirs again. Peach and pear blossom line hillsides, and folk tradition beats the rugs to drive out symbolic pests before the growing year ahead.",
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
    summary: "Day and night stand nearly equal; spring reaches its midpoint.",
    description:
      "At the spring equinox the sun crosses the celestial equator northward, balancing light and darkness. It is a hinge for planting calendars and for customs that honor the changing year under open sky.",
    phenology: ["Swallows return to nest", "Rapeseed fields turn gold in the south", "Willows green along rivers"],
    customs: ["Egg-balancing games", "Spring offerings to ancestors in some regions"]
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
    summary: "Skies clear, rain turns gentle, and green returns to every slope.",
    description:
      "Qingming names weather that feels bright and crisp—clear air after spring rain. The same name marks a festival when families sweep graves, place offerings, and then walk in the countryside: remembrance and renewal shared in one season.",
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
    summary: "Rain falls generously and the last spring term swells the grain.",
    description:
      "Guyu closes spring with showers timed for seedlings and young crops. The name recalls rain for grain; tea growers often finish their finest spring pick before summer heat arrives.",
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
    summary: "Summer opens on the calendar as heat climbs and growth accelerates.",
    description:
      "Lixia announces summer even when spring breezes still linger. Crops demand water and tending; kitchens shift toward lighter, cooling dishes, and children are weighed for health in many folk traditions.",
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
    summary: "Grain ears plump with milk but are not yet ripe—'a little full.'",
    description:
      "Xiaoman describes grain heads filling without ripening—the promise of harvest still ahead. Farmers watch for drought and pests now, when a strong finish in the field is won or lost.",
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
    summary: "Awned grain ripens and rice paddies need transplanting—a peak of farm labor.",
    description:
      "Mangzhong is one of the busiest points on the rural calendar: wheat and barley are harvested while rice seedlings are set out in wet paddies. Plum rains soak the middle Yangtze as cotton and corn shoot upward.",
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
    summary: "The Northern Hemisphere's longest day—yang at its height before it slowly wanes.",
    description:
      "Xiazhi is the summer solstice, when daylight lasts longest and the sun rides highest. Classical texts treat it as a turning point: abundance above ground, yet shade and water already precious for crop and keeper alike.",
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
    summary: "Heat builds steadily; the fiercest summer days still lie ahead.",
    description:
      "Xiaoshu opens the hottest stretch of the year in many regions—humid afternoons, sudden thunderstorms, and restless nights. New rice and melons come to market as households dry books and herbs in the sun.",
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
    summary: "The height of summer—steam, storms, and relentless sun.",
    description:
      "Dashu is often the hottest term in the cycle, when damp heat weighs on cities and coasts brace for typhoons. Folk medicine emphasizes clearing summer heat from the body; lotus ponds and shade trees become daily refuges.",
    phenology: ["Tropical fruits ripen", "Fireflies fade in the north", "High-mountain tea trees set buds for autumn pick"],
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
    summary: "Autumn begins on the calendar, though summer heat often lingers—the 'autumn tiger.'",
    description:
      "Liqiu turns the year toward yin even when afternoons still feel like midsummer. Nights lengthen slightly, traders speak of harvest prices, and many regions eat melon or peach one last time to bid summer goodbye.",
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
    summary: "Sweltering days ease and crisp, dry autumn air returns.",
    description:
      "Chushu—'heat ceases'—breaks the long summer spell. Dew silvers grass at dawn, swallows begin their journey south, and the first honest chill can be felt before sunrise on clear mornings.",
    phenology: ["Rice heads bow heavy", "Eagles hunt more in open sky", "Lotus seed pods harden"],
    customs: ["River lantern releases in some regions", "Eating duck or longan to nourish the body"]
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
    summary: "Cold dew beads on grass at dawn as nights cool quickly.",
    description:
      "Bailu brings cool nights, glittering moisture, and skies that feel washed clean. Migratory birds head south in earnest while osmanthus scents streets and courtyards across the south.",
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
    summary: "Day and night balance again as harvest peaks across the countryside.",
    description:
      "Qiufen is the autumn equinox, when light and dark match and the sun crosses the equator southward. Granaries fill, chrysanthemums bud, and the Mid-Autumn Festival often falls close to this equal-light moment.",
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
    summary: "Dew turns cold; people reach for coats as frost draws nearer.",
    description:
      "Hanlu deepens autumn's chill. Chrysanthemums become the flower of the season, and farmers hurry the last outdoor work before heavier cold.",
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
    summary: "Frost may touch the ground as autumn closes and winter waits nearby.",
    description:
      "Shuangjiang is the final autumn term, when first frost can silver fields and woods drop their leaves. Persimmons sweeten after a touch of frost, and animals and households alike store food for what follows.",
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
    summary: "Winter opens—fields rest and hearths draw families inward.",
    description:
      "Lidong declares winter: trees bare, fields idle, and kitchens busy with preserving and pickling. In the north many eat dumplings; in the south warming soups and tonics prepare the body for the cold months ahead.",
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
    summary: "Snow may fall in the north while the south turns damp and grey.",
    description:
      "Xiaoxue brings the year's first widespread snow to higher latitudes while southern valleys turn chill and overcast. Households pickle vegetables and cure meats in preparation for the lunar new year.",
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
    summary: "Snow deepens and life outdoors slows under winter quiet.",
    description:
      "Daxue marks the heart of winter storage—not every region sees blizzards, but rivers may freeze in the north while citrus hangs ripe in warmer valleys. Soups, ginger, and fireside gatherings carry people through the shortest days.",
    phenology: ["Otters fish at ice holes in folklore", "Tigers mate in classical texts", "Citrus ripens in warm southern valleys"],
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
    summary: "The year's shortest day—yin peaks, yet daylight begins its slow return.",
    description:
      "Dongzhi is the winter solstice: darkness longest, but the sun's path turns northward again. Families gather—tangyuan in the south, dumplings in the north—counting nine periods of winter from this reunion night.",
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
    summary: "Cold strengthens toward the year's bitterest days.",
    description:
      "Xiaohan often brings the deepest cold on the calendar. Plum blossom fights through frost in the south; markets sell warming herbs and children dare one another onto frozen ponds in the north.",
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
    summary: "The final term—fierce cold before spring stirs again.",
    description:
      "Dahan closes the solar-year cycle in biting cold and bustling markets ready for the lunar new year. Within days or weeks Lichun will return, and the twenty-four terms will begin once more.",
    phenology: ["Plum buds swell on protected branches", "Chickens brood indoors", "Ice lanterns gleam in northern cities"],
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
