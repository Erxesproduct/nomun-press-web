"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  portfolioCategories,
  portfolioItems,
  PortfolioCategory,
} from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { PortfolioLightbox } from "@/components/PortfolioLightbox";
import { VideoShowcaseSection } from "@/components/VideoShowcaseSection";

export default function PortfolioPage() {
  const { t, localize } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return portfolioItems;
    return portfolioItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-paper text-ink">
      {/* Header */}
      <section className="border-b border-rule bg-editorial-grid py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
              {t.portfolioPage.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] max-w-4xl">
              {t.portfolioPage.title}
            </h1>
            <p className="mt-5 text-lg text-ink-muted leading-relaxed max-w-3xl">
              {t.portfolioPage.subtitle}
            </p>
          </Reveal>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Portfolio Categories"
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {portfolioCategories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium tracking-[0.03em] border transition-colors cursor-pointer ${
                    selected
                      ? "bg-ink text-paper border-ink"
                      : "bg-paper text-ink-muted border-rule hover:border-ink hover:text-ink"
                  }`}
                >
                  {localize(cat.label)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className={`group border border-rule bg-paper overflow-hidden hover:border-ink/40 transition-colors ${
                    idx === 0 && activeCategory === "all" ? "md:col-span-2" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div
                      className={`relative overflow-hidden bg-paper-warm ${
                        idx === 0 && activeCategory === "all"
                          ? "aspect-[16/9] sm:aspect-[21/10]"
                          : "aspect-[16/11]"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={localize(item.title)}
                        fill
                        sizes={
                          idx === 0 && activeCategory === "all"
                            ? "100vw"
                            : "(max-width: 768px) 100vw, 50vw"
                        }
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-2 bg-paper text-ink px-4 py-2 text-xs font-medium tracking-[0.06em]">
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">
                          {localize(item.client)} · {item.specs.paper}
                        </p>
                        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink group-hover:text-vermilion transition-colors">
                          {localize(item.title)}
                        </h2>
                        <p className="text-sm text-ink-muted max-w-2xl leading-relaxed">
                          {localize(item.description)}
                        </p>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-ink-muted group-hover:text-vermilion shrink-0 mt-1 transition-colors" />
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Production Videos & Reels */}
      <VideoShowcaseSection />

      <PortfolioLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
