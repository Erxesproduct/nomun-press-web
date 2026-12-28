"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Play, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { services } from "@/data/services";
import { Reveal } from "@/components/Reveal";

export default function ServicesPage() {
  const { locale, t, localize } = useLanguage();
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  return (
    <div className="bg-paper text-ink">
      {/* Header */}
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

            {/* Official 20+ Verified Product Index from NOMUN PRESS */}
            <div className="mt-10 border border-rule bg-paper p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-rule">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-vermilion">
                  {locale === "en"
                    ? "All Printing Solutions Under One Roof"
                    : "Хэвлэлийн шийдэл бүр нэг дор"}
                </p>
                <span className="font-mono text-[11px] text-ink-muted">
                  {locale === "en"
                    ? "Graphic Design · Signage · Printing"
                    : "Эх бэлтгэл · Хаяг реклам · Хэвлэл"}
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-2.5 text-sm text-ink-soft">
                {[
                  { en: "Books & Booklets", mn: "Ном товхимол" },
                  { en: "Invitations", mn: "Урилга" },
                  { en: "Flyers & Leaflets", mn: "Тараах материал" },
                  { en: "Business Cards", mn: "Нэрийн хуудас" },
                  { en: "Company Profiles", mn: "Танилцуулга" },
                  { en: "Magazines", mn: "Сэтгүүл" },
                  { en: "Annual Reports", mn: "Тайлан" },
                  { en: "Pocket Folders", mn: "Карматай хавтас" },
                  { en: "Letterheads & Envelopes", mn: "Бланк, дугтуй" },
                  { en: "Packaging Boxes", mn: "Хайрцаг" },
                  { en: "Wall & Desk Calendars", mn: "Ханын ба ширээний хуанли" },
                  { en: "Greeting Cards", mn: "Мэндчилгээ" },
                  { en: "Catalogues", mn: "Каталоги" },
                  { en: "Posters & X-Stands", mn: "Зурагт хуудас, босоо стенд" },
                  { en: "Paper Shopping Bags", mn: "Цаасан тор" },
                  { en: "Forms, Stickers & Labels", mn: "Маягт, шошго" },
                  { en: "Event Tickets", mn: "Тасалбар" },
                  { en: "ID Cards & Lanyards", mn: "Үнэмлэх, карт, оосор" },
                  { en: "Diplomas & Montage", mn: "Диплом, монтаж" },
                  { en: "Photobooks & Albums", mn: "Photobook, албум" },
                ].map((item) => (
                  <div key={item.en} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-vermilion shrink-0" />
                    <span>{item[locale]}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services Editorial List */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          {services.map((service, idx) => {
            const isEven = idx % 2 === 1;
            const highlights = service.highlights[locale];

            return (
              <Reveal key={service.id} delay={0.04}>
                <article
                  id={service.id}
                  className="grid grid-cols-1 lg:grid-cols-12 border border-rule bg-paper overflow-hidden scroll-mt-24"
                >
                  {/* Image / Real Facebook Reel */}
                  <div
                    className={`relative lg:col-span-5 min-h-[280px] sm:min-h-[340px] bg-paper-warm overflow-hidden ${
                      isEven ? "lg:order-2" : ""
                    }`}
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
                          onClick={() => setPlayingVideoId(null)}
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
                        <span className="absolute top-4 left-4 bg-paper/92 px-3 py-1 font-mono text-xs font-medium text-ink">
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
                            onClick={() => setPlayingVideoId(service.id)}
                            className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-ink/88 hover:bg-vermilion text-paper px-3.5 py-2 text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer shadow-lg"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>{locale === "en" ? "Watch Facebook Reel" : "Бичлэг үзэх"}</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {/* Content */}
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

                      <ul className="pt-2 space-y-2">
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
                          <dd className="mt-1 font-medium text-ink">
                            {service.specs.minQty}
                          </dd>
                        </div>
                      </dl>

                      <Link
                        href={`/quote?product=${service.id}`}
                        className="inline-flex items-center justify-center gap-2 bg-ink text-paper px-6 py-3 text-xs sm:text-sm font-medium tracking-[0.04em] hover:bg-vermilion transition-colors shrink-0"
                      >
                        <span>{t.servicesPage.requestQuoteBtn}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Custom Inquiry Strip */}
      <section className="py-16 sm:py-20 bg-paper-warm border-t border-rule">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              {t.servicesPage.customCtaTitle}
            </h2>
            <p className="text-base text-ink-muted">{t.servicesPage.customCtaDesc}</p>
          </div>
          <Link
            href="/quote?product=custom-printing"
            className="inline-flex items-center gap-2.5 bg-ink text-paper px-7 py-4 text-sm font-medium tracking-[0.04em] hover:bg-vermilion transition-colors shrink-0"
          >
            <span>{t.servicesPage.customCtaBtn}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
