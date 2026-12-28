"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, Play, X, Phone, MessageCircle, Ruler, Mail, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { services } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";
import { ProductDetailModal, ProductPopupData } from "@/components/ProductDetailModal";

const ALL_20_SOLUTIONS: ProductPopupData[] = [
  {
    id: "books",
    code: "01",
    image: "/images/real/reel-02.jpg",
    video: "/videos/fb/reel-photobook.mp4",
    title: { en: "Books & Booklets", mn: "Ном товхимол" },
    description: {
      en: "Full book & booklet publishing from layout proofing and archival paper selection to hardcover or softcover PUR binding.",
      mn: "Эх бэлтгэл, цаасны сонголтоос эхлэн хатуу болон зөөлөн хавтастай, утсан оёдол болон PUR наалттай ном, товхимлын иж бүрэн хэвлэл.",
    },
    specs: {
      standardSize: { en: "A5 (148×210mm), B5 (176×250mm), A4 (210×297mm)", mn: "A5 (148×210мм), B5 (176×250мм), A4 (210×297мм)" },
      paper: { en: "80–130gsm Book / Offset · 250–300gsm Cover", mn: "80–130г Номын/Офсет цаас · 250–300г Хавтас" },
      finish: { en: "Hardcover, PUR Glue, Thread-Sewn, Matte/Gloss", mn: "Хатуу хавтас, PUR наалт, Утсан оёдол, Бүрэлт" },
      minQty: "10+",
      turnaround: { en: "3–7 business days", mn: "Ажлын 3–7 өдөр" },
    },
    highlights: {
      en: ["Hardcover, softcover & lay-flat binding", "Eye-friendly cream & white book paper", "Industrial hydraulic precision trimming", "ISBN & pre-press layout support"],
      mn: ["Хатуу, зөөлөн болон бүрэн дэлгэгддэг нуруулалт", "Нүдэнд ээлтэй шаргал болон цагаан номын цаас", "Үйлдвэрийн гидравлик нарийн зүсэлт", "Эх бэлтгэл, өнгөний дээж гаргалт"],
    },
  },
  {
    id: "invitations",
    code: "02",
    image: "/images/fb/business-cards-2.jpg",
    title: { en: "Invitations", mn: "Урилга" },
    description: {
      en: "Wedding, corporate gala, and VIP event invitations printed on textured pearl or cotton stocks with matching envelopes and metallic foil.",
      mn: "Хурим, байгууллагын баяр, VIP арга хэмжээний тансаг урилга, захиалгат дугтуй болон алтан/мөнгөн даралттай хэвлэл.",
    },
    specs: {
      standardSize: { en: "A5 (148×210mm), DL (99×210mm), 150×150mm", mn: "A5 (148×210мм), DL (99×210мм), 150×150мм" },
      paper: { en: "250–350gsm Pearl, Cotton or Textured Card", mn: "250–350г Сувдан, Хөвөн болон Барзгар цаас" },
      finish: { en: "Gold/Silver Foil, Creasing, Custom Envelope", mn: "Алтан/Мөнгөн даралт, Нугалаас, Дугтуй" },
      minQty: "20+",
      turnaround: { en: "1–3 business days", mn: "Ажлын 1–3 өдөр" },
    },
    highlights: {
      en: ["Custom guest name personalization", "Matching die-cut envelopes & wax seals", "Gold, silver & rose-gold foil stamping", "In-house bespoke graphic design"],
      mn: ["Зочин бүрийн нэр бичсэн хувьсах хэвлэл", "Тохирсон загварын дугтуй, чимэглэл", "Алтан, мөнгөн даралт болон товгор хэвлэл", "Мэргэжлийн дизайнерын захиалгат эх бэлтгэл"],
    },
  },
  {
    id: "flyers",
    code: "03",
    image: "/images/fb/standing-banner-2.jpg",
    video: "/videos/fb/reel-brochures.mp4",
    title: { en: "Flyers & Leaflets", mn: "Тараах материал" },
    description: {
      en: "High-saturation promotional flyers and folded leaflets designed for retail launches, exhibitions, and direct campaigns.",
      mn: "Нээлт, урамшуулал, үзэсгэлэн болон маркетингийн кампанит ажилд зориулсан өндөр нягтралтай, тод өнгийн тараах материал.",
    },
    specs: {
      standardSize: { en: "A6 (105×148mm), A5 (148×210mm), A4, DL", mn: "A6 (105×148мм), A5 (148×210мм), A4, DL" },
      paper: { en: "130–200gsm Matte or Gloss Art Paper", mn: "130–200г Матт болон Гялгар шохойтой цаас" },
      finish: { en: "Single/Double-Sided CMYK, Bi/Tri-Fold", mn: "1 болон 2 талын өнгөт хэвлэл, 2–3 нугалаа" },
      minQty: "100+",
      turnaround: { en: "Same day – 2 business days", mn: "Өдөртөө эсвэл ажлын 1–2 өдөр" },
    },
    highlights: {
      en: ["Crisp score lines that never crack ink", "Economical offset for bulk runs", "Fast digital turnaround for urgent events", "Vibrant full-bleed CMYK color"],
      mn: ["Будаг хагардаггүй цэвэр нугалаас", "Их тоогоор хэмнэлттэй офсет хэвлэл", "Яаралтай үед өдөртөө хэвлэх боломжтой", "Өнгөний тод ялгарал, цэвэр зүсэлт"],
    },
  },
  {
    id: "business-cards",
    code: "04",
    image: "/images/fb/business-cards-1.jpg",
    video: "/videos/fb/reel-online-cards.mp4",
    title: { en: "Business Cards", mn: "Нэрийн хуудас" },
    description: {
      en: "Complete graphic design and precision-slit business cards. Every order of 200+ cards includes a complimentary desktop business card holder.",
      mn: "Нэрийн хуудасны эх бэлтгэл болон автомат зүсэлттэй хэвлэлийн цогц үйлчилгээ. 200 ширхэгээс дээш захиалга бүрт ширээний business card holder бэлэглэнэ.",
    },
    specs: {
      standardSize: { en: "90 × 50 mm (Standard) / 85 × 55 mm", mn: "90 × 50 мм (Стандарт) / 85 × 55 мм" },
      paper: { en: "300–450gsm Matte, Cotton or Designer Stock", mn: "300–450г Матт, Хөвөн эсвэл Дизайнер цаас" },
      finish: { en: "Matte Lamination, Foil, Spot UV · Free Desk Holder (200+)", mn: "Матт бүрэлт, Фольга, Лак · 200+ ширээний суурь бэлэгтэй" },
      minQty: "100+",
      turnaround: { en: "Same day – 1 business day", mn: "Өдөртөө эсвэл ажлын 1 өдөр" },
    },
    highlights: {
      en: ["FREE desktop business card holder on 200+ orders", "Automated rotary card slitting for razor-sharp edges", "Double-sided matte, gloss, or foil finishes", "Online ordering & full design support"],
      mn: ["200+ захиалга бүрт ширээний суурь БЭЛЭГТЭЙ", "Автомат зүсэгчээр миллиметрийн нарийвчлалтай зүснэ", "Матт бүрэлт, алтан даралт, Spot UV сонголт", "Онлайнаар болон оффисоор захиалах боломжтой"],
    },
  },
  {
    id: "profiles",
    code: "05",
    image: "/images/fb/card-holder-2.jpg",
    video: "/videos/fb/reel-first-impression.mp4",
    title: { en: "Company Profiles", mn: "Танилцуулга" },
    description: {
      en: "Executive corporate profiles and pitch brochures engineered to impress partners, tenders, and investors.",
      mn: "Байгууллагын үйл ажиллагаа, тендер болон төслийн танилцуулгыг өндөр зэрэглэлийн чанартай хэвлэнэ.",
    },
    specs: {
      standardSize: { en: "A4 (210×297mm), A5, Square 210×210mm", mn: "A4 (210×297мм), A5, Дөрвөлжин 210×210мм" },
      paper: { en: "150–200gsm Inside · 300gsm Laminated Cover", mn: "Дотор 150–200г · Хавтас 300г бүрэлттэй" },
      finish: { en: "Saddle Stitch, PUR Bind, Spot UV Cover", mn: "Үдээс, PUR наалт, Хавтасны хэсэгчилсэн лак" },
      minQty: "20+",
      turnaround: { en: "1–3 business days", mn: "Ажлын 1–3 өдөр" },
    },
    highlights: {
      en: ["True-to-brand Pantone & CMYK color matching", "Thick soft-touch laminated covers", "Sharp infographic & chart reproduction", "Available in small or large runs"],
      mn: ["Брэндийн өнгөний нэгдмэл нарийвчлал", "Зузаан зөөлөн матт бүрэлттэй хавтас", "График, хүснэгт, зургийн тод хэвлэл", "Цөөн болон их тоогоор хэвлэх боломжтой"],
    },
  },
  {
    id: "magazines",
    code: "06",
    image: "/images/real/reel-02.jpg",
    title: { en: "Magazines", mn: "Сэтгүүл" },
    description: {
      en: "Editorial magazines with accurate skin-tone and photography color reproduction on silk-coated art stocks.",
      mn: "Гэрэл зургийн өнгөний өндөр нарийвчлалтай, торгон шохойтой цаасан дээрх мэргэжлийн сэтгүүл хэвлэл.",
    },
    specs: {
      standardSize: { en: "A4 (210×297mm), 215×280mm", mn: "A4 (210×297мм), 215×280мм" },
      paper: { en: "115–150gsm Silk Art · 250–300gsm Cover", mn: "115–150г Шохойтой · 250–300г Хавтас" },
      finish: { en: "Perfect Bind (PUR) or Saddle Stitch", mn: "Цавуун наалт (PUR) эсвэл Үдээс" },
      minQty: "50+",
      turnaround: { en: "2–5 business days", mn: "Ажлын 2–5 өдөр" },
    },
    highlights: {
      en: ["Color-calibrated photographic spreads", "Durable square-spine PUR binding", "Optional gloss/matte cover lamination", "Pre-press color proof before print run"],
      mn: ["Гэрэл зургийн өнгөний нарийн тохиргоо", "Бат бөх тэгш нуруутай PUR наалт", "Хавтасны матт эсвэл гялгар бүрэлт", "Хэвлэлийн өмнөх өнгөний дээж шалгалт"],
    },
  },
  {
    id: "reports",
    code: "07",
    image: "/images/fb/cover.jpg",
    title: { en: "Annual Reports", mn: "Тайлан" },
    description: {
      en: "Executive annual, audit, and financial reports with crisp charts, clean typography, and durable binding.",
      mn: "Байгууллагын жилийн, аудитын болон санхүүгийн тайлангийн цэвэр, чанартай хэвлэл, хавтаслалт.",
    },
    specs: {
      standardSize: { en: "A4 (210×297mm) Portrait or Landscape", mn: "A4 (210×297мм) Босоо болон Хэвтээ" },
      paper: { en: "120–170gsm Matte Art / Uncoated", mn: "120–170г Матт шохойтой / Офсет цаас" },
      finish: { en: "PUR Perfect Bind, Wire-O, Hardcover", mn: "PUR наалт, Пүршлэлт, Хатуу хавтас" },
      minQty: "10+",
      turnaround: { en: "1–3 business days", mn: "Ажлын 1–3 өдөр" },
    },
    highlights: {
      en: ["Strict confidentiality for corporate filings", "Sharp table & financial chart legibility", "Wire-O, PUR glue, or hardcover options", "Express turnaround for board meetings"],
      mn: ["Байгууллагын мэдээллийн нууцлал чанд хадгална", "Хүснэгт, тоон графикийн тод хэвлэл", "Пүрш, цавуун наалт, хатуу хавтасны сонголт", "Хурлын өмнө яаралтай гүйцэтгэх боломжтой"],
    },
  },
  {
    id: "folders",
    code: "08",
    image: "/images/fb/business-cards-3.jpg",
    title: { en: "Pocket Folders", mn: "Карматай хавтас" },
    description: {
      en: "Branded corporate presentation folders with glued or interlocking pockets and integrated business card slits.",
      mn: "A4 баримт бичиг болон нэрийн хуудас хийх үүртэй, байгууллагын нэрийн карматай хавтас.",
    },
    specs: {
      standardSize: { en: "220 × 310 mm (Fits A4 Sheets) + 75mm Pocket", mn: "220 × 310 мм (A4 багтана) + 75мм Карма" },
      paper: { en: "300–350gsm Art Board", mn: "300–350г Зузаан шохойтой картон" },
      finish: { en: "Die-Cut Pocket + Business Card Slot, Lamination", mn: "Хэв зүсэлт + Нэрийн хуудасны үүр, Бүрэлт" },
      minQty: "50+",
      turnaround: { en: "2–4 business days", mn: "Ажлын 2–4 өдөр" },
    },
    highlights: {
      en: ["Built-in business card slot inside pocket", "5mm–10mm spine capacity options", "Matte or soft-touch protective lamination", "Optional gold foil logo stamping"],
      mn: ["Дотор талдаа нэрийн хуудас тогтоох зүсэлттэй", "Олон хуудас багтах 5–10мм нурууны сонголт", "Матт болон гялгар хамгаалалтын бүрэлт", "Лого дээр алтан даралт хийх боломжтой"],
    },
  },
  {
    id: "stationery",
    code: "09",
    image: "/images/fb/order-guide-1.jpg",
    title: { en: "Letterheads & Envelopes", mn: "Бланк, дугтуй" },
    description: {
      en: "Official company letterheads and matching corporate envelopes printed with crisp, printer-safe inks.",
      mn: "Байгууллагын албан бланк болон бүх хэмжээний нэрийн дугтуйны чанартай хэвлэл.",
    },
    specs: {
      standardSize: { en: "Letterhead: A4 · Envelopes: DL (110×220mm), C5, C4", mn: "Бланк: A4 · Дугтуй: DL (110×220мм), C5, C4" },
      paper: { en: "100–120gsm Premium Uncoated Offset", mn: "100–120г Өндөр чанарын офсет цаас" },
      finish: { en: "Color-Matched Branding, Optional Foil Seal", mn: "Брэндийн өнгөний нарийвчлал, Алтан даралт" },
      minQty: "100+",
      turnaround: { en: "1–2 business days", mn: "Ажлын 1–2 өдөр" },
    },
    highlights: {
      en: ["Laser & inkjet office printer compatible", "DL, C5, and A4 (C4) envelope sizes", "Self-seal adhesive flaps available", "Consistent corporate color across all pieces"],
      mn: ["Оффисын принтерт гацахгүй чанартай цаас", "DL, C5, A4 (C4) дугтуйны бүх хэмжээ", "Наалддаг амсартай бэлэн дугтуй", "Бүх бичиг хэрэг дээр нэгдмэл өнгө"],
    },
  },
  {
    id: "boxes",
    code: "10",
    image: "/images/fb/cover.jpg",
    title: { en: "Packaging Boxes", mn: "Хайрцаг" },
    description: {
      en: "Custom retail cartons, rigid gift boxes, and branded sleeves engineered to protect and elevate your products.",
      mn: "Бэлгийн болон бүтээгдэхүүний захиалгат эвхдэг картон болон хатуу хайрцагны иж бүрэн үйлдвэрлэл.",
    },
    specs: {
      standardSize: { en: "Custom Dimensions (Dieline Engineered)", mn: "Захиалгат хэмжээ (Бүтээгдэхүүнд тааруулна)" },
      paper: { en: "300–400gsm Folding Carton or Rigid Board", mn: "300–400г Картон эсвэл Хатуу хайрцаг" },
      finish: { en: "Die-Cut, Matte/Gloss Coat, Foil, Emboss", mn: "Хэв зүсэлт, Бүрэлт, Алтан даралт, Товгор" },
      minQty: "100+",
      turnaround: { en: "4–7 business days", mn: "Ажлын 4–7 өдөр" },
    },
    highlights: {
      en: ["Custom structural dieline & sample mockup", "Magnetic rigid & folding carton styles", "Food-safe & eco-friendly board options", "Foil stamping, embossing & spot UV"],
      mn: ["Бүтээгдэхүүнд таарсан хэв, загвар туршилт", "Соронзон хатуу болон эвхэгддэг хайрцаг", "Хүнсний аюулгүй, байгальд ээлтэй цаас", "Алтан даралт, товгор хэвлэл, хэсэгчилсэн лак"],
    },
  },
  {
    id: "calendars",
    code: "11",
    image: "/images/real/reel-01.jpg",
    video: "/videos/fb/reel-promo.mp4",
    title: { en: "Wall & Desk Calendars", mn: "Ханын ба ширээний хуанли" },
    description: {
      en: "Branded executive desk tent calendars and wall calendars featuring Mongolian & international holiday layouts.",
      mn: "Байгууллагын логотой ширээний болон ханын шинэ жилийн хуанли, корпорацийн бэлгийн багц.",
    },
    specs: {
      standardSize: { en: "Desk: 210×150mm · Wall: A3 (297×420mm) / 3-Block", mn: "Ширээний: 210×150мм · Ханын: A3 / 3 блокт" },
      paper: { en: "200–300gsm Coated Art + Rigid Base", mn: "200–300г Шохойтой цаас + Хатуу суурь" },
      finish: { en: "Wire-O Spiral Binding, Logo Foil Stamp", mn: "Төмөр пүрш, Суурь дээрх алтан даралт" },
      minQty: "50+",
      turnaround: { en: "2–5 business days", mn: "Ажлын 2–5 өдөр" },
    },
    highlights: {
      en: ["Sturdy laminated rigid desk stands", "Mongolian & lunar holiday markers", "Custom company logo & photo pages", "Matching branded gift bags available"],
      mn: ["Бат бөх бүрэлттэй хатуу суурь", "Монголын тэмдэглэлт өдрүүд, билгийн тоолол", "Байгууллагын лого, зурагтай захиалгат дизайн", "Хослох цаасан тор хамт хийлгэх боломжтой"],
    },
  },
  {
    id: "greeting-cards",
    code: "12",
    image: "/images/fb/business-cards-4.jpg",
    title: { en: "Greeting Cards", mn: "Мэндчилгээ" },
    description: {
      en: "Holiday, New Year, Tsagaan Sar, Naadam, and corporate greeting cards with crisp creasing and foil accents.",
      mn: "Шинэ жил, Цагаан сар, Наадам болон байгууллагын тэмдэглэлт ойн тансаг мэндчилгээний хуудас.",
    },
    specs: {
      standardSize: { en: "A5 Folded (148×210mm), DL (100×210mm)", mn: "A5 Нугалаатай (148×210мм), DL (100×210мм)" },
      paper: { en: "300gsm Matte or Pearl Cardstock", mn: "300г Матт болон Сувдан цаас" },
      finish: { en: "Creasing, Gold Foil, Matching Envelope", mn: "Нугалаас, Алтан даралт, Дугтуй" },
      minQty: "20+",
      turnaround: { en: "1–2 business days", mn: "Ажлын 1–2 өдөр" },
    },
    highlights: {
      en: ["Pearl, cotton & metallic designer stocks", "Gold/silver foil greeting typography", "Clean fold lines with zero ink cracking", "Custom branded envelopes included on request"],
      mn: ["Сувдан, хөвөн болон дизайнер цаасны сонголт", "Алтан, мөнгөн даралттай баярын бичиглэл", "Будаг хагардаггүй цэвэр нугалаас", "Захиалгаар хослох дугтуй хамт хийнэ"],
    },
  },
  {
    id: "catalogues",
    code: "13",
    image: "/images/fb/standing-banner-3.jpg",
    title: { en: "Catalogues", mn: "Каталоги" },
    description: {
      en: "Product catalogues and seasonal lookbooks printed with true-to-life color accuracy and durable binding.",
      mn: "Бүтээгдэхүүний каталоги, үнийн жагсаалт болон улирлын танилцуулгын өндөр чанарын хэвлэл.",
    },
    specs: {
      standardSize: { en: "A4 (210×297mm), A5, 210×210mm", mn: "A4 (210×297мм), A5, 210×210мм" },
      paper: { en: "130–170gsm Silk Art · 300gsm Cover", mn: "130–170г Матт шохойтой · 300г Хавтас" },
      finish: { en: "PUR Perfect Bind, Saddle Stitch, Lamination", mn: "PUR наалт, Үдээс, Матт/Гялгар бүрэлт" },
      minQty: "50+",
      turnaround: { en: "2–4 business days", mn: "Ажлын 2–4 өдөр" },
    },
    highlights: {
      en: ["Color-accurate product photography", "Soft-touch matte or gloss laminated covers", "Saddle-stitched or square-spine PUR binding", "Ideal for retail, real estate & B2B"],
      mn: ["Бүтээгдэхүүний зургийн бодит өнгө", "Матт болон гялгар хамгаалалтын хавтас", "Үдээс эсвэл тэгш нуруутай PUR наалт", "Худалдаа, үл хөдлөх, B2B байгууллагад төгс"],
    },
  },
  {
    id: "posters-stands",
    code: "14",
    image: "/images/fb/standing-banner-1.jpg",
    title: { en: "Posters & X-Stands", mn: "Зурагт хуудас, босоо стенд" },
    description: {
      en: "In-house graphic design and wide-format printing for standing X-banners, roll-up displays, and retail posters.",
      mn: "Худалдааны танхим, үзэсгэлэн, үйлчилгээний төвд зориулсан хөлтэй босоо стенд, ролл-ап болон зурагт хуудасны эх бэлтгэл, хэвлэл.",
    },
    specs: {
      standardSize: { en: "X-Stand: 60×160cm, 80×180cm · Posters: A3–A0", mn: "Стенд: 60×160см, 80×180см · Постер: A3–A0" },
      paper: { en: "Anti-Curl Matte PVC / 200gsm Photo Paper", mn: "Матт хулдаас / 200г Фото цаас" },
      finish: { en: "Eyelets + Portable X-Stand / Roll-Up Hardware", mn: "Цоологч + Эвхдэг хөл / Ролл-ап суурь" },
      minQty: "1+",
      turnaround: { en: "Same day – 1 business day", mn: "Өдөртөө эсвэл ажлын 1 өдөр" },
    },
    highlights: {
      en: ["Complete banner + portable stand hardware", "Glare-free anti-curl matte indoor film", "Vibrant high-definition eco-solvent inks", "Fast same-day turnaround available"],
      mn: ["Хэвлэл + Эвхэгддэг хөлийн иж бүрдэл", "Гэрэл ойхгүй, мурийхгүй матт материал", "Тод нягтралтай эко өргөн хэвлэл", "Өдөртөө бэлэн болгох боломжтой"],
    },
  },
  {
    id: "paper-bags",
    code: "15",
    image: "/images/fb/cover.jpg",
    title: { en: "Paper Shopping Bags", mn: "Цаасан тор" },
    description: {
      en: "Custom-printed boutique and corporate paper shopping bags with reinforced bottoms and woven handles.",
      mn: "Байгууллагын логотой, бат бөх ёроол, олсон болон туузан бариултай захиалгат цаасан тор.",
    },
    specs: {
      standardSize: { en: "S (18×24×8cm), M (25×35×10cm), L (32×42×12cm)", mn: "Жижиг (18×24×8см), Дунд (25×35×10см), Том (32×42×12см)" },
      paper: { en: "200–250gsm Coated Art or Kraft Paper", mn: "200–250г Шохойтой эсвэл Крафт цаас" },
      finish: { en: "Matte/Gloss Lamination, Rope/Ribbon Handles", mn: "Бүрэлт, Олсон болон Туузан бариул" },
      minQty: "100+",
      turnaround: { en: "3–5 business days", mn: "Ажлын 3–5 өдөр" },
    },
    highlights: {
      en: ["Reinforced cardboard base & top fold", "Cotton rope, satin ribbon, or twisted handles", "Full-color outer print + optional foil logo", "Custom dimensions for retail & events"],
      mn: ["Давхар картон ёроол, бэхэлгээтэй амсар", "Олсон, туузан болон цаасан бариулын сонголт", "Бүрэн өнгөт хэвлэл + Алтан даралт", "Бэлэг, дэлгүүр, арга хэмжээнд тохирсон хэмжээ"],
    },
  },
  {
    id: "stickers",
    code: "16",
    image: "/images/fb/standing-banner-4.jpg",
    title: { en: "Forms, Stickers & Labels", mn: "Маягт, шошго" },
    description: {
      en: "Custom contour-cut product labels, waterproof vinyl stickers, and multi-part NCR invoice forms.",
      mn: "Бүтээгдэхүүний шошго, усны хамгаалалттай стикер наалт болон байгууллагын хортой маягт, падаан.",
    },
    specs: {
      standardSize: { en: "Labels: 30–100mm (Any Shape) · Forms: A5, A4", mn: "Шошго: 30–100мм (Бүх хэлбэр) · Маягт: A5, A4" },
      paper: { en: "Waterproof Vinyl, Paper Sticker, NCR Carbonless", mn: "Усны хамгаалалттай стикер, Цаасан наалт, Хортой цаас" },
      finish: { en: "Custom Kiss-Cut / Die-Cut, Numbered Pads", mn: "Захиалгат хэлбэрийн зүсэлт, Дугаарлалт" },
      minQty: "100+",
      turnaround: { en: "1–2 business days", mn: "Ажлын 1–2 өдөр" },
    },
    highlights: {
      en: ["Waterproof & freezer-safe vinyl options", "Round, oval, or custom contour die-cutting", "2-part & 3-part carbonless NCR pads", "Serial numbering & barcode/QR printing"],
      mn: ["Ус, хүйтэнд тэсвэртэй винил стикер", "Дугуй, зууван болон дурын хэлбэрийн зүсэлт", "2 болон 3 давхар хортой падаан, маягт", "Дугаарлалт, баркод болон QR кодтой хэвлэл"],
    },
  },
  {
    id: "tickets-wristbands",
    code: "17",
    image: "/images/fb/lanyards-4.jpg",
    video: "/videos/fb/reel-wristbands.mp4",
    title: { en: "Event Tickets & Wristbands", mn: "Тасалбар, такс" },
    description: {
      en: "Custom-branded fabric & tear-resistant paper wristbands (такс) and numbered admission tickets for concerts, festivals, and VIP events.",
      mn: "Тоглолт, фестивал, клуб болон арга хэмжээний лого загвартай даавуун болон цаасан такс, дугаарлалттай тасалбар хэвлэл.",
    },
    specs: {
      standardSize: { en: "Fabric: 15×350mm · Paper: 19×250mm · Ticket: 70×150mm", mn: "Даавуун: 15×350мм · Цаасан: 19×250мм · Тасалбар: 70×150мм" },
      paper: { en: "Satin Fabric, Tear-Proof Paper, 250gsm Card", mn: "Торгон даавуу, Урагддаггүй цаас, 250г Карт" },
      finish: { en: "Locking Bead, Perforation & Serial Numbering", mn: "Түгжээ, Таслах зураас, Дугаарлалт" },
      minQty: "50+",
      turnaround: { en: "1–2 business days", mn: "Ажлын 1–2 өдөр" },
    },
    highlights: {
      en: ["Full-color fabric wristbands with security lock", "Waterproof & tear-resistant paper wristbands", "Perforated stubs with unique serial numbers", "VIP, General & Staff color-coded tiers"],
      mn: ["Түгжээтэй бүрэн өнгөт даавуун такс", "Ус, урагдалтанд тэсвэртэй цаасан такс", "Таслах зураас, дараалсан дугаартай тасалбар", "VIP, Энгийн, Ажилтны ялгаатай өнгөний сонголт"],
    },
  },
  {
    id: "id-lanyards",
    code: "18",
    image: "/images/fb/lanyards-1.jpg",
    video: "/videos/fb/reel-lanyards.mp4",
    title: { en: "ID Cards & Lanyards", mn: "Үнэмлэх, карт, оосор" },
    description: {
      en: "Durable PVC employee ID cards, event badges, and custom full-color double-sided sublimation printed lanyards.",
      mn: "Байгууллагын ажилтны пластик үнэмлэх, хурлын мандат болон хоёр талын өнгөт хэвлэлтэй төмөр дэгээтэй оосор.",
    },
    specs: {
      standardSize: { en: "PVC Card: 85.6×54mm (CR80) · Lanyard: 20×900mm", mn: "PVC карт: 85.6×54мм (CR80) · Оосор: 20×900мм" },
      paper: { en: "0.76mm Rigid PVC · 20mm Satin Polyester", mn: "0.76мм Хатуу PVC · 20мм Торгон оосор" },
      finish: { en: "Double-Sided Sublimation, Metal Clasp, Slot Punch", mn: "Хоёр талын өнгөт хэвлэл, Төмөр дэгээ, Нүхлэлт" },
      minQty: "10+",
      turnaround: { en: "1–2 business days", mn: "Ажлын 1–2 өдөр" },
    },
    highlights: {
      en: ["Credit-card thickness waterproof PVC IDs", "Variable employee photos, names & QR codes", "Vibrant double-sided satin lanyards", "Card holders & metal swivel hooks included"],
      mn: ["Банкны картын зузаантай, усны хамгаалалттай PVC", "Ажилтан бүрийн зураг, нэр, албан тушаалтай", "Хоёр талын тод өнгөт торгон оосор", "Төмөр дэгээ болон үнэмлэхний гэр хамт авах боломжтой"],
    },
  },
  {
    id: "diplomas",
    code: "19",
    image: "/images/fb/card-holder-1.jpg",
    title: { en: "Diplomas & Montage", mn: "Диплом, монтаж" },
    description: {
      en: "Graduation diplomas, official certificates, and luxury hardcover school & university montage albums.",
      mn: "Төгсөлтийн диплом, өргөмжлөл, батламж болон сургууль, ангийн хатуу хавтастай монтаж хэвлэл.",
    },
    specs: {
      standardSize: { en: "A4 (210×297mm), A3 Folded Montage", mn: "A4 (210×297мм), A3 Дэлгэгддэг монтаж" },
      paper: { en: "Leatherette/Linen Hardcover + 250–300gsm Inside", mn: "Арьсан/Даавуун хатуу хавтас + 250–300г Дотор" },
      finish: { en: "Gold Foil Stamping, Velvet/Satin Lining", mn: "Алтан даралт, Хамба хилэн/Торгон доторлогоо" },
      minQty: "1+",
      turnaround: { en: "2–4 business days", mn: "Ажлын 2–4 өдөр" },
    },
    highlights: {
      en: ["Gold foil school crest & title stamping", "Durable leatherette & velvet hardcover options", "Crisp portrait color reproduction", "Individual student name personalization"],
      mn: ["Сургуулийн сүлд, гарчиг алтан даралттай", "Арьсан болон хамба хилэн хатуу хавтас", "Хөрөг зургийн тод, бодит өнгө", "Төгсөгч бүрийн нэрээр хувьчлан хэвлэнэ"],
    },
  },
  {
    id: "photobooks",
    code: "20",
    image: "/images/real/reel-02.jpg",
    video: "/videos/fb/reel-photobook.mp4",
    title: { en: "Photobooks & Albums", mn: "Photobook, албум" },
    description: {
      en: "Turn your most precious family, travel, and wedding memories into a custom lay-flat hardcover photobook.",
      mn: "Хамгийн нандин гэр бүл, аялал, хуримын дурсамжаа бүрэн дэлгэгддэг хатуу хавтастай фото ном болгон хэвлүүлээрэй.",
    },
    specs: {
      standardSize: { en: "20×20cm, 20×30cm (A4), 30×30cm", mn: "20×20см, 20×30см (A4), 30×30см" },
      paper: { en: "200–300gsm Archival Photo Paper", mn: "200–300г Өндөр чанарын фото цаас" },
      finish: { en: "Lay-Flat Hardcover Binding, Protective Coat", mn: "Бүрэн дэлгэгддэг хатуу хавтас, Хамгаалалтын бүрэлт" },
      minQty: "1+",
      turnaround: { en: "2–4 business days", mn: "Ажлын 2–4 өдөр" },
    },
    highlights: {
      en: ["180° lay-flat seamless panoramic spreads", "Archival fade-resistant photographic inks", "Custom cover photo or linen foil finish", "Single-copy personal orders welcome"],
      mn: ["180° бүрэн дэлгэгддэг панорам хуудас", "Өнгө гандахгүй өндөр нягтралтай фото хэвлэл", "Зурагтай эсвэл даавуун хатуу хавтас", "1 ширхгээр ч захиалах боломжтой"],
    },
  },
];

