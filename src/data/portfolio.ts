import { LocalizedText } from "./siteConfig";

export type PortfolioCategory =
  | "all"
  | "business-cards"
  | "lanyards-ids"
  | "banners"
  | "production";

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, "all">;
  serviceId: string;
  image: string;
  aspect: "wide" | "tall" | "square";
  title: LocalizedText;
  client: LocalizedText;
  description: LocalizedText;
  specs: {
    paper: string;
    technique: LocalizedText;
    finish: LocalizedText;
  };
}

export const portfolioCategories: { id: PortfolioCategory; label: LocalizedText }[] = [
  { id: "all", label: { en: "All Works", mn: "Бүх бүтээл" } },
  { id: "business-cards", label: { en: "Business Cards", mn: "Нэрийн хуудас" } },
  { id: "lanyards-ids", label: { en: "ID Cards & Lanyards", mn: "Мандат & Оосор" } },
  { id: "banners", label: { en: "Standing Banners & Posters", mn: "Босоо стенд & Постер" } },
  { id: "production", label: { en: "Studio & Production", mn: "Үйлдвэрлэл & Заавар" } },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "pasch-lanyards",
    category: "lanyards-ids",
    serviceId: "id-cards-lanyards",
    image: "/images/fb/lanyards-1.jpg",
    aspect: "wide",
    title: {
      en: "Custom Printed Event Lanyards & ID Badges",
      mn: "Мандат ба Ажлын үнэмлэхний оосор хэвлэл",
    },
    client: {
      en: "PASCH Schülercamp 2026 · German Embassy",
      mn: "PASCH Schülercamp 2026 · ХБНГУ-ын ЭСЯ",
    },
    description: {
      en: "Full-color double-sided sublimation printed event lanyards with metal swivel hooks crafted for PASCH Schülercamp 2026 in Ulaanbaatar.",
      mn: "Хоёр талын өнгөт хэвлэлтэй, бат бөх төмөр дэгээтэй мандат болон ажлын үнэмлэхний оосорны захиалгат хэвлэл.",
    },
    specs: {
      paper: "20mm Satin Polyester Lanyard",
      technique: { en: "Full-Color Sublimation", mn: "Өнгөт дулааны хэвлэл" },
      finish: { en: "Metal Clasp & Custom Stitching", mn: "Төмөр дэгээ & Бат бөх оёдол" },
    },
  },
  {
    id: "business-cards-holder-promo",
    category: "business-cards",
    serviceId: "business-cards",
    image: "/images/fb/card-holder-2.jpg",
    aspect: "square",
    title: {
      en: "200+ Business Cards + Free Desk Card Holder",
      mn: "200+ Нэрийн хуудас + Ширээний суурь бэлэгтэй",
    },
    client: {
      en: "NOMUN PRESS Official Promotion",
      mn: "НОМУН ПРЕСС Албан ёсны урамшуулал",
    },
    description: {
      en: "Every business card order of 200+ pieces receives a complimentary desktop business card holder—designed and printed in-house.",
      mn: "200 ширхэгээс дээш нэрийн хуудасны захиалга бүрт ширээний business card holder бэлэглэх урамшуулал.",
    },
    specs: {
      paper: "350–400gsm Premium Matte Cardstock",
      technique: { en: "Offset & Digital Press", mn: "Офсет & Дижитал хэвлэл" },
      finish: { en: "Matte Lamination + Free Desk Stand", mn: "Матт бүрэлт + Ширээний суурь" },
    },
  },
  {
    id: "business-cards-showcase",
    category: "business-cards",
    serviceId: "business-cards",
    image: "/images/fb/business-cards-1.jpg",
    aspect: "square",
    title: {
      en: "Executive Black & Gold Business Cards",
      mn: "Тансаг зэрэглэлийн нэрийн хуудас",
    },
    client: {
      en: "NOMUN PRESS Business Card Suite",
      mn: "НОМУН ПРЕСС Нэрийн хуудас",
    },
    description: {
      en: "Custom-designed and precision-printed corporate business cards with bold typography, foil accents, and sharp edges.",
      mn: "Нэрийн хуудасны эх бэлтгэл болон хэвлэлийн цогц үйлчилгээ.",
    },
    specs: {
      paper: "350–400gsm Matte / Foil Stock",
      technique: { en: "Offset & Digital + Foil", mn: "Офсет & Дижитал + Фольга" },
      finish: { en: "Matte Lamination & Gold Accent", mn: "Матт бүрэлт & Алтан даралт" },
    },
  },
  {
    id: "standing-x-banners",
    category: "banners",
    serviceId: "posters-banners",
    image: "/images/fb/standing-banner-2.jpg",
    aspect: "square",
    title: {
      en: "Standing X-Stand Display Banners",
      mn: "Хөлтэй босоо стенд эх бэлтгэл ба хэвлэл",
    },
    client: {
      en: "Mobihome & Tod Naran Mebel LLC",
      mn: "Mobihome & Тод Наран Мебель ХХК",
    },
    description: {
      en: "High-resolution promotional standing X-stand banners designed and printed in-house for retail showrooms and residential campaigns.",
      mn: "Худалдааны танхим, үзэсгэлэн болон сурталчилгааны кампанит ажилд зориулсан эх бэлтгэл, өндөр нягтралтай босоо стенд.",
    },
    specs: {
      paper: "60×160cm / 80×180cm Matte PVC",
      technique: { en: "High-Def Wide Format", mn: "Өндөр нягтралтай өргөн хэвлэл" },
      finish: { en: "Eyelets + Portable X-Stand", mn: "Цоологч + Эвхэгддэг хөл" },
    },
  },
  {
    id: "promotional-posters-flyers",
    category: "banners",
    serviceId: "flyers-brochures",
    image: "/images/fb/standing-banner-1.jpg",
    aspect: "square",
    title: {
      en: "Commercial Posters & Opening Displays",
      mn: "Зурагт хуудас ба Сурталчилгааны стенд",
    },
    client: {
      en: "Ellis Nailroom · Novera Global",
      mn: "Ellis Nailroom · Novera Global",
    },
    description: {
      en: "Crisp QR-enabled standing posters and grand-opening promotional prints with vibrant color accuracy.",
      mn: "Нээлтийн урамшуулал, QR кодтой сурталчилгааны зурагт хуудас болон босоо стендийн өндөр чанарын хэвлэл.",
    },
    specs: {
      paper: "200–250gsm Coated Art / Matte Film",
      technique: { en: "Full-Color CMYK Press", mn: "Бүрэн өнгөт CMYK хэвлэл" },
      finish: { en: "Precision Trim & Stand Mounting", mn: "Нарийн зүсэлт & Суурь бэхэлгээ" },
    },
  },
  {
    id: "hispeed-rollup-stand",
    category: "banners",
    serviceId: "posters-banners",
    image: "/images/fb/standing-banner-3.jpg",
    aspect: "tall",
    title: {
      en: "Retail Standing Banner Campaign",
      mn: "Байгууллагын сурталчилгааны босоо стенд",
    },
    client: {
      en: "HiSpeed Internet",
      mn: "HiSpeed Интернэт",
    },
    description: {
      en: "Bold indoor promotional stand printed with glare-free matte finish for high-traffic lobbies and service centers.",
      mn: "Олон нийтийн талбай, үйлчилгээний төвд зориулсан гэрэл ойхгүй матт гадаргуутай босоо стенд.",
    },
    specs: {
      paper: "80×180cm Anti-Curl Matte Film",
      technique: { en: "Eco-Solvent Wide Format", mn: "Эко өргөн форматын хэвлэл" },
      finish: { en: "Reinforced Corners + Stand", mn: "Бэхэлгээтэй булан + Суурь" },
    },
  },
  {
    id: "corporate-lanyards-collection",
    category: "lanyards-ids",
    serviceId: "id-cards-lanyards",
    image: "/images/fb/lanyards-4.jpg",
    aspect: "square",
    title: {
      en: "Corporate & Conference Lanyard Series",
      mn: "Байгууллагын мандат, оосорны цуврал",
    },
    client: {
      en: "Mongolian Corporate & Event Clients",
      mn: "Байгууллага ба Арга хэмжээний захиалагчид",
    },
    description: {
      en: "Vibrant multi-color printed lanyards and ID badge straps produced in bulk with custom logos and metal clips.",
      mn: "Байгууллагын логотой, олон өнгийн сонголттой мандат болон ажлын үнэмлэхний оосорны бөөний хэвлэл.",
    },
    specs: {
      paper: "20mm Polyester Satin Strap",
      technique: { en: "Heat Transfer Sublimation", mn: "Дулааны өнгөт хэвлэл" },
      finish: { en: "Swivel Hook & Safety Buckle", mn: "Төмөр дэгээ & Түгжээ" },
    },
  },
  {
    id: "business-cards-collection-2",
    category: "business-cards",
    serviceId: "business-cards",
    image: "/images/fb/business-cards-3.jpg",
    aspect: "square",
    title: {
      en: "Minimalist Corporate Business Card Designs",
      mn: "Орчин үеийн загвартай нэрийн хуудаснууд",
    },
    client: {
      en: "NOMUN PRESS Graphic Design Studio",
      mn: "НОМУН ПРЕСС Эх бэлтгэлийн студи",
    },
    description: {
      en: "Clean bilingual layouts crafted by our in-house graphic designers and printed on crisp heavy stocks.",
      mn: "Манай дизайнеруудын урласан орчин үеийн цэгцтэй загвар, зузаан цаасан дээрх өндөр чанарын хэвлэл.",
    },
    specs: {
      paper: "350gsm Matte Coated Cardstock",
      technique: { en: "CMYK Digital & Offset", mn: "CMYK Дижитал & Офсет" },
      finish: { en: "Double-Sided Matte Lamination", mn: "Хоёр талын матт бүрэлт" },
    },
  },
  {
    id: "automated-card-cutting",
    category: "production",
    serviceId: "business-cards",
    image: "/images/real/reel-03.jpg",
    aspect: "square",
    title: {
      en: "High-Speed Automated Card Slitting",
      mn: "Нэрийн хуудасны автомат зүсэгч дамжлага",
    },
    client: {
      en: "NOMUN PRESS Production Floor",
      mn: "НОМУН ПРЕСС Үйлдвэр",
    },
    description: {
      en: "Automated multi-blade card slitter delivering millimeter-accurate edges for commercial business card orders.",
      mn: "Миллиметрийн нарийвчлалтайгаар нэрийн хуудсыг жигд зүсэх автомат төхөөрөмж.",
    },
    specs: {
      paper: "300–450gsm Cardstock",
      technique: { en: "Automated Rotary Slitting", mn: "Автомат нарийн зүсэлт" },
      finish: { en: "Zero-Burr Clean Edges", mn: "Цэвэр, жигд ирмэг" },
    },
  },
  {
    id: "industrial-paper-cutter",
    category: "production",
    serviceId: "books-magazines",
    image: "/images/real/reel-02.jpg",
    aspect: "square",
    title: {
      en: "Industrial Hydraulic Guillotine Finishing",
      mn: "Үйлдвэрийн гидравлик цаас зүсэгч",
    },
    client: {
      en: "NOMUN PRESS Factory (Khan-Uul)",
      mn: "НОМУН ПРЕСС Үйлдвэр (ХУД)",
    },
    description: {
      en: "Heavy-duty programmable paper cutting for books, photobooks, annual reports, catalogues, and commercial batches.",
      mn: "Ном, фото ном, тайлан, каталоги болон их тоотой хэвлэлийн хуудсыг нарийн хэмжээгээр зүсэх үйлдвэрийн дамжлага.",
    },
    specs: {
      paper: "Up to 500-Sheet Stack Capacity",
      technique: { en: "Programmed Hydraulic Cut", mn: "Программт гидравлик зүсэлт" },
      finish: { en: "Book & Brochure Trimming", mn: "Ном ба Брошюр хэмжээлэлт" },
    },
  },
  {
    id: "order-confirmation-guide",
    category: "production",
    serviceId: "custom-printing",
    image: "/images/fb/order-guide-1.jpg",
    aspect: "square",
    title: {
      en: "Print Order & Confirmation Guide",
      mn: "Хэвлэлийн захиалга өгөх баталгаажуулах заавар",
    },
    client: {
      en: "NOMUN PRESS Customer Care",
      mn: "НОМУН ПРЕСС Хэрэглэгчийн үйлчилгээ",
    },
    description: {
      en: "Clear step-by-step print ordering and artwork confirmation guide—call 8800-8419 or 9455-5001 to place your order.",
      mn: "Хэвлэлийн захиалга өгөх, эх бэлтгэл баталгаажуулах заавар. Захиалгын утас: 8800-8419, 9455-5001.",
    },
    specs: {
      paper: "Direct & Online Ordering",
      technique: { en: "Pre-Press Proof Approval", mn: "Хэвлэлийн өмнөх баталгаажуулалт" },
      finish: { en: "Office Pickup or Delivery", mn: "Оффисоос авах эсвэл Хүргэлт" },
    },
  },
  {
    id: "nomun-press-studio-cover",
    category: "production",
    serviceId: "packaging-calendars",
    image: "/images/fb/cover.jpg",
    aspect: "wide",
    title: {
      en: "NOMUN PRESS — Full-Service Printing Center",
      mn: "Номун принт хэвлэлийн төв",
    },
    client: {
      en: "Ulaanbaatar, Mongolia · Always Open",
      mn: "Улаанбаатар хот · Өдөр бүр нээлттэй",
    },
    description: {
      en: "Office in Bayanzurkh District (Erkhet Office, 9th floor 901-3) and Printing Factory in Khan-Uul District (Jargalan Town).",
      mn: "БЗД Эрхэт оффис 9 давхар 901-3 дахь захиалгын оффис болон ХУД Жаргалан Таун дахь хэвлэлийн үйлдвэр.",
    },
    specs: {
      paper: "20+ Confirmed Print Products",
      technique: { en: "Design · Signage · Press", mn: "Эх бэлтгэл · Хаяг реклам · Хэвлэл" },
      finish: { en: "End-to-End Quality Control", mn: "Иж бүрэн чанарын хяналт" },
    },
  },
];
