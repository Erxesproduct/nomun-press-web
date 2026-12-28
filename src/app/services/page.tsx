"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, Play, X, Phone, MessageCircle, Ruler, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { services, PrintService } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";
import { ProductDetailModal } from "@/components/ProductDetailModal";

interface QuickProductInfo {
  id: string;
  en: string;
  mn: string;
  standardSize: { en: string; mn: string };
  paper: { en: string; mn: string };
  finish: { en: string; mn: string };
  minQty: string;
  desc: { en: string; mn: string };
}

const ALL_20_SOLUTIONS: QuickProductInfo[] = [
  {
    id: "books",
    en: "Books & Booklets",
    mn: "Ном товхимол",
    standardSize: { en: "A5 (148×210mm), B5 (176×250mm), A4 (210×297mm)", mn: "A5 (148×210мм), B5 (176×250мм), A4 (210×297мм)" },
    paper: { en: "80–130gsm Book / Offset · 250–300gsm Cover", mn: "80–130г Номын/Офсет цаас · 250–300г Хавтас" },
    finish: { en: "Hardcover, PUR Glue, Thread-Sewn, Matte/Gloss", mn: "Хатуу хавтас, PUR наалт, Утсан оёдол, Бүрэлт" },
    minQty: "10+",
    desc: { en: "Full book & booklet printing from layout proofing to hardcover or softcover binding.", mn: "Эх бэлтгэлээс эхлэн хатуу болон зөөлөн хавтастай ном, товхимлын иж бүрэн хэвлэл." },
  },
  {
    id: "invitations",
    en: "Invitations",
    mn: "Урилга",
    standardSize: { en: "A5 (148×210mm), DL (99×210mm), 150×150mm", mn: "A5 (148×210мм), DL (99×210мм), 150×150мм" },
    paper: { en: "250–350gsm Pearl, Cotton or Textured Card", mn: "250–350г Сувдан, Хөвөн болон Барзгар цаас" },
    finish: { en: "Gold/Silver Foil, Creasing, Custom Envelope", mn: "Алтан/Мөнгөн даралт, Нугалаас, Дугтуй" },
    minQty: "20+",
    desc: { en: "Wedding, corporate, and event invitations with custom envelopes and luxury foil accents.", mn: "Хурим, байгууллагын баяр болон арга хэмжээний тансаг урилга, дугтуй." },
  },
  {
    id: "flyers",
    en: "Flyers & Leaflets",
    mn: "Тараах материал",
    standardSize: { en: "A6 (105×148mm), A5 (148×210mm), A4, DL", mn: "A6 (105×148мм), A5 (148×210мм), A4, DL" },
    paper: { en: "130–200gsm Matte or Gloss Art Paper", mn: "130–200г Матт болон Гялгар шохойтой цаас" },
    finish: { en: "Single/Double-Sided CMYK, Folding", mn: "1 болон 2 талын өнгөт хэвлэл, Нугалаа" },
    minQty: "100+",
    desc: { en: "High-saturation promotional flyers and leaflets for campaigns, launches, and retail.", mn: "Нээлт, урамшуулал болон сурталчилгааны өндөр нягтралтай тараах материал." },
  },
  {
    id: "business-cards",
    en: "Business Cards",
    mn: "Нэрийн хуудас",
    standardSize: { en: "90 × 50 mm (Standard) / 85 × 55 mm (EU)", mn: "90 × 50 мм (Стандарт) / 85 × 55 мм" },
    paper: { en: "300–450gsm Matte, Cotton or Designer Stock", mn: "300–450г Матт, Хөвөн эсвэл Дизайнер цаас" },
    finish: { en: "Matte Lamination, Foil, Spot UV · Free Desk Holder (200+)", mn: "Матт бүрэлт, Фольга, Лак · 200+ ширээний суурь бэлэгтэй" },
    minQty: "100+",
    desc: { en: "Complete graphic design & precision-slit business cards. Free desktop card holder on 200+ orders.", mn: "Эх бэлтгэл болон автомат зүсэлттэй нэрийн хуудас. 200+ захиалга бүрт ширээний суурь бэлэглэнэ." },
  },
  {
    id: "profiles",
    en: "Company Profiles",
    mn: "Танилцуулга",
    standardSize: { en: "A4 (210×297mm), A5, Square 210×210mm", mn: "A4 (210×297мм), A5, Дөрвөлжин 210×210мм" },
    paper: { en: "150–200gsm Inside · 300gsm Laminated Cover", mn: "Дотор 150–200г · Хавтас 300г бүрэлттэй" },
    finish: { en: "Saddle Stitch, PUR Bind, Spot UV Cover", mn: "Үдээс, PUR наалт, Хавтасны хэсэгчилсэн лак" },
    minQty: "20+",
    desc: { en: "Executive corporate profiles and pitch brochures crafted to impress partners and investors.", mn: "Байгууллагын үйл ажиллагаа, төслийн танилцуулга болон брошур хэвлэл." },
  },
  {
    id: "magazines",
    en: "Magazines",
    mn: "Сэтгүүл",
    standardSize: { en: "A4 (210×297mm), 215×280mm", mn: "A4 (210×297мм), 215×280мм" },
    paper: { en: "115–150gsm Silk Art · 250–300gsm Cover", mn: "115–150г Шохойтой · 250–300г Хавтас" },
    finish: { en: "Perfect Bind (PUR) or Saddle Stitch", mn: "Цавуун наалт (PUR) эсвэл Үдээс" },
    minQty: "50+",
    desc: { en: "Editorial magazines with accurate skin-tone and photography color reproduction.", mn: "Гэрэл зургийн өнгөний өндөр нарийвчлалтай, чанартай сэтгүүл хэвлэл." },
  },
  {
    id: "reports",
    en: "Annual Reports",
    mn: "Тайлан",
    standardSize: { en: "A4 (210×297mm) Portrait or Landscape", mn: "A4 (210×297мм) Босоо болон Хэвтээ" },
    paper: { en: "120–170gsm Matte Art / Uncoated", mn: "120–170г Матт шохойтой / Офсет цаас" },
    finish: { en: "PUR Perfect Bind, Wire-O, Hardcover", mn: "PUR наалт, Пүршлэлт, Хатуу хавтас" },
    minQty: "10+",
    desc: { en: "Clean, executive annual & financial reports with crisp charts and durable binding.", mn: "Байгууллагын жилийн болон санхүүгийн тайлангийн цэвэр, чанартай хэвлэл." },
  },
  {
    id: "folders",
    en: "Pocket Folders",
    mn: "Карматай хавтас",
    standardSize: { en: "220 × 310 mm (Fits A4 Sheets) + 75mm Pocket", mn: "220 × 310 мм (A4 багтана) + 75мм Карма" },
    paper: { en: "300–350gsm Art Board", mn: "300–350г Зузаан шохойтой картон" },
    finish: { en: "Die-Cut Pocket + Business Card Slot, Lamination", mn: "Хэв зүсэлт + Нэрийн хуудасны үүр, Бүрэлт" },
    minQty: "50+",
    desc: { en: "Branded presentation folders with glued or interlocking pockets and business card slits.", mn: "A4 баримт болон нэрийн хуудас хийх үүртэй байгууллагын карматай хавтас." },
  },
  {
    id: "stationery",
    en: "Letterheads & Envelopes",
    mn: "Бланк, дугтуй",
    standardSize: { en: "Letterhead: A4 · Envelopes: DL (110×220mm), C5, C4", mn: "Бланк: A4 · Дугтуй: DL (110×220мм), C5, C4" },
    paper: { en: "100–120gsm Premium Uncoated Offset", mn: "100–120г Өндөр чанарын офсет цаас" },
    finish: { en: "Color-Matched Branding, Optional Foil Seal", mn: "Брэндийн өнгөний нарийвчлал, Алтан даралт" },
    minQty: "100+",
    desc: { en: "Official company letterheads and matching corporate envelopes printed with crisp logos.", mn: "Байгууллагын албан бланк болон бүх хэмжээний нэрийн дугтуй хэвлэл." },
  },
  {
    id: "boxes",
    en: "Packaging Boxes",
    mn: "Хайрцаг",
    standardSize: { en: "Custom Dimensions (Dieline Engineered)", mn: "Захиалгат хэмжээ (Бүтээгдэхүүнд тааруулна)" },
    paper: { en: "300–400gsm Folding Carton or Rigid Board", mn: "300–400г Картон эсвэл Хатуу хайрцаг" },
    finish: { en: "Die-Cut, Matte/Gloss Coat, Foil, Emboss", mn: "Хэв зүсэлт, Бүрэлт, Алтан даралт, Товгор" },
    minQty: "100+",
    desc: { en: "Custom retail cartons, gift boxes, and branded sleeves built to protect and elevate products.", mn: "Бэлгийн болон бүтээгдэхүүний захиалгат эвхдэг, хатуу хайрцаг үйлдвэрлэл." },
  },
  {
    id: "calendars",
    en: "Wall & Desk Calendars",
    mn: "Ханын ба ширээний хуанли",
    standardSize: { en: "Desk: 210×150mm · Wall: A3 (297×420mm) / 3-Block", mn: "Ширээний: 210×150мм · Ханын: A3 / 3 блокт" },
    paper: { en: "200–300gsm Coated Art + Rigid Base", mn: "200–300г Шохойтой цаас + Хатуу суурь" },
    finish: { en: "Wire-O Spiral Binding, Logo Foil Stamp", mn: "Төмөр пүрш, Суурь дээрх алтан даралт" },
    minQty: "50+",
    desc: { en: "Branded desk tent and wall calendars with Mongolian & international holiday layouts.", mn: "Байгууллагын логотой ширээний болон ханын шинэ жилийн хуанли." },
  },
  {
    id: "greeting-cards",
    en: "Greeting Cards",
    mn: "Мэндчилгээ",
    standardSize: { en: "A5 Folded (148×210mm), DL (100×210mm)", mn: "A5 Нугалаатай (148×210мм), DL (100×210мм)" },
    paper: { en: "300gsm Matte or Pearl Cardstock", mn: "300г Матт болон Сувдан цаас" },
    finish: { en: "Creasing, Gold Foil, Matching Envelope", mn: "Нугалаас, Алтан даралт, Дугтуй" },
    minQty: "20+",
    desc: { en: "Holiday, Naadam, Tsagaan Sar, and corporate greeting cards with crisp folding.", mn: "Шинэ жил, Цагаан сар, баярын болон байгууллагын мэндчилгээний хуудас." },
  },
  {
    id: "catalogues",
    en: "Catalogues",
    mn: "Каталоги",
    standardSize: { en: "A4 (210×297mm), A5, 210×210mm", mn: "A4 (210×297мм), A5, 210×210мм" },
    paper: { en: "130–170gsm Silk Art · 300gsm Cover", mn: "130–170г Матт шохойтой · 300г Хавтас" },
    finish: { en: "PUR Perfect Bind, Saddle Stitch, Lamination", mn: "PUR наалт, Үдээс, Матт/Гялгар бүрэлт" },
    minQty: "50+",
    desc: { en: "Product catalogues and lookbooks with color-accurate photography.", mn: "Бүтээгдэхүүний каталоги, үнийн жагсаалт болон танилцуулга." },
  },
  {
    id: "posters-stands",
    en: "Posters & X-Stands",
    mn: "Зурагт хуудас, босоо стенд",
    standardSize: { en: "X-Stand: 60×160cm, 80×180cm · Posters: A3–A0", mn: "Стенд: 60×160см, 80×180см · Постер: A3–A0" },
    paper: { en: "Anti-Curl Matte PVC / 200gsm Photo Paper", mn: "Матт хулдаас / 200г Фото цаас" },
    finish: { en: "Eyelets + Portable X-Stand / Roll-Up Hardware", mn: "Цоологч + Эвхдэг хөл / Ролл-ап суурь" },
    minQty: "1+",
    desc: { en: "Design + wide-format printing for standing X-banners, roll-ups, and retail posters.", mn: "Хөлтэй босоо стенд, ролл-ап болон зурагт хуудасны эх бэлтгэл, хэвлэл." },
  },
  {
    id: "paper-bags",
    en: "Paper Shopping Bags",
    mn: "Цаасан тор",
    standardSize: { en: "Small (18×24×8cm), Medium (25×35×10cm), Large (32×42×12cm)", mn: "Жижиг (18×24×8см), Дунд (25×35×10см), Том (32×42×12см)" },
    paper: { en: "200–250gsm Coated Art or Kraft Paper", mn: "200–250г Шохойтой эсвэл Крафт цаас" },
    finish: { en: "Matte/Gloss Lamination, Rope/Ribbon Handles", mn: "Бүрэлт, Олсон болон Туузан бариул" },
    minQty: "100+",
    desc: { en: "Custom-printed boutique and corporate paper shopping bags with reinforced bottoms.", mn: "Байгууллагын логотой, бат бөх суурь, бариултай цаасан тор." },
  },
  {
    id: "stickers",
    en: "Forms, Stickers & Labels",
    mn: "Маягт, шошго",
    standardSize: { en: "Round/Square 30–100mm · Forms: A5, A4", mn: "Дугуй/Дөрвөлжин 30–100мм · Маягт: A5, A4" },
    paper: { en: "Waterproof Vinyl, Paper Sticker, NCR Carbonless", mn: "Усны хамгаалалттай стикер, Цаасан наалт, Хортой цаас" },
    finish: { en: "Custom Kiss-Cut / Die-Cut, Numbered Pads", mn: "Захиалгат хэлбэрийн зүсэлт, Дугаарлалт" },
    minQty: "100+",
    desc: { en: "Custom-cut product labels, waterproof stickers, and multi-part NCR invoice forms.", mn: "Бүтээгдэхүүний шошго, усны хамгаалалттай наалт болон байгууллагын маягт, падаан." },
  },
  {
    id: "tickets-wristbands",
    en: "Event Tickets & Wristbands",
    mn: "Тасалбар, такс",
    standardSize: { en: "Fabric: 15×350mm · Paper: 19×250mm · Ticket: 70×150mm", mn: "Даавуун: 15×350мм · Цаасан: 19×250мм · Тасалбар: 70×150мм" },
    paper: { en: "Satin Fabric, Tear-Proof Paper, 250gsm Card", mn: "Торгон даавуу, Урагддаггүй цаас, 250г Карт" },
    finish: { en: "Locking Bead, Perforation & Serial Numbering", mn: "Түгжээ, Таслах зураас, Дугаарлалт" },
    minQty: "50+",
    desc: { en: "Fabric & paper event wristbands (такс) and numbered admission tickets for concerts & VIP events.", mn: "Тоглолт, фестивал, арга хэмжээний даавуун болон цаасан такс, дугаартай тасалбар." },
  },
  {
    id: "id-lanyards",
    en: "ID Cards & Lanyards",
    mn: "Үнэмлэх, карт, оосор",
    standardSize: { en: "PVC Card: 85.6×54mm (CR80) · Lanyard: 20×900mm", mn: "PVC карт: 85.6×54мм (CR80) · Оосор: 20×900мм" },
    paper: { en: "0.76mm Rigid PVC · 20mm Satin Polyester", mn: "0.76мм Хатуу PVC · 20мм Торгон оосор" },
    finish: { en: "Double-Sided Sublimation, Metal Clasp, Slot Punch", mn: "Хоёр талын өнгөт хэвлэл, Төмөр дэгээ, Нүхлэлт" },
    minQty: "10+",
    desc: { en: "Plastic employee ID cards, event badges, and custom full-color printed lanyards.", mn: "Ажлын пластик үнэмлэх, мандат болон байгууллагын логотой оосор." },
  },
  {
    id: "diplomas",
    en: "Diplomas & Montage",
    mn: "Диплом, монтаж",
    standardSize: { en: "A4 (210×297mm), A3 Folded Montage", mn: "A4 (210×297мм), A3 Дэлгэгддэг монтаж" },
    paper: { en: "Leatherette/Linen Hardcover + 250–300gsm Inside", mn: "Арьсан/Даавуун хатуу хавтас + 250–300г Дотор" },
    finish: { en: "Gold Foil Stamping, Velvet/Satin Lining", mn: "Алтан даралт, Хамба хилэн/Торгон доторлогоо" },
    minQty: "1+",
    desc: { en: "Graduation diplomas, certificates, and hardcover school/university montage albums.", mn: "Төгсөлтийн диплом, өргөмжлөл, батламж болон хатуу хавтастай монтаж." },
  },
  {
    id: "photobooks",
    en: "Photobooks & Albums",
    mn: "Photobook, албум",
    standardSize: { en: "20×20cm, 20×30cm (A4), 30×30cm", mn: "20×20см, 20×30см (A4), 30×30см" },
    paper: { en: "200–300gsm Archival Photo Paper", mn: "200–300г Өндөр чанарын фото цаас" },
    finish: { en: "Lay-Flat Hardcover Binding, Protective Coat", mn: "Бүрэн дэлгэгддэг хатуу хавтас, Хамгаалалтын бүрэлт" },
    minQty: "1+",
    desc: { en: "Turn your precious family, travel, and wedding memories into a custom hardcover photobook.", mn: "Гэр бүл, аялал, хуримын нандин дурсамжаа хатуу хавтастай фото ном болгон хэвлүүлээрэй." },
  },
];

