"use client";

import React from "react";
import { MessageCircle, PhoneCall } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

export function FloatingContact() {
  const { t } = useLanguage();
  const whatsappClean = siteConfig.social.whatsappNumber.replace(/[^\d]/g, "");

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {siteConfig.social.whatsappEnabled && (
        <a
          href={`https://wa.me/${whatsappClean}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floating.whatsappTooltip}
          title={t.floating.whatsappTooltip}
          className="group inline-flex items-center gap-2 rounded-full bg-paper border border-rule text-ink shadow-lg px-3.5 py-2.5 text-xs font-medium hover:border-ink transition-all duration-200"
        >
          <PhoneCall className="w-4 h-4 text-emerald-700" />
          <span className="hidden sm:inline">{t.floating.whatsappTooltip}</span>
        </a>
      )}

      <a
        href={siteConfig.social.messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.messengerTooltip}
        className="group inline-flex items-center gap-2.5 rounded-full bg-ink text-paper shadow-[0_10px_30px_rgba(20,20,19,0.28)] px-4 py-3 text-xs font-medium tracking-[0.03em] hover:bg-vermilion transition-all duration-200"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-paper opacity-60" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-paper" />
        </span>
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">{t.floating.messengerTooltip}</span>
      </a>
    </div>
  );
}
