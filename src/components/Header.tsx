"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag, Globe } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { useOrderCart } from "@/context/OrderCartContext";
import { siteConfig } from "@/data/siteConfig";

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const { totalItems } = useOrderCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/products", label: t.nav.products },
    { href: "/services", label: t.nav.services },
    { href: "/portfolio", label: t.nav.portfolio },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-paper/92 backdrop-blur-md border-b border-rule shadow-[0_2px_20px_rgba(20,20,19,0.04)]"
          : "bg-paper border-b border-rule/70"
      }`}
    >
      {/* Top CMYK micro registration bar */}
      <div className="h-[2px] w-full flex" aria-hidden="true">
        <div className="flex-1 bg-ink" />
        <div className="w-16 bg-vermilion" />
        <div className="w-10 bg-brass" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-[76px] items-center justify-between gap-6">
          {/* Brand */}
          <Link
            href="/"
            aria-label="NOMUN PRESS Home"
            className="focus-visible:outline-offset-4"
          >
            <BrandLogo
              showSubtitle
              subtitle={locale === "en" ? "PRINTING & PUBLISHING" : "ХЭВЛЭЛ · НИЙТЛЭЛ"}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-[13.5px] font-medium tracking-[0.04em] transition-colors ${
                    active ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-vermilion"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center rounded-full border border-rule bg-paper-warm/70 p-0.5 text-xs font-mono"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-ink text-paper font-medium"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("mn")}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  locale === "mn"
                    ? "bg-ink text-paper font-medium"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                MN
              </button>
            </div>

            <Link
              href="/orders"
              className="relative inline-flex items-center gap-2 bg-ink text-paper px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] hover:bg-vermilion transition-colors duration-200"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t.nav.cta}</span>
              {totalItems > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-vermilion text-paper font-mono text-[11px] font-semibold">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/orders"
              aria-label={t.nav.cta}
              className="relative inline-flex items-center justify-center w-10 h-10 border border-rule bg-ink text-paper"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-vermilion text-paper font-mono text-[10px] font-semibold">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "mn" : "en")}
              aria-label="Switch language"
              className="inline-flex items-center gap-1.5 border border-rule bg-paper-warm px-2.5 py-1.5 text-xs font-mono font-medium text-ink"
            >
              <Globe className="w-3.5 h-3.5 text-vermilion" />
              <span>{locale === "en" ? "MN" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-10 h-10 border border-rule bg-paper text-ink"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden overflow-hidden border-t border-rule bg-paper"
          >
            <div className="px-5 py-6 space-y-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between py-3 px-3 text-base font-medium border-b border-rule/60 ${
                      active ? "text-vermilion" : "text-ink"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-vermilion" />}
                  </Link>
                );
              })}

              <div className="pt-5 flex flex-col gap-3">
                <Link
                  href="/orders"
                  className="w-full inline-flex items-center justify-center gap-2 bg-ink text-paper px-5 py-3.5 text-sm font-medium tracking-[0.04em]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {t.nav.cta}
                    {totalItems > 0 ? ` (${totalItems})` : ""}
                  </span>
                </Link>
                <a
                  href={siteConfig.social.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-rule bg-paper-warm text-ink px-5 py-3 text-sm font-medium"
                >
                  <span>{t.contactPage.messengerBtn}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
