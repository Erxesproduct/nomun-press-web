"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Check,
  Play,
  Phone,
  MessageCircle,
  Mail,
  Ruler,
  Clock,
  FileCheck2,
  Truck,
} from "lucide-react";
import { LocalizedText, siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

export interface ProductPopupData {
  id: string;
  code?: string;
  image?: string;
  video?: string;
  title: LocalizedText;
  description: LocalizedText;
  specs: {
    standardSize: LocalizedText;
    paper: LocalizedText;
    finish: LocalizedText;
    minQty: string;
    turnaround?: LocalizedText;
  };
  highlights: {
    en: string[];
    mn: string[];
  };
}

interface ProductDetailModalProps {
  product: ProductPopupData | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { locale, localize } = useLanguage();
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (!product) return;
    setShowVideo(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  const turnaroundText = product?.specs.turnaround
    ? localize(product.specs.turnaround)
    : locale === "en"
    ? "1–3 business days (express available)"
    : "Ажлын 1–3 өдөр (яаралтай хэвлэл боломжтой)";

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/82 backdrop-blur-sm p-4 sm:p-8 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={localize(product.title)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl bg-white text-ink border border-rule shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col lg:flex-row"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 bg-ink/90 text-paper hover:bg-vermilion transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Example Image / Video / Print Blueprint Panel */}
            <div className="relative lg:w-[44%] min-h-[300px] sm:min-h-[420px] bg-[#F6F3EC] shrink-0">
              {(showVideo || !product.image) && product.video ? (
                <div className="relative w-full h-full min-h-[300px] sm:min-h-[420px] bg-black">
                  <video
                    src={product.video}
                    poster={product.image}
                    controls
                    autoPlay
                    playsInline
                    className="absolute inset-0 w-full h-full object-contain bg-black"
                  />
                  {product.image && (
                    <button
                      type="button"
                      onClick={() => setShowVideo(false)}
                      className="absolute bottom-4 left-4 bg-ink/90 text-paper px-4 py-2 text-xs font-mono uppercase tracking-[0.1em] hover:bg-vermilion transition-colors cursor-pointer"
                    >
                      {locale === "en" ? "Show Example Photo" : "Жишээ зураг үзэх"}
                    </button>
                  )}
                </div>
              ) : product.image ? (
                <>
                  <Image
                    src={product.image}
                    alt={localize(product.title)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-contain p-4 bg-[#F6F3EC]"
                  />
                  {product.code && (
                    <span className="absolute top-4 left-4 bg-white/95 px-3 py-1 font-mono text-xs font-semibold text-ink shadow-sm">
                      {product.code}
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 bg-ink/80 backdrop-blur-sm text-paper px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                    {locale === "en" ? "NOMUN PRESS Example" : "НОМУН ПРЕСС Жишээ"}
                  </span>
                  {product.video && (
                    <button
                      type="button"
                      onClick={() => setShowVideo(true)}
                      className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-ink/92 hover:bg-vermilion text-paper px-4 py-2.5 text-xs font-mono uppercase tracking-[0.1em] transition-colors cursor-pointer shadow-lg"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{locale === "en" ? "Watch Video" : "Бичлэг үзэх"}</span>
                    </button>
                  )}
                </>
              ) : (
                /* Clean Print Specification Blueprint Card (when no dedicated photo exists yet) */
                <div className="relative w-full h-full min-h-[300px] sm:min-h-[420px] bg-dark-studio text-paper p-8 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
                      NOMUN PRESS · SPEC {product.code || "00"}
                    </span>
                    <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                      <span className="w-2 h-2 rounded-full bg-pink-500" />
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span className="w-2 h-2 rounded-full bg-white" />
                    </span>
                  </div>

                  {/* Visual Dimension Blueprint Box */}
                  <div className="my-6 border border-dashed border-paper/35 bg-white/[0.05] p-6 sm:p-8 text-center space-y-3 relative">
                    <span className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-brass" />
                    <span className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-brass" />
                    <span className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-brass" />
                    <span className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-brass" />
                    <Ruler className="w-7 h-7 text-brass mx-auto" />
                    <p className="font-serif text-2xl font-medium text-paper">
                      {localize(product.title)}
                    </p>
                    <p className="font-mono text-xs sm:text-sm text-brass">
                      {localize(product.specs.standardSize)}
                    </p>
                    <p className="font-mono text-[11px] text-paper/65">
                      300 DPI · CMYK · 3mm Bleed
                    </p>
                  </div>

                  <p className="text-xs text-paper/70 leading-relaxed">
                    {locale === "en"
                      ? "Physical paper & print samples are available at our Bayanzurkh Office (Erkhet Office 9F 901-3) or via Messenger."
                      : "Бодит цаас болон хэвлэлийн дээжийг БЗД Эрхэт оффис (901-3) эсвэл Messenger-ээр авч үзэх боломжтой."}
                  </p>
                </div>
              )}
            </div>

            {/* Right Spacious Detailed Information Panel */}
            <div className="flex-1 p-7 sm:p-10 lg:p-11 overflow-y-auto space-y-6">
              <div className="pr-10 space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-vermilion">
                  {locale === "en" ? "Product Specifications & Guide" : "Бүтээгдэхүүний дэлгэрэнгүй мэдээлэл"}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink leading-tight">
                  {localize(product.title)}
                </h2>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {localize(product.description)}
                </p>
              </div>

              {/* Standard Size + Turnaround Highlight Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-warm-tint border border-rule p-4 flex items-start gap-3">
                  <Ruler className="w-5 h-5 text-vermilion shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      {locale === "en" ? "Standard Size" : "Стандарт хэмжээ"}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {localize(product.specs.standardSize)}
                    </p>
                  </div>
                </div>

                <div className="bg-warm-tint border border-rule p-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-vermilion shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      {locale === "en" ? "Estimated Turnaround" : "Гүйцэтгэх хугацаа"}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">{turnaroundText}</p>
                  </div>
                </div>
              </div>

              {/* Core Specs Grid */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-rule text-xs sm:text-sm">
                <div>
                  <dt className="font-mono uppercase tracking-[0.12em] text-ink-muted text-[10px]">
                    {locale === "en" ? "Paper / Material" : "Материал / Цаас"}
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{localize(product.specs.paper)}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.12em] text-ink-muted text-[10px]">
                    {locale === "en" ? "Finishing Options" : "Өнгөлгөөний сонголт"}
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{localize(product.specs.finish)}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.12em] text-ink-muted text-[10px]">
                    {locale === "en" ? "Minimum Order" : "Доод тоо хэмжээ"}
                  </dt>
                  <dd className="mt-1 font-mono font-semibold text-ink">{product.specs.minQty}</dd>
                </div>
              </dl>

              {/* Key Highlights */}
              <div className="space-y-2.5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
                  {locale === "en" ? "Key Features" : "Онцлог ба давуу тал"}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.highlights[locale].map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-ink-soft">
                      <Check className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Artwork & Delivery Info Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                <div className="border border-rule bg-paper p-3.5 flex items-start gap-2.5">
                  <FileCheck2 className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-ink">
                      {locale === "en" ? "Artwork & Graphic Design" : "Эх бэлтгэл ба Файл"}
                    </p>
                    <p className="text-ink-muted leading-relaxed">
                      {locale === "en"
                        ? "Print-ready PDF/AI (CMYK, 300 DPI, 3mm bleed) or let our in-house designers create it for you."
                        : "Бэлэн PDF/AI файл (CMYK, 300 DPI, 3мм зүсэлтийн зай) эсвэл манай дизайнераар эхээ бэлтгүүлнэ."}
                    </p>
                  </div>
                </div>
                <div className="border border-rule bg-paper p-3.5 flex items-start gap-2.5">
                  <Truck className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-ink">
                      {locale === "en" ? "Pickup & Delivery" : "Хүргэлт ба Хүлээн авах"}
                    </p>
                    <p className="text-ink-muted leading-relaxed">
                      {locale === "en"
                        ? "Pickup at BZD Erkhet Office (9F 901-3) or Khan-Uul Factory, or request delivery in Ulaanbaatar."
                        : "БЗД Эрхэт оффис (901-3), ХУД үйлдвэрээс авах эсвэл Улаанбаатар хот дотор хүргүүлэх боломжтой."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Section */}
              <div className="pt-4 border-t border-rule space-y-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
                  {locale === "en"
                    ? "Need Consultation? Contact NOMUN PRESS"
                    : "Зөвлөгөө болон үнийн мэдээлэл авах бол холбогдоно уу"}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {siteConfig.contact.phones.map((p) => (
                    <a
                      key={p.value}
                      href={p.href}
                      className="inline-flex items-center justify-center gap-2 bg-ink text-paper hover:bg-vermilion px-3.5 py-2.5 text-xs font-mono font-medium transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{p.value}</span>
                    </a>
                  ))}
                  <a
                    href={siteConfig.social.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-ink bg-white text-ink hover:bg-ink hover:text-paper px-3.5 py-2.5 text-xs font-medium transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Messenger</span>
                  </a>
                  <a
                    href={siteConfig.contact.email.href}
                    className="inline-flex items-center justify-center gap-1.5 border border-rule bg-paper-warm text-ink hover:border-ink px-3 py-2.5 text-[11px] font-mono transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-vermilion shrink-0" />
                    <span className="truncate">{siteConfig.contact.email.value}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
