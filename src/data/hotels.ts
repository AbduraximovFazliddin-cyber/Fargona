export interface RoomType {
  name: string;
  capacity: string;
  areaSqm: number;
  pricePerNight: string;
}

export interface HotelContact {
  address: string;
  phone: string;
  email: string;
  website?: string;
}

export interface Hotel {
  id: string;
  name: string;
  district: string;
  stars: number;
  categoryLabel: string;
  priceRange: string;
  minPriceUzs: number;
  isEco: boolean;
  ecoCertification?: string;
  isSample: boolean;
  shortDescription: string;
  fullDescription: string;
  roomTypes: RoomType[];
  contact: HotelContact;
  amenities: string[];
  ecoFeatures?: string[];
}

export interface DistrictStat {
  id: string;
  name: string;
  shortName: string;
  hotelsCount: number;
  bedsCount: number;
  ecoCount: number;
  isSample: boolean;
  tourismFocus: string;
  description: string;
  // Viloyat xaritasi SVG konteyneri (0..800 x 0..420) ichidagi koordinatalar
  mapX: number;
  mapY: number;
  mapRadius: number;
}

export interface EcoRequirement {
  id: string;
  number: string;
  title: string;
  summary: string;
  criteria: string[];
}

export interface ReferenceSource {
  id: string;
  title: string;
  url: string;
  note: string;
}

export const SITE_ASSETS = {
  heroImage: "/src/assets/images/fergana_hero_hotel_1797243109628.jpg",
  heritageImage: "/src/assets/images/fergana_heritage_courtyard_1797243110279.jpg",
  ecoLodgeImage: "/src/assets/images/fergana_eco_lodge_1797243110745.jpg",
} as const;

export const AUTHOR_INFO = {
  fullAttribution: "Fazliddin, TSUE, Turizm va mehmondo'stlik, TU-54/24",
  institution: "Toshkent davlat iqtisodiyot universiteti (TSUE)",
  direction: "Turizm va mehmondo'stlik",
  group: "TU-54/24",
  projectType: "Talaba oraliq nazorat loyihasi",
} as const;

export const OVERVIEW_CONTENT = {
  title: "Farg'ona viloyatida turizm va mehmonxona xo'jaligi",
  subtitle: "Mintaqaviy mehmondo'stlik infratuzilmasining zamonaviy holati",
  paragraphs: [
    "Farg'ona viloyati O'zbekistonning sharqiy qismida joylashgan bo'lib, boy tarixiy-madaniy merosi, hunarmandchilik maktablari (Marg'ilon ipakchiligi, Rishton kulolchiligi, Qo'qon me'moriy obidalari) hamda qulay tog'oldi iqlimi bilan mamlakatning yetakchi turistik hududlaridan biri sanaladi. So'nggi yillarda xalqaro aeroportning rekonstruksiyasi, mintaqalararo transport yo'laklarining yaxshilanishi va ziyorat hamda madaniy turizm oqimining ortishi mehmonxona biznesining jadal kengayishiga zamin yaratmoqda.",
    "Viloyat hududida yirik biznes-mehmonxonalardan tortib, milliy me'moriy uslubdagi butik-otellar, sanatoriy-kurort majmualari hamda qishloq joylaridagi oilaviy mehmon uylarigacha bo'lgan xilma-xil joylashtirish vositalari shakllangan. Ayniqsa, Farg'ona shahri, Qo'qon va Marg'ilon shaharlarida xizmat ko'rsatish sifatini xalqaro standartlarga moslashtirish, ekologik toza texnologiyalarni joriy etish va mavsumiy talabni barqarorlashtirish ustuvor yo'nalish sifatida qaralmoqda.",
  ],
} as const;

