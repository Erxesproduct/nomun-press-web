import { LocalizedText } from "./siteConfig";

export interface PrintService {
  id: string;
  code: string;
  confirmed: boolean;
  image: string;
  video?: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  description: LocalizedText;
  specs: {
    standardSize: LocalizedText;
    paper: LocalizedText;
    finish: LocalizedText;
    minQty: string;
  };
  highlights: {
    en: string[];
    mn: string[];
  };
}

/**
 * NOMUN PRESS Service & Product Catalog
 * Imported directly from https://www.facebook.com/profile.php?id=61578391757581
 * All photos and videos are authentic NOMUN PRESS Facebook media.
 */
export const services: PrintService[] = [
  {
    id: "business-cards",
    code: "01",
    confirmed: true,
    image: "/images/fb/business-cards-1.jpg",
    video: "/videos/fb/reel-online-cards.mp4",
    title: {
      en: "Business Cards & Free Desk Holder",
      mn: "Нэрийн хуудас эх бэлтгэл ба хэвлэл",
    },
    shortDesc: {
      en: "Complete design & printing. Orders of 200+ cards include a complimentary desktop business card holder.",
      mn: "Нэрийн хуудасны эх бэлтгэл болон хэвлэл. 200+ захиалга бүрт ширээний business card holder бэлэглэнэ.",
    },
    description: {
      en: "Order your business cards online or at our office. We provide graphic design, sharp color calibration, and automated precision slitting. Every order of 200+ business cards includes a complimentary desktop business card holder.",
      mn: "Нэрийн хуудас эх бэлтгэл болон хэвлэлийн цогц үйлчилгээ. Онлайнаар захиалах боломжтой бөгөөд 200 ширхэгээс дээш захиалга бүрт ширээний business card holder бэлэглэнэ.",
    },
    specs: {
      standardSize: { en: "90 × 50 mm / 85 × 55 mm", mn: "90 × 50 мм / 85 × 55 мм" },
      paper: { en: "300–450gsm Matte / Foil Stock", mn: "300–450г Матт / Тусгай цаас" },
      finish: { en: "Matte Lamination, Foil, Spot UV", mn: "Матт бүрэлт, Алтан даралт, Лак" },
      minQty: "100+",
    },
    highlights: {
      en: [
        "Free desktop business card holder on orders of 200+ pcs",
        "Online ordering & full in-house graphic design",
        "Automated precision slitting for crisp, uniform edges",
      ],
      mn: [
        "200 ширхэгээс дээш захиалга бүрт ширээний card holder бэлэгтэй",
        "Онлайнаар захиалах болон мэргэжлийн эх бэлтгэлийн үйлчилгээ",
        "Автомат зүсэгчээр цэвэр, жигд ирмэгтэй зүснэ",
      ],
    },
  },
  {
    id: "id-cards-lanyards",
    code: "02",
    confirmed: true,
    image: "/images/fb/lanyards-1.jpg",
    video: "/videos/fb/reel-lanyards.mp4",
    title: {
      en: "Plastic ID Cards, Badges & Lanyards",
      mn: "Ажлын пластик үнэмлэх, Мандат ба Оосор",
    },
    shortDesc: {
      en: "Durable PVC employee ID cards, event badges, and full-color double-sided sublimation lanyards.",
      mn: "Байгууллагын ажлын пластик үнэмлэх, мандат болон хоёр талын өнгөт хэвлэлтэй оосор.",
    },
    description: {
      en: "Complete corporate and event credential sets: waterproof PVC employee ID cards, conference badges, and custom full-color printed satin lanyards with sturdy metal clasps.",
      mn: "Байгууллагын ажилтны пластик үнэмлэх, гишүүнчлэлийн карт, хурлын мандат болон төмөр дэгээтэй өнгөт оосорны захиалгат хэвлэл.",
    },
    specs: {
      standardSize: { en: "ID: 85.6 × 54 mm · Lanyard: 20 × 900 mm", mn: "Үнэмлэх: 85.6 × 54 мм · Оосор: 20 × 900 мм" },
      paper: { en: "PVC Card / 20mm Satin Lanyard", mn: "PVC пластик / 20мм торгон оосор" },
      finish: { en: "Double-Sided Sublimation + Clasp", mn: "Хоёр талын хэвлэл + Төмөр дэгээ" },
      minQty: "10+",
    },
    highlights: {
      en: [
        "Plastic employee ID cards, VIP passes & student cards",
        "Full-color double-sided sublimation printed lanyards",
        "Custom logo layout, numbering & QR/barcode support",
      ],
      mn: [
        "Ажлын пластик үнэмлэх, VIP мандат болон нэвтрэх карт",
        "Хоёр талын бүрэн өнгөт хэвлэлтэй бат бөх оосор",
        "Байгууллагын лого, дугаарлалт болон QR кодтой эх бэлтгэл",
      ],
    },
  },
  {
    id: "posters-banners",
    code: "03",
    confirmed: true,
    image: "/images/fb/standing-banner-1.jpg",
    title: {
      en: "Standing Banners, X-Stands & Posters",
      mn: "Хөлтэй босоо стенд ба Зурагт хуудас",
    },
    shortDesc: {
      en: "In-house design & wide-format printing for portable X-stand banners, roll-ups, and promotional posters.",
      mn: "Хөлтэй босоо стенд, ролл-ап болон сурталчилгааны зурагт хуудасны эх бэлтгэл, хэвлэл.",
    },
    description: {
      en: "High-definition indoor and retail display banners with portable X-stands and roll-up hardware. Printed with crisp typography and vibrant color for showrooms, lobbies, and exhibitions.",
      mn: "Худалдааны танхим, үзэсгэлэн, үйлчилгээний төвд зориулсан хөлтэй босоо стенд болон сурталчилгааны зурагт хуудасны эх бэлтгэл, өндөр нягтралтай хэвлэл.",
    },
    specs: {
      standardSize: { en: "60 × 160 cm / 80 × 180 cm / A3–A0", mn: "60 × 160 см / 80 × 180 см / A3–A0" },
      paper: { en: "60×160 / 80×180cm Matte PVC", mn: "60×160 / 80×180см Матт хулдаас" },
      finish: { en: "Eyelets, Portable X-Stand / Roll-Up", mn: "Цоологч, Эвхэгддэг хөл / Ролл-ап" },
      minQty: "1+",
    },
    highlights: {
      en: [
        "Complete graphic design + printing + portable stand hardware",
        "Glare-free matte finish for indoor lobbies & events",
        "Fast turnaround for retail openings and campaigns",
      ],
      mn: [
        "Эх бэлтгэл + Хэвлэл + Хөлтэй стендийн иж бүрдэл",
        "Гэрэл ойхгүй матт гадаргуутай, тод өнгөний ялгарал",
        "Дэлгүүрийн нээлт, сурталчилгаанд түргэн шуурхай хэвлэнэ",
      ],
    },
  },
  {
    id: "flyers-brochures",
    code: "04",
    confirmed: true,
    image: "/images/fb/standing-banner-2.jpg",
    video: "/videos/fb/reel-brochures.mp4",
    title: {
      en: "Brochures & Flyers",
      mn: "Брошур ба Тараах материал",
    },
    shortDesc: {
      en: "Crisp folded brochures, leaflets, and promotional flyers with rich CMYK ink saturation.",
      mn: "Хоёр болон гурван нугалаатай брошур, өнгөний тод ялгаралтай тараах материал.",
    },
    description: {
      en: "High-impact promotional flyers and precision-creased brochures printed on matte or gloss coated art paper for exhibitions, launches, and direct marketing campaigns.",
      mn: "Үзэсгэлэн, бүтээгдэхүүний нээлт, маркетингийн кампанит ажилд зориулсан матт болон гялгар шохойтой цаасан дээрх өндөр чанарын брошур, тараах материал.",
    },
    specs: {
      standardSize: { en: "A5 (148×210mm) / A4 (210×297mm) / DL", mn: "A5 (148×210мм) / A4 (210×297мм) / DL" },
      paper: { en: "130–250gsm Art Paper", mn: "130–250г Шохойтой цаас" },
      finish: { en: "Precision Creasing & Folding", mn: "Нарийн нугалаас ба Бүрэлт" },
      minQty: "100+",
    },
    highlights: {
      en: [
        "A5, A4, DL & bi-fold / tri-fold brochure formats",
        "Clean score lines that never crack ink",
        "Economical offset & fast digital short runs",
      ],
      mn: [
        "A5, A4, DL болон 2, 3 нугалаатай брошурын сонголт",
        "Будаг хагардаггүй нарийн нугалааны технологи",
        "Цөөн болон их тоогоор түргэн шуурхай хэвлэнэ",
      ],
    },
  },
  {
    id: "books-magazines",
    code: "05",
    confirmed: true,
    image: "/images/real/reel-02.jpg",
    video: "/videos/fb/reel-photobook.mp4",
    title: {
      en: "Photobooks, Books & Magazines",
      mn: "Дурсамжийн ном, Фото ном ба Сэтгүүл",
    },
    shortDesc: {
      en: "Turn precious memories into hardcover photobooks, plus books, magazines, and annual reports.",
      mn: "Хамгийн нандин дурсамжаа хатуу хавтастай фото ном болгохоос гадна ном, сэтгүүл, тайлан хэвлэл.",
    },
    description: {
      en: "End-to-end book and photobook publishing—from family memory photobooks and graduation albums to corporate annual reports, magazines, and hardcover editions.",
      mn: "Гэр бүлийн дурсамжийн фото ном, төгсөлтийн албум, байгууллагын тайлан, сэтгүүл болон хатуу, зөөлөн хавтастай номын иж бүрэн хэвлэл.",
    },
    specs: {
      standardSize: { en: "A5 / B5 / A4 / 20 × 20 cm Photobook", mn: "A5 / B5 / A4 / 20 × 20 см Фото ном" },
      paper: { en: "100–200gsm Book / Photo Paper", mn: "100–200г Номын / Фото цаас" },
      finish: { en: "Hardcover, PUR Bind, Lay-Flat", mn: "Хатуу хавтас, PUR наалт" },
      minQty: "1+",
    },
    highlights: {
      en: [
        "Custom hardcover photobooks & memory albums",
        "Corporate annual reports, magazines & booklets",
        "Industrial hydraulic trimming & archival binding",
      ],
      mn: [
        "Захиалгат хатуу хавтастай фото ном, дурсамжийн албум",
        "Байгууллагын тайлан, сэтгүүл, ном товхимол",
        "Үйлдвэрийн гидравлик зүсэлт, бат бөх хавтаслалт",
      ],
    },
  },
  {
    id: "event-wristbands",
    code: "06",
    confirmed: true,
    image: "/images/fb/lanyards-4.jpg",
    video: "/videos/fb/reel-wristbands.mp4",
    title: {
      en: "Fabric & Paper Event Wristbands / Tickets",
      mn: "Даавуун болон цаасан такс хэвлэл",
    },
    shortDesc: {
      en: "Custom-branded fabric and tear-resistant paper wristbands and tickets for concerts and events.",
      mn: "Тоглолт, фестивал, арга хэмжээнд зориулсан лого загвартай даавуун болон цаасан такс, тасалбар.",
    },
    description: {
      en: "Vibrant full-color woven/printed fabric wristbands and durable paper Tyvek-style event wristbands & numbered tickets designed for seamless guest check-in.",
      mn: "Концерт, шоу тоглолт, клуб, фестивал болон байгууллагын арга хэмжээнд зориулсан даавуун болон цаасан такс, дугаарлалттай тасалбар хэвлэл.",
    },
    specs: {
      standardSize: { en: "Fabric: 15 × 350 mm · Paper: 19 × 250 mm", mn: "Даавуун: 15 × 350 мм · Цаасан: 19 × 250 мм" },
      paper: { en: "Satin Fabric / Tear-Proof Paper", mn: "Даавуун / Урагддаггүй цаасан такс" },
      finish: { en: "Security Lock / Adhesive / Numbering", mn: "Түгжээ / Наалт / Дугаарлалт" },
      minQty: "50+",
    },
    highlights: {
      en: [
        "Full-color fabric wristbands with locking beads",
        "Water-resistant & tear-resistant paper wristbands",
        "Custom event branding, VIP tiers & serial numbers",
      ],
      mn: [
        "Түгжээтэй бүрэн өнгөт даавуун такс",
        "Ус болон урагдалтанд тэсвэртэй цаасан такс",
        "VIP ангилал, арга хэмжээний лого болон дугаарлалт",
      ],
    },
  },
  {
    id: "plastic-id-cards",
    code: "07",
    confirmed: true,
    image: "/images/fb/lanyards-2.jpg",
    video: "/videos/fb/reel-plastic-id.mp4",
    title: {
      en: "PVC Employee & Membership Cards",
      mn: "Пластик үнэмлэх ба Гишүүнчлэлийн карт",
    },
    shortDesc: {
      en: "Crisp double-sided PVC plastic cards for staff IDs, loyalty programs, and VIP access.",
      mn: "Байгууллагын ажилтны пластик үнэмлэх, хөнгөлөлтийн болон гишүүнчлэлийн карт.",
    },
    description: {
      en: "Standard CR80 credit-card-sized PVC plastic cards printed edge-to-edge with crisp portraits, employee data, QR codes, and optional lanyard punch holes.",
      mn: "Стандарт банкны картын хэмжээтэй, хоёр талын өндөр нягтралтай хэвлэлтэй ажлын пластик үнэмлэх, хөнгөлөлт болон гишүүнчлэлийн карт.",
    },
    specs: {
      standardSize: { en: "85.6 × 54 mm (Standard CR80)", mn: "85.6 × 54 мм (Стандарт CR80)" },
      paper: { en: "0.76mm Glossy / Matte PVC", mn: "0.76мм Гялгар / Матт PVC" },
      finish: { en: "Edge-to-Edge Print + Slot Punch", mn: "Хоёр талын хэвлэл + Оосорны нүх" },
      minQty: "10+",
    },
    highlights: {
      en: [
        "Variable employee names, photos & QR/barcodes",
        "Waterproof, scratch-resistant rigid PVC material",
        "Matching custom printed lanyards & card holders available",
      ],
      mn: [
        "Ажилтан бүрийн нэр, зураг, албан тушаалтай хувьсах хэвлэл",
        "Ус болон зурагдалтанд тэсвэртэй хатуу PVC материал",
        "Захиалгат оосор, үнэмлэхний гэр хамт авах боломжтой",
      ],
    },
  },
  {
    id: "corporate-stationery",
    code: "08",
    confirmed: true,
    image: "/images/fb/card-holder-2.jpg",
    video: "/videos/fb/reel-first-impression.mp4",
    title: {
      en: "Corporate Stationery & Catalogues",
      mn: "Албан хэрэгцээ, Каталоги ба Танилцуулга",
    },
    shortDesc: {
      en: "Letterheads, envelopes, pocket folders, diplomas, and company product catalogues.",
      mn: "Албан бланк, дугтуй, карматай хавтас, диплом болон байгууллагын каталоги.",
    },
    description: {
      en: "Complete corporate identity printing: color-matched letterheads, envelopes, pocket presentation folders, diplomas, certificates, and product catalogues.",
      mn: "Байгууллагын албан бланк, дугтуй, карматай хавтас, диплом, өргөмжлөл болон бүтээгдэхүүний каталогийн эх бэлтгэл, хэвлэлийн үйлчилгээ.",
    },
    specs: {
      standardSize: { en: "A4 Letterhead / DL & C4 Envelope / A4 Folder", mn: "A4 Бланк / DL, C4 Дугтуй / A4 Хавтас" },
      paper: { en: "100–350gsm Uncoated / Coated", mn: "100–350г Офсет / Шохойтой цаас" },
      finish: { en: "Foil, Pocket Die-Cut, Lamination", mn: "Алтан даралт, Халаас зүсэлт, Бүрэлт" },
      minQty: "50+",
    },
    highlights: {
      en: [
        "A4 letterheads, DL/C4 envelopes & pocket folders",
        "Product catalogues, company profiles & diplomas",
        "Consistent brand color matching across every piece",
      ],
      mn: [
        "A4 албан бланк, DL/C4 дугтуй, карматай хавтас",
        "Бүтээгдэхүүний каталоги, байгууллагын танилцуулга, диплом",
        "Бүх материал дээрх брэндийн өнгөний нэгдмэл нарийвчлал",
      ],
    },
  },
  {
    id: "packaging-calendars",
    code: "09",
    confirmed: true,
    image: "/images/fb/cover.jpg",
    video: "/videos/fb/reel-promo.mp4",
    title: {
      en: "Calendars, Boxes, Paper Bags & Labels",
      mn: "Хуанли, Хайрцаг, Цаасан тор ба Шошго",
    },
    shortDesc: {
      en: "Desk & wall calendars, branded paper bags, custom packaging boxes, stickers, and labels.",
      mn: "Ширээний ба ханын хуанли, цаасан тор, хайрцаг, стикер болон бүтээгдэхүүний шошго.",
    },
    description: {
      en: "Seasonal corporate calendars, custom-printed paper shopping bags, packaging boxes, and adhesive stickers & labels tailored for Mongolian businesses.",
      mn: "Шинэ жилийн ширээний болон ханын хуанли, байгууллагын цаасан тор, савлагааны хайрцаг болон бүтээгдэхүүний шошго, наалт хэвлэл.",
    },
    specs: {
      standardSize: { en: "Desk: 210×150mm · Wall: A3 · Custom Boxes", mn: "Ширээний: 210×150мм · Ханын: A3 · Захиалгат" },
      paper: { en: "200–400gsm Board / Vinyl Sticker", mn: "200–400г Картон / Стикер" },
      finish: { en: "Wire-O, Die-Cut, Foil, Lamination", mn: "Пүрш, Хэв зүсэлт, Алтан даралт" },
      minQty: "100+",
    },
    highlights: {
      en: [
        "Desk tent & multi-sheet wall calendars with custom logos",
        "Branded paper shopping bags & folding packaging boxes",
        "Waterproof stickers, labels & greeting cards",
      ],
      mn: [
        "Байгууллагын логотой ширээний болон ханын хуанли",
        "Нэрийн цаасан тор болон захиалгат хайрцаг",
        "Бүтээгдэхүүний шошго, наалт, мэндчилгээний хуудас",
      ],
    },
  },
  {
    id: "custom-printing",
    code: "10",
    confirmed: true,
    image: "/images/fb/order-guide-1.jpg",
    title: {
      en: "Graphic Design & Custom Print Orders",
      mn: "Эх бэлтгэл ба Захиалгат тусгай хэвлэл",
    },
    shortDesc: {
      en: "In-house graphic design, invitations, menus, certificates, and guided online print ordering.",
      mn: "Мэргэжлийн эх бэлтгэл, урилга, цэс, өргөмжлөл болон онлайнаар баталгаажуулах захиалга.",
    },
    description: {
      en: "Need design help or a custom print specification? Our graphic designers prepare print-ready artwork and confirm every proof before press—call 8800-8419 or 9455-5001 to start.",
      mn: "Эх бэлтгэлээс эхлэн хэвлэлийн өмнөх баталгаажуулалт, тусгай захиалгат хэвлэл хүртэл мэргэжлийн баг хамтран ажиллана. Захиалгын утас: 8800-8419, 9455-5001.",
    },
    specs: {
      standardSize: { en: "A5 / A4 / Custom Dimensions", mn: "A5 / A4 / Захиалгат хэмжээ" },
      paper: { en: "Full Range of Specialty Stocks", mn: "Тусгай болон Дизайнер цаас" },
      finish: { en: "Custom Engineered Finishing", mn: "Захиалгат тусгай өнгөлгөө" },
      minQty: "Flexible",
    },
    highlights: {
      en: [
        "Step-by-step print order & proof confirmation process",
        "Wedding invitations, restaurant menus & certificates",
        "Direct consultation via Messenger, phone, or our BZD office",
      ],
      mn: [
        "Хэвлэлийн захиалга өгөх, баталгаажуулах ойлгомжтой заавар",
        "Хуримын урилга, рестораны цэс, батламж, өргөмжлөл",
        "Messenger, утас болон БЗД оффисоор шууд зөвлөгөө авна",
      ],
    },
  },
];
