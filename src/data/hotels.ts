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

export type AccommodationFacilityType =
  | "Mehmonxona"
  | "Biznes-mehmonxona"
  | "Hostel"
  | "Oilaviy mehmon uyi"
  | "Eko-dam olish maskani";

export interface BookingListingMeta {
  isListed: boolean;
  bookingName: string;
  bookingStars?: number;
  baseNightlyUsd: number;
  maxNightlyUsd: number;
  rating: number | null;
  reviewCount: number;
  breakfastIncluded: boolean;
  freeCancellation: boolean;
}

export interface Hotel {
  id: string;
  name: string;
  district: string;
  isMainCity: boolean;
  stars: number; // 0 = Toifasiz / Hostel / Oilaviy mehmon uyi
  facilityType: AccommodationFacilityType;
  categoryLabel: string;
  priceRange: string;
  minPriceUzs: number;
  isEco: boolean;
  ecoCertification?: string;
  halalStatus?: string;
  isSample: boolean;
  booking?: BookingListingMeta;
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
  isMainCity: boolean;
  totalObjects: number;
  hotelsCount: number;
  hostelsCount: number;
  guesthousesCount: number;
  sanatoriumCount: number;
  bedsCount: number;
  ecoCount: number;
  isSample: boolean;
  tourismFocus: string;
  description: string;
  mapX: number;
  mapY: number;
  mapRadius: number;
  lat: number;
  lng: number;
}

export interface AccommodationCategoryStat {
  id: string;
  name: string;
  shortName: string;
  objects: number;
  rooms: number;
  beds: number;
  sharePercent: number;
  colorLight: string;
  colorDark: string;
}

export interface StarBreakdownStat {
  id: string;
  label: string;
  count: number;
  bookingCount: number;
  sharePercent: number;
  republicCount: number;
  note: string;
  bookingNote: string;
}

export interface RoomBracketStat {
  bracket: string;
  count: number;
}

export interface YearlyComparisonStat {
  year: string;
  totalObjects: number;
  hotelsCount: number;
  guesthousesCount: number;
  hostelsCount: number;
  bedsCount: number;
  fourFiveStarLabel: string;
  statusLabel: string;
  note: string;
}

export interface SourceDocumentImage {
  id: string;
  title: string;
  caption: string;
  imagePath: string;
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
  title: "Farg'ona viloyatida turizm va joylashtirish vositalari",
  subtitle: "2025-yil 1-sentabr rasmiy statistikasi hamda 2023–2026-yillar dinamikasi",
  paragraphs: [
    "Respublika bo'yicha 14 ta hudud kesimidagi 2025-yil 1-sentabr holatiga ko'ra rasmiy hisobotda (jami 6 642 ta obyekt, 174 268 ta o'rin) Farg'ona viloyatida 396 ta joylashtirish vositasi, 3 351 ta xona va 7 581 ta o'rin qayd etilgan. Ushbu tarkibda oilaviy mehmon uylari (298 ta; 75,3%) yetakchilik qiladi, mehmonxonalar va ularga tenglashtirilgan obyektlar (apart-otel, butik-otel, motel, spa-mehmonxona) soni 45 tani (2 697 o'rin), hostellar 40 tani (1 613 o'rin), sanatoriy va sog'lomlashtirish maskanlari 11 tani (1 011 o'rin), boshqa vositalar esa 2 tani (73 o'rin) tashkil etadi.",
    "Mehmonxonalar toifasi va sig'imi bo'yicha 45 ta obyektning 5 tasi 3 yulduzli, 4 tasi 2 yulduzli bo'lib, rasmiy 4 va 5 yulduzli toifaga ega mehmonxonalar hozircha 0 tani tashkil etadi; qolgan 36 tasi toifalanmagan (shu jumladan yirik biznes, konferens va butik mehmonxonalar) toifasiga kiradi. Viloyatda turistlarga 232 ta xizmat ko'rsatuvchi subyekt (131 turoperator, 62 turagent, 39 gid-ekskursovod) faoliyat yuritib, Farg'ona, Qo'qon, Marg'ilon va Quvasoy shaharlarida zamonaviy hamda ekologik mehmondo'stlikka talab ortib bormoqda.",
  ],
} as const;

/**
 * 2025-yil 1-sentabr holatiga Farg'ona viloyatining rasmiy yig'ma ko'rsatkichlari
 * (Foydalanuvchi taqdim etgan 14-hududli rasmiy statistik jadvallardan olingan)
 */
export const FERGANA_OFFICIAL_2025 = {
  reportDate: "2025-yil 1-sentabr holatiga",
  regionRankOutOf14: 11,
  totalObjects: 396,
  totalRooms: 3351,
  totalBeds: 7581,
  republicTotalObjects: 6642,
  republicTotalBeds: 174268,
  hotelsTotal: 45,
  hotelRooms: 1370,
  hotelBeds: 2697,
  businessOrientedHotelsEstimate: 14,
  hostelsTotal: 40,
  hostelBeds: 1613,
  guesthousesTotal: 298,
  guesthouseBeds: 2187,
  sanatoriumsTotal: 11,
  sanatoriumBeds: 1011,
  othersTotal: 2,
  othersBeds: 73,
  serviceSubjectsTotal: 232,
  tourOperators: 131,
  tourAgents: 62,
  guides: 39,
  sanitationPointsBuiltOrRepaired: 19,
  officialGreenKeyHotelsCount: 0,
  officialHalalCertifiedHotelsCount: 0,
  ecoFriendlyEstimatedCount: 15,
  muslimFriendlyEstimatedCount: 28,
} as const;

export const ACCOMMODATION_BREAKDOWN_2025: AccommodationCategoryStat[] = [
  {
    id: "guesthouses",
    name: "Oilaviy mehmon uylari",
    shortName: "Oilaviy uylar",
    objects: 298,
    rooms: 952,
    beds: 2187,
    sharePercent: 75.3,
    colorLight: "#15803d",
    colorDark: "#34d399",
  },
  {
    id: "hotels",
    name: "Mehmonxona, apart-otel, butik, motel, spa",
    shortName: "Mehmonxonalar",
    objects: 45,
    rooms: 1370,
    beds: 2697,
    sharePercent: 11.4,
    colorLight: "#0f4c81",
    colorDark: "#38bdf8",
  },
  {
    id: "hostels",
    name: "Hostellar",
    shortName: "Hostellar",
    objects: 40,
    rooms: 505,
    beds: 1613,
    sharePercent: 10.1,
    colorLight: "#0284c7",
    colorDark: "#818cf8",
  },
  {
    id: "sanatoriums",
    name: "Sanatoriy va sog'lomlashtirish obyektlari",
    shortName: "Sanatoriylar",
    objects: 11,
    rooms: 493,
    beds: 1011,
    sharePercent: 2.8,
    colorLight: "#d97706",
    colorDark: "#fbbf24",
  },
  {
    id: "others",
    name: "Boshqa joylashtirish vositalari",
    shortName: "Boshqalar",
    objects: 2,
    rooms: 31,
    beds: 73,
    sharePercent: 0.5,
    colorLight: "#64748b",
    colorDark: "#94a3b8",
  },
];

export const BOOKING_STAR_AUDIT_2026 = {
  checkedAt: "2026-yil (Booking.com OTA tekshiruvi)",
  fiveStarCount: 0,
  fourStarCount: 1,
  fourStarHotelId: "asia-fergana",
  fourStarHotelName: "Asia Hotel Fergana",
  fourStarHotelRating: 8.8,
  note: "Booking.com platformasida Farg'ona viloyati bo'yicha 5 yulduzli mehmonxonalar 0 ta, 4 yulduzli toifada esa 1 ta mehmonxona — Asia Hotel Fergana (8.8/10) ko'rsatiladi (2025-yil 1-sentabr davlat reestrida esa 4*–5* rasmiy sertifikat hali 0 ta).",
} as const;

export const HOTEL_STAR_BREAKDOWN_2025: StarBreakdownStat[] = [
  {
    id: "5-star",
    label: "5 yulduzli (5*)",
    count: 0,
    bookingCount: 0,
    sharePercent: 0,
    republicCount: 7,
    note: "2025-yil 1-sentabr reestrida rasmiy 5* toifali mehmonxona qayd etilmagan",
    bookingNote: "Booking.com tekshiruvida ham Farg'ona viloyatida 5* mehmonxona mavjud emas (0 ta)",
  },
  {
    id: "4-star",
    label: "4 yulduzli (4*)",
    count: 0,
    bookingCount: 1,
    sharePercent: 0,
    republicCount: 16,
    note: "2025-yil 1-sentabr davlat reestrida rasmiy 4* sertifikat hali berilmagan",
    bookingNote: "Booking.com da Asia Hotel Fergana (8.8/10) 4 yulduzli mehmonxona sifatida ko'rsatilgan",
  },
  {
    id: "3-star",
    label: "3 yulduzli (3*)",
    count: 5,
    bookingCount: 6,
    sharePercent: 11.1,
    republicCount: 58,
    note: "Safir Hotel, Asia Fergana, Asmald Palace va xalqaro tarmoq standartidagi otellar",
    bookingNote: "Grand Fergana, Safir, Reikartz Marifat, City Fergana, Asmald Palace, Silk Road Kokand",
  },
  {
    id: "2-star",
    label: "2 yulduzli (2*)",
    count: 4,
    bookingCount: 3,
    sharePercent: 8.9,
    republicCount: 13,
    note: "Shahar va tuman markazlaridagi qulay o'rta segment mehmonxonalari",
    bookingNote: "Booking.com da 2* sifatida belgilangan mahalliy mehmonxonalar",
  },
  {
    id: "unrated",
    label: "Toifalanmagan (biznes, butik, apart-otel)",
    count: 36,
    bookingCount: 35,
    sharePercent: 80.0,
    republicCount: 1038,
    note: "45 ta mehmonxonaning 36 tasi (shu jumladan ~14 ta biznes-mehmonxona) yulduz tasnifisiz faoliyat yuritadi",
    bookingNote: "Booking.com da yulduzsiz butik-otel, biznes-otel va mehmon uyi sifatida joylashgan obyektlar",
  },
];