export const DISTRICT_STATS: DistrictStat[] = [
  {
    id: "fargona-shahri",
    name: "Farg'ona shahri",
    shortName: "Farg'ona sh.",
    hotelsCount: 42,
    bedsCount: 2380,
    ecoCount: 7,
    isSample: true,
    tourismFocus: "Ishbilarmonlik, ma'muriy va MICE turizmi",
    description:
      "Viloyat markazi sifatida eng yirik biznes-mehmonxonalar, xalqaro konferensiya zallari va zamonaviy joylashtirish tarmoqlarini jamlagan hudud.",
    mapX: 525,
    mapY: 220,
    mapRadius: 24,
  },
  {
    id: "qoqon",
    name: "Qo'qon",
    shortName: "Qo'qon",
    hotelsCount: 34,
    bedsCount: 1640,
    ecoCount: 5,
    isSample: true,
    tourismFocus: "Tarixiy-madaniy, me'moriy va ziyorat turizmi",
    description:
      "Xudoyorxon saroyi, Jome masjidi va qadimiy hunarmandchilik mahallalari yaqinida joylashgan butik va klassik mehmonxonalar markazi.",
    mapX: 195,
    mapY: 165,
    mapRadius: 22,
  },
  {
    id: "margilon",
    name: "Marg'ilon",
    shortName: "Marg'ilon",
    hotelsCount: 24,
    bedsCount: 1120,
    ecoCount: 6,
    isSample: true,
    tourismFocus: "Ipakchilik, etno-madaniy va hunarmandchilik turizmi",
    description:
      "Yodgorlik fabrikasi hamda an'anaviy atlas-adras ustaxonalari atrofidagi milliy uslubdagi mehmon uylari va butik-mehmonxonalar bilan ajralib turadi.",
    mapX: 500,
    mapY: 155,
    mapRadius: 20,
  },
  {
    id: "quvasoy",
    name: "Quvasoy",
    shortName: "Quvasoy",
    hotelsCount: 11,
    bedsCount: 540,
    ecoCount: 4,
    isSample: true,
    tourismFocus: "Tog'oldi rekreatsiyasi va eko-turizm",
    description:
      "Arsif va vodiyning sharqiy tog'oldi qishloqlari yo'nalishida joylashgan dam olish maskanlari va eko-mehmonxonalar hududi.",
    mapX: 660,
    mapY: 255,
    mapRadius: 17,
  },
  {
    id: "rishton",
    name: "Rishton",
    shortName: "Rishton",
    hotelsCount: 14,
    bedsCount: 490,
    ecoCount: 5,
    isSample: true,
    tourismFocus: "Kulolchilik va gastronomik turizm",
    description:
      "Mashhur kulollar ustaxonalari qoshidagi shinam mehmon uylari va ekologik toza hovli-mehmonxonalari bilan mashhur.",
    mapX: 355,
    mapY: 225,
    mapRadius: 18,
  },
  {
    id: "quva",
    name: "Quva",
    shortName: "Quva",
    hotelsCount: 10,
    bedsCount: 430,
    ecoCount: 3,
    isSample: true,
    tourismFocus: "Arxeologik meros va agroturizm",
    description:
      "Qadimiy Quva shahristoni hamda bog'dorchilik an'analariga tayangan agro-turizm va kichik mehmonxona obyektlari mavjud.",
    mapX: 645,
    mapY: 165,
    mapRadius: 17,
  },
  {
    id: "oltiariq",
    name: "Oltiariq",
    shortName: "Oltiariq",
    hotelsCount: 12,
    bedsCount: 620,
    ecoCount: 4,
    isSample: true,
    tourismFocus: "Sog'lomlashtirish, sanatoriy va agroturizm",
    description:
      "Uzumchilik va shifobaxsh suv manbalari negizida shakllangan sanatoriy-kurort va oilaviy dam olish obyektlari hududi.",
    mapX: 425,
    mapY: 185,
    mapRadius: 17,
  },
  {
    id: "beshariq",
    name: "Beshariq",
    shortName: "Beshariq",
    hotelsCount: 8,
    bedsCount: 310,
    ecoCount: 2,
    isSample: true,
    tourismFocus: "Tranzit va chegaraoldi xizmat turizmi",
    description:
      "Vodiyning g'arbiy darvozasida joylashgan yo'lbo'yi mehmonxonalari va sayyohlik servis nuqtalarini o'z ichiga oladi.",
    mapX: 100,
    mapY: 230,
    mapRadius: 15,
  },
  {
    id: "dangara",
    name: "Dang'ara",
    shortName: "Dang'ara",
    hotelsCount: 7,
    bedsCount: 265,
    ecoCount: 2,
    isSample: true,
    tourismFocus: "Ekologik dam olish va qishloq turizmi",
    description:
      "Markaziy Farg'ona tabiiy landshaftlari va daryo bo'yi yo'nalishidagi ixcham mehmon uylari faoliyat yuritadi.",
    mapX: 180,
    mapY: 95,
    mapRadius: 15,
  },
  {
    id: "uchkoprik",
    name: "Uchko'prik",
    shortName: "Uchko'prik",
    hotelsCount: 7,
    bedsCount: 280,
    ecoCount: 2,
    isSample: true,
    tourismFocus: "Hunarmandchilik va tranzit turizm",
    description:
      "Qo'qon aglomeratsiyasiga yaqin joylashgan kichik mehmonxonalar va an'anaviy mehmondo'stlik maskanlari.",
    mapX: 255,
    mapY: 195,
    mapRadius: 15,
  },
  {
    id: "bogdod",
    name: "Bog'dod",
    shortName: "Bog'dod",
    hotelsCount: 8,
    bedsCount: 320,
    ecoCount: 3,
    isSample: true,
    tourismFocus: "Agroturizm va tabiat yodgorliklari",
    description:
      "Qishloq xo'jaligi an'analari va ekologik toza muhitga asoslangan mehmon uylari rivojlanib bormoqda.",
    mapX: 300,
    mapY: 165,
    mapRadius: 15,
  },
  {
    id: "sox",
    name: "So'x",
    shortName: "So'x",
    hotelsCount: 9,
    bedsCount: 340,
    ecoCount: 6,
    isSample: true,
    tourismFocus: "Tog' ekoturizmi va trekking",
    description:
      "Baland tog' manzaralari, musaffo buloqlar va noyob tabiat maskanlari hisobiga eko-mehmon uylari ulushi yuqori bo'lgan tuman.",
    mapX: 335,
    mapY: 345,
    mapRadius: 16,
  },
];

