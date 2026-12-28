"use client";

import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "./Reveal";

export function FacebookFeedSection() {
  const { locale } = useLanguage();
  const encodedUrl = encodeURIComponent(siteConfig.social.facebookUrl);
  const pluginSrc = `https://www.facebook.com/plugins/page.php?href=${encodedUrl}&tabs=timeline&width=500&height=580&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;

  return (
    <section className="py-20 sm:py-24 border-b border-rule bg-paper">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
              {locale === "en" ? "Live from Facebook" : "Facebook хуудаснаас"}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] text-ink">
              {locale === "en"
                ? "Recent prints, reels & studio updates."
                : "Сүүлийн үеийн хэвлэл, бичлэг ба мэдээлэл."}
            </h2>
            <p className="text-base text-ink-muted leading-relaxed max-w-xl">
              {locale === "en"
                ? "Follow NOMUN PRESS on Facebook to see our latest completed print runs, production videos, and real customer projects straight from our press floor."
                : "Номун принт хэвлэлийн төвийн Facebook хуудсыг даган хамгийн сүүлийн үеийн хэвлэлийн бүтээлүүд, үйлдвэрлэлийн бичлэг болон шинэ мэдээллүүдийг шууд үзээрэй."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={siteConfig.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 text-sm font-medium hover:bg-vermilion transition-colors"
              >
                <span>
                  {locale === "en" ? "Open Facebook Page" : "Facebook хуудас нээх"}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink bg-paper text-ink px-6 py-3.5 text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {locale === "en" ? "Chat on Messenger" : "Messenger-ээр бичих"}
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[500px] border border-rule bg-paper-warm p-2 shadow-sm">
              <iframe
                title="NOMUN PRESS Facebook Page Feed"
                src={pluginSrc}
                width="500"
                height="580"
                className="w-full border-0 overflow-hidden bg-white"
                scrolling="no"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
