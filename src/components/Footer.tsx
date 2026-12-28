"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";
import { services } from "@/data/services";

export function Footer() {
  const { locale, t, localize } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper border-t border-ink-soft">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-paper/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo
              variant="light"
              showSubtitle
              subtitle={
                locale === "en"
                  ? "PRINTING SERVICE · GRAPHIC DESIGN"
                  : "НОМУН ПРИНТ ХЭВЛЭЛИЙН ТӨВ"
              }
            />
            <p className="text-sm leading-relaxed text-paper/70 max-w-sm">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-paper/20 px-4 py-2 text-xs font-medium tracking-[0.04em] text-paper hover:bg-paper hover:text-ink transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
                </svg>
                <span>{t.footer.facebookCta}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={siteConfig.social.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Messenger"
                className="inline-flex items-center justify-center w-9 h-9 border border-paper/20 text-paper hover:bg-vermilion hover:border-vermilion transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-paper/80">
              <li>
                <Link href="/" className="hover:text-paper transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-paper transition-colors">
                  {t.nav.products}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-paper transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-paper transition-colors">
                  {t.nav.portfolio}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-paper transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-paper transition-colors">
                  {t.nav.quote}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-paper transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-paper/80">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/quote?product=${service.id}`}
                    className="hover:text-paper transition-colors"
                  >
                    {localize(service.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50">
              {t.footer.connectTitle}
            </h3>
            <ul className="space-y-3 text-sm text-paper/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-vermilion shrink-0" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {siteConfig.contact.phones.map((p) => (
                    <a
                      key={p.value}
                      href={p.href}
                      className="hover:text-paper transition-colors"
                    >
                      {p.value}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-vermilion shrink-0" />
                <a href={siteConfig.contact.email.href} className="hover:text-paper transition-colors">
                  {siteConfig.contact.email.value}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-vermilion shrink-0" />
                <div className="space-y-1.5 text-xs leading-relaxed text-paper/75">
                  <p>
                    <span className="text-paper font-medium">
                      {t.contactPage.addressLabel}:{" "}
                    </span>
                    {localize(siteConfig.contact.officeAddress)}
                  </p>
                  <p>
                    <span className="text-paper font-medium">
                      {t.contactPage.factoryLabel}:{" "}
                    </span>
                    {localize(siteConfig.contact.factoryAddress)}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar with CMYK registration dots */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-paper/50">
          <p>
            © {currentYear} {siteConfig.brandName}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em]">
            <span className="inline-flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-cyan-400/80" />
              <span className="w-2 h-2 rounded-full bg-pink-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="w-2 h-2 rounded-full bg-paper/80" />
            </span>
            <span>PREMIUM PRINTING · FLAWLESS EXECUTION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