export default function ServicesPage() {
  const { locale, t, localize } = useLanguage();
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [modalProduct, setModalProduct] = useState<ProductPopupData | null>(null);

  return (
    <div className="bg-paper text-ink">
      {/* Header + Interactive 20-Item Solutions Directory */}
      <section className="border-b border-rule bg-editorial-grid py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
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

            {/* Interactive 20+ Product Index Buttons (Clicking opens full spacious popup with example image) */}
            <div className="mt-10 border border-rule bg-white p-6 sm:p-9 shadow-[0_12px_36px_rgba(17,18,21,0.06)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-rule">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-vermilion">
                    {locale === "en"
                      ? "All Printing Solutions Under One Roof"
                      : "Хэвлэлийн шийдэл бүр нэг дор"}
                  </p>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    {locale === "en"
                      ? "Click any product below to open its full specification sheet, example photo, standard sizes, and contact details."
                      : "Аль ч бүтээгдэхүүн дээр дарж жишээ зураг, стандарт хэмжээ, цаас болон дэлгэрэнгүй мэдээллийг нээж үзээрэй."}
                  </p>
                </div>
                <span className="font-mono text-xs text-ink-muted shrink-0">
                  {locale === "en"
                    ? "Graphic Design · Signage · Printing"
                    : "Эх бэлтгэл · Хаяг реклам · Хэвлэл"}
                </span>
              </div>

              {/* 20 Spacious Interactive Buttons */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {ALL_20_SOLUTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setModalProduct(item)}
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 text-left border border-rule bg-paper-warm/45 hover:bg-ink hover:text-paper hover:border-ink transition-all duration-200 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] text-vermilion group-hover:text-brass shrink-0">
                        {item.code}
                      </span>
                      <span className="text-sm font-medium truncate">{localize(item.title)}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-paper shrink-0 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed Services Editorial List */}
      <section className="py-16 sm:py-24 bg-warm-tint">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 space-y-12">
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
                    className={`relative lg:col-span-5 min-h-[280px] sm:min-h-[360px] bg-paper-warm overflow-hidden ${
                      playingVideoId !== service.id ? "cursor-pointer" : ""
                    } ${isEven ? "lg:order-2" : ""}`}
                  >
                    {playingVideoId === service.id && service.video ? (
                      <div className="relative w-full h-full min-h-[280px] sm:min-h-[360px] bg-black">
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
                          className="object-contain p-3 bg-[#F6F3EC]"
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
                    className={`lg:col-span-7 p-7 sm:p-11 flex flex-col justify-between gap-7 ${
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
                      <div className="inline-flex items-center gap-2 bg-paper-warm border border-rule px-4 py-2.5 text-xs sm:text-sm">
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
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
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