export const HOTEL_ROOM_CAPACITY_2025: RoomBracketStat[] = [
  { bracket: "1–10 xona", count: 5 },
  { bracket: "11–20 xona", count: 10 },
  { bracket: "21–30 xona", count: 10 },
  { bracket: "31–50 xona", count: 15 },
  { bracket: "51–100 xona", count: 4 },
  { bracket: "101–400 xona", count: 1 },
];

export const YEARLY_COMPARISON: YearlyComparisonStat[] = [
  {
    year: "2023",
    totalObjects: 235,
    hotelsCount: 49,
    guesthousesCount: 155,
    hostelsCount: 21,
    bedsCount: 5240,
    fourFiveStarLabel: "0 ta (4*–5*)",
    statusLabel: "Stat.uz + hududiy tahlil",
    note: "Stat.uz bazasida ~49 ta mehmonxona va o'xshash obyekt; oilaviy uylarni ro'yxatga olish boshlangan davr (jami baho namunaviy)",
  },
  {
    year: "2024",
    totalObjects: 325,
    hotelsCount: 55,
    guesthousesCount: 228,
    hostelsCount: 31,
    bedsCount: 6480,
    fourFiveStarLabel: "0 ta (4*–5*)",
    statusLabel: "Stat.uz + 2024 yakuni",
    note: "Yangi 3* mehmonxonalar (jumladan Safir Hotel) va yuzlab oilaviy mehmon uylarining qo'shilishi hisobiga keskin kengayish",
  },
  {
    year: "2025 (1-sen)",
    totalObjects: 396,
    hotelsCount: 45,
    guesthousesCount: 298,
    hostelsCount: 40,
    bedsCount: 7581,
    fourFiveStarLabel: "0 ta (rasmiy 4*–5*)",
    statusLabel: "Rasmiy hisobot (1-sentabr)",
    note: "Taqdim etilgan rasmiy jadval: 396 obyekt, 3 351 xona, 7 581 o'rin (45 mehmonxona, 298 oilaviy uy, 40 hostel, 11 sanatoriy, 2 boshqa)",
  },
  {
    year: "2026 (prognoz)",
    totalObjects: 445,
    hotelsCount: 54,
    guesthousesCount: 330,
    hostelsCount: 47,
    bedsCount: 8650,
    fourFiveStarLabel: "1 ta 4* (Booking) · 0 ta 5*",
    statusLabel: "2026-yil prognoz + Booking",
    note: "Booking.com da Asia Hotel Fergana 4* toifada (0 ta 5*); Reikartz City Fergana (2026 avgust) va Farg'ona TRZ loyihalari hisobiga o'sish",
  },
];

export const SOURCE_DOCUMENTS: SourceDocumentImage[] = [
  {
    id: "doc-1",
    title: "1-jadval. Joylashtirish vositalari hududlar kesimida (2025-yil 1-sentabr)",
    caption: "Respublika bo'yicha 14 hudud (11-qator — Farg'ona viloyati: 396 obyekt, 3 351 xona, 7 581 o'rin).",
    imagePath: "/assets/aistudio/IMG_9792_e102771b.jpeg",
  },
  {
    id: "doc-2",
    title: "2-jadval. Mehmonxonalar sig'imi va toifasi (yulduzlari) bo'yicha",
    caption: "Farg'ona viloyati: 45 ta mehmonxona, xona bracketlari (5/10/10/15/4/1) va yulduzlar (2*: 4, 3*: 5, 4*: 0, 5*: 0).",
    imagePath: "/assets/aistudio/IMG_9793_786d1841.jpeg",
  },
  {
    id: "doc-3",
    title: "3-jadval. Turistlarga xizmat ko'rsatuvchi subyektlar va sanitariya shoxobchalari",
    caption: "Farg'ona viloyati: 232 ta turizm subyekti (131 turoperator, 62 turagent, 39 gid) va 19 ta sanitariya-gigiyena shoxobchasi.",
    imagePath: "/assets/aistudio/IMG_9794_eac0a627.png",
  },
];

/**
 * 12 ta shahar va tuman bo'yicha taqsimot:
 * Viloyat jami ko'rsatkichlari 2025-yil 1-sentabr rasmiy jadvaliga teng (396 obyekt, 45 mehmonxona, 40 hostel, 298 oilaviy uy, 7 581 o'rin).
 * Tumanlar kesimidagi bo'linish esa o'quv tahlili uchun namunaviy sifatida keltirilgan.
 */
export const DISTRICT_STATS: DistrictStat[] = [
  {
    id: "fargona-shahri",
    name: "Farg'ona shahri",
    shortName: "Farg'ona sh.",
    isMainCity: true,
    totalObjects: 86,
    hotelsCount: 16,
    hostelsCount: 16,
    guesthousesCount: 52,
    sanatoriumCount: 2,
    bedsCount: 2380,
    ecoCount: 5,
    isSample: true,
    tourismFocus: "Ishbilarmonlik, MICE va biznes-mehmonxonalar markazi",
    description:
      "Viloyat markazi sifatida eng yirik biznes-mehmonxonalar (101+ xonali majmualar), xalqaro tarmoq otellari va hostellarning asosiy qismini jamlagan.",
    mapX: 525,
    mapY: 220,
    mapRadius: 24,
    lat: 40.3864,
    lng: 71.7864,
  },
  {
    id: "qoqon",
    name: "Qo'qon",
    shortName: "Qo'qon",
    isMainCity: true,
    totalObjects: 74,
    hotelsCount: 12,
    hostelsCount: 11,
    guesthousesCount: 50,
    sanatoriumCount: 1,
    bedsCount: 1590,
    ecoCount: 3,
    isSample: true,
    tourismFocus: "Tarixiy-madaniy, me'moriy va ziyorat turizmi",
    description:
      "Xudoyorxon saroyi, Jome masjidi va qadimiy hunarmandchilik mahallalari yaqinida joylashgan butik, biznes mehmonxonalar va hostellar markazi.",
    mapX: 195,
    mapY: 165,
    mapRadius: 22,
    lat: 40.5286,
    lng: 70.9425,
  },
  {
    id: "margilon",
    name: "Marg'ilon",
    shortName: "Marg'ilon",
    isMainCity: true,
    totalObjects: 62,
    hotelsCount: 7,
    hostelsCount: 6,
    guesthousesCount: 49,
    sanatoriumCount: 0,
    bedsCount: 1040,
    ecoCount: 4,
    isSample: true,
    tourismFocus: "Ipakchilik, etno-madaniy va hunarmandchilik turizmi",
    description:
      "Yodgorlik fabrikasi hamda an'anaviy atlas-adras ustaxonalari atrofidagi milliy uslubdagi mehmon uylari va shahar mehmonxonalari bilan ajralib turadi.",
    mapX: 500,
    mapY: 155,
    mapRadius: 20,
    lat: 40.4711,
    lng: 71.7247,
  },
  {
    id: "rishton",
    name: "Rishton",
    shortName: "Rishton",
    isMainCity: false,
    totalObjects: 36,
    hotelsCount: 2,
    hostelsCount: 2,
    guesthousesCount: 32,
    sanatoriumCount: 0,
    bedsCount: 420,
    ecoCount: 3,
    isSample: true,
    tourismFocus: "Kulolchilik va gastronomik turizm",
    description:
      "Mashhur kulollar ustaxonalari qoshidagi shinam oilaviy mehmon uylari va ekologik toza hovli-lodjlari bilan mashhur.",
    mapX: 355,
    mapY: 225,
    mapRadius: 18,
    lat: 40.3567,
    lng: 71.2847,
  },
  {
    id: "oltiariq",
    name: "Oltiariq",
    shortName: "Oltiariq",
    isMainCity: false,
    totalObjects: 28,
    hotelsCount: 2,
    hostelsCount: 1,
    guesthousesCount: 21,
    sanatoriumCount: 4,
    bedsCount: 590,
    ecoCount: 2,
    isSample: true,
    tourismFocus: "Sog'lomlashtirish, sanatoriy va agroturizm",
    description:
      "Uzumchilik va shifobaxsh suv manbalari negizida shakllangan sanatoriy-kurort va oilaviy dam olish obyektlari hududi.",
    mapX: 425,
    mapY: 185,
    mapRadius: 17,
    lat: 40.3917,
    lng: 71.4742,
  },
  {
    id: "quvasoy",
    name: "Quvasoy",
    shortName: "Quvasoy",
    isMainCity: true,
    totalObjects: 22,
    hotelsCount: 2,
    hostelsCount: 1,
    guesthousesCount: 17,
    sanatoriumCount: 2,
    bedsCount: 410,
    ecoCount: 2,
    isSample: true,
    tourismFocus: "Tog'oldi rekreatsiyasi, sanoat va eko-turizm",
    description:
      "Arsif, Karkidon va sharqiy tog'oldi yo'nalishlaridagi oilaviy mehmon uylari, dam olish maskanlari va sanatoriylar hududi.",
    mapX: 660,
    mapY: 255,
    mapRadius: 17,
    lat: 40.2972,
    lng: 71.9803,
  },
  {
    id: "sox",
    name: "So'x",
    shortName: "So'x",
    isMainCity: false,
    totalObjects: 24,
    hotelsCount: 1,
    hostelsCount: 0,
    guesthousesCount: 23,
    sanatoriumCount: 0,
    bedsCount: 260,
    ecoCount: 3,
    isSample: true,
    tourismFocus: "Tog' ekoturizmi va trekking",
    description:
      "Baland tog' manzaralari va buloqlar hisobiga oilaviy eko-mehmon uylari ulushi yuqori bo'lgan tuman.",
    mapX: 335,
    mapY: 345,
    mapRadius: 16,
    lat: 39.9617,
    lng: 71.1319,
  },
  {
    id: "quva",
    name: "Quva",
    shortName: "Quva",
    isMainCity: false,
    totalObjects: 21,
    hotelsCount: 1,
    hostelsCount: 1,
    guesthousesCount: 18,
    sanatoriumCount: 1,
    bedsCount: 295,
    ecoCount: 1,
    isSample: true,
    tourismFocus: "Arxeologik meros va agroturizm",
    description:
      "Qadimiy Quva shahristoni hamda bog'dorchilik an'analariga tayangan agro-turizm va kichik mehmonxona obyektlari mavjud.",
    mapX: 645,
    mapY: 165,
    mapRadius: 17,
    lat: 40.5222,
    lng: 72.0728,
  },
  {
    id: "beshariq",
    name: "Beshariq",
    shortName: "Beshariq",
    isMainCity: false,
    totalObjects: 12,
    hotelsCount: 1,
    hostelsCount: 1,
    guesthousesCount: 10,
    sanatoriumCount: 0,
    bedsCount: 175,
    ecoCount: 1,
    isSample: true,
    tourismFocus: "Tranzit va chegaraoldi xizmat turizmi",
    description:
      "Vodiyning g'arbiy darvozasida joylashgan yo'lbo'yi hostellari, mehmon uylari va sayyohlik servis nuqtalarini o'z ichiga oladi.",
    mapX: 100,
    mapY: 230,
    mapRadius: 15,
    lat: 40.4358,
    lng: 70.6103,
  },
  {
    id: "bogdod",
    name: "Bog'dod",
    shortName: "Bog'dod",
    isMainCity: false,
    totalObjects: 12,
    hotelsCount: 1,
    hostelsCount: 1,
    guesthousesCount: 10,
    sanatoriumCount: 0,
    bedsCount: 165,
    ecoCount: 1,
    isSample: true,
    tourismFocus: "Agroturizm va tabiat yodgorliklari",
    description:
      "Qishloq xo'jaligi an'analari va ekologik toza muhitga asoslangan mehmon uylari rivojlanib bormoqda.",
    mapX: 300,
    mapY: 165,
    mapRadius: 15,
    lat: 40.4647,
    lng: 71.2014,
  },
  {
    id: "dangara",
    name: "Dang'ara",
    shortName: "Dang'ara",
    isMainCity: false,
    totalObjects: 10,
    hotelsCount: 0,
    hostelsCount: 0,
    guesthousesCount: 9,
    sanatoriumCount: 1,
    bedsCount: 136,
    ecoCount: 1,
    isSample: true,
    tourismFocus: "Ekologik dam olish va qishloq turizmi",
    description:
      "Markaziy Farg'ona tabiiy landshaftlari va daryo bo'yi yo'nalishidagi ixcham mehmon uylari faoliyat yuritadi.",
    mapX: 180,
    mapY: 95,
    mapRadius: 15,
    lat: 40.5833,
    lng: 70.9167,
  },
  {
    id: "uchkoprik",
    name: "Uchko'prik",
    shortName: "Uchko'prik",
    isMainCity: false,
    totalObjects: 9,
    hotelsCount: 0,
    hostelsCount: 0,
    guesthousesCount: 7,
    sanatoriumCount: 0,
    bedsCount: 120,
    ecoCount: 1,
    isSample: true,
    tourismFocus: "Hunarmandchilik va tranzit turizm",
    description:
      "Qo'qon aglomeratsiyasiga yaqin joylashgan oilaviy mehmon uylari va an'anaviy mehmondo'stlik maskanlari.",
    mapX: 255,
    mapY: 195,
    mapRadius: 15,
    lat: 40.5439,
    lng: 71.0647,
  },
];