export const HOTELS: Hotel[] = [
  {
    id: "asia-fergana",
    name: "Asia Fergana Hotel",
    district: "Farg'ona shahri",
    stars: 4,
    categoryLabel: "Biznes-mehmonxona",
    priceRange: "680 000 – 1 250 000 so'm",
    minPriceUzs: 680000,
    isEco: false,
    isSample: true,
    shortDescription:
      "Farg'ona shahri markazida joylashgan, konferensiya zallari va zamonaviy biznes infratuzilmasiga ega yirik mehmonxona.",
    fullDescription:
      "Asia Fergana Hotel (namunaviy yozuv) ishbilarmon sayyohlar hamda xalqaro delegatsiyalarni qabul qilishga mo'ljallangan to'liq servisli majmuadir. Majmua tarkibida keng qabulxona, anjumanlar zali, yopiq va ochiq hovuz hamda milliy va Yevropa taomlari restorani mavjud.",
    roomTypes: [
      { name: "Standart bir kishilik", capacity: "1 nafar mehmon", areaSqm: 24, pricePerNight: "680 000 so'm" },
      { name: "Ikki kishilik Superior", capacity: "2 nafar mehmon", areaSqm: 32, pricePerNight: "890 000 so'm" },
      { name: "Biznes Lyuks", capacity: "2–3 nafar mehmon", areaSqm: 54, pricePerNight: "1 250 000 so'm" },
    ],
    contact: {
      address: "Farg'ona shahri, Navoiy ko'chasi, 26-uy (namunaviy)",
      phone: "+998 73 244 00 10",
      email: "info@asiafergana-sample.uz",
      website: "asiafergana-sample.uz",
    },
    amenities: [
      "Bepul yuqori tezlikdagi Wi-Fi",
      "Konferensiya zali (120 o'rin)",
      "Ochiq suzish havzasi va sauna",
      "Aeroportdan transfer xizmati",
      "Nonushta (shved stoli)",
    ],
  },
  {
    id: "tashkent-palace-fergana",
    name: "Grand Fergana Eco Residence",
    district: "Farg'ona shahri",
    stars: 5,
    categoryLabel: "Ekologik biznes-otel",
    priceRange: "920 000 – 1 850 000 so'm",
    minPriceUzs: 920000,
    isEco: true,
    ecoCertification: "Yashil Energiya va Green Key nomzodi (namunaviy)",
    isSample: true,
    shortDescription:
      "Quyosh panellari, aqlli iqlim boshqaruvi va chiqindisiz xizmat tizimiga ega zamonaviy besh yulduzli eko-mehmonxona.",
    fullDescription:
      "Grand Fergana Eco Residence (namunaviy yozuv) shahar ekotizimi bilan uyg'unlashgan holda loyihalashtirilgan bo'lib, tom qismida quyosh suv isitgichlari va fotoelektr panellar o'rnatilgan. Mehmonxona restorani mahalliy fermer xo'jaliklaridan olingan organik mahsulotlardan foydalanadi.",
    roomTypes: [
      { name: "Eko Standart", capacity: "2 nafar mehmon", areaSqm: 28, pricePerNight: "920 000 so'm" },
      { name: "Bog' manzarali Deluxe", capacity: "2 nafar mehmon", areaSqm: 38, pricePerNight: "1 280 000 so'm" },
      { name: "Prezident Eko Suite", capacity: "4 nafar mehmon", areaSqm: 76, pricePerNight: "1 850 000 so'm" },
    ],
    contact: {
      address: "Farg'ona shahri, Al-Farg'oniy ko'chasi, 48-uy (namunaviy)",
      phone: "+998 73 241 55 90",
      email: "booking@grandfergana-sample.uz",
      website: "grandfergana-sample.uz",
    },
    amenities: [
      "Elektromobillar uchun quvvatlash shoxobchasi",
      "Organik mahsulotlar restorani",
      "Fitnes va SPA markazi",
      "Quyosh energiyasida isitiladigan hovuz",
      "24/7 konsyerj xizmati",
    ],
    ecoFeatures: [
      "100% LED yoritish va harakat datchiklari",
      "Plastiksiz xona jihozlari va shisha idishlar",
      "Yomg'ir suvini to'plash va bog'ni tomchilatib sug'orish",
    ],
  },
  {
    id: "kokand-khan-palace",
    name: "Qo'qon Saroy Boutique",
    district: "Qo'qon",
    stars: 4,
    categoryLabel: "Butik-mehmonxona",
    priceRange: "540 000 – 980 000 so'm",
    minPriceUzs: 540000,
    isEco: false,
    isSample: true,
    shortDescription:
      "Xudoyorxon saroyi yaqinida joylashgan, Qo'qon me'moriy naqshlari va milliy yog'och o'ymakorligi asosida bezatilgan butik-otel.",
    fullDescription:
      "Qo'qon Saroy Boutique (namunaviy yozuv) tarixiy muhitni qadrlovchi sayyohlar uchun yaratilgan. Ichki hovli an'anaviy ayvon uslubida qurilgan bo'lib, mehmonlarga shahar bo'ylab ekskursiya va hunarmand ustaxonalariga tashriflarni tashkil etishda ko'maklashadi.",
    roomTypes: [
      { name: "Klassik milliy xona", capacity: "2 nafar mehmon", areaSqm: 25, pricePerNight: "540 000 so'm" },
      { name: "Ayvonli Deluxe", capacity: "2 nafar mehmon", areaSqm: 34, pricePerNight: "760 000 so'm" },
      { name: "Xonadon Lyuks", capacity: "3–4 nafar mehmon", areaSqm: 48, pricePerNight: "980 000 so'm" },
    ],
    contact: {
      address: "Qo'qon shahri, Istiqlol ko'chasi, 14-uy (namunaviy)",
      phone: "+998 73 542 18 20",
      email: "stay@qoqonsaroy-sample.uz",
    },
    amenities: [
      "Milliy choyxona va ayvon",
      "Gid va tarjimon xizmatlari",
      "Bepul avtoturargoh",
      "Wi-Fi va ishchi burchak",
    ],
  },
  {
    id: "asmald-palace-kokand",
    name: "Asmald Eko-Hovli",
    district: "Qo'qon",
    stars: 3,
    categoryLabel: "Eko-butik mehmonxona",
    priceRange: "390 000 – 650 000 so'm",
    minPriceUzs: 390000,
    isEco: true,
    ecoCertification: "Mahalliy Yashil Standart (namunaviy)",
    isSample: true,
    shortDescription:
      "Tabiiy pishiq g'isht, yog'och va somonli suvoqdan barpo etilgan ekologik toza hovli-mehmonxona.",
    fullDescription:
      "Asmald Eko-Hovli (namunaviy yozuv) barqaror turizm tamoyillariga sodiq bo'lgan holda yozda tabiiy salqinlikni saqlovchi qalin devorli me'moriy yechimga ega. Mehmonxona chiqindilarni saralash va mahalliy bog' mevalaridan foydalanish amaliyotini yo'lga qo'ygan.",
    roomTypes: [
      { name: "Hovli manzarali Standart", capacity: "2 nafar mehmon", areaSqm: 22, pricePerNight: "390 000 so'm" },
      { name: "Oilaviy Eko xona", capacity: "4 nafar mehmon", areaSqm: 36, pricePerNight: "650 000 so'm" },
    ],
    contact: {
      address: "Qo'qon shahri, Turon ko'chasi, 72-uy (namunaviy)",
      phone: "+998 73 543 91 04",
      email: "eko@asmald-sample.uz",
    },
    amenities: [
      "Velosiped ijarasi",
      "Organik nonushta",
      "Soya-salqin ichki bog'",
      "Wi-Fi",
    ],
    ecoFeatures: [
      "Tabiiy qurilish materiallari (yog'och va loy)",
      "Qayta ishlanadigan chiqindilarni alohida yig'ish",
    ],
  },
  {
    id: "margilan-atlas-inn",
    name: "Marg'ilon Ipak Yo'li Inn",
    district: "Marg'ilon",
    stars: 4,
    categoryLabel: "Madaniy butik-otel",
    priceRange: "490 000 – 840 000 so'm",
    minPriceUzs: 490000,
    isEco: true,
    ecoCertification: "Etno-Eko Sertifikat (namunaviy)",
    isSample: true,
    shortDescription:
      "Marg'ilon ipakchilik markazi yaqinida joylashgan, tabiiy matolar va an'anaviy dizaynga ega eko-mehmonxona.",
    fullDescription:
      "Marg'ilon Ipak Yo'li Inn (namunaviy yozuv) xonalari mahalliy ustalar tomonidan qo'lda to'qilgan tabiiy paxta va ipak matolar bilan bezatilgan. Mehmonlar uchun ipak to'qish bo'yicha mahorat darslari hamda ekologik toza bog' hududida dam olish imkoniyati yaratilgan.",
    roomTypes: [
      { name: "Atlas Standart", capacity: "2 nafar mehmon", areaSqm: 24, pricePerNight: "490 000 so'm" },
      { name: "Adras Superior", capacity: "2–3 nafar mehmon", areaSqm: 33, pricePerNight: "680 000 so'm" },
      { name: "Ustalar Lyuksi", capacity: "4 nafar mehmon", areaSqm: 46, pricePerNight: "840 000 so'm" },
    ],
    contact: {
      address: "Marg'ilon shahri, B. Marg'iloniy ko'chasi, 105-uy (namunaviy)",
      phone: "+998 73 253 44 12",
      email: "hello@margiloninn-sample.uz",
    },
    amenities: [
      "Ipakchilik mahorat darslari",
      "Milliy taomlar oshxonasi",
      "Suv tejovchi dush tizimlari",
      "Bepul Wi-Fi",
    ],
    ecoFeatures: [
      "Kimyoviy bo'yoqlarsiz tabiiy to'qimachilik",
      "Mahalliy aholi bandligini ta'minlash (95% mahalliy xodimlar)",
    ],
  },
  {
    id: "yodgorlik-guest-house",
    name: "Chorbog' Mehmon Uyi",
    district: "Marg'ilon",
    stars: 3,
    categoryLabel: "Oilaviy mehmon uyi",
    priceRange: "280 000 – 450 000 so'm",
    minPriceUzs: 280000,
    isEco: false,
    isSample: true,
    shortDescription:
      "Sokin mahalla ichida joylashgan, mehmondo'st oilaviy muhit va uy sharoitidagi taomlarni taklif etuvchi mehmon uyi.",
    fullDescription:
      "Chorbog' Mehmon Uyi (namunaviy yozuv) mustaqil sayyohlar va talaba-tadqiqotchilar uchun qulay narx va samimiy muhitni taqdim etadi. Keng so'ri va mevali bog' hududi dam olish uchun qulay.",
    roomTypes: [
      { name: "Bir kishilik shinam xona", capacity: "1 nafar mehmon", areaSqm: 16, pricePerNight: "280 000 so'm" },
      { name: "Ikki kishilik bog' xonasi", capacity: "2 nafar mehmon", areaSqm: 22, pricePerNight: "450 000 so'm" },
    ],
    contact: {
      address: "Marg'ilon shahri, Yangi hayot MFY, 19-uy (namunaviy)",
      phone: "+998 90 555 21 30",
      email: "chorbog@guest-sample.uz",
    },
    amenities: [
      "Uy sharoitida nonushta",
      "Yozgi ayvon va so'ri",
      "Kir yuvish xizmati",
      "Bepul Wi-Fi",
    ],
  },
  {
    id: "rishton-ceramics-lodge",
    name: "Rishton Moviy Sopol Eco Lodge",
    district: "Rishton",
    stars: 3,
    categoryLabel: "Hunarmandchilik eko-lodji",
    priceRange: "340 000 – 590 000 so'm",
    minPriceUzs: 340000,
    isEco: true,
    ecoCertification: "Eko-Hunarmand Hamkori (namunaviy)",
    isSample: true,
    shortDescription:
      "Rishton kulolchilik markaziga piyoda masofada joylashgan, ekologik materiallar va quyosh energiyasiga tayangan mehmonxona.",
    fullDescription:
      "Rishton Moviy Sopol Eco Lodge (namunaviy yozuv) kulolchilik san'ati bilan tanishishni istagan mehmonlar uchun maxsus ishlab chiqilgan. Binoda tabiiy shamollatish tizimi va chiqindilarni kamaytirish qoidalari joriy qilingan.",
    roomTypes: [
      { name: "Sopol ustaxona xonasi", capacity: "2 nafar mehmon", areaSqm: 23, pricePerNight: "340 000 so'm" },
      { name: "Keng oilaviy xona", capacity: "3–4 nafar mehmon", areaSqm: 34, pricePerNight: "590 000 so'm" },
    ],
    contact: {
      address: "Rishton tumani, Toshkent ko'chasi, 38-uy (namunaviy)",
      phone: "+998 73 452 11 89",
      email: "info@rishtonlodge-sample.uz",
    },
    amenities: [
      "Kulolchilik ustaxonasiga bepul tashrif",
      "Veloturlar tashkil etish",
      "Mahalliy oshxona",
      "Wi-Fi",
    ],
    ecoFeatures: [
      "Quyosh kollektorlari orqali issiq suv",
      "Bir martalik plastikdan voz kechilgan",
    ],
  },
  {
    id: "vodil-chinor-eco",
    name: "Vodil Chinor Eko-Majmuasi",
    district: "Farg'ona shahri",
    stars: 4,
    categoryLabel: "Tog'oldi eko-kurorti",
    priceRange: "620 000 – 1 150 000 so'm",
    minPriceUzs: 620000,
    isEco: true,
    ecoCertification: "EarthCheck Standarti Asosida (namunaviy)",
    isSample: true,
    shortDescription:
      "\"Farg'ona\" turistik-rekreatsion zonasiga tutash hududda joylashgan, yashil arxitektura va sog'lomlashtirish xizmatlariga ega majmua.",
    fullDescription:
      "Vodil Chinor Eko-Majmuasi (namunaviy yozuv) shahardan janubdagi salqin tog'oldi yo'nalishida joylashgan. Majmua tabiiy landshaftga zarar yetkazmagan holda yog'och va mahalliy toshlardan qurilgan bo'lib, mehmonlarga ekologik yo'laklar va sog'lom ovqatlanish dasturlarini taklif etadi.",
    roomTypes: [
      { name: "Kottej Standart", capacity: "2 nafar mehmon", areaSqm: 30, pricePerNight: "620 000 so'm" },
      { name: "Tog' manzarali Eko-Villa", capacity: "4–5 nafar mehmon", areaSqm: 62, pricePerNight: "1 150 000 so'm" },
    ],
    contact: {
      address: "Farg'ona tumani / shahar janubiy yo'nalishi, Vodil trakti (namunaviy)",
      phone: "+998 73 229 77 00",
      email: "resort@vodilchinor-sample.uz",
    },
    amenities: [
      "Eko-so'qmoqlar va piyoda sayr marshrutlari",
      "Fitobar va dorivor giyohlar choyxonasi",
      "Bolalar o'yin maydonchasi",
      "Avtoturargoh",
    ],
    ecoFeatures: [
      "Tabiiy landshaft va daraxtlarni saqlab qolgan qurilish",
      "Chiqindilarni kompostlash tizimi",
    ],
  },
  {
    id: "quvasoy-soya-resort",
    name: "Quvasoy Tog' Havosi Resort",
    district: "Quvasoy",
    stars: 3,
    categoryLabel: "Dam olish maskani",
    priceRange: "410 000 – 720 000 so'm",
    minPriceUzs: 410000,
    isEco: true,
    ecoCertification: "Yashil Dam Olish Maskani (namunaviy)",
    isSample: true,
    shortDescription:
      "Quvasoyning so'lim dara yonbag'irlarida joylashgan, ekologik toza havo va oilaviy dam olishga ixtisoslashgan mehmonxona.",
    fullDescription:
      "Quvasoy Tog' Havosi Resort (namunaviy yozuv) yozgi mavsumda salqin iqlimi bilan ajralib turadi. Suv resurslarini tejash va hududdagi yashil hududlarni kengaytirish majmuaning asosiy ekologik siyosatidir.",
    roomTypes: [
      { name: "Ikki kishilik balkonli xona", capacity: "2 nafar mehmon", areaSqm: 24, pricePerNight: "410 000 so'm" },
      { name: "Oilaviy mansarda", capacity: "4 nafar mehmon", areaSqm: 42, pricePerNight: "720 000 so'm" },
    ],
    contact: {
      address: "Quvasoy shahri, Arsif yo'li, 12-km (namunaviy)",
      phone: "+998 73 372 40 15",
      email: "info@quvasoyresort-sample.uz",
    },
    amenities: [
      "Tog' sayri uchun yo'lboshchi",
      "Ochiq ayvon restorani",
      "Avtoturargoh",
      "Wi-Fi",
    ],
    ecoFeatures: [
      "Tomchilatib sug'orish tizimi",
      "Suvni ikkilamchi tozalash",
    ],
  },
  {
    id: "oltiariq-uzumzor-sanatorium",
    name: "Oltiariq Shifo & Agro Hotel",
    district: "Oltiariq",
    stars: 3,
    categoryLabel: "Sog'lomlashtirish mehmonxonasi",
    priceRange: "360 000 – 640 000 so'm",
    minPriceUzs: 360000,
    isEco: false,
    isSample: true,
    shortDescription:
      "Oltiariqning mashhur uzumzorlari orasida joylashgan sog'lomlashtirish va agroturizm yo'nalishidagi mehmonxona.",
    fullDescription:
      "Oltiariq Shifo & Agro Hotel (namunaviy yozuv) dam oluvchilarga fitoterapiya, mineral suv muolajalari hamda uzumchilik xo'jaliklariga tashriflarni birlashtirgan xizmatlarni taklif etadi.",
    roomTypes: [
      { name: "Standart davolanish xonasi", capacity: "2 nafar mehmon", areaSqm: 21, pricePerNight: "360 000 so'm" },
      { name: "Lyuks apartament", capacity: "3 nafar mehmon", areaSqm: 38, pricePerNight: "640 000 so'm" },
    ],
    contact: {
      address: "Oltiariq tumani, Hamzaobod ko'chasi, 8-uy (namunaviy)",
      phone: "+998 73 432 61 10",
      email: "agro@oltiariqshifo-sample.uz",
    },
    amenities: [
      "Sog'lomlashtirish muolajalari",
      "Uzumzor bog'iga ekskursiya",
      "Parhez taomlar menyusi",
      "Bepul avtoturargoh",
    ],
  },
  {
    id: "quva-shahriston-hotel",
    name: "Quva Shahriston Hotel",
    district: "Quva",
    stars: 3,
    categoryLabel: "Tarixiy-turistik mehmonxona",
    priceRange: "320 000 – 540 000 so'm",
    minPriceUzs: 320000,
    isEco: false,
    isSample: true,
    shortDescription:
      "Qadimiy Quva arxeologik majmuasi va Al-Farg'oniy yodgorlik bog'i yo'nalishida joylashgan qulay mehmonxona.",
    fullDescription:
      "Quva Shahriston Hotel (namunaviy yozuv) tarixiy-arxeologik sayohatlar hamda viloyat bo'ylab tranzit safar qilayotgan guruhlar uchun mo'ljallangan.",
    roomTypes: [
      { name: "Standart Twin", capacity: "2 nafar mehmon", areaSqm: 20, pricePerNight: "320 000 so'm" },
      { name: "Komfort Triple", capacity: "3 nafar mehmon", areaSqm: 28, pricePerNight: "540 000 so'm" },
    ],
    contact: {
      address: "Quva tumani, Al-Farg'oniy shoh ko'chasi, 55-uy (namunaviy)",
      phone: "+998 73 315 22 48",
      email: "reception@quvahotel-sample.uz",
    },
    amenities: [
      "Avtobus va yengil mashinalar uchun to'xtash joyi",
      "Ekskursiya byurosi",
      "Nonushta",
      "Wi-Fi",
    ],
  },
  {
    id: "sox-bulog-eco-house",
    name: "So'x Buloqlari Eco House",
    district: "So'x",
    stars: 2,
    categoryLabel: "Tog' eko-mehmon uyi",
    priceRange: "240 000 – 420 000 so'm",
    minPriceUzs: 240000,
    isEco: true,
    ecoCertification: "Tog' Ekoturizm Loyihasi (namunaviy)",
    isSample: true,
    shortDescription:
      "So'x tumanining baland tog' qishloqlaridan birida joylashgan, ekologik toza mahsulotlar va trekking xizmatiga ega mehmon uyi.",
    fullDescription:
      "So'x Buloqlari Eco House (namunaviy yozuv) tabiat qo'ynida sokinlik izlovchilar uchun yaratilgan. Mehmon uyi qayta tiklanuvchi kichik quyosh stansiyasi va mahalliy organik oshxona bilan ta'minlangan.",
    roomTypes: [
      { name: "An'anaviy tog' xonasi", capacity: "2 nafar mehmon", areaSqm: 18, pricePerNight: "240 000 so'm" },
      { name: "Guruhlar uchun keng xona", capacity: "4 nafar mehmon", areaSqm: 30, pricePerNight: "420 000 so'm" },
    ],
    contact: {
      address: "So'x tumani, Ravon qishlog'i, 4-uy (namunaviy)",
      phone: "+998 91 678 09 11",
      email: "sox@ecohouse-sample.uz",
    },
    amenities: [
      "Tog' trekking marshrutlari",
      "Mahalliy tabiiy sut va asal mahsulotlari",
      "Quyosh energiyasi yoritgichi",
    ],
    ecoFeatures: [
      "Minimal ekologik iz (Low-impact turizm)",
      "Mehmonlarni tabiatni asrash qoidalari bilan tanishtirish",
    ],
  },
];

