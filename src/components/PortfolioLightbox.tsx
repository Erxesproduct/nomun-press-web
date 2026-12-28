"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { PortfolioItem } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

interface PortfolioLightboxProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function PortfolioLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: PortfolioLightboxProps) {
  const { t, localize } = useLanguage();
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 backdrop-blur-sm p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={localize(activeItem.title)}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-paper text-ink grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.portfolioPage.closePreview}
              className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 bg-paper/90 border border-rule text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Side */}
            <div className="relative lg:col-span-7 bg-[#F6F3EC] min-h-[300px] sm:min-h-[420px] lg:min-h-[540px]">
              <Image
                src={activeItem.image}
                alt={localize(activeItem.title)}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-contain p-4"
                priority
              />

              {/* Prev / Next Controls */}
              {items.length > 1 && (
                <div className="absolute bottom-4 left-4 flex items-center gap-2 z-10">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label={t.portfolioPage.prevItem}
                    className="inline-flex items-center justify-center w-10 h-10 bg-paper/90 border border-rule text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    aria-label={t.portfolioPage.nextItem}
                    className="inline-flex items-center justify-center w-10 h-10 bg-paper/90 border border-rule text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="ml-2 bg-ink/80 text-paper px-2.5 py-1 font-mono text-xs">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </span>
                </div>
              )}
            </div>

            {/* Details Side */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-vermilion">
                    {localize(activeItem.client)}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium leading-tight text-ink">
                    {localize(activeItem.title)}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-ink-muted">
                  {localize(activeItem.description)}
                </p>

                <dl className="pt-4 border-t border-rule space-y-3 text-sm">
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                      {t.portfolioPage.specPaper}
                    </dt>
                    <dd className="font-medium text-ink">{activeItem.specs.paper}</dd>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                      {t.portfolioPage.specTechnique}
                    </dt>
                    <dd className="font-medium text-ink">
                      {localize(activeItem.specs.technique)}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                      {t.portfolioPage.specFinish}
                    </dt>
                    <dd className="font-medium text-ink">
                      {localize(activeItem.specs.finish)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-6 mt-6 border-t border-rule">
                <Link
                  href={`/quote?product=${activeItem.serviceId}`}
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center gap-2 bg-ink text-paper px-5 py-3.5 text-sm font-medium tracking-[0.04em] hover:bg-vermilion transition-colors"
                >
                  <span>{t.portfolioPage.orderSimilar}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
