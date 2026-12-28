"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
  Factory,
  MessageCircle,
  PhoneCall,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";

export default function ContactPage() {
  const { t, localize } = useLanguage();
  const [activeMap, setActiveMap] = useState<"office" | "factory">("office");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const whatsappClean = siteConfig.social.whatsappNumber.replace(/[^\d]/g, "");

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t.quotePage.form.requiredError);
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed");
      setSent(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError(t.quotePage.form.submitError);
    } finally {
      setSending(false);
    }
  };

  const mapEmbedUrl =
    activeMap === "office"
      ? siteConfig.contact.officeMapEmbedUrl
      : siteConfig.contact.factoryMapEmbedUrl;
  const mapExternalLink =
    activeMap === "office"
      ? siteConfig.contact.officeMapLink
      : siteConfig.contact.factoryMapLink;
  const activeAddressText =
    activeMap === "office"
      ? localize(siteConfig.contact.officeAddress)
      : localize(siteConfig.contact.factoryAddress);

  return (
    <div className="bg-paper text-ink">
      {/* Header */}
      <section className="border-b border-rule bg-editorial-grid py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
              {t.contactPage.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] max-w-4xl">
              {t.contactPage.title}
            </h1>
            <p className="mt-5 text-lg text-ink-muted leading-relaxed max-w-2xl">
              {t.contactPage.subtitle}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Cards + Quick Form */}
      <section className="py-16 sm:py-24 border-b border-rule">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-6 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Order Phones */}
              <div className="border border-rule bg-paper-warm/40 p-6 space-y-2.5">
                <Phone className="w-5 h-5 text-vermilion" />
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  {t.contactPage.phoneLabel}
                </p>
                <div className="space-y-1">
                  {siteConfig.contact.phones.map((p) => (
                    <a
                      key={p.value}
                      href={p.href}
                      className="block text-base font-medium text-ink hover:text-vermilion transition-colors"
                    >
                      {p.value}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="border border-rule bg-paper-warm/40 p-6 space-y-2.5">
                <Mail className="w-5 h-5 text-vermilion" />
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  {t.contactPage.emailLabel}
                </p>
                <a
                  href={siteConfig.contact.email.href}
                  className="block text-base font-medium text-ink hover:text-vermilion transition-colors break-all"
                >
                  {siteConfig.contact.email.value}
                </a>
                <p className="text-xs text-ink-muted pt-1">
                  {localize(siteConfig.contact.serviceArea)}
                </p>
              </div>

              {/* Office Address */}
              <div className="border border-rule bg-paper-warm/40 p-6 space-y-2.5 sm:col-span-2">
                <div className="flex items-center gap-2 text-vermilion">
                  <Building2 className="w-5 h-5" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    {t.contactPage.addressLabel}
                  </p>
                </div>
                <p className="text-base font-medium text-ink leading-relaxed">
                  {localize(siteConfig.contact.officeAddress)}
                </p>
              </div>

              {/* Printing Factory Address */}
              <div className="border border-rule bg-paper-warm/40 p-6 space-y-2.5 sm:col-span-2">
                <div className="flex items-center gap-2 text-vermilion">
                  <Factory className="w-5 h-5" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    {t.contactPage.factoryLabel}
                  </p>
                </div>
                <p className="text-base font-medium text-ink leading-relaxed">
                  {localize(siteConfig.contact.factoryAddress)}
                </p>
              </div>

              {/* Hours */}
              <div className="border border-rule bg-paper-warm/40 p-6 space-y-2.5 sm:col-span-2">
                <div className="flex items-center gap-2 text-vermilion">
                  <Clock className="w-5 h-5" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    {t.contactPage.hoursLabel}
                  </p>
                </div>
                <p className="text-base font-medium text-ink">
                  {localize(siteConfig.contact.hours)}
                </p>
              </div>
            </div>

            {/* Social / Direct Channels */}
            <div className="space-y-3 pt-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                {t.contactPage.socialTitle}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.social.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 text-sm font-medium hover:bg-vermilion transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contactPage.messengerBtn}</span>
                </a>

                <a
                  href={siteConfig.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-ink bg-paper text-ink px-5 py-3 text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
                  </svg>
                  <span>{t.contactPage.facebookBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                {siteConfig.social.whatsappEnabled && (
                  <a
                    href={`https://wa.me/${whatsappClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-rule bg-paper-warm text-ink px-5 py-3 text-sm font-medium hover:border-ink transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-emerald-700" />
                    <span>{t.contactPage.whatsappBtn}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="lg:col-span-6">
            <div className="border border-rule bg-paper-warm/40 p-7 sm:p-9 space-y-6">
              <div>
                <h2 className="font-serif text-3xl font-medium">
                  {t.contactPage.quickFormTitle}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  {t.contactPage.quickFormDesc}
                </p>
              </div>

              {sent ? (
                <div className="border border-ink bg-paper p-6 space-y-3">
                  <CheckCircle2 className="w-6 h-6 text-vermilion" />
                  <p className="text-base font-medium text-ink">
                    {t.contactPage.quickFormSuccess}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-4">
                  {error && (
                    <p className="text-sm text-vermilion-dark border border-vermilion/40 bg-vermilion/5 px-3.5 py-2.5">
                      {error}
                    </p>
                  )}

                  <div>
                    <label htmlFor="c-name" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                      {t.quotePage.form.name} *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                        {t.quotePage.form.email} *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                        {t.quotePage.form.phone}
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                      {t.quotePage.form.notes} *
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ink text-paper px-7 py-3.5 text-sm font-medium hover:bg-vermilion disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {sending && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{t.contactPage.quickFormSubmit}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Integration with Office / Factory Switcher */}
      <section className="py-16 sm:py-20 bg-paper-warm/40">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
                {t.contactPage.mapTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveMap("office")}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    activeMap === "office"
                      ? "bg-ink text-paper border-ink"
                      : "bg-paper text-ink-muted border-rule hover:border-ink hover:text-ink"
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t.contactPage.mapOfficeTab}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMap("factory")}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    activeMap === "factory"
                      ? "bg-ink text-paper border-ink"
                      : "bg-paper text-ink-muted border-rule hover:border-ink hover:text-ink"
                  }`}
                >
                  <Factory className="w-3.5 h-3.5" />
                  <span>{t.contactPage.mapFactoryTab}</span>
                </button>
              </div>
              <p className="text-sm sm:text-base text-ink-soft max-w-2xl">
                {activeAddressText}
              </p>
            </div>

            <a
              href={mapExternalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink border-b border-ink pb-0.5 hover:text-vermilion hover:border-vermilion transition-colors self-start lg:self-end"
            >
              <span>{t.contactPage.openInMaps}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="border border-rule bg-paper p-2">
            <iframe
              key={activeMap}
              title={`NOMUN PRESS ${activeMap === "office" ? "Office" : "Factory"} Map`}
              src={mapEmbedUrl}
              className="w-full h-[380px] sm:h-[440px] grayscale-[20%] contrast-[1.02]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
