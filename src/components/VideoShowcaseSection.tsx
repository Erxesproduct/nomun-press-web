"use client";

import React, { useState } from "react";
import { Play, ExternalLink, Eye, Volume2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "./Reveal";
import { HorizontalRow } from "./HorizontalRow";

export interface PressVideo {
  id: string;
  reelUrl: string;
  videoSrc: string;
  poster?: string;
  views: string;
  tag: { en: string; mn: string };
  title: { en: string; mn: string };
  caption: { en: string; mn: string };
}

export const pressVideos: PressVideo[] = [
  {
    id: "online-business-cards",
    reelUrl: "https://www.facebook.com/reel/827991073292419/",
    videoSrc: "/videos/fb/reel-online-cards.mp4",
    poster: "/images/real/reel-03.jpg",
    views: "390K",
    tag: { en: "Business Cards", mn: "Нэрийн хуудас" },
    title: {
      en: "Order Your Business Cards Online",
      mn: "Нэрийн хуудсаа онлайнаар захиалаарай",
    },
    caption: {
      en: "Watch our automated card slitter trim crisp, uniform stacks in seconds. Orders of 200+ include a free desk holder.",
      mn: "Нэрийн хуудасны автомат зүсэгч дамжлага. 200+ захиалга бүрт ширээний нэрийн хуудасны суурь бэлэглэнэ.",
    },
  },
  {
    id: "first-impression-reel",
    reelUrl: "https://www.facebook.com/reel/2039651280269029/",
    videoSrc: "/videos/fb/reel-first-impression.mp4",
    poster: "/images/real/reel-02.jpg",
    views: "293K",
    tag: { en: "Studio Press", mn: "Үйлдвэрлэл" },
    title: {
      en: "Create the Perfect First Impression",
      mn: "Анхны сэтгэгдлийг төгс бүтээ",
    },
    caption: {
      en: "Precision industrial paper cutting and finishing straight from the NOMUN PRESS production floor.",
      mn: "НОМУН ПРЕСС хэвлэлийн төвийн үйлдвэрлэлийн дамжлага, нарийн цаас зүсэлт ба өнгөлгөө.",
    },
  },
  {
    id: "seasonal-promo-reel",
    reelUrl: "https://www.facebook.com/reel/2740872403012283/",
    videoSrc: "/videos/fb/reel-promo.mp4",
    poster: "/images/real/reel-01.jpg",
    views: "236K",
    tag: { en: "Special Offer", mn: "Хямдрал" },
    title: {
      en: "Seasonal Print Campaign & Offers",
      mn: "Шинэ жилийн хямдрал ба Баярын хэвлэл",
    },
    caption: {
      en: "Vibrant full-color campaign prints, calendars, and corporate holiday gift printing.",
      mn: "Тод өнгөний ялгаралтай баярын урамшуулалт хэвлэл, хуанли болон байгууллагын бэлгийн багц.",
    },
  },
  {
    id: "plastic-id-cards-reel",
    reelUrl: "https://www.facebook.com/reel/25202270296140415/",
    videoSrc: "/videos/fb/reel-plastic-id.mp4",
    poster: "/images/fb/lanyards-2.jpg",
    views: "90K",
    tag: { en: "PVC ID Cards", mn: "Пластик үнэмлэх" },
    title: {
      en: "Plastic Employee ID Card Printing",
      mn: "Ажлын пластик үнэмлэх хэвлэл",
    },
    caption: {
      en: "Durable double-sided PVC staff ID cards, membership cards, and access badges printed in-house.",
      mn: "Байгууллагын ажилтны пластик үнэмлэх, гишүүнчлэлийн карт болон нэвтрэх картын хэвлэл.",
    },
  },
  {
    id: "lanyards-badges-reel",
    reelUrl: "https://www.facebook.com/reel/1790625342037156/",
    videoSrc: "/videos/fb/reel-lanyards.mp4",
    poster: "/images/fb/lanyards-1.jpg",
    views: "83K",
    tag: { en: "Lanyards", mn: "Мандат & Оосор" },
    title: {
      en: "Custom Event Badges & Lanyards",
      mn: "Ажлын мандат, оосор, үнэмлэх хэвлэл",
    },
    caption: {
      en: "Full-color sublimation printed lanyards with sturdy metal clasps for conferences and teams.",
      mn: "Хоёр талын бүрэн өнгөт хэвлэлтэй, бат бөх төмөр дэгээтэй мандат болон үнэмлэхний оосор.",
    },
  },
  {
    id: "photobook-reel",
    reelUrl: "https://www.facebook.com/reel/2103521647016475/",
    videoSrc: "/videos/fb/reel-photobook.mp4",
    poster: "/images/fb/cover.jpg",
    views: "40K",
    tag: { en: "Photobooks", mn: "Дурсамжийн ном" },
    title: {
      en: "Turn Precious Memories Into a Book",
      mn: "Хамгийн нандин дурсамжаа ном болгоё!",
    },
    caption: {
      en: "Hardcover photobooks, family albums, and custom-bound books printed with archival color fidelity.",
      mn: "Хатуу хавтастай фото ном, дурсамжийн албум болон захиалгат номын өндөр чанарын хэвлэл.",
    },
  },
  {
    id: "brochures-flyers-reel",
    reelUrl: "https://www.facebook.com/reel/1166713625830232/",
    videoSrc: "/videos/fb/reel-brochures.mp4",
    poster: "/images/fb/standing-banner-1.jpg",
    views: "34K",
    tag: { en: "Brochures", mn: "Брошур & Тараах" },
    title: {
      en: "Brochures & Promotional Flyers",
      mn: "Брошур, тараах материал хэвлэл",
    },
    caption: {
      en: "Crisp folded brochures, company profiles, and promotional flyers printed in fast turnaround runs.",
      mn: "Нугалаатай брошур, байгууллагын танилцуулга болон сурталчилгааны тараах материалын хэвлэл.",
    },
  },
  {
    id: "event-wristbands-reel",
    reelUrl: "https://www.facebook.com/reel/5016059415287698/",
    videoSrc: "/videos/fb/reel-wristbands.mp4",
    poster: "/images/fb/lanyards-4.jpg",
    views: "10K",
    tag: { en: "Wristbands", mn: "Такс хэвлэл" },
    title: {
      en: "Fabric & Paper Event Wristbands",
      mn: "Даавуун болон цаасан такс хэвлэл",
    },
    caption: {
      en: "Custom-branded fabric and tear-resistant paper wristbands for concerts, festivals, and VIP events.",
      mn: "Тоглолт, фестивал болон арга хэмжээнд зориулсан лого, загвартай даавуун болон цаасан такс.",
    },
  },
];

export function VideoShowcaseSection() {
  const { locale, localize } = useLanguage();
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section
      id="videos"
      className="py-20 sm:py-28 bg-dark-studio text-paper border-b border-ink-soft scroll-mt-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">
                {locale === "en"
                  ? "Official Facebook Reels · 8 Studio Videos"
                  : "Facebook хуудасны бодит бичлэгүүд · 8 Reels"}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1]">
                {locale === "en"
                  ? "See NOMUN PRESS in action."
                  : "Манай хэвлэлийн үйлдвэрлэлийг дэргэдээс нь."}
              </h2>
              <p className="text-base text-paper/70 leading-relaxed">
                {locale === "en"
                  ? "Watch real printing reels straight from our NOMUN PRESS Facebook page—click any video to play instantly with sound."
                  : "Номун принт хэвлэлийн төвийн Facebook хуудасны бодит бичлэгүүдийг шууд эндээс дуутайгаар тоглуулж үзээрэй."}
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

        <HorizontalRow variant="dark" ariaLabel="NOMUN PRESS Facebook Reels">
          {pressVideos.map((video) => {
            const isPlaying = playingId === video.id;

            return (
              <div
                key={video.id}
                className="shrink-0 snap-start w-[82vw] sm:w-[300px] lg:w-[292px]"
              >
                <article className="border border-paper/15 bg-ink-soft/55 overflow-hidden flex flex-col h-full">
                  <div className="relative aspect-[9/14] w-full bg-black overflow-hidden">
                    {isPlaying ? (
                      <video
                        src={video.videoSrc}
                        poster={video.poster}
                        controls
                        autoPlay
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover bg-black"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingId(video.id)}
                        aria-label={`Play ${localize(video.title)}`}
                        className="group relative w-full h-full block text-left cursor-pointer"
                      >
                        <video
                          src={`${video.videoSrc}#t=0.5`}
                          poster={video.poster}
                          muted
                          playsInline
                          preload="metadata"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25" />

                        {/* View count pill */}
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-black/75 backdrop-blur-sm text-paper px-2.5 py-1 font-mono text-[11px]">
                          <Eye className="w-3.5 h-3.5 text-brass" />
                          <span>{video.views}</span>
                        </span>

                        {/* Product tag */}
                        <span className="absolute top-3 right-3 bg-vermilion/90 text-paper px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                          {localize(video.tag)}
                        </span>

                        {/* Play Button */}
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-paper/95 text-ink shadow-2xl group-hover:bg-vermilion group-hover:text-paper group-hover:scale-110 transition-all duration-200">
                            <Play className="w-5 h-5 ml-0.5 fill-current" />
                          </span>
                        </span>

                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-[11px] font-mono text-paper/85">
                          <Volume2 className="w-3.5 h-3.5 text-brass" />
                          <span>{locale === "en" ? "Click to play" : "Дарж үзэх"}</span>
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-lg font-medium text-paper leading-snug">
                        {localize(video.title)}
                      </h3>
                      <p className="text-xs text-paper/68 leading-relaxed">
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
                            ? "Close"
                            : "Хаах"
                          : locale === "en"
                          ? "Play Reel"
                          : "Тоглуулах"}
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
              </div>
            );
          })}
        </HorizontalRow>
      </div>
    </section>
  );
}