/**
 * Har bir shahardan (Farg'ona shahri, Qo'qon, Marg'ilon, Quvasoy) 5 tadan = 20 ta obyekt
 * + viloyatning qolgan 8 tumanidan 1 tadan = jami 28 ta joylashtirish obyekti
 */
export const HOTELS: Hotel[] = [
  // ================= FARG'ONA SHAHRI (5 ta) =================
  {
    id: "asia-fergana",
    name: "Asia Fergana Hotel",
    district: "Farg'ona shahri",
    isMainCity: true,
    stars: 3,
    facilityType: "Biznes-mehmonxona",
    categoryLabel: "Biznes-mehmonxona (3*)",
    priceRange: "680 000 – 1 250 000 so'm",
    minPriceUzs: 680000,
    isEco: false,
    halalStatus: "Muslim-friendly nonushta menyusi",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Asia Hotel Fergana",
      bookingStars: 4,
      baseNightlyUsd: 55,
      maxNightlyUsd: 105,
      rating: 8.8,
      reviewCount: 420,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Farg'ona shahri markazida joylashgan, Booking.com da 4* toifada (rasmiy reestrda 3*) ko'rsatiluvchi yirik biznes-mehmonxona.",
    fullDescription:
      "Asia Fergana Hotel ishbilarmon sayyohlar hamda xalqaro delegatsiyalarni qabul qilishga mo'ljallangan viloyatdagi eng taniqli mehmonxonalardan biridir. 2025-yil 1-sentabr davlat reestrida 3*, Booking.com va xalqaro bronlash portallarida esa 4 yulduzli (4*) toifada taqdim etiladi. Keng konferensiya zali, yopiq va ochiq hovuz hamda restorani mavjud.",
    roomTypes: [
      { name: "Standart bir kishilik", capacity: "1 nafar mehmon", areaSqm: 24, pricePerNight: "680 000 so'm" },
      { name: "Ikki kishilik Superior", capacity: "2 nafar mehmon", areaSqm: 32, pricePerNight: "890 000 so'm" },
      { name: "Biznes Lyuks", capacity: "2–3 nafar mehmon", areaSqm: 54, pricePerNight: "1 250 000 so'm" },
    ],
    contact: {
      address: "Farg'ona shahri, Alisher Navoiy ko'chasi, 26-uy",
      phone: "+998 73 244 00 10",
      email: "info@asiahotels.uz",
      website: "asiahotels.uz",
    },
    amenities: [
      "Konferensiya zali (120 o'rin)",
      "Ochiq va yopiq suzish havzasi",
      "Aeroportdan transfer xizmati",
      "Yuqori tezlikdagi Wi-Fi",
    ],
  },
  {
    id: "grand-fergana",
    name: "Grand Fergana Hotel",
    district: "Farg'ona shahri",
    isMainCity: true,
    stars: 0,
    facilityType: "Biznes-mehmonxona",
    categoryLabel: "Yirik biznes-mehmonxona (Toifasiz)",
    priceRange: "790 000 – 1 650 000 so'm",
    minPriceUzs: 790000,
    isEco: true,
    ecoCertification: "Energiya tejamkor tizimlar joriy etilgan (Green Key nomzodi)",
    halalStatus: "Halol tamoyilli oshxona va namozxona",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Grand Fergana Hotel",
      bookingStars: 3,
      baseNightlyUsd: 62,
      maxNightlyUsd: 135,
      rating: 8.9,
      reviewCount: 310,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Yangi Turon hududida joylashgan, yirik delegatsiyalar uchun mos keluvchi zamonaviy biznes-otel va kongress majmuasi.",
    fullDescription:
      "Grand Fergana Hotel yuqori sig'imli xonalari, zamonaviy SPA majmuasi hamda LED yoritish va aqlli iqlim boshqaruvi kabi energiya tejovchi yechimlari bilan ajralib turadi. 2025-yil reestrida rasmiy 4*/5* yulduz sertifikati hali rasmiylashtirilmagan bo'lsa-da, xizmat sifati yuqori biznes toifasiga mos.",
    roomTypes: [
      { name: "Standart King", capacity: "2 nafar mehmon", areaSqm: 28, pricePerNight: "790 000 so'm" },
      { name: "Deluxe Biznes", capacity: "2 nafar mehmon", areaSqm: 38, pricePerNight: "1 120 000 so'm" },
      { name: "Executive Suite", capacity: "3–4 nafar mehmon", areaSqm: 68, pricePerNight: "1 650 000 so'm" },
    ],
    contact: {
      address: "Farg'ona shahri, Yangi Turon ko'chasi, 48-uy",
      phone: "+998 73 241 55 90",
      email: "booking@grandfergana.uz",
    },
    amenities: [
      "Kongress va muzokaralar zali",
      "SPA va fitnes markazi",
      "Elektromobil quvvatlash shoxobchasi",
      "24/7 konsyerj xizmati",
    ],
    ecoFeatures: [
      "Kalit-kartali avtomatik elektr o'chirish tizimi",
      "Suv tejovchi aeratorlar va LED yoritkichlar",
    ],
  },
  {
    id: "safir-hotel-fergana",
    name: "Safir Hotel Fergana",
    district: "Farg'ona shahri",
    isMainCity: true,
    stars: 3,
    facilityType: "Mehmonxona",
    categoryLabel: "Shahar mehmonxonasi (3*)",
    priceRange: "520 000 – 940 000 so'm",
    minPriceUzs: 520000,
    isEco: false,
    halalStatus: "Halol sertifikatlanmagan, halol taomlar mavjud",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Safir Hotel Fergana",
      baseNightlyUsd: 50,
      maxNightlyUsd: 85,
      rating: 9.1,
      reviewCount: 195,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "2024-yilda foydalanishga topshirilgan, zamonaviy interyer va shved stoli nonushtasiga ega 3 yulduzli mehmonxona.",
    fullDescription:
      "Safir Hotel 2024–2025-yillarda Farg'ona viloyatida ochilgan zamonaviy tasniflangan 3 yulduzli mehmonxonalardan biridir. O'z DSt 3296 ballik tizimi asosida mehmonlarga qulay xona jihozlari va tezkor servis taqdim etadi.",
    roomTypes: [
      { name: "Standart Twin", capacity: "2 nafar mehmon", areaSqm: 22, pricePerNight: "520 000 so'm" },
      { name: "Komfort Double", capacity: "2 nafar mehmon", areaSqm: 29, pricePerNight: "710 000 so'm" },
      { name: "Junior Suite", capacity: "3 nafar mehmon", areaSqm: 44, pricePerNight: "940 000 so'm" },
    ],
    contact: {
      address: "Farg'ona shahri, Ma'rifat ko'chasi, 18-uy",
      phone: "+998 73 244 88 20",
      email: "info@safirhotel.uz",
    },
    amenities: [
      "Shved stoli nonushta",
      "Bepul avtoturargoh",
      "Tezkor Wi-Fi",
      "Aeroport transferi",
    ],
  },
  {
    id: "reikartz-marifat",
    name: "Reikartz Marifat Fergana",
    district: "Farg'ona shahri",
    isMainCity: true,
    stars: 3,
    facilityType: "Biznes-mehmonxona",
    categoryLabel: "Tarmoq biznes-mehmonxonasi (3*)",
    priceRange: "580 000 – 1 050 000 so'm",
    minPriceUzs: 580000,
    isEco: true,
    ecoCertification: "Tarmoq energiya va chiqindi kamaytirish protokoli",
    halalStatus: "Muslim-friendly sharoitlar",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Reikartz Marifat Fergana",
      baseNightlyUsd: 48,
      maxNightlyUsd: 88,
      rating: 9.0,
      reviewCount: 280,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Xalqaro Reikartz Hotel Group tarmog'iga kiruvchi, korporativ standartlar asosida ishlovchi 3 yulduzli shahar mehmonxonasi.",
    fullDescription:
      "Reikartz Marifat Fergana xalqaro tarmoq boshqaruvi asosida barqaror sifat, qulay ishchi maydonlar va energiya samaradorligi protokollarini qo'llaydi. Xizmat safaridagi mutaxassislar va xorijiy turistlar orasida talabgir.",
    roomTypes: [
      { name: "Klassik Single", capacity: "1 nafar mehmon", areaSqm: 20, pricePerNight: "580 000 so'm" },
      { name: "Superior Biznes", capacity: "2 nafar mehmon", areaSqm: 28, pricePerNight: "790 000 so'm" },
      { name: "Lyuks", capacity: "2–3 nafar mehmon", areaSqm: 45, pricePerNight: "1 050 000 so'm" },
    ],
    contact: {
      address: "Farg'ona shahri, Mustaqillik ko'chasi, 42-uy",
      phone: "+998 78 113 19 00",
      email: "fergana@reikartz.uz",
      website: "reikartz.uz",
    },
    amenities: [
      "Xalqaro tarmoq xizmat standartlari",
      "Biznes-uchrashuv xonasi",
      "Restoran va kofe-bar",
      "Kir yuvish va dazmollash xizmati",
    ],
    ecoFeatures: [
      "Sochiqlarni ixtiyoriy almashtirish dasturi",
      "Qog'ozsiz elektron chek-in tizimi",
    ],
  },
  {
    id: "tantana-hotel-fergana",
    name: "Tantana Hotel",
    district: "Farg'ona shahri",
    isMainCity: true,
    stars: 0,
    facilityType: "Mehmonxona",
    categoryLabel: "Dam olish-biznes mehmonxonasi (Toifasiz)",
    priceRange: "460 000 – 880 000 so'm",
    minPriceUzs: 460000,
    isEco: false,
    halalStatus: "Halol taomlar menyusi",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Tantana Hotel",
      baseNightlyUsd: 40,
      maxNightlyUsd: 72,
      rating: 8.6,
      reviewCount: 145,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Keng hovli, ochiq suzish havzasi va oilaviy hamda guruhli sayyohlarga mos xizmatlarga ega shahar mehmonxonasi.",
    fullDescription:
      "Tantana Hotel shahar markazidan qulay masofada joylashgan bo'lib, keng yashil hudud, yozgi ayvon va milliy oshxona xizmatlarini birlashtiradi.",
    roomTypes: [
      { name: "Standart Double", capacity: "2 nafar mehmon", areaSqm: 24, pricePerNight: "460 000 so'm" },
      { name: "Oilaviy Triple", capacity: "3 nafar mehmon", areaSqm: 34, pricePerNight: "690 000 so'm" },
      { name: "VIP Apartament", capacity: "4 nafar mehmon", areaSqm: 52, pricePerNight: "880 000 so'm" },
    ],
    contact: {
      address: "Farg'ona shahri, B. Marg'iloniy ko'chasi, 90-uy",
      phone: "+998 73 243 12 45",
      email: "info@tantanahotel-sample.uz",
    },
    amenities: [
      "Ochiq suzish havzasi",
      "Milliy va Yevropa taomlari restorani",
      "Bepul avtoturargoh",
      "Wi-Fi",
    ],
  },

  // ================= QO'QON SHAHRI (5 ta) =================
  {
    id: "asmald-palace-kokand",
    name: "Asmald Palace Hotel",
    district: "Qo'qon",
    isMainCity: true,
    stars: 3,
    facilityType: "Biznes-mehmonxona",
    categoryLabel: "Klassik biznes-otel (3*)",
    priceRange: "540 000 – 990 000 so'm",
    minPriceUzs: 540000,
    isEco: true,
    ecoCertification: "Bog' hududini tomchilatib sug'orish va quyosh isitish tizimi",
    halalStatus: "Muslim-friendly xizmat",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Asmald Palace Hotel",
      baseNightlyUsd: 50,
      maxNightlyUsd: 90,
      rating: 8.7,
      reviewCount: 380,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Qo'qonning eng taniqli mehmonxonalaridan biri: keng hovuz, ko'kalamzor bog' va yuqori darajadagi mehmondo'stlik.",
    fullDescription:
      "Asmald Palace Hotel Xudoyorxon saroyi va tarixiy markazga yaqin joylashgan. Milliy me'moriy bezaklar bilan uyg'unlashgan zamonaviy biznes-xizmatlar va yozgi dam olish hududi mavjud.",
    roomTypes: [
      { name: "Klassik Double", capacity: "2 nafar mehmon", areaSqm: 26, pricePerNight: "540 000 so'm" },
      { name: "Bog' manzarali Deluxe", capacity: "2–3 nafar mehmon", areaSqm: 36, pricePerNight: "780 000 so'm" },
      { name: "Saroy Lyuks", capacity: "4 nafar mehmon", areaSqm: 56, pricePerNight: "990 000 so'm" },
    ],
    contact: {
      address: "Qo'qon shahri, Yangi hayot ko'chasi, 45-uy",
      phone: "+998 73 543 91 04",
      email: "info@asmaldpalace.uz",
    },
    amenities: [
      "Ochiq suzish havzasi va bog'",
      "Konferensiya xonasi",
      "Restoran va ayvon",
      "Bepul avtoturargoh",
    ],
    ecoFeatures: [
      "Ichki bog'ni tomchilatib sug'orish",
      "Quyosh kollektorlari yordamida suv isitish",
    ],
  },
  {
    id: "reikartz-grand-kokand",
    name: "Reikartz Grand Kokand",
    district: "Qo'qon",
    isMainCity: true,
    stars: 0,
    facilityType: "Biznes-mehmonxona",
    categoryLabel: "Tarmoq biznes-mehmonxonasi (Toifasiz)",
    priceRange: "560 000 – 1 080 000 so'm",
    minPriceUzs: 560000,
    isEco: false,
    halalStatus: "Halol nonushta opsiyasi",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Reikartz Grand Kokand",
      baseNightlyUsd: 60,
      maxNightlyUsd: 105,
      rating: 9.0,
      reviewCount: 250,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Qo'qon markazida xalqaro tarmoq standartlarida xizmat ko'rsatuvchi zamonaviy shahar biznes-mehmonxonasi.",
    fullDescription:
      "Reikartz Grand Kokand ishbilarmonlik tashriflari va madaniy sayohatlar uchun moslashtirilgan zamonaviy xonalar, anjuman xizmati hamda 24/7 qabulxona bilan jihozlangan.",
    roomTypes: [
      { name: "Standart Biznes", capacity: "2 nafar mehmon", areaSqm: 23, pricePerNight: "560 000 so'm" },
      { name: "Superior", capacity: "2 nafar mehmon", areaSqm: 31, pricePerNight: "810 000 so'm" },
      { name: "Suite", capacity: "3–4 nafar mehmon", areaSqm: 49, pricePerNight: "1 080 000 so'm" },
    ],
    contact: {
      address: "Qo'qon shahri, Turkiston ko'chasi, 28-uy",
      phone: "+998 78 113 19 10",
      email: "kokand@reikartz.uz",
    },
    amenities: [
      "Konferens-xizmatlar",
      "Shved stoli nonushta",
      "Tezkor Wi-Fi",
      "Transfer xizmati",
    ],
  },
  {
    id: "silk-road-kokand",
    name: "Silk Road Kokand Hotel",
    district: "Qo'qon",
    isMainCity: true,
    stars: 3,
    facilityType: "Mehmonxona",
    categoryLabel: "Madaniy-turistik mehmonxona (3*)",
    priceRange: "420 000 – 760 000 so'm",
    minPriceUzs: 420000,
    isEco: false,
    halalStatus: "Muslim-friendly sharoitlar",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Silk Road Kokand Hotel",
      baseNightlyUsd: 70,
      maxNightlyUsd: 110,
      rating: 9.2,
      reviewCount: 175,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Tarixiy obidalarga piyoda masofada joylashgan, sayyohlik guruhlari orasida ommabop 3 yulduzli mehmonxona.",
    fullDescription:
      "Silk Road Kokand Hotel Buyuk Ipak yo'li sayyohlik yo'nalishlari bo'yicha harakatlanuvchi guruhlar uchun qulay joylashuv va shinam xonalarni taklif etadi.",
    roomTypes: [
      { name: "Standart Twin", capacity: "2 nafar mehmon", areaSqm: 22, pricePerNight: "420 000 so'm" },
      { name: "Komfort Triple", capacity: "3 nafar mehmon", areaSqm: 30, pricePerNight: "610 000 so'm" },
      { name: "Oilaviy xona", capacity: "4 nafar mehmon", areaSqm: 40, pricePerNight: "760 000 so'm" },
    ],
    contact: {
      address: "Qo'qon shahri, Turkiston ko'chasi, 65-uy",
      phone: "+998 73 542 33 70",
      email: "stay@silkroadkokand-sample.uz",
    },
    amenities: [
      "Ekskursiya va gid xizmati",
      "Nonushta",
      "Avtobuslar uchun to'xtash joyi",
      "Wi-Fi",
    ],
  },
  {
    id: "qasr-hotel-kokand",
    name: "Qasr Hotel Kokand",
    district: "Qo'qon",
    isMainCity: true,
    stars: 0,
    facilityType: "Mehmonxona",
    categoryLabel: "Shahar mehmonxonasi (Toifasiz)",
    priceRange: "380 000 – 690 000 so'm",
    minPriceUzs: 380000,
    isEco: false,
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Qasr Hotel",
      baseNightlyUsd: 35,
      maxNightlyUsd: 60,
      rating: 8.2,
      reviewCount: 95,
      breakfastIncluded: true,
      freeCancellation: false,
    },
    shortDescription:
      "Qo'qon markazida qulay narx va zamonaviy xonalarni taklif etuvchi toza va shinam mehmonxona.",
    fullDescription:
      "Qasr Hotel oilaviy sayyohlar va individual mehmonlar uchun sokin muhit, qulay transport bog'lamasi hamda milliy mehmondo'stlik muhitini yaratgan.",
    roomTypes: [
      { name: "Standart xona", capacity: "2 nafar mehmon", areaSqm: 21, pricePerNight: "380 000 so'm" },
      { name: "Yarim Lyuks", capacity: "3 nafar mehmon", areaSqm: 34, pricePerNight: "690 000 so'm" },
    ],
    contact: {
      address: "Qo'qon shahri, Turkiston ko'chasi, 102-uy",
      phone: "+998 73 541 80 15",
      email: "qasr@kokandhotel-sample.uz",
    },
    amenities: [
      "Nonushta xonasi",
      "24/7 qabulxona",
      "Bepul Wi-Fi",
      "Avtoturargoh",
    ],
  },
  {
    id: "rohat-hostel-kokand",
    name: "Rohat Hostel Kokand",
    district: "Qo'qon",
    isMainCity: true,
    stars: 0,
    facilityType: "Hostel",
    categoryLabel: "Byudjet hostel (Toifasiz)",
    priceRange: "110 000 – 260 000 so'm",
    minPriceUzs: 110000,
    isEco: true,
    ecoCertification: "Bir martalik plastikni kamaytirish siyosati (namunaviy)",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Rohat Hostel",
      baseNightlyUsd: 12,
      maxNightlyUsd: 24,
      rating: 8.0,
      reviewCount: 160,
      breakfastIncluded: false,
      freeCancellation: true,
    },
    shortDescription:
      "Qo'qondagi 40 ta viloyat hostellari qatoriga kiruvchi, talabalar va mustaqil sayohatchilar uchun hamyonbop hostel.",
    fullDescription:
      "Rohat Hostel umumiy oshxona, kir yuvish hududi, alohida shkafchalar va shinam dam olish burchagi bilan jihozlangan byudjet joylashtirish maskani.",
    roomTypes: [
      { name: "6 kishilik umumiy xonada o'rin", capacity: "1 nafar mehmon", areaSqm: 26, pricePerNight: "110 000 so'm" },
      { name: "Ikki kishilik alohida xona", capacity: "2 nafar mehmon", areaSqm: 16, pricePerNight: "260 000 so'm" },
    ],
    contact: {
      address: "Qo'qon shahri, Istiqlol ko'chasi, 19-uy",
      phone: "+998 90 365 44 12",
      email: "rohat@hostel-sample.uz",
    },
    amenities: [
      "Umumiy oshxona va choy burchagi",
      "Velosiped saqlash joyi",
      "Bepul Wi-Fi",
    ],
    ecoFeatures: [
      "Qayta ishlanadigan chiqindilarni saralash",
      "Ichimlik suvi filtri (plastik idishsiz)",
    ],
  },

  // ================= MARG'ILON SHAHRI (5 ta) =================
  {
    id: "diyor-hotel-margilon",
    name: "Diyor Hotel Margilon",
    district: "Marg'ilon",
    isMainCity: true,
    stars: 0,
    facilityType: "Biznes-mehmonxona",
    categoryLabel: "Shahar mehmonxonasi (Toifasiz)",
    priceRange: "460 000 – 850 000 so'm",
    minPriceUzs: 460000,
    isEco: false,
    halalStatus: "Halol nonushta taqdim etiladi",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Diyor Hotel",
      baseNightlyUsd: 38,
      maxNightlyUsd: 70,
      rating: 8.5,
      reviewCount: 130,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Xiyobon ko'chasida joylashgan, Marg'ilondagi eng mashhur va yuqori baholangan shahar mehmonxonalaridan biri.",
    fullDescription:
      "Diyor Hotel Margilon sayyohlar va xizmat safaridagi mehmonlar uchun qulay joylashuv, sifatli nonushta hamda keng xonalarni taklif etadi.",
    roomTypes: [
      { name: "Standart Double", capacity: "2 nafar mehmon", areaSqm: 24, pricePerNight: "460 000 so'm" },
      { name: "Komfort Triple", capacity: "3 nafar mehmon", areaSqm: 32, pricePerNight: "640 000 so'm" },
      { name: "Lyuks", capacity: "3–4 nafar mehmon", areaSqm: 46, pricePerNight: "850 000 so'm" },
    ],
    contact: {
      address: "Marg'ilon shahri, Xiyobon ko'chasi, 15-uy",
      phone: "+998 73 253 90 00",
      email: "info@diyorhotel-sample.uz",
    },
    amenities: [
      "Nonushta (milliy va Yevropa)",
      "Muzokara xonasi",
      "Bepul avtoturargoh",
      "Wi-Fi",
    ],
  },
  {
    id: "atlas-hotel-margilon",
    name: "Atlas Hotel Margilon",
    district: "Marg'ilon",
    isMainCity: true,
    stars: 0,
    facilityType: "Mehmonxona",
    categoryLabel: "Zamonaviy mehmonxona (Toifasiz)",
    priceRange: "440 000 – 820 000 so'm",
    minPriceUzs: 440000,
    isEco: false,
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Atlas Hotel",
      baseNightlyUsd: 40,
      maxNightlyUsd: 70,
      rating: 8.3,
      reviewCount: 210,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Marg'ilon markazida hovuz va dam olish hududiga ega, milliy atlas bezaklari uyg'unlashgan mehmonxona.",
    fullDescription:
      "Atlas Hotel Marg'ilon ipakchilik an'analaridan ilhomlangan interyer dizayni hamda qulay dam olish imkoniyatlari bilan ajralib turadi.",
    roomTypes: [
      { name: "Atlas Standart", capacity: "2 nafar mehmon", areaSqm: 23, pricePerNight: "440 000 so'm" },
      { name: "Deluxe", capacity: "2–3 nafar mehmon", areaSqm: 34, pricePerNight: "820 000 so'm" },
    ],
    contact: {
      address: "Marg'ilon shahri, Turkiston ko'chasi, 88-uy",
      phone: "+998 73 253 41 20",
      email: "stay@atlashotel-sample.uz",
    },
    amenities: [
      "Suzish havzasi",
      "Restoran",
      "Ekskursiya tashkil etish",
      "Wi-Fi",
    ],
  },
  {
    id: "uvaysiy-hotel-margilon",
    name: "Uvaysiy Hotel",
    district: "Marg'ilon",
    isMainCity: true,
    stars: 2,
    facilityType: "Mehmonxona",
    categoryLabel: "Milliy-tarixiy mehmonxona (2*)",
    priceRange: "350 000 – 590 000 so'm",
    minPriceUzs: 350000,
    isEco: false,
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Uvaysiy Family Guest House",
      baseNightlyUsd: 35,
      maxNightlyUsd: 50,
      rating: 8.8,
      reviewCount: 115,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "To'ralar ko'chasida joylashgan, Marg'ilon adabiy-madaniy muhiti ruhidagi 2 yulduzli tasniflangan mehmonxona.",
    fullDescription:
      "Uvaysiy Hotel viloyatdagi 4 ta rasmiy 2 yulduzli mehmonxona toifasiga mos keluvchi obyektlar namunasidir. Madaniy-ma'rifiy turizm vakillari uchun qulay.",
    roomTypes: [
      { name: "Standart Twin", capacity: "2 nafar mehmon", areaSqm: 20, pricePerNight: "350 000 so'm" },
      { name: "Komfort xona", capacity: "3 nafar mehmon", areaSqm: 28, pricePerNight: "590 000 so'm" },
    ],
    contact: {
      address: "Marg'ilon shahri, To'ralar ko'chasi, 123-uy",
      phone: "+998 73 254 11 08",
      email: "uvaysiy@margilon-sample.uz",
    },
    amenities: [
      "Milliy choyxona",
      "Nonushta",
      "Bepul Wi-Fi",
    ],
  },
  {
    id: "jomiy-guest-house",
    name: "Jomiy Guest House (Yodgorlik yo'nalishi)",
    district: "Marg'ilon",
    isMainCity: true,
    stars: 0,
    facilityType: "Oilaviy mehmon uyi",
    categoryLabel: "Oilaviy eko-mehmon uyi (Toifasiz)",
    priceRange: "260 000 – 450 000 so'm",
    minPriceUzs: 260000,
    isEco: true,
    ecoCertification: "Tabiiy paxta-ipak matolar va mahalliy oziq-ovqat amaliyoti",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Jomiy Guest House",
      baseNightlyUsd: 25,
      maxNightlyUsd: 40,
      rating: 9.1,
      reviewCount: 240,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Yodgorlik ipak fabrikasi yaqinida joylashgan, chet ellik sayyohlar orasida yuqori reytingga ega milliy mehmon uyi.",
    fullDescription:
      "Jomiy Guest House Marg'ilonning 298 ta viloyat oilaviy mehmon uylaridan biri sifatida hunarmandchilik mahorat darslari va ekologik toza mahalla muhitini taqdim etadi.",
    roomTypes: [
      { name: "Milliy hovli xonasi", capacity: "2 nafar mehmon", areaSqm: 19, pricePerNight: "260 000 so'm" },
      { name: "Ayvonli oilaviy xona", capacity: "3–4 nafar mehmon", areaSqm: 27, pricePerNight: "450 000 so'm" },
    ],
    contact: {
      address: "Marg'ilon shahri, B. Marg'iloniy ko'chasi yaqini",
      phone: "+998 90 555 21 30",
      email: "jomiy@guesthouse-sample.uz",
    },
    amenities: [
      "Uy sharoitida organik nonushta",
      "Ipak to'qish ustaxonasiga tashrif",
      "Yozgi so'ri va bog'",
    ],
    ecoFeatures: [
      "Kimyoviy bo'yoqsiz tabiiy choyshablar",
      "Mahalliy fermerlardan olingan oziq-ovqat",
    ],
  },
  {
    id: "hostel-farovon-margilon",
    name: "Hostel Farovon Margilon",
    district: "Marg'ilon",
    isMainCity: true,
    stars: 0,
    facilityType: "Hostel",
    categoryLabel: "Byudjet hostel (Toifasiz)",
    priceRange: "100 000 – 240 000 so'm",
    minPriceUzs: 100000,
    isEco: false,
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "Hostel Farovon",
      baseNightlyUsd: 11,
      maxNightlyUsd: 22,
      rating: 9.0,
      reviewCount: 310,
      breakfastIncluded: true,
      freeCancellation: true,
    },
    shortDescription:
      "Byudjet asosida sayohat qiluvchi yosh turistlar va tadqiqotchilar uchun mo'ljallangan qulay hostel.",
    fullDescription:
      "Hostel Farovon shahar transport tugunlariga yaqin joylashgan bo'lib, hamyonbop narxlarda toza yotoqxona va umumiy muloqot maydonini taqdim etadi.",
    roomTypes: [
      { name: "Umumiy xonada yotoq o'rni", capacity: "1 nafar mehmon", areaSqm: 24, pricePerNight: "100 000 so'm" },
      { name: "Shaxsiy ikki kishilik xona", capacity: "2 nafar mehmon", areaSqm: 15, pricePerNight: "240 000 so'm" },
    ],
    contact: {
      address: "Marg'ilon shahri, Mustaqillik ko'chasi, 31-uy",
      phone: "+998 91 122 34 50",
      email: "farovon@hostel-sample.uz",
    },
    amenities: [
      "Umumiy oshxona",
      "Kir yuvish mashinasi",
      "Wi-Fi",
    ],
  },

  // ================= QUVASOY SHAHRI (5 ta) =================
  {
    id: "u-mariny-quvasoy",
    name: "Family Guest House \"U Mariny\"",
    district: "Quvasoy",
    isMainCity: true,
    stars: 0,
    facilityType: "Oilaviy mehmon uyi",
    categoryLabel: "Rasmiy oilaviy mehmon uyi (Toifasiz)",
    priceRange: "220 000 – 380 000 so'm",
    minPriceUzs: 220000,
    isEco: true,
    ecoCertification: "Yashil bog' va chiqindini saralash (mahalliy amaliyot)",
    isSample: false,
    booking: {
      isListed: true,
      bookingName: "U Mariny Guest House",
      baseNightlyUsd: 20,
      maxNightlyUsd: 35,
      rating: 8.6,
      reviewCount: 64,
      breakfastIncluded: true,
      freeCancellation: false,
    },
    shortDescription:
      "Quvasoy shahrida rasmiy ro'yxatdan o'tgan mashhur oilaviy mehmon uyi, mehmondo'st muhit va uy taomlari bilan.",
    fullDescription:
      "Quvasoy sanoat va tog'oldi shahri bo'lgani sababli yirik brend otellar ko'p emas, shu bois rasmiy ro'yxatdan o'tgan oilaviy mehmon uylari asosiy joylashtirish bazasini tashkil etadi.",
    roomTypes: [
      { name: "Shinam bir kishilik xona", capacity: "1 nafar mehmon", areaSqm: 16, pricePerNight: "220 000 so'm" },
      { name: "Oilaviy bog' xonasi", capacity: "2–3 nafar mehmon", areaSqm: 24, pricePerNight: "380 000 so'm" },
    ],
    contact: {
      address: "Quvasoy shahri, markaziy MFY hududi",
      phone: "+998 73 372 19 40",
      email: "umariny@quvasoy-sample.uz",
    },
    amenities: [
      "Uy sharoitida nonushta",
      "Soya-salqin hovli",
      "Avtoturargoh",
      "Wi-Fi",
    ],
    ecoFeatures: [
      "Mevali bog' va mahalliy ekologik mahsulotlar",
      "LED yoritkichlar",
    ],
  },
  {
    id: "quvasoy-tog-havosi",
    name: "Quvasoy Tog' Havosi Resort",
    district: "Quvasoy",
    isMainCity: true,
    stars: 2,
    facilityType: "Eko-dam olish maskani",
    categoryLabel: "Tog'oldi dam olish maskani (2* · namunaviy)",
    priceRange: "410 000 – 720 000 so'm",
    minPriceUzs: 410000,
    isEco: true,
    ecoCertification: "Yashil Dam Olish Maskani (namunaviy)",
    isSample: true,
    shortDescription:
      "Quvasoyning so'lim dara yonbag'irlarida joylashgan, ekologik toza havo va oilaviy dam olishga ixtisoslashgan maskan.",
    fullDescription:
      "Quvasoy Tog' Havosi Resort (namunaviy yozuv) yozgi mavsumda salqin tog' iqlimi, tomchilatib sug'oriladigan yashil hududi va suvni tejash texnologiyalari bilan ajralib turadi.",
    roomTypes: [
      { name: "Balkonli Standart", capacity: "2 nafar mehmon", areaSqm: 24, pricePerNight: "410 000 so'm" },
      { name: "Oilaviy Mansarda", capacity: "4 nafar mehmon", areaSqm: 42, pricePerNight: "720 000 so'm" },
    ],
    contact: {
      address: "Quvasoy shahri, Arsif yo'li, 12-km (namunaviy)",
      phone: "+998 73 372 40 15",
      email: "info@quvasoyresort-sample.uz",
    },
    amenities: [
      "Tog' sayri marshrutlari",
      "Ochiq ayvon restorani",
      "Avtoturargoh",
    ],
    ecoFeatures: [
      "Suvni ikkilamchi tozalash va bog' sug'orish",
      "Quyosh suv isitish panellari",
    ],
  },
  {
    id: "quvasoy-soy-hotel",
    name: "Quvasoy Soy Mehmonxonasi",
    district: "Quvasoy",
    isMainCity: true,
    stars: 2,
    facilityType: "Mehmonxona",
    categoryLabel: "Shahar mehmonxonasi (2* · namunaviy)",
    priceRange: "310 000 – 530 000 so'm",
    minPriceUzs: 310000,
    isEco: false,
    isSample: true,
    shortDescription:
      "Quvasoyga ish safariga keluvchi mutaxassislar hamda sanoat korxonalari mehmonlari uchun mo'ljallangan mehmonxona.",
    fullDescription:
      "Quvasoy Soy Mehmonxonasi (namunaviy yozuv) shahar markazidagi transport yo'llariga qulay joylashuvi va ishchi muhitga mos xonalari bilan xizmat ko'rsatadi.",
    roomTypes: [
      { name: "Standart Single", capacity: "1 nafar mehmon", areaSqm: 19, pricePerNight: "310 000 so'm" },
      { name: "Komfort Double", capacity: "2 nafar mehmon", areaSqm: 27, pricePerNight: "530 000 so'm" },
    ],
    contact: {
      address: "Quvasoy shahri, Sanoat ko'chasi, 7-uy (namunaviy)",
      phone: "+998 73 372 60 88",
      email: "soy@quvasoyhotel-sample.uz",
    },
    amenities: [
      "Ishchi stol va tezkor internet",
      "Nonushta",
      "Avtoturargoh",
    ],
  },
  {
    id: "arsif-eko-hovli",
    name: "Arsif Eko-Hovli",
    district: "Quvasoy",
    isMainCity: true,
    stars: 0,
    facilityType: "Oilaviy mehmon uyi",
    categoryLabel: "Eko-mehmon uyi (Toifasiz · namunaviy)",
    priceRange: "240 000 – 410 000 so'm",
    minPriceUzs: 240000,
    isEco: true,
    ecoCertification: "Mahalliy ekologik qishloq uyi loyihasi (namunaviy)",
    isSample: true,
    shortDescription:
      "Arsif qishlog'i tog'oldi zonasida joylashgan, tabiiy yog'och va loy materiallardan qurilgan eko-mehmon uyi.",
    fullDescription:
      "Arsif Eko-Hovli (namunaviy yozuv) ekoturizm ixlosmandlari uchun tabiat bilan hamohang turar joy, kompostlash va quyosh energiyasi yoritish tizimini taqdim etadi.",
    roomTypes: [
      { name: "Milliy Eko xona", capacity: "2 nafar mehmon", areaSqm: 18, pricePerNight: "240 000 so'm" },
      { name: "Keng oilaviy xona", capacity: "4 nafar mehmon", areaSqm: 29, pricePerNight: "410 000 so'm" },
    ],
    contact: {
      address: "Quvasoy shahri, Arsif MFY, 22-uy (namunaviy)",
      phone: "+998 91 371 14 09",
      email: "arsif@ecohovli-sample.uz",
    },
    amenities: [
      "Eko-sayr yo'laklari",
      "Tabiiy bog' mevalari va sut mahsulotlari",
      "Wi-Fi",
    ],
    ecoFeatures: [
      "Organik chiqindilarni kompost qilish",
      "Plastiksiz xizmat ko'rsatish",
    ],
  },
  {
    id: "karkidon-eko-kottej",
    name: "Karkidon Suv Ombori Eko-Kottejlari",
    district: "Quvasoy",
    isMainCity: true,
    stars: 0,
    facilityType: "Eko-dam olish maskani",
    categoryLabel: "Rekreatsion eko-maskan (Toifasiz · namunaviy)",
    priceRange: "390 000 – 680 000 so'm",
    minPriceUzs: 390000,
    isEco: true,
    ecoCertification: "Suv va landshaftni muhofaza qilish loyihasi (namunaviy)",
    isSample: true,
    shortDescription:
      "Karkidon suv ombori atrofidagi sokin rekreatsion hududda joylashgan ekologik yog'och kottejlar majmuasi.",
    fullDescription:
      "Karkidon Eko-Kottejlari (namunaviy yozuv) oilaviy dam olish va tabiatni kuzatish turizmi uchun mo'ljallangan bo'lib, minimal ekologik ta'sir asosida barpo etilgan.",
    roomTypes: [
      { name: "2 kishilik yog'och kottej", capacity: "2 nafar mehmon", areaSqm: 25, pricePerNight: "390 000 so'm" },
      { name: "4 kishilik oilaviy kottej", capacity: "4 nafar mehmon", areaSqm: 44, pricePerNight: "680 000 so'm" },
    ],
    contact: {
      address: "Quvasoy shahri, Karkidon yo'nalishi (namunaviy)",
      phone: "+998 90 558 33 77",
      email: "karkidon@ecocottage-sample.uz",
    },
    amenities: [
      "Tabiat qo'ynida dam olish maydoni",
      "Veloturlar",
      "Avtoturargoh",
    ],
    ecoFeatures: [
      "Quyosh panellari orqali tashqi yoritish",
      "Tabiiy o'simlik qoplamini saqlash",
    ],
  },

  // ================= VILOYAT TUMANLARIDAN NAMUNALAR (8 ta tuman) =================
  {
    id: "rishton-ceramics-lodge",
    name: "Rishton Moviy Sopol Eco Lodge",
    district: "Rishton",
    isMainCity: false,
    stars: 2,
    facilityType: "Eko-dam olish maskani",
    categoryLabel: "Hunarmandchilik eko-lodji (2* · namunaviy)",
    priceRange: "340 000 – 590 000 so'm",
    minPriceUzs: 340000,
    isEco: true,
    ecoCertification: "Eko-Hunarmand Hamkori (namunaviy)",
    isSample: true,
    shortDescription:
      "Rishton kulolchilik markaziga piyoda masofada joylashgan, ekologik materiallar va quyosh energiyasiga tayangan mehmonxona.",
    fullDescription:
      "Rishton Moviy Sopol Eco Lodge (namunaviy yozuv) kulolchilik san'ati bilan tanishishni istagan mehmonlar uchun maxsus ishlab chiqilgan.",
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
    ],
    ecoFeatures: [
      "Quyosh kollektorlari orqali issiq suv",
      "Bir martalik plastikdan voz kechilgan",
    ],
  },
  {
    id: "oltiariq-shifo-agro",
    name: "Oltiariq Shifo & Agro Hotel",
    district: "Oltiariq",
    isMainCity: false,
    stars: 2,
    facilityType: "Mehmonxona",
    categoryLabel: "Sog'lomlashtirish mehmonxonasi (2* · namunaviy)",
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
    ],
  },
  {
    id: "quva-shahriston-hotel",
    name: "Quva Shahriston Hotel",
    district: "Quva",
    isMainCity: false,
    stars: 0,
    facilityType: "Mehmonxona",
    categoryLabel: "Tarixiy-turistik mehmonxona (Toifasiz · namunaviy)",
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
    ],
  },
  {
    id: "sox-bulog-eco-house",
    name: "So'x Buloqlari Eco House",
    district: "So'x",
    isMainCity: false,
    stars: 0,
    facilityType: "Oilaviy mehmon uyi",
    categoryLabel: "Tog' eko-mehmon uyi (Toifasiz · namunaviy)",
    priceRange: "240 000 – 420 000 so'm",
    minPriceUzs: 240000,
    isEco: true,
    ecoCertification: "Tog' Ekoturizm Loyihasi (namunaviy)",
    isSample: true,
    shortDescription:
      "So'x tumanining baland tog' qishloqlaridan birida joylashgan, ekologik toza mahsulotlar va trekking xizmatiga ega mehmon uyi.",
    fullDescription:
      "So'x Buloqlari Eco House (namunaviy yozuv) tabiat qo'ynida sokinlik izlovchilar uchun yaratilgan. Kichik quyosh stansiyasi va mahalliy organik oshxona bilan ta'minlangan.",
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
  {
    id: "beshariq-tranzit-hostel",
    name: "Beshariq Yo'lbo'yi Hostel",
    district: "Beshariq",
    isMainCity: false,
    stars: 0,
    facilityType: "Hostel",
    categoryLabel: "Tranzit hostel (Toifasiz · namunaviy)",
    priceRange: "95 000 – 210 000 so'm",
    minPriceUzs: 95000,
    isEco: false,
    isSample: true,
    shortDescription:
      "Vodiyning g'arbiy darvozasida avto-sayyohlar va tranzit mehmonlar uchun mo'ljallangan qulay hostel.",
    fullDescription:
      "Beshariq Yo'lbo'yi Hostel (namunaviy yozuv) magistral yo'l bo'yida joylashgan bo'lib, tezkor joylashish va tunash uchun barcha asosiy sharoitlarga ega.",
    roomTypes: [
      { name: "Umumiy xonada o'rin", capacity: "1 nafar mehmon", areaSqm: 20, pricePerNight: "95 000 so'm" },
      { name: "2 kishilik xona", capacity: "2 nafar mehmon", areaSqm: 15, pricePerNight: "210 000 so'm" },
    ],
    contact: {
      address: "Beshariq tumani, Markaziy shoh ko'cha, 11-uy (namunaviy)",
      phone: "+998 73 612 30 45",
      email: "beshariq@hostel-sample.uz",
    },
    amenities: ["24/7 qabulxona", "Avtoturargoh", "Wi-Fi"],
  },
  {
    id: "bogdod-agro-guest",
    name: "Bog'dod Agroturizm Mehmon Uyi",
    district: "Bog'dod",
    isMainCity: false,
    stars: 0,
    facilityType: "Oilaviy mehmon uyi",
    categoryLabel: "Agroturizm mehmon uyi (Toifasiz · namunaviy)",
    priceRange: "190 000 – 340 000 so'm",
    minPriceUzs: 190000,
    isEco: true,
    isSample: true,
    shortDescription:
      "Bog'dorchilik va qishloq xo'jaligi an'analari bilan tanishish imkonini beruvchi ekologik oilaviy mehmon uyi.",
    fullDescription:
      "Bog'dod Agroturizm Mehmon Uyi (namunaviy yozuv) mehmonlarga bog' mevachiligi va an'anaviy non yopish jarayonlarida qatnashish imkonini yaratadi.",
    roomTypes: [
      { name: "Bog' hovli xonasi", capacity: "2 nafar mehmon", areaSqm: 18, pricePerNight: "190 000 so'm" },
      { name: "Oilaviy xona", capacity: "4 nafar mehmon", areaSqm: 28, pricePerNight: "340 000 so'm" },
    ],
    contact: {
      address: "Bog'dod tumani, Guliston MFY, 9-uy (namunaviy)",
      phone: "+998 90 530 77 12",
      email: "bogdod@agro-sample.uz",
    },
    amenities: ["Organik nonushta", "Mevali bog'da sayr", "Wi-Fi"],
    ecoFeatures: ["Organik bog'dorchilik", "Chiqindini kompostlash"],
  },
  {
    id: "dangara-eko-maskan",
    name: "Dang'ara Eko-Maskan",
    district: "Dang'ara",
    isMainCity: false,
    stars: 0,
    facilityType: "Eko-dam olish maskani",
    categoryLabel: "Qishloq eko-maskani (Toifasiz · namunaviy)",
    priceRange: "210 000 – 370 000 so'm",
    minPriceUzs: 210000,
    isEco: true,
    isSample: true,
    shortDescription:
      "Markaziy Farg'ona tabiiy hududlariga yaqin joylashgan sokin dam olish va qishloq turizmi maskani.",
    fullDescription:
      "Dang'ara Eko-Maskan (namunaviy yozuv) cho'l va daryobo'yi ekotizimlariga sayohat qiluvchi tadqiqotchilar hamda tabiat ixlosmandlari uchun mos.",
    roomTypes: [
      { name: "Standart xona", capacity: "2 nafar mehmon", areaSqm: 20, pricePerNight: "210 000 so'm" },
      { name: "Oilaviy uy", capacity: "4 nafar mehmon", areaSqm: 32, pricePerNight: "370 000 so'm" },
    ],
    contact: {
      address: "Dang'ara tumani, Toshkent ko'chasi, 40-uy (namunaviy)",
      phone: "+998 73 572 18 90",
      email: "dangara@eko-sample.uz",
    },
    amenities: ["Ekologik marshrutlar", "Avtoturargoh", "Wi-Fi"],
    ecoFeatures: ["Quyosh suv isitgichi", "Suvni tejash moslamalari"],
  },
  {
    id: "uchkoprik-hunarmand",
    name: "Uchko'prik Hunarmand Mehmon Uyi",
    district: "Uchko'prik",
    isMainCity: false,
    stars: 0,
    facilityType: "Oilaviy mehmon uyi",
    categoryLabel: "Oilaviy mehmon uyi (Toifasiz · namunaviy)",
    priceRange: "185 000 – 320 000 so'm",
    minPriceUzs: 185000,
    isEco: false,
    isSample: true,
    shortDescription:
      "Qo'qon aglomeratsiyasiga yaqin hududda joylashgan an'anaviy mehmondo'stlik va milliy taomlarga boy mehmon uyi.",
    fullDescription:
      "Uchko'prik Hunarmand Mehmon Uyi (namunaviy yozuv) mahalliy yog'och o'ymakorligi va milliy uy muhitini qadrlovchi sayyohlar uchun qulay tanlovdir.",
    roomTypes: [
      { name: "Ikki kishilik xona", capacity: "2 nafar mehmon", areaSqm: 18, pricePerNight: "185 000 so'm" },
      { name: "Oilaviy xona", capacity: "3–4 nafar mehmon", areaSqm: 26, pricePerNight: "320 000 so'm" },
    ],
    contact: {
      address: "Uchko'prik tumani, Navro'z MFY, 6-uy (namunaviy)",
      phone: "+998 91 204 55 08",
      email: "uchkoprik@guest-sample.uz",
    },
    amenities: ["Milliy nonushta", "Hovli ayvoni", "Wi-Fi"],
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

export const ECO_CERT_STATUS_SUMMARY = {
  ferganaEcoCertifiedCount: 0,
  ferganaEcoPracticeCount: 15,
  ferganaHalalCertifiedCount: 0,
  ferganaMuslimFriendlyCount: 28,
  stateSubsidyRule:
    "Vazirlar Mahkamasining 312-son qaroriga muvofiq, xalqaro e'tirof etilgan \"yashil\" sertifikatlarni (Green Key, EarthCheck va b.) olish xarajatlarining 50 foizi my.gov.uz orqali davlat tomonidan qoplab beriladi.",
} as const;

export const ECO_HALAL_CERT_ROADMAP = [
  {
    step: "01",
    title: "Boshlang'ich ekologik va gigiyenik audit",
    detail:
      "Elektr energiyasi (kVt·soat), suv sarfi (litr/sutka) va chiqindilar hajmini o'lchovchi hisoblagichlar o'rnatiladi; O'z DSt 3220 va O'z DSt 3296 milliy talablari bo'yicha kamchiliklar aniqlanadi.",
  },
  {
    step: "02",
    title: "Texnik modernizatsiya va yashil infratuzilma",
    detail:
      "100% LED yoritish, kalit-kartali o'chirgichlar, jo'mrak aeratorlari, quyosh suv isitgichlari/fotoelektr panellari hamda plastiksiz qayta to'ldiriladigan idishlar joriy qilinadi.",
  },
  {
    step: "03",
    title: "Halol standarti (O'z DSt 3286) shartlarini bajarish",
    detail:
      "Agar mehmonxona Halol sertifikati olmoqchi bo'lsa: sertifikatlangan halol xomashyo zanjiri, spirtsiz oshxona va alohida tayyorlash hududi, xonalarda Qibla ko'rsatkichi, joynamoz va tahorat qulayliklari ta'minlanadi.",
  },
  {
    step: "04",
    title: "Xodimlar treningi va ekologik siyosat hujjatlari",
    detail:
      "Xodimlar uchun chiqindilarni 4 fraksiyaga saralash, energiya tejash va mehmonlarni ekologik xabardor qilish yo'riqnomalari (o'zbek, rus, ingliz tillarida) tasdiqlanadi.",
  },
  {
    step: "05",
    title: "Ariza topshirish, tashqi audit va 50% kompensatsiya",
    detail:
      "Green Key / EarthCheck (eko-sertifikat) yoki O'zbekiston Texnik jihatdan tartibga solish agentligiga (Halol) ariza topshirilib, tashqi auditdan o'tiladi. Xalqaro yashil sertifikat xarajatlarining 50% qismi my.gov.uz orqali davlatdan qaytarib olinadi.",
  },
] as const;

export const GLOBAL_VS_LOCAL_ECO = [
  {
    dimension: "Rasmiy xalqaro eko-sertifikatlar (Green Key, EarthCheck, LEED)",
    abroad:
      "Yevropa, Turkiya va Janubi-Sharqiy Osiyoda mehmonxonalarning 25–45% qismi Green Key, GSTC yoki milliy barqarorlik sertifikatiga ega (Turkiyada majburiy bosqichma-bosqich tizim).",
    uzbekistanFergana:
      "O'zbekistonda asosan Toshkentdagi yirik xalqaro brendlar (InterContinental Tashkent — Green Key / LEED) olgan; Farg'ona viloyatida hozircha 0 ta rasmiy Green Key obyekti mavjud.",
  },
  {
    dimension: "Turistlarning ekologik va Halol talablari",
    abroad:
      "Xalqaro sayyohlarning 70% dan ortig'i Booking/Expedia da \"Barqaror turar joy\" belgisiga va plastiksiz xizmatga e'tibor qaratmoqda; musulmon sayyohlar esa tasdiqlangan Halol muhitni talab qiladi.",
    uzbekistanFergana:
      "Farg'onada sayyohlarning ekologik va Halol xizmatlarga talabi tez o'smoqda, biroq ko'pchilik obyektlarda sertifikat o'rniga og'zaki \"muslim-friendly\" yoki lokal yashil tashabbuslar bilan cheklanilmoqda.",
  },
  {
    dimension: "Samaradorlikni o'lchash va nazorat mexanizmi",
    abroad:
      "Raqamli ESG hisobotlari: har bir mehmon-kechaga (guest-night) to'g'ri keladigan kVt·soat, litr suv, kg CO₂ va qayta ishlangan chiqindi % miqdori avtomatik monitoring qilinadi.",
    uzbekistanFergana:
      "Hozircha aksariyat mehmonxonalarda kommunal sarf umumiy hisoblanadi; O'z DSt standartlari hamda my.gov.uz subsidiyalari orqali ko'rsatkichlarni hisobga olish tizimi endi shakllanmoqda.",
  },
] as const;

export const ECO_MEASUREMENT_KPIS = [
  {
    metric: "Energiya intensivligi",
    unit: "kVt·soat / mehmon-kecha",
    targetBenchmark: "< 20–25 kVt·soat (yashil me'yor)",
    howMeasured: "Oylik elektr va gaz sarfini band qilingan mehmon-kechalar (occupied room nights) soniga bo'lish orqali",
  },
  {
    metric: "Suv sarfi ko'rsatkichi",
    unit: "litr / mehmon-kecha",
    targetBenchmark: "130–180 litr (aerator bilan)",
    howMeasured: "Suv hisoblagichlari ko'rsatkichi / jami mehmon-kechalar; oqim cheklovchi nasadkalar va sochiq dasturi samaradorligi",
  },
  {
    metric: "Chiqindilarni qayta ishlash ulushi",
    unit: "% va kg / mehmon-kecha",
    targetBenchmark: "Kamida 35–50% qayta ishlash",
    howMeasured: "Saralangan qog'oz, plastik, shisha va organik kompost vaznini umumiy maishiy chiqindi massasiga nisbati",
  },
  {
    metric: "Uglerod izi (Carbon Footprint)",
    unit: "kg CO₂e / kecha",
    targetBenchmark: "Yillik kamida 5–10% pasayish",
    howMeasured: "Green Key / Hotel Carbon Measurement Initiative (HCMI) kalkulyatori orqali energiya + sovutish agentlari hisobi",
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
      "Jo'mrak va dush moslamalarida suv oqimini me'yorlovchi aeratorlar o'rnatish (daqiqasiga ≤ 6–8 litr)",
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
    title: "Xalqaro sertifikatlar (Green Key, EarthCheck), Halol (O'z DSt 3286) va milliy standartlar",
    summary:
      "Ekologik va Halol boshqaruv tizimini rasmiy audit hamda davlat standartlari asosida tasdiqlash.",
    criteria: [
      "Green Key (FEE) va EarthCheck xalqaro eko-sertifikatlash dasturlarining 12–13 ta yo'nalishiga moslik (VM 312-son qaroriga ko'ra 50% xarajat kompensatsiyasi)",
      "O'zbekiston Respublikasi milliy standartlari (O'z DSt 3220, O'z DSt 3296 ballik tizim va O'z DSt 3286 Halol standarti) talablariga rioya qilish",
      "Har yili energiya, suv va chiqindi KPI ko'rsatkichlari bo'yicha ichki ekologik audit o'tkazish",
    ],
  },
];

export const REFERENCE_SOURCES: ReferenceSource[] = [
  {
    id: "official-2025-tables",
    title: "2025-yil 1-sentabr holatiga Joylashtirish vositalari hududlar kesimidagi statistik to'plam",
    url: "https://uzbektourism.uz",
    note: "Taqdim etilgan 14 hududli birlamchi jadvallar: Farg'ona viloyatida 396 ta joylashtirish vositasi, 45 ta mehmonxona, 40 ta hostel, 298 ta oilaviy uy, 232 ta subyekt.",
  },
  {
    id: "stat-uz",
    title: "O'zbekiston Respublikasi Statistika agentligi (stat.uz / SIAT) va Farstat.uz",
    url: "https://farstat.uz",
    note: "2023–2024–2025-yillar kesimidagi mehmonxonalar va jamoaviy joylashtirish vositalari dinamikasi bazasi.",
  },
  {
    id: "my-gov-uz",
    title: "Yagona interaktiv davlat xizmatlari portali (my.gov.uz) — VM 312-son qaror",
    url: "https://my.gov.uz",
    note: "Mehmonxonalarning xalqaro \"yashil\" sertifikatlar (Green Key va b.) olish xarajatlarining 50% qismini qoplash tartibi.",
  },
  {
    id: "greenkey-global",
    title: "Green Key International (FEE) va O'z DSt 3296 / O'z DSt 3286 standartlari",
    url: "https://www.greenkey.global",
    note: "Mehmonxonalarni yulduz toifalari (O'z DSt 3296), Halol talablari (O'z DSt 3286) va ekologik mezonlar bo'yicha baholash manbasi.",
  },
  {
    id: "booking-cbu-sync",
    title: "Booking.com & O'zbekiston Markaziy banki valyuta kursi API (cbu.uz)",
    url: "https://www.booking.com",
    note: "Katalogdagi mehmonxonalarning Booking.com bo'yicha bazaviy USD narx diapazoni, mehmon reytinglari va jonli CBU kursi asosidagi konvertatsiya.",
  },
  {
    id: "worldmap-fergana",
    title: "WorldMap.cc & Esri ArcGIS Online — Fergana Region Satellite Map",
    url: "https://www.worldmap.cc/map/c-236/states-2538/",
    note: "Farg'ona viloyati va 12 ta shahar/tuman geografik koordinatalari hamda sun'iy yo'ldosh xaritasi qatlami manbasi.",
  },
];