export const ECO_POTENTIAL_ZONES = [
  {
    id: "fergana-trz",
    name: "\"Farg'ona\" turistik-rekreatsion zonasi",
    area: "2 396 ga",
    focus: "Tog'oldi rekreatsiya, sog'lomlashtirish kurortlari, eko-mehmonxonalar va sport-turizm klasteri",
    description:
      "Farg'ona tumanining Shohimardon, Vodil va Chimyon yo'nalishlarida tashkil etilayotgan ushbu yirik rekreatsion zona ekologik me'yorlarga mos zamonaviy mehmonxona va dam olish maskanlarini rivojlantirish uchun asosiy maydon hisoblanadi.",
  },
  {
    id: "markaziy-fargona",
    name: "\"Markaziy Farg'ona\" tabiat yodgorligi",
    area: "142,5 ga",
    focus: "Noyob qumli barxanlar, cho'l florasi va faunasi hamda ilmiy-ekologik marshrutlar",
    description:
      "Tabiiy landshaft va biologik xilma-xillikni saqlashga yo'naltirilgan muhofaza hududi bo'lib, uning atrofida faqat tabiatga zarar yetkazmaydigan kuzatuv va eko-turizm xizmatlarini yo'lga qo'yish ko'zda tutiladi.",
  },
] as const;

