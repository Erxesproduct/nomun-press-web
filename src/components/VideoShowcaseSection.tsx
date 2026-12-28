"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, ExternalLink, Eye } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "./Reveal";

export interface PressVideo {
  id: string;
  reelUrl: string;
  thumb: string;
  views: string;
  title: { en: string; mn: string };
  caption: { en: string; mn: string };
}

export const pressVideos: PressVideo[] = [
  {
    id: "card-slitter-reel",
    reelUrl: "https://www.facebook.com/reel/827991073292419/",
    thumb: "/images/real/reel-03.jpg",
    views: "390K",
    title: {
      en: "Automated Business Card Cutting",
      mn: "Нэрийн хуудасны автомат зүсэлт",
    },
    caption: {
      en: "Watch our high-precision business card cutter trim crisp, uniform stacks in seconds.",
      mn: "Нэрийн хуудсыг өндөр нарийвчлалтайгаар жигд, цэвэрхэн зүсэж буй үйлдвэрлэлийн явц.",
    },
  },
  {
    id: "guillotine-reel",
    reelUrl: "https://www.facebook.com/reel/2039651280269029/",
    thumb: "/images/real/reel-02.jpg",
    views: "293K",
    title: {
      en: "Precision Industrial Paper Cutting",
      mn: "Үйлдвэрийн нарийн цаас зүсэгч",
    },
    caption: {
      en: "Hydraulic guillotine trimming for books, brochures, and commercial print runs.",
      mn: "Ном, брошюр болон их тоотой хэвлэлийн хуудас зүсэлтийн дамжлага.",
    },
  },
  {
    id: "promo-poster-reel",
    reelUrl: "https://www.facebook.com/reel/2740872403012283/",
    thumb: "/images/real/reel-01.jpg",
    views: "236K",
    title: {
      en: "Large-Format Poster & Campaign Print",
      mn: "Зурагт хуудас ба Сурталчилгааны хэвлэл",
    },
    caption: {
      en: "Vibrant full-color promotional posters printed on our studio production line.",
      mn: "Тод өнгөний ялгаралтай сурталчилгааны зурагт хуудас, постер хэвлэл.",
    },
  },
];

export function VideoShowcaseSection() {
  const { locale, localize } = useLanguage();
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section
      id="videos"
      className="py-20 sm:py-28 bg-ink text-paper border-b border-ink-soft scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">
                {locale === "en" ? "Production Reels · Live Studio" : "Үйлдвэрлэлийн бичлэг · Reels"}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1]">
                {locale === "en"
                  ? "See NOMUN PRESS in action."
                  : "Манай хэвлэлийн үйлдвэрлэлийг дэргэдээс нь."}
              </h2>
              <p className="text-base text-paper/70 leading-relaxed">
                {locale === "en"
                  ? "Watch our most-viewed printing reels straight from our production floor—click any video to play inline."
                  : "Манай үйлдвэрийн бодит дамжлага, хамгийн их үзэлттэй хэвлэлийн бичлэгүүдийг шууд тоглуулж үзээрэй."}
              </p>
            </div>
            <a
              href="https://www.facebook.com/profile.php?id=61578391757581&sk=reels_tab"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-paper border-b border-paper/40 pb-1 hover:border-brass hover:text-brass transition-colors self-start lg:self-end"
            >
              <span>
                {locale === "en" ? "All Reels on Facebook" : "Бүх бичлэгийг Facebook дээр үзэх"}
              </span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {pressVideos.map((video, idx) => {
            const isPlaying = playingId === video.id;
            const embedSrc = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
              video.reelUrl
            )}&show_text=false&autoplay=true`;

            return (
              <Reveal key={video.id} delay={idx * 0.08}>
                <article className="border border-paper/15 bg-ink-soft/40 overflow-hidden flex flex-col h-full">
                  <div className="relative aspect-[3/4] w-full bg-black overflow-hidden">
                    {isPlaying ? (
                      <iframe
                        title={localize(video.title)}
                        src={embedSrc}
                        className="absolute inset-0 w-full h-full border-0"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingId(video.id)}
                        aria-label={`Play ${localize(video.title)}`}
                        className="group relative w-full h-full block text-left cursor-pointer"
                      >
                        <Image
                          src={video.thumb}
                          alt={localize(video.title)}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                        {/* View count pill */}
                        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 bg-black/70 backdrop-blur-sm text-paper px-2.5 py-1 font-mono text-xs">
                          <Eye className="w-3.5 h-3.5 text-brass" />
                          <span>{video.views}</span>
                        </span>

                        {/* Play Button */}
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-paper/95 text-ink shadow-2xl group-hover:bg-vermilion group-hover:text-paper group-hover:scale-110 transition-all duration-200">
                            <Play className="w-6 h-6 ml-0.5 fill-current" />
                          </span>
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-xl font-medium text-paper">
                        {localize(video.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-paper/68 leading-relaxed">
                        {localize(video.caption)}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-paper/10 flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={() => setPlayingId(isPlaying ? null : video.id)}
                        className="font-mono uppercase tracking-[0.12em] text-brass hover:text-paper transition-colors cursor-pointer"
                      >
                        {isPlaying
                          ? locale === "en"
                            ? "Close Player"
                            : "Тоглуулагч хаах"
                          : locale === "en"
                          ? "Play Video"
                          : "Бичлэг үзэх"}
                      </button>
                      <a
                        href={video.reelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-paper/70 hover:text-paper transition-colors"
                      >
                        <span>Facebook</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
