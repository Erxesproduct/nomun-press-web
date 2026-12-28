"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Check,
  Play,
  ShoppingBag,
  SlidersHorizontal,
  ArrowRight,
  Phone,
} from "lucide-react";
import { PrintService } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useOrderCart } from "@/context/OrderCartContext";

interface ProductDetailModalProps {
  product: PrintService | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { locale, localize } = useLanguage();
  const { addItem } = useOrderCart();

  const [showVideo, setShowVideo] = useState(false);
  const [quantity, setQuantity] = useState("100");
  const [size, setSize] = useState("");
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setShowVideo(false);
    setAdded(false);
    const defaultQty = product.specs.minQty.replace(/\D/g, "") || "100";
    setQuantity(defaultQty);
    setSize("");
    setNote("");
  }, [product]);

  useEffect(() => {
    if (!product) return;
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

  const handleAddToOrder = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      title: product.title,
      image: product.image,
      quantity: quantity.trim() || "100",
      size: size.trim() || (locale === "en" ? "Standard" : "Стандарт"),
      paper: product.specs.paper,
      finish: product.specs.finish,
      note: note.trim(),
    });
    setAdded(true);
  };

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

            {/* Right Info + Order Panel */}
            <div className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-5">
              <div className="pr-8 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">
                  {locale === "en" ? "Product Details" : "Бүтээгдэхүүний мэдээлэл"}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink leading-tight">
                  {localize(product.title)}
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {localize(product.description)}
                </p>
              </div>

              {/* Specs Grid */}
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

              {/* Quick Order Inputs */}
              <div className="bg-paper-warm/65 border border-rule p-4 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                  {locale === "en" ? "Quick Order Options" : "Захиалгын сонголт"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-ink-muted mb-1">
                      {locale === "en" ? "Quantity" : "Тоо ширхэг"}
                    </label>
                    <input
                      type="text"
                      value={quantity}
                      onChange={(e) => {
                        setQuantity(e.target.value);
                        setAdded(false);
                      }}
                      placeholder="200"
                      className="w-full border border-rule bg-white px-3 py-2 text-sm text-ink focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-ink-muted mb-1">
                      {locale === "en" ? "Size (optional)" : "Хэмжээ (заавал биш)"}
                    </label>
                    <input
                      type="text"
                      value={size}
                      onChange={(e) => {
                        setSize(e.target.value);
                        setAdded(false);
                      }}
                      placeholder={locale === "en" ? "e.g. A4, 90×50mm" : "Жнь: A4, 90×50мм"}
                      className="w-full border border-rule bg-white px-3 py-2 text-sm text-ink focus:border-ink"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-ink-muted mb-1">
                    {locale === "en" ? "Note (optional)" : "Нэмэлт тайлбар (заавал биш)"}
                  </label>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => {
                      setNote(e.target.value);
                      setAdded(false);
                    }}
                    placeholder={
                      locale === "en"
                        ? "Color, foil, deadline, design help..."
                        : "Өнгө, фольга, хугацаа, эх бэлтгэл..."
                    }
                    className="w-full border border-rule bg-white px-3 py-2 text-sm text-ink focus:border-ink"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                {added ? (
                  <Link
                    href="/orders"
                    onClick={onClose}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-3.5 text-sm font-medium transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {locale === "en" ? "Added! View Orders" : "Нэмэгдлээ! Захиалга руу орох"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={handleAddToOrder}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-ink hover:bg-vermilion text-paper px-5 py-3.5 text-sm font-medium transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{locale === "en" ? "Add to Order" : "Захиалгад нэмэх"}</span>
                  </button>
                )}

                <Link
                  href={`/orders?tab=custom&product=${product.id}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 border border-ink bg-white text-ink hover:bg-ink hover:text-paper px-4 py-3.5 text-sm font-medium transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>{locale === "en" ? "Custom Order" : "Тусгай захиалга"}</span>
                </Link>

                <a
                  href={siteConfig.contact.phone.href}
                  aria-label="Call NOMUN PRESS"
                  title={siteConfig.contact.phone.value}
                  className="inline-flex items-center justify-center border border-rule px-3.5 py-3.5 text-ink hover:border-ink hover:text-vermilion transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
