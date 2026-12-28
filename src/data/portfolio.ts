import { LocalizedText } from "./siteConfig";

export type PortfolioCategory =
  | "all"
  | "business-cards"
  | "books-editorial"
  | "packaging"
  | "brochures"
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
  { id: "business-cards", label: { en: "Business Cards & Lanyards", mn: "Нэрийн хуудас & Мандат" } },
  { id: "brochures", label: { en: "Banners, Stands & Posters", mn: "Стенд, Постер & Тараах" } },
  { id: "production", label: { en: "Press & Factory Floor", mn: "Үйлдвэрлэл & Машин" } },
  { id: "books-editorial", label: { en: "Books & Catalogues", mn: "Ном & Каталоги" } },
  { id: "packaging", label: { en: "Packaging & Labels", mn: "Савлагаа & Шошго" } },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "pasch-lanyards",
    category: "business-cards",
    serviceId: "corporate-stationery",
    image: "/images/real/work-07.jpg",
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
    id: "standing-x-banners",
    category: "brochures",
    serviceId: "posters-banners",
    image: "/images/real/work-13.jpg",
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
    id: "business-cards-showcase",
    category: "business-cards",
    serviceId: "business-cards",
    image: "/images/real/work-03.jpg",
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
      en: "Custom-designed and precision-printed corporate business cards. Orders of 200+ include a complimentary desktop business card holder.",
      mn: "Эх бэлтгэл болон хэвлэлийн цогц үйлчилгээ. 200 ширхэгээс дээш захиалга бүрт ширээний нэрийн хуудасны суурь бэлэглэнэ.",
    },
    specs: {
      paper: "350–400gsm Matte / Foil Stock",
      technique: { en: "Offset & Digital + Foil", mn: "Офсет & Дижитал + Фольга" },
      finish: { en: "Matte Lamination & Gold Accent", mn: "Матт бүрэлт & Алтан даралт" },
    },
  },
  {
    id: "promotional-posters-flyers",
    category: "brochures",
    serviceId: "flyers-brochures",
    image: "/images/real/work-12.jpg",
    aspect: "square",
    title: {
      en: "Commercial Posters & Promotional Prints",
      mn: "Зурагт хуудас ба Сурталчилгааны материал",
    },
    client: {
      en: "Ellis Nailroom · Novera Global",
      mn: "Ellis Nailroom · Novera Global",
    },
    description: {
      en: "Crisp QR-enabled posters and opening flyers printed with sharp typography and rich color reproduction.",
      mn: "Нээлтийн урамшуулал, QR кодтой сурталчилгааны зурагт хуудас болон тараах материалын өндөр чанарын хэвлэл.",
    },
    specs: {
      paper: "200–250gsm Coated Art Paper",
      technique: { en: "Full-Color CMYK Press", mn: "Бүрэн өнгөт CMYK хэвлэл" },
      finish: { en: "Precision Trim & Protective Coat", mn: "Нарийн зүсэлт & Хамгаалалтын бүрэлт" },
    },
  },
  {
    id: "hispeed-rollup-stand",
    category: "brochures",
    serviceId: "posters-banners",
    image: "/images/real/work-14.jpg",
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
    serviceId: "custom-printing",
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
      en: "Heavy-duty programmable paper cutting for books, annual reports, catalogues, and large commercial batches.",
      mn: "Ном, тайлан, каталоги болон их тоотой хэвлэлийн хуудсыг нарийн хэмжээгээр зүсэх үйлдвэрийн дамжлага.",
    },
    specs: {
      paper: "Up to 500-Sheet Stack Capacity",
      technique: { en: "Programmed Hydraulic Cut", mn: "Программт гидравлик зүсэлт" },
      finish: { en: "Book & Brochure Trimming", mn: "Ном ба Брошюр хэмжээлэлт" },
    },
  },
  {
    id: "books-magazines-editorial",
    category: "books-editorial",
    serviceId: "books-magazines",
    image: "/images/books-magazines.jpg",
    aspect: "wide",
    title: {
      en: "Books, Magazines & Annual Reports",
      mn: "Ном товхимол, Сэтгүүл ба Тайлан",
    },
    client: {
      en: "Publishing & Corporate Editions",
      mn: "Хэвлэл ба Байгууллагын боть",
    },
    description: {
      en: "Complete book, magazine, diploma, photobook, and corporate report printing with hardcover and softcover binding.",
      mn: "Ном товхимол, сэтгүүл, тайлан, photobook албум, дипломын хатуу болон зөөлөн хавтастай иж бүрэн хэвлэл.",
    },
    specs: {
      paper: "80–150gsm Book & Art Paper",
      technique: { en: "Offset & Digital Publishing", mn: "Офсет ба Дижитал хэвлэл" },
      finish: { en: "Hardcover / PUR / Saddle Stitch", mn: "Хатуу хавтас / PUR / Үдээс" },
    },
  },
  {
    id: "packaging-paper-bags",
    category: "packaging",
    serviceId: "packaging-boxes",
    image: "/images/packaging-boxes.jpg",
    aspect: "square",
    title: {
      en: "Custom Boxes, Paper Bags & Labels",
      mn: "Хайрцаг, Цаасан тор ба Шошго",
    },
    client: {
      en: "Retail & Brand Packaging",
      mn: "Брэндийн сав баглаа боодол",
    },
    description: {
      en: "Bespoke packaging boxes, branded paper shopping bags, and custom product labels tailored for Mongolian businesses.",
      mn: "Байгууллага, худалдааны брэндүүдэд зориулсан захиалгат хайрцаг, цаасан тор болон бүтээгдэхүүний шошго.",
    },
    specs: {
      paper: "300–400gsm Carton / Rigid Board",
      technique: { en: "Offset + Die-Cut", mn: "Офсет + Хэв зүсэлт" },
      finish: { en: "Lamination, Foil & Emboss", mn: "Бүрэлт, Алтан даралт, Товгор" },
    },
  },
];