export const ECO_REQUIREMENTS: EcoRequirement[] = [
  {
    id: "energy",
    number: "01",
    title: "Energiya tejash va qayta tiklanuvchi energiya",
    summary:
      "Mehmonxona faoliyatida elektr va issiqlik energiyasi sarfini optimallashtirish hamda muqobil manbalarga o'tish.",
    criteria: [
      "Tom va yordamchi binolarda quyosh fotoelektr panellari hamda quyosh suv isitgichlarini o'rnatish",
      "Barcha xona va yo'laklarda LED yoritkichlar, harakat datchiklari va kalit-kartali avtomatik o'chirish tizimi",
      "Energiya samaradorligi A++ sinfidagi iqlim va maishiy texnikadan foydalanish",
    ],
  },
  {
    id: "water",
    number: "02",
    title: "Suvni tejash",
    summary:
      "Chuchuk suv resurslaridan oqilona foydalanish, isrofgarchilikni kamaytirish va suvni qayta ishlash.",
    criteria: [
      "Jo'mrak va dush moslamalarida suv oqimini me'yorlovchi aeratorlar o'rnatish",
      "Choyshab va sochiqlarni mehmonlarning xohishiga ko'ra har kuni emas, belgilangan tartibda almashtirish dasturi",
      "Yomg'ir suvi va tozalangan texnik suvni ko'kalamzorlashtirishda tomchilatib sug'orish uchun ishlatish",
    ],
  },
  {
    id: "waste",
    number: "03",
    title: "Chiqindilarni saralash va kamaytirish",
    summary:
      "Qattiq maishiy chiqindilar hajmini qisqartirish, qayta ishlash va bir martalik plastikdan voz kechish.",
    criteria: [
      "Qog'oz, shisha, plastik va organik chiqindilar uchun alohida saralash konteynerlari",
      "Xonalarda bir martalik plastik idishlar o'rniga qayta to'ldiriladigan shisha va keramika dispenserlar",
      "Oshxona organik chiqindilarini bog'dorchilik uchun kompost qilish amaliyoti",
    ],
  },
  {
    id: "materials",
    number: "04",
    title: "Mahalliy va ekologik toza materiallar",
    summary:
      "Qurilish, pardozlash va jihozlashda inson salomatligi hamda atrof-muhit uchun xavfsiz xomashyolarni tanlash.",
    criteria: [
      "Tabiiy yog'och, pishiq g'isht, mahalliy tosh, gips va toksik bo'lmagan suv asosli bo'yoqlar",
      "Marg'ilon va Farg'ona to'qimachilik korxonalarining tabiiy paxta va ipak matolaridan foydalanish",
      "Ekologik sertifikatga ega yuvish va tozalash vositalarini qo'llash",
    ],
  },
  {
    id: "local-economy",
    number: "05",
    title: "Mahalliy mahsulot va ish o'rinlari",
    summary:
      "Hududiy iqtisodiyotni qo'llab-quvvatlash, transport izini qisqartirish va mahalliy aholi bandligini oshirish.",
    criteria: [
      "Restoran menyusida Farg'ona vodiysi fermer xo'jaliklaridan olingan mavsumiy meva-sabzavotlarga ustuvorlik berish",
      "Xodimlar tarkibining kamida 75–80 foizini mahalliy aholi va turizm yo'nalishi bitiruvchilaridan shakllantirish",
      "Rishton kulolchiligi va Marg'ilon hunarmandchiligi mahsulotlarini mehmonxona ichida targ'ib qilish",
    ],
  },
  {
    id: "construction",
    number: "06",
    title: "Tabiatga zarar yetkazmaydigan qurilish",
    summary:
      "Hududning tabiiy relyefi, daraxtzorlari va suv havzalarini asragan holda barpo etish.",
    criteria: [
      "Mavjud ko'p yillik daraxtlar va yashil zonalarni kesmasdan me'moriy loyiha tuzish",
      "Tabiiy shamollatish va quyosh tushish burchagini hisobga oluvchi passiv arxitektura",
      "Shovqin va yorug'lik ifloslanishini minimal darajada ushlab turish",
    ],
  },
  {
    id: "education",
    number: "07",
    title: "Mehmonlarni ekologik tarbiyalash",
    summary:
      "Sayyohlarda atrof-muhitga mas'uliyatli munosabat va barqaror turizm madaniyatini shakllantirish.",
    criteria: [
      "Xonalarda suv va energiyani tejash bo'yicha o'zbek, rus va ingliz tillarida tushunarli eslatmalar",
      "Hududiy tabiat yodgorliklari bo'ylab ekologik odob qoidalari bilan tanishtiruvchi bukletlar",
      "Velosipedda sayr, daraxt ekish yoki mahalliy eko-turlarda ishtirok etish imkoniyati",
    ],
  },
  {
    id: "certifications",
    number: "08",
    title: "Xalqaro sertifikatlar (Green Key, EarthCheck) va milliy standartlar",
    summary:
      "Ekologik boshqaruv tizimini rasmiy audit va xalqaro mezonlar asosida tasdiqlash.",
    criteria: [
      "Green Key va EarthCheck kabi xalqaro eko-sertifikatlash dasturlarining 12–13 ta asosiy yo'nalishiga moslik",
      "O'zbekiston Respublikasi milliy standartlari (O'z DSt) va \"Turizm to'g'risida\"gi Qonun talablariga rioya qilish",
      "Har yili energiya, suv va chiqindi ko'rsatkichlari bo'yicha ichki ekologik audit o'tkazish",
    ],
  },
];

