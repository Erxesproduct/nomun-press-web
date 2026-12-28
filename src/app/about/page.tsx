"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/Reveal";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-paper text-ink">
      {/* Page Header */}
      <section className="border-b border-rule bg-editorial-grid py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
              {t.about.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] max-w-4xl">
              {t.about.title}
            </h1>
            <p className="mt-6 text-lg text-ink-muted leading-relaxed max-w-3xl">
              {t.about.intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial Image & Mission / Vision */}
      <section className="py-16 sm:py-24 border-b border-rule">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="crop-frame p-3 border border-rule bg-paper-warm">
              <div className="relative aspect-[3/2] overflow-hidden bg-white">
                <Image
                  src="/images/fb/cover.jpg"
                  alt="NOMUN PRESS — Номун принт хэвлэлийн төв"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 space-y-10">
            <Reveal delay={0.08}>
              <div className="border-l-2 border-vermilion pl-6 space-y-2.5">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                  {t.about.missionTitle}
                </h2>
                <p className="text-base text-ink-muted leading-relaxed">
                  {t.about.missionText}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="border-l-2 border-brass pl-6 space-y-2.5">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                  {t.about.visionTitle}
                </h2>
                <p className="text-base text-ink-muted leading-relaxed">
                  {t.about.visionText}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quality & Service */}
      <section className="py-16 sm:py-24 border-b border-rule bg-paper-warm/50">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="max-w-2xl space-y-3 mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
                {t.about.qualityEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1]">
                {t.about.qualityTitle}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.about.qualityPoints.map((point, idx) => (
              <Reveal key={point.title} delay={idx * 0.08}>
                <div className="bg-paper border border-rule p-7 h-full space-y-4">
                  <CheckCircle2 className="w-6 h-6 text-vermilion" />
                  <h3 className="font-serif text-2xl font-medium">{point.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{point.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Production Capabilities */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
                {t.about.capabilitiesEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.15]">
                {t.about.capabilitiesTitle}
              </h2>
              <div className="pt-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 text-sm font-medium tracking-[0.04em] hover:bg-vermilion transition-colors"
                >
                  <span>{t.nav.cta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.about.capabilities.map((cap, idx) => (
                <Reveal key={cap.label} delay={idx * 0.06}>
                  <div className="border-t-2 border-ink pt-5 pb-4 space-y-2">
                    <span className="font-mono text-xs text-vermilion">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-xl font-medium">{cap.label}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{cap.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
