"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Play, Phone, MessageCircle, Mail, Ruler } from "lucide-react";
import { PrintService } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

interface ProductDetailModalProps {
  product: PrintService | null;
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

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={localize(product.title)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white text-ink border border-rule shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col lg:flex-row"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3.5 right-3.5 z-20 inline-flex items-center justify-center w-9 h-9 bg-ink/85 text-paper hover:bg-vermilion transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Media Panel */}
            <div className="relative lg:w-[46%] min-h-[260px] sm:min-h-[340px] bg-paper-warm shrink-0">
              {showVideo && product.video ? (
                <div className="relative w-full h-full min-h-[260px] sm:min-h-[340px] bg-black">
                  <video
                    src={product.video}
                    poster={product.image}
                    controls
                    autoPlay
                    playsInline
                    className="absolute inset-0 w-full h-full object-contain bg-black"
                  />
                  <button
                    type="button"
                    onClick={() => setShowVideo(false)}
                    className="absolute bottom-3 left-3 bg-ink/85 text-paper px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.1em] hover:bg-vermilion transition-colors cursor-pointer"
                  >
                    {locale === "en" ? "Show Photo" : "Зураг үзэх"}
                  </button>
                </div>
              ) : (
                <>
                  <Image
                    src={product.image}
                    alt={localize(product.title)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-white/95 px-2.5 py-1 font-mono text-xs font-medium text-ink">
                    {product.code}
                  </span>
                  {product.video && (
                    <button
                      type="button"
                      onClick={() => setShowVideo(true)}
                      className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 bg-ink/90 hover:bg-vermilion text-paper px-3.5 py-2 text-xs font-mono uppercase tracking-[0.1em] transition-colors cursor-pointer shadow-lg"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{locale === "en" ? "Watch Video" : "Бичлэг үзэх"}</span>
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Right Core Info + Contact Panel */}
            <div className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-5">
              <div className="pr-8 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">
                  {locale === "en" ? "Core Information" : "Үндсэн мэдээлэл"}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink leading-tight">
                  {localize(product.title)}
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {localize(product.description)}
                </p>
              </div>

              {/* Standard Size Highlight */}
              <div className="bg-paper-warm/75 border border-rule p-4 flex items-start gap-3">
                <Ruler className="w-5 h-5 text-vermilion shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    {locale === "en" ? "Standard Size" : "Стандарт хэмжээ"}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ink">
                    {localize(product.specs.standardSize)}
                  </p>
                </div>
              </div>

              {/* Core Specs Grid */}
              <dl className="grid grid-cols-3 gap-3 py-3.5 border-y border-rule text-xs">
                <div>
                  <dt className="font-mono uppercase tracking-[0.12em] text-ink-muted text-[10px]">
                    {locale === "en" ? "Paper / Material" : "Материал"}
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{localize(product.specs.paper)}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.12em] text-ink-muted text-[10px]">
                    {locale === "en" ? "Finishing" : "Өнгөлгөө"}
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{localize(product.specs.finish)}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.12em] text-ink-muted text-[10px]">
                    {locale === "en" ? "Min Qty" : "Доод хэмжээ"}
                  </dt>
                  <dd className="mt-1 font-mono font-medium text-ink">{product.specs.minQty}</dd>
                </div>
              </dl>

              {/* Highlights */}
              <ul className="space-y-1.5">
                {product.highlights[locale].map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-ink-soft">
                    <Check className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Contact Section (Order exclusively via Header Orders) */}
              <div className="pt-3 border-t border-rule space-y-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
                  {locale === "en" ? "Need Consultation? Contact Us" : "Зөвлөгөө авах бол холбогдоно уу"}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {siteConfig.contact.phones.map((p) => (
                    <a
                      key={p.value}
                      href={p.href}
                      className="inline-flex items-center gap-2 bg-ink text-paper hover:bg-vermilion px-4 py-2.5 text-xs font-mono font-medium transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{p.value}</span>
                    </a>
                  ))}
                  <a
                    href={siteConfig.social.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-ink bg-white text-ink hover:bg-ink hover:text-paper px-4 py-2.5 text-xs font-medium transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Messenger</span>
                  </a>
                  <a
                    href={siteConfig.contact.email.href}
                    className="inline-flex items-center gap-2 border border-rule bg-paper-warm text-ink hover:border-ink px-4 py-2.5 text-xs font-mono transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-vermilion" />
                    <span>{siteConfig.contact.email.value}</span>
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
