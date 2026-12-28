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
  { id: "business-cards", label: { en: "Business Cards & Stationery", mn: "Нэрийн хуудас & Бланк" } },
  { id: "books-editorial", label: { en: "Books & Magazines", mn: "Ном & Сэтгүүл" } },
  { id: "packaging", label: { en: "Packaging & Labels", mn: "Савлагаа & Шошго" } },
  { id: "brochures", label: { en: "Brochures & Catalogues", mn: "Брошюр & Каталоги" } },
  { id: "production", label: { en: "Press & Craftsmanship", mn: "Үйлдвэрлэл & Технологи" } },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "monograph-edition",
    category: "books-editorial",
    serviceId: "books-magazines",
    image: "/images/books-magazines.jpg",
    aspect: "wide",
    title: {
      en: "Architectural Monograph & Quarterly",
      mn: "Архитектурын боть ба Улирлын сэтгүүл",
    },
    client: {
      en: "Editorial Showcase",
      mn: "Хэвлэлийн загвар төсөл",
    },
    description: {
      en: "Smyth-sewn hardcover monograph paired with an uncoated Swiss-bound quarterly magazine, calibrated for rich monochrome tones and warm natural paper feel.",
      mn: "Утсан оёдолтой хатуу хавтастай боть болон нүдэнд ээлтэй матт цаасан дээрх сэтгүүлийн цогц хэвлэл.",
    },
    specs: {
      paper: "120gsm Munken Lynx Uncoated",
      technique: { en: "4-Color Offset + Pantone", mn: "4 өнгийн Офсет + Pantone" },
      finish: { en: "Smyth-Sewn & Linen Case", mn: "Утсан оёдол & Даавуун хавтас" },
    },
  },
  {
    id: "atelier-foil-cards",
    category: "business-cards",
    serviceId: "business-cards",
    image: "/images/luxury-cards.jpg",
    aspect: "square",
    title: {
      en: "Brass Foil & Blind Deboss Identity",
      mn: "Алтан даралт ба Товгор нэрийн хуудас",
    },
    client: {
      en: "Executive Stationery Suite",
      mn: "Байгууллагын нэрийн багц",
    },
    description: {
      en: "Ultra-thick 600gsm cotton cards stamped with micro-detailed brass foil and deep blind debossing for tactile distinction.",
      mn: "600 г/м² зузаан хөвөн цаасан дээр нарийн алтлаг даралт болон гүн хотгор хэвлэл хийсэн тансаг нэрийн хуудас.",
    },
    specs: {
      paper: "600gsm 100% Cotton Archival",
      technique: { en: "Letterpress & Foil Stamping", mn: "Өндөр даралт & Алтан фольга" },
      finish: { en: "Blind Deboss + Crisp Edges", mn: "Хотгор хэвлэл + Цэвэр ирмэг" },
    },
  },
  {
    id: "bespoke-rigid-packaging",
    category: "packaging",
    serviceId: "packaging-boxes",
    image: "/images/packaging-boxes.jpg",
    aspect: "tall",
    title: {
      en: "Architectural Rigid Gift Packaging",
      mn: "Захиалгат хатуу бэлгийн хайрцаг",
    },
    client: {
      en: "Luxury Retail Concept",
      mn: "Тансаг савлагааны загвар",
    },
    description: {
      en: "Custom-engineered matte charcoal and warm ivory rigid boxes with geometric embossing and precision-applied wrap labels.",
      mn: "Матт хар болон цайвар өнгийн хатуу хайрцаг, геометрийн товгор хээ болон нарийн наалттай шошгоны шийдэл.",
    },
    specs: {
      paper: "1200gsm Greyboard + 150gsm Wrap",
      technique: { en: "Offset + Structural Die-Cut", mn: "Офсет + Нарийн хэв зүсэлт" },
      finish: { en: "Soft-Touch Lamination & Emboss", mn: "Зөөлөн матт бүрэлт & Товгор" },
    },
  },
  {
    id: "vibrant-brand-catalogues",
    category: "brochures",
    serviceId: "catalogues",
    image: "/images/brochures-catalogues.jpg",
    aspect: "wide",
    title: {
      en: "Color-Calibrated Lookbooks & Brochures",
      mn: "Өнгөний нарийвчлалтай Каталоги & Брошюр",
    },
    client: {
      en: "Commercial Print Collection",
      mn: "Арилжааны хэвлэлийн цуглуулга",
    },
    description: {
      en: "Multi-fold brochures and product lookbooks printed with expanded-gamut color fidelity and crack-free mechanical scoring.",
      mn: "Өнгөний өргөн хүрээг нарийн дамжуулсан, нугалаас нь хагардаггүй олон нугалаат брошюр ба каталоги.",
    },
    specs: {
      paper: "170gsm Silk Art Paper",
      technique: { en: "Sheetfed Offset Printing", mn: "Хуудасны Офсет хэвлэл" },
      finish: { en: "Precision Creasing & Matte Seal", mn: "Нарийн нугалаас & Матт хамгаалалт" },
    },
  },
  {
    id: "offset-press-floor",
    category: "production",
    serviceId: "custom-printing",
    image: "/images/hero-press.jpg",
    aspect: "wide",
    title: {
      en: "Precision High-Speed Offset Production",
      mn: "Өндөр хурдны нарийвчлалтай Офсет үйлдвэрлэл",
    },
    client: {
      en: "NOMUN PRESS Studio",
      mn: "НОМУН ПРЕСС Үйлдвэр",
    },
    description: {
      en: "Automated sheetfed offset printing delivering consistent ink density from the first proof sheet to the ten-thousandth copy.",
      mn: "Эхний дээж хуудаснаас арван мянга дахь хувь хүртэл өнгөний жигд нягтралыг хадгалах орчин үеийн офсет хэвлэлийн дамжлага.",
    },
    specs: {
      paper: "60gsm – 450gsm Sheet Capacity",
      technique: { en: "ISO-Standard Offset Press", mn: "ISO стандартын Офсет хэвлэл" },
      finish: { en: "Inline Aqueous Coating", mn: "Шугаман хамгаалалтын лак" },
    },
  },
  {
    id: "color-calibration-craft",
    category: "production",
    serviceId: "corporate-stationery",
    image: "/images/craft-process.jpg",
    aspect: "square",
    title: {
      en: "Pre-Press Proofing & Paper Curation",
      mn: "Хэвлэлийн өмнөх өнгө шалгалт ба Цаасны сонголт",
    },
    client: {
      en: "Quality Assurance Lab",
      mn: "Чанарын хяналтын хэсэг",
    },
    description: {
      en: "Every project undergoes optical loupe inspection, spectrophotometric color checks, and physical paper-stock matching before press run.",
      mn: "Захиалга бүр хэвлэлд орохоос өмнө өнгөний багажийн хэмжилт, өсгөгч шилний шалгалт болон цаасны дээж тохируулга хийгдэнэ.",
    },
    specs: {
      paper: "Curated European & Asian Stocks",
      technique: { en: "CMYK + Spot Pantone Matching", mn: "CMYK + Pantone өнгө тохируулга" },
      finish: { en: "Optical Registration Check", mn: "Оптик давхцлын хяналт" },
    },
  },
];
