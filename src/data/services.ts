import { LocalizedText } from "./siteConfig";

export interface PrintService {
  id: string;
  code: string;
  confirmed: boolean; // Flip to `true` once explicitly confirmed by NOMUN PRESS
  image: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  description: LocalizedText;
  specs: {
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
 * NOMUN PRESS Service Catalog
 * Unconfirmed items are marked `confirmed: false` and displayed with an
 * "Editable Placeholder" indicator until verified with NOMUN PRESS.
 */
export const services: PrintService[] = [
  {
    id: "business-cards",
    code: "01",
    confirmed: true,
    image: "/images/real/work-03.jpg",
    title: {
      en: "Business Cards",
      mn: "Нэрийн хуудас",
    },
    shortDesc: {
      en: "Tactile cotton, silk, and metallic foil cards engineered for lasting first impressions.",
      mn: "Хөвөн цаас, торгон өнгөлгөө, алтан даралттай тансаг зэрэглэлийн нэрийн хуудас.",
    },
    description: {
      en: "Complete graphic design and precision printing for corporate business cards. Orders of 200+ cards include a complimentary desktop business card holder.",
      mn: "Нэрийн хуудасны эх бэлтгэл болон хэвлэлийн цогц үйлчилгээ. 200 ширхэгээс дээш захиалга бүрт ширээний business card holder бэлэглэнэ.",
    },
    specs: {
      paper: { en: "350–600gsm Cotton / Silk", mn: "350–600г Хөвөн / Матт" },
      finish: { en: "Hot Foil, Emboss, Spot UV", mn: "Алтан даралт, Товгор, Лак" },
      minQty: "100+",
    },
    highlights: {
      en: [
        "Standard 90×50mm, 85×55mm & custom die-cut shapes",
        "Duplex & triplex layered colored edges",
        "Sharp Pantone & CMYK color fidelity",
      ],
      mn: [
        "90×50мм, 85×55мм стандарт болон захиалгат хэлбэр",
        "Давхарласан зузаан цаас, өнгөт ирмэг",
        "Pantone болон CMYK өнгөний өндөр нарийвчлал",
      ],
    },
  },
  {
    id: "flyers-brochures",
    code: "02",
    confirmed: true,
    image: "/images/real/work-12.jpg",
    title: {
      en: "Flyers & Brochures",
      mn: "Тараах материал ба Брошюр",
    },
    shortDesc: {
      en: "Crisp bi-fold, tri-fold, and gate-fold marketing pieces with rich ink saturation.",
      mn: "Хоёр болон гурван нугалаатай, өнгөний тод ялгаралтай сурталчилгааны брошюр.",
    },
    description: {
      en: "High-impact promotional flyers and precision-creased brochures printed on matte or gloss coated art paper for exhibitions, launches, and direct campaigns.",
      mn: "Үзэсгэлэн, бүтээгдэхүүний нээлт, маркетингийн кампанит ажилд зориулсан матт болон гялгар шохойтой цаасан дээрх өндөр чанарын тараах материал.",
    },
    specs: {
      paper: { en: "130–250gsm Art Paper", mn: "130–250г Шохойтой цаас" },
      finish: { en: "Creasing, Matte/Gloss Coat", mn: "Нугалаас, Матт/Гялгар бүрэлт" },
      minQty: "200+",
    },
    highlights: {
      en: [
        "A5, A4, DL & custom accordion folds",
        "Clean score lines that never crack ink",
        "Fast digital or economical offset runs",
      ],
      mn: [
        "A5, A4, DL болон захиалгат нугалааны сонголт",
        "Будаг хагардаггүй нарийн нугалааны технологи",
        "Цөөн болон их тоогоор түргэн шуурхай хэвлэнэ",
      ],
    },
  },
  {
    id: "posters-banners",
    code: "03",
    confirmed: true,
    image: "/images/real/work-13.jpg",
    title: {
      en: "Posters & Banners",
      mn: "Зурагт хуудас ба Хуулга",
    },
    shortDesc: {
      en: "Gallery-grade large format posters, roll-up stands, and indoor/outdoor displays.",
      mn: "Галерейн чанартай том форматын постер, ролл-ап болон гадна, дотор самбар.",
    },
    description: {
      en: "Ultra-sharp wide-format printing with archival pigment or weather-resistant eco-solvent inks for retail windows, cultural events, and architectural signage.",
      mn: "Дэлгүүрийн хаяг, соёлын арга хэмжээ, үзэсгэлэнгийн талбайд зориулсан ус, нарны хамгаалалттай өндөр нягтралтай том форматын хэвлэл.",
    },
    specs: {
      paper: { en: "170–250gsm Photo / Vinyl", mn: "170–250г Фото / Хулдаас" },
      finish: { en: "UV Protection, Mounting", mn: "Хэт ягаан туяаны хамгаалалт" },
      minQty: "1+",
    },
    highlights: {
      en: [
        "A3, A2, A1, A0 & custom wide formats",
        "Roll-up banners, X-stands & foam-board mounting",
        "Fade-resistant color calibration",
      ],
      mn: [
        "A3, A2, A1, A0 болон захиалгат том хэмжээ",
        "Roll-up, X-stand болон хөөсөн самбар дээр наах",
        "Өнгө гандахгүй, тод нягтралтай хэвлэл",
      ],
    },
  },
  {
    id: "books-magazines",
    code: "04",
    confirmed: true,
    image: "/images/books-magazines.jpg",
    title: {
      en: "Books & Magazines",
      mn: "Ном ба Сэтгүүл",
    },
    shortDesc: {
      en: "Smyth-sewn hardcovers, PUR-bound editorial magazines, and art monographs.",
      mn: "Хатуу болон зөөлөн хавтастай, утсан оёдолтой ном, сэтгүүл, уран сайхны бүтээл.",
    },
    description: {
      en: "End-to-end publishing production from pre-press color proofs to thread-sewn hardcover binding, foil-stamped linen covers, and silk-coated editorial spreads.",
      mn: "Хэвлэлийн өмнөх эх бэлтгэл, өнгөний дээжээс эхлэн утсан оёдол, PUR цавуу, даавуун болон хатуу хавтаслалт хүртэлх иж бүрэн ном хэвлэлийн үйлчилгээ.",
    },
    specs: {
      paper: { en: "80–150gsm Book / Uncoated", mn: "80–150г Номын / Офсет цаас" },
      finish: { en: "Smyth-Sewn, PUR, Hardcover", mn: "Утсан оёдол, Хатуу хавтас" },
      minQty: "50+",
    },
    highlights: {
      en: [
        "Hardcover, softcover & Swiss lay-flat binding",
        "Dust jackets, ribbon markers & endpapers",
        "Archival cream and uncoated editorial stocks",
      ],
      mn: [
        "Хатуу, зөөлөн болон бүрэн дэлгэгддэг нуруулалт",
        "Давхар хавтас, туузан хавчуурга, чимэглэлийн хуудас",
        "Нүдэнд ээлтэй шаргал болон матт номын цаас",
      ],
    },
  },
  {
    id: "catalogues",
    code: "05",
    confirmed: true,
    image: "/images/real/work-12.jpg",
    title: {
      en: "Catalogues",
      mn: "Каталоги ба Танилцуулга",
    },
    shortDesc: {
      en: "Architectural lookbooks, product catalogues, and annual corporate reports.",
      mn: "Бүтээгдэхүүний каталоги, байгууллагын жилийн тайлан, брэнд танилцуулга.",
    },
    description: {
      en: "Showcase your collections with true-to-life color reproduction, thick laminated covers, and saddle-stitched or perfect-bound precision.",
      mn: "Бүтээгдэхүүний өнгө төрхийг бодитоор илэрхийлэх өндөр нягтралтай хэвлэл, зузаан бүрэлттэй хавтас, үдээстэй болон наамал каталоги.",
    },
    specs: {
      paper: { en: "130–300gsm Silk Coated", mn: "130–300г Матт шохойтой" },
      finish: { en: "Saddle Stitch / Perfect Bind", mn: "Үдээс / Цавуун наалт" },
      minQty: "100+",
    },
    highlights: {
      en: [
        "Color-calibrated product photography reproduction",
        "Soft-touch lamination & spot UV cover accents",
        "Ideal for retail, real estate & B2B brands",
      ],
      mn: [
        "Бүтээгдэхүүний гэрэл зургийн өнгөний нарийн тохиргоо",
        "Зөөлөн матт бүрэлт болон хэсэгчилсэн гялгар лак",
        "Үл хөдлөх, худалдаа, корпорацийн хэрэгцээнд төгс тохирно",
      ],
    },
  },
  {
    id: "stickers-labels",
    code: "06",
    confirmed: true,
    image: "/images/packaging-boxes.jpg",
    title: {
      en: "Stickers & Labels",
      mn: "Наалт ба Шошго",
    },
    shortDesc: {
      en: "Precision kiss-cut stickers, waterproof product labels, and metallic seals.",
      mn: "Захиалгат хэлбэрээр зүссэн наалт, усны хамгаалалттай бүтээгдэхүүний шошго.",
    },
    description: {
      en: "Custom roll or sheet labels for cosmetics, food & beverage, and retail packaging on paper, clear BOPP, matte vinyl, or textured wine-label stocks.",
      mn: "Гоо сайхан, хүнс, ундаа болон жижиглэнгийн савлагаанд зориулсан цаасан, тунгалаг, усны хамгаалалттай болон барзгар шошго, стикер.",
    },
    specs: {
      paper: { en: "Vinyl / BOPP / Textured Paper", mn: "Винил / BOPP / Барзгар цаас" },
      finish: { en: "Kiss-Cut, Die-Cut, Foil", mn: "Захиалгат зүсэлт, Алтан даралт" },
      minQty: "250+",
    },
    highlights: {
      en: [
        "Waterproof, oil-resistant & freezer-grade adhesives",
        "Custom contour cutting in sheets or rolls",
        "Transparent, kraft & metallic foil options",
      ],
      mn: [
        "Ус, тос, хүйтэнд тэсвэртэй цавуутай материал",
        "Хуудас болон ороомог хэлбэрээр захиалгат зүсэлт",
        "Тунгалаг, крафт болон металл өнгөлгөөний сонголт",
      ],
    },
  },
  {
    id: "packaging-boxes",
    code: "07",
    confirmed: true,
    image: "/images/packaging-boxes.jpg",
    title: {
      en: "Packaging & Boxes",
      mn: "Сав баглаа боодол ба Хайрцаг",
    },
    shortDesc: {
      en: "Bespoke rigid gift boxes, folding cartons, and luxury retail sleeves.",
      mn: "Захиалгат хатуу бэлгийн хайрцаг, эвхэгддэг картон болон тансаг савлагаа.",
    },
    description: {
      en: "Structural packaging engineered to elevate your brand unboxing experience—from magnetic-closure rigid boxes to custom-die-cut folding cartons and paper bags.",
      mn: "Таны брэндийн үнэ цэнийг өсгөх соронзон түгжээтэй хатуу хайрцаг, захиалгат хэлбэрийн эвхдэг хайрцаг, цаасан уутны иж бүрэн үйлдвэрлэл.",
    },
    specs: {
      paper: { en: "300–400gsm Carton / Rigid", mn: "300–400г Картон / Хатуу цаас" },
      finish: { en: "Die-Cut, Emboss, Soft-Touch", mn: "Хэв зүсэлт, Товгор, Зөөлөн матт" },
      minQty: "200+",
    },
    highlights: {
      en: [
        "Custom dieline engineering & structural prototyping",
        "Magnetic rigid boxes, drawer boxes & paper bags",
        "Food-safe & eco-certified board options",
      ],
      mn: [
        "Хайрцагны бүтэц зохион бүтээлт, загвар туршилт",
        "Соронзон хатуу хайрцаг, шургуулган хайрцаг, цаасан уут",
        "Хүнсний аюулгүй болон байгальд ээлтэй цаасны сонголт",
      ],
    },
  },
  {
    id: "calendars",
    code: "08",
    confirmed: true,
    image: "/images/books-magazines.jpg",
    title: {
      en: "Calendars",
      mn: "Хуанли (Календарь)",
    },
    shortDesc: {
      en: "Executive desk calendars, wall planners, and bespoke branded corporate gifts.",
      mn: "Ширээний болон ханын хуанли, байгууллагын нэрийн шинэ жилийн бэлэг.",
    },
    description: {
      en: "Year-round brand presence crafted with sturdy laminated stands, precision wire-O binding, and custom Mongolian & international holiday layouts.",
      mn: "Бат бөх суурь, чанартай пүршлэлт, Монголын болон олон улсын тэмдэглэлт өдрүүдийн цэгцтэй загвартай ширээний болон ханын хуанли.",
    },
    specs: {
      paper: { en: "200–300gsm Coated / Board", mn: "200–300г Шохойтой / Хатуу суурь" },
      finish: { en: "Wire-O, Foil, Rigid Stand", mn: "Пүрш, Алтан даралт, Хатуу суурь" },
      minQty: "100+",
    },
    highlights: {
      en: [
        "Desk tent, multi-sheet wall & poster calendars",
        "Custom foil-stamped rigid bases",
        "Bilingual MN/EN date grid design",
      ],
      mn: [
        "Ширээний, ханын олон хуудастай болон постер хуанли",
        "Байгууллагын логотой алтан даралттай хатуу суурь",
        "Монгол, Англи хоёр хэл дээрх он сарын дизайн",
      ],
    },
  },
  {
    id: "corporate-stationery",
    code: "09",
    confirmed: true,
    image: "/images/real/work-07.jpg",
    title: {
      en: "Corporate Stationery, ID Cards & Lanyards",
      mn: "Албан хэрэгцээ, Үнэмлэх ба Мандатын оосор",
    },
    shortDesc: {
      en: "Letterheads, envelopes, pocket folders, ID cards, event tickets, and custom printed lanyards.",
      mn: "Бланк дугтуй, карматай хавтас, үнэмлэх карт, тасалбар болон мандатын оосор хэвлэл.",
    },
    description: {
      en: "Complete corporate identity printing: color-matched letterheads, envelopes, pocket presentation folders, diplomas, staff ID cards, and full-color sublimation lanyards.",
      mn: "Байгууллагын албан бланк, дугтуй, карматай хавтас, диплом, ажлын үнэмлэх карт болон мандатын оосорны эх бэлтгэл, хэвлэлийн үйлчилгээ.",
    },
    specs: {
      paper: { en: "100–350gsm Uncoated / Fine", mn: "100–350г Офсет / Тусгай цаас" },
      finish: { en: "Foil, Pocket Die-Cut, Emboss", mn: "Алтан даралт, Халаас зүсэлт" },
      minQty: "100+",
    },
    highlights: {
      en: [
        "A4 letterheads, DL/C4 envelopes & presentation folders",
        "Custom branded notebooks & NCR invoice books",
        "Exact Pantone color matching across all pieces",
      ],
      mn: [
        "A4 албан бланк, DL/C4 дугтуй, бичиг хэргийн хавтас",
        "Байгууллагын нэрийн тэмдэглэлийн дэвтэр, падаан",
        "Бүх материал дээрх брэндийн өнгөний нэгдмэл нарийвчлал",
      ],
    },
  },
  {
    id: "custom-printing",
    code: "10",
    confirmed: true,
    image: "/images/real/reel-02.jpg",
    title: {
      en: "Custom Printing Solutions",
      mn: "Захиалгат тусгай хэвлэл",
    },
    shortDesc: {
      en: "Bespoke invitations, fine-art editions, menus, certificates, and special runs.",
      mn: "Хуримын урилга, ресторан цэс, өргөмжлөл, уран зургийн хэвлэл болон тусгай захиалга.",
    },
    description: {
      en: "Have an unconventional format, specialty paper, or complex finishing idea? Our print engineers collaborate directly with designers and brands to prototype and execute custom projects.",
      mn: "Өвөрмөц хэмжээ, тусгай барзгар цаас эсвэл нарийн өнгөлгөө шаардсан төсөл байна уу? Манай хэвлэлийн инженерүүд таны дизайнертай хамтран тусгай шийдлийг боловсруулна.",
    },
    specs: {
      paper: { en: "Specialty & Archival Stocks", mn: "Тусгай болон Дизайнер цаас" },
      finish: { en: "Custom Engineered Finishing", mn: "Тусгай захиалгат өнгөлгөө" },
      minQty: "Flexible",
    },
    highlights: {
      en: [
        "Luxury event invitations, menus & certificates",
        "Numbered limited-edition art prints & lookbooks",
        "Dedicated press consultation & physical proofing",
      ],
      mn: [
        "Тансаг урилга, рестораны цэс, батламж, өргөмжлөл",
        "Дугаарласан тусгай хэвлэл, уран сайхны бүтээл",
        "Хэвлэлийн технологичийн зөвлөгөө, бодит дээж гаргалт",
      ],
    },
  },
];