export const REFERENCE_SOURCES: ReferenceSource[] = [
  {
    id: "gov-uz",
    title: "O'zbekiston Respublikasi Hukumati portali (gov.uz)",
    url: "https://gov.uz",
    note: "Turizm va rekreatsion zonalarni rivojlantirishga oid rasmiy hujjatlar hamda davlat dasturlari.",
  },
  {
    id: "farstat-uz",
    title: "Farg'ona viloyati statistika boshqarmasi (farstat.uz)",
    url: "https://farstat.uz",
    note: "Viloyat hududlari kesimidagi ijtimoiy-iqtisodiy va joylashtirish vositalari statistik ma'lumotlari bazasi.",
  },
  {
    id: "uzbektourism",
    title: "O'zbekiston Respublikasi Turizm qo'mitasi",
    url: "https://uzbektourism.uz",
    note: "Mehmonxonalarni tasniflash, ekologik turizm standartlari va hududiy turistik salohiyat tahlillari.",
  },
  {
    id: "fergana-tourism",
    title: "Farg'ona viloyati Turizm boshqarmasi (tekshirilishi kerak bo'lgan birlamchi manba)",
    url: "https://gov.uz",
    note: "Hududiy tumanlar kesimidagi mehmonxonalar va o'rinlar sonini aniqlashtirish uchun asosiy idoraviy manba.",
  },
];
