"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Eye, MessageCircle, Layers, Award, Clock, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { services, PrintService } from "@/data/services";
import { portfolioItems } from "@/data/portfolio";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";
import { PortfolioLightbox } from "@/components/PortfolioLightbox";
import { VideoShowcaseSection } from "@/components/VideoShowcaseSection";
import { HorizontalRow } from "@/components/HorizontalRow";
import { ProductDetailModal } from "@/components/ProductDetailModal";

export default function HomePage() {
  const { locale, t, localize } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<PrintService | null>(null);

  const featuredServices = services;
  const featuredPortfolio = portfolioItems;
  const trustIcons = [Compass, Layers, Clock, Award];

  return (
    <div className="bg-paper text-ink">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden border-b border-rule bg-editorial-grid">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 border border-rule bg-paper px-3.5 py-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-vermilion" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  {t.hero.eyebrow}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.06] tracking-[-0.02em] text-ink"
              >
                {t.hero.headline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="font-serif text-xl sm:text-2xl text-ink-soft font-normal leading-snug"
              >
                {t.hero.subtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="text-base text-ink-muted leading-relaxed max-w-xl"
              >
                {t.hero.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2.5 bg-ink text-paper px-7 py-4 text-sm font-medium tracking-[0.04em] hover:bg-vermilion transition-colors duration-200"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2.5 border border-ink bg-paper text-ink px-7 py-4 text-sm font-medium tracking-[0.04em] hover:bg-ink hover:text-paper transition-colors duration-200"
                >
                  <span>{t.hero.ctaSecondary}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>

            {/* Hero Framed Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="crop-frame bg-white p-2.5 sm:p-3.5 border border-rule shadow-[0_24px_60px_rgba(17,18,21,0.12)]">
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-white">
                  <Image
                    src="/images/fb/cover.jpg"
                    alt="NOMUN PRESS — Номун принт хэвлэлийн төв"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                  />
                  {/* Subtle editorial registration caption overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-ink/80 backdrop-blur-sm text-paper px-3.5 py-2 text-[11px] font-mono tracking-[0.12em]">
                    <span>NOMUN PRESS · ULAANBAATAR</span>
                    <a href="#videos" className="text-brass hover:text-paper transition-colors">
                      8 REELS ↗
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Print Specification Strip */}
          <div className="mt-14 pt-8 border-t border-rule grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: t.hero.spec1Label, value: t.hero.spec1Value },
              { label: t.hero.spec2Label, value: t.hero.spec2Value },
              { label: t.hero.spec3Label, value: t.hero.spec3Value },
              { label: t.hero.spec4Label, value: t.hero.spec4Value },
            ].map((spec) => (
              <div key={spec.label} className="space-y-1">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-muted">
                  {spec.label}
                </p>
                <p className="text-sm sm:text-base font-medium text-ink">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FEATURED SERVICES (1-ROW CAROUSEL) ==================== */}
      <section className="py-20 sm:py-28 border-b border-rule bg-warm-tint">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
                  {t.home.servicesEyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.015em] leading-[1.1]">
                  {t.home.servicesTitle}
                </h2>
                <p className="text-base text-ink-muted leading-relaxed">
                  {t.home.servicesSubtitle}
                </p>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-ink pb-1 hover:text-vermilion hover:border-vermilion transition-colors self-start lg:self-end"
              >
                <span>{t.home.viewAllServices}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <HorizontalRow variant="light" ariaLabel="NOMUN PRESS Products and Services">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="shrink-0 snap-start w-[85vw] sm:w-[340px] lg:w-[380px]"
              >
                <article
                  onClick={() => setSelectedProduct(service)}
                  className="group h-full flex flex-col border border-rule bg-white shadow-[0_6px_24px_rgba(17,18,21,0.04)] hover:border-ink/40 hover:shadow-[0_14px_34px_rgba(17,18,21,0.09)] transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#F6F3EC]">
                    <Image
                      src={service.image}
                      alt={localize(service.title)}
                      fill
                      sizes="(max-width: 768px) 85vw, 380px"
                      className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-ink">
                      {service.code}
                    </span>
                    {!service.confirmed && (
                      <span className="absolute top-3 right-3 bg-ink/80 text-paper px-2.5 py-1 font-mono text-[10px] tracking-[0.06em]">
                        {t.servicesPage.placeholderBadge}
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-vermilion transition-colors">
                        {localize(service.title)}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {localize(service.shortDesc)}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-rule flex items-center justify-between text-xs">
                      <span className="font-mono text-ink-muted">
                        {localize(service.specs.paper)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(service);
                        }}
                        className="inline-flex items-center gap-1 font-medium text-ink hover:text-vermilion transition-colors cursor-pointer"
                      >
                        <span>{locale === "en" ? "Details" : "Дэлгэрэнгүй"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </HorizontalRow>
        </div>
      </section>

      {/* ==================== EDITORIAL PROCESS ==================== */}
      <section className="py-20 sm:py-28 bg-dark-studio text-paper">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
              <div className="lg:col-span-7 space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
                  {t.home.processEyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.015em]">
                  {t.home.processTitle}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/2] overflow-hidden border border-paper/15 bg-white">
                  <Image
                    src="/images/fb/cover.jpg"
                    alt="NOMUN PRESS — Номун принт хэвлэлийн төв"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.home.processSteps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.08}>
                <div className="border-t border-paper/20 pt-6 space-y-3">
                  <span className="font-mono text-xs tracking-[0.2em] text-brass">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-paper">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-paper/68">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PORTFOLIO PREVIEW (1-ROW CAROUSEL) ==================== */}
      <section className="py-20 sm:py-28 border-b border-rule bg-white">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
                  {t.home.portfolioEyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1]">
                  {t.home.portfolioTitle}
                </h2>
                <p className="text-base text-ink-muted leading-relaxed">
                  {t.home.portfolioSubtitle}
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-ink pb-1 hover:text-vermilion hover:border-vermilion transition-colors self-start lg:self-end"
              >
                <span>{t.home.viewPortfolio}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <HorizontalRow variant="light" ariaLabel="NOMUN PRESS Selected Works">
            {featuredPortfolio.map((item, index) => (
              <div
                key={item.id}
                className="shrink-0 snap-start w-[85vw] sm:w-[360px] lg:w-[410px]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group w-full h-full flex flex-col text-left bg-white border border-rule shadow-[0_6px_24px_rgba(17,18,21,0.04)] overflow-hidden hover:border-ink/40 hover:shadow-[0_14px_34px_rgba(17,18,21,0.09)] transition-all cursor-pointer"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#F6F3EC]">
                    <Image
                      src={item.image}
                      alt={localize(item.title)}
                      fill
                      sizes="(max-width: 768px) 85vw, 410px"
                      className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-2 bg-white text-ink px-4 py-2 text-xs font-medium tracking-[0.06em]">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                        {item.specs.paper}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-medium text-ink group-hover:text-vermilion transition-colors">
                        {localize(item.title)}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-ink-muted group-hover:text-vermilion shrink-0 mt-1 transition-colors" />
                  </div>
                </button>
              </div>
            ))}
          </HorizontalRow>
        </div>
      </section>

      {/* ==================== WHY NOMUN PRESS ==================== */}
      <section className="py-20 sm:py-28 border-b border-rule bg-warm-tint">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="max-w-2xl space-y-3 mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
                {t.home.trustEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1]">
                {t.home.trustTitle}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.home.trustItems.map((item, idx) => {
              const Icon = trustIcons[idx % trustIcons.length];
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="p-6 border border-rule bg-white shadow-[0_6px_20px_rgba(17,18,21,0.04)] h-full space-y-4">
                    <div className="inline-flex items-center justify-center w-10 h-10 border border-rule bg-paper-warm text-vermilion">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-ink">{item.title}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== PRODUCTION VIDEOS / REELS ==================== */}
      <VideoShowcaseSection />

      {/* ==================== CTA BANNER ==================== */}
      <section className="py-20 sm:py-24 bg-editorial-grid border-t border-rule">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
              {t.home.ctaBannerEyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium leading-[1.1] text-ink">
              {t.home.ctaBannerTitle}
            </h2>
            <p className="mt-4 text-base text-ink-muted max-w-2xl mx-auto leading-relaxed">
              {t.home.ctaBannerSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2.5 bg-ink text-paper px-8 py-4 text-sm font-medium tracking-[0.04em] hover:bg-vermilion transition-colors"
              >
                <span>{t.home.ctaBannerPrimary}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.social.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-ink bg-paper text-ink px-8 py-4 text-sm font-medium tracking-[0.04em] hover:bg-ink hover:text-paper transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.home.ctaBannerSecondary}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <PortfolioLightbox
        items={featuredPortfolio}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