export default function ServicesPage() {
  const { locale, t, localize } = useLanguage();
  const [selectedQuick, setSelectedQuick] = useState<QuickProductInfo>(ALL_20_SOLUTIONS[3]); // Default: Business Cards
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [modalProduct, setModalProduct] = useState<PrintService | null>(null);

  return (
    <div className="bg-paper text-ink">
      {/* Header + Interactive 20-Item Solutions Directory */}
      <section className="border-b border-rule bg-editorial-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
              {t.servicesPage.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] max-w-4xl">
              {t.servicesPage.title}
            </h1>
            <p className="mt-5 text-lg text-ink-muted leading-relaxed max-w-3xl">
              {t.servicesPage.subtitle}
            </p>

            {/* Interactive 20+ Product Index Buttons */}
            <div className="mt-10 border border-rule bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(17,18,21,0.05)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-rule">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-vermilion">
                    {locale === "en"
                      ? "All Printing Solutions Under One Roof"
                      : "Хэвлэлийн шийдэл бүр нэг дор"}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {locale === "en"
                      ? "Click any product below to view standard sizes, paper specs, and contact info."
                      : "Аль ч бүтээгдэхүүн дээр дарж стандарт хэмжээ, цаас болон үндсэн мэдээллийг хараарай."}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-ink-muted">
                  {locale === "en"
                    ? "Graphic Design · Signage · Printing"
                    : "Эх бэлтгэл · Хаяг реклам · Хэвлэл"}
                </span>
              </div>

              {/* 20 Interactive Buttons */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {ALL_20_SOLUTIONS.map((item) => {
                  const active = selectedQuick.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedQuick(item)}
                      aria-pressed={active}
                      className={`flex items-center gap-2 px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                        active
                          ? "bg-ink text-paper border-ink shadow-sm"
                          : "bg-paper-warm/45 text-ink-soft border-rule hover:border-ink hover:bg-white hover:text-ink"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          active ? "bg-vermilion" : "bg-vermilion/60"
                        }`}
                      />
                      <span className="truncate">{item[locale]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Product Core Information Panel */}
              <div className="mt-6 border border-ink/15 bg-warm-tint p-5 sm:p-7 space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-vermilion">
                      {locale === "en" ? "Core Product Information" : "Бүтээгдэхүүний үндсэн мэдээлэл"}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                      {selectedQuick[locale]}
                    </h2>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {selectedQuick.desc[locale]}
                    </p>
                  </div>

                  {/* Direct Contact Buttons */}
                  <div className="flex flex-wrap gap-2 shrink-0">
                    {siteConfig.contact.phones.map((p) => (
                      <a
                        key={p.value}
                        href={p.href}
                        className="inline-flex items-center gap-1.5 bg-ink text-paper hover:bg-vermilion px-3.5 py-2 text-xs font-mono transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{p.value}</span>
                      </a>
                    ))}
                    <a
                      href={siteConfig.social.messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-ink bg-white text-ink hover:bg-ink hover:text-paper px-3.5 py-2 text-xs font-medium transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Messenger</span>
                    </a>
                  </div>
                </div>

                {/* Specs including Standard Size */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-rule text-xs">
                  <div className="bg-white border border-rule p-3.5">
                    <dt className="flex items-center gap-1.5 font-mono uppercase tracking-[0.12em] text-vermilion text-[10px]">
                      <Ruler className="w-3.5 h-3.5" />
                      <span>{locale === "en" ? "Standard Size" : "Стандарт хэмжээ"}</span>
                    </dt>
                    <dd className="mt-1.5 font-semibold text-ink text-sm">
                      {selectedQuick.standardSize[locale]}
                    </dd>
                  </div>
                  <div className="bg-white border border-rule p-3.5">
                    <dt className="font-mono uppercase tracking-[0.12em] text-ink-muted text-[10px]">
                      {locale === "en" ? "Paper / Material" : "Цаас / Материал"}
                    </dt>
                    <dd className="mt-1.5 font-medium text-ink">
                      {selectedQuick.paper[locale]}
                    </dd>
                  </div>
                  <div className="bg-white border border-rule p-3.5">
                    <dt className="font-mono uppercase tracking-[0.12em] text-ink-muted text-[10px]">
                      {locale === "en" ? "Finishing" : "Өнгөлгөө"}
                    </dt>
                    <dd className="mt-1.5 font-medium text-ink">
                      {selectedQuick.finish[locale]}
                    </dd>
                  </div>
                  <div className="bg-white border border-rule p-3.5">
                    <dt className="font-mono uppercase tracking-[0.12em] text-ink-muted text-[10px]">
                      {locale === "en" ? "Min Quantity" : "Доод тоо хэмжээ"}
                    </dt>
                    <dd className="mt-1.5 font-mono font-semibold text-ink text-sm">
                      {selectedQuick.minQty}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed Services Editorial List */}
      <section className="py-16 sm:py-24 bg-warm-tint">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          {services.map((service, idx) => {
            const isEven = idx % 2 === 1;
            const highlights = service.highlights[locale];

            return (
              <Reveal key={service.id} delay={0.04}>
                <article
                  id={service.id}
                  className="grid grid-cols-1 lg:grid-cols-12 border border-rule bg-white overflow-hidden scroll-mt-24 shadow-[0_6px_24px_rgba(17,18,21,0.04)]"
                >
                  {/* Image / Real Facebook Reel */}
                  <div
                    onClick={() => {
                      if (playingVideoId !== service.id) setModalProduct(service);
                    }}
                    className={`relative lg:col-span-5 min-h-[280px] sm:min-h-[340px] bg-paper-warm overflow-hidden ${
                      playingVideoId !== service.id ? "cursor-pointer" : ""
                    } ${isEven ? "lg:order-2" : ""}`}
                  >
                    {playingVideoId === service.id && service.video ? (
                      <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] bg-black">
                        <video
                          src={service.video}
                          poster={service.image}
                          controls
                          autoPlay
                          playsInline
                          className="absolute inset-0 w-full h-full object-contain bg-black"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPlayingVideoId(null);
                          }}
                          aria-label="Close video"
                          className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 bg-ink/85 text-paper hover:bg-vermilion transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Image
                          src={service.image}
                          alt={localize(service.title)}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover"
                        />
                        <span className="absolute top-4 left-4 bg-white/95 px-3 py-1 font-mono text-xs font-medium text-ink">
                          {service.code}
                        </span>
                        <span
                          className={`absolute top-4 right-4 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] ${
                            service.confirmed
                              ? "bg-emerald-900/90 text-paper"
                              : "bg-ink/82 text-paper"
                          }`}
                        >
                          {service.confirmed
                            ? t.servicesPage.confirmedBadge
                            : t.servicesPage.placeholderBadge}
                        </span>
                        {service.video && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPlayingVideoId(service.id);
                            }}
                            className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-ink/88 hover:bg-vermilion text-paper px-3.5 py-2 text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer shadow-lg"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>{locale === "en" ? "Watch Facebook Reel" : "Бичлэг үзэх"}</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {/* Core Info Content */}
                  <div
                    className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-7 ${
                      isEven ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="space-y-4">
                      <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                        {localize(service.title)}
                      </h2>
                      <p className="text-base text-ink-muted leading-relaxed">
                        {localize(service.description)}
                      </p>

                      {/* Standard Size Pill */}
                      <div className="inline-flex items-center gap-2 bg-paper-warm border border-rule px-3.5 py-2 text-xs">
                        <Ruler className="w-4 h-4 text-vermilion shrink-0" />
                        <span className="font-mono uppercase text-ink-muted">
                          {locale === "en" ? "Standard Size:" : "Стандарт хэмжээ:"}
                        </span>
                        <span className="font-semibold text-ink">
                          {localize(service.specs.standardSize)}
                        </span>
                      </div>

                      <ul className="pt-1 space-y-2">
                        {highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-ink-soft"
                          >
                            <Check className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 border-t border-rule flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                      <dl className="grid grid-cols-3 gap-4 sm:gap-6 text-xs">
                        <div>
                          <dt className="font-mono uppercase tracking-[0.14em] text-ink-muted">
                            {t.servicesPage.specPaper}
                          </dt>
                          <dd className="mt-1 font-medium text-ink">
                            {localize(service.specs.paper)}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono uppercase tracking-[0.14em] text-ink-muted">
                            {t.servicesPage.specFinish}
                          </dt>
                          <dd className="mt-1 font-medium text-ink">
                            {localize(service.specs.finish)}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono uppercase tracking-[0.14em] text-ink-muted">
                            {t.servicesPage.specMinQty}
                          </dt>
                          <dd className="mt-1 font-medium text-ink">{service.specs.minQty}</dd>
                        </div>
                      </dl>

                      {/* Contact Buttons */}
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={siteConfig.contact.phone.href}
                          className="inline-flex items-center gap-1.5 bg-ink text-paper px-4 py-2.5 text-xs font-mono hover:bg-vermilion transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{siteConfig.contact.phone.value}</span>
                        </a>
                        <a
                          href={siteConfig.social.messengerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-ink bg-white text-ink px-4 py-2.5 text-xs font-medium hover:bg-ink hover:text-paper transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Messenger</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Contact Consultation Strip */}
      <section className="py-16 sm:py-20 bg-editorial-grid border-t border-rule">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              {t.servicesPage.customCtaTitle}
            </h2>
            <p className="text-base text-ink-muted">{t.servicesPage.customCtaDesc}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={siteConfig.contact.phone.href}
              className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 text-sm font-mono hover:bg-vermilion transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>8800-8419</span>
            </a>
            <a
              href={siteConfig.contact.email.href}
              className="inline-flex items-center gap-2 border border-ink bg-white text-ink px-6 py-3.5 text-sm font-mono hover:bg-ink hover:text-paper transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{siteConfig.contact.email.value}</span>
            </a>
          </div>
        </div>
      </section>

      <ProductDetailModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
      />
    </div>
  );
}
