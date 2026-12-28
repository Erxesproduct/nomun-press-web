export type Locale = "en" | "mn";

export interface LocalizedText {
  en: string;
  mn: string;
}

/**
 * Verified brand & contact configuration for NOMUN PRESS (Номун принт хэвлэлийн төв).
 */
export const siteConfig = {
  brandName: "NOMUN PRESS",
  brandNameMn: "Номун принт хэвлэлийн төв",
  tagline: {
    en: "Printing Service · Graphic Design",
    mn: "Хэвлэлийн үйлчилгээ · График дизайн",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nomunpress.mn",
  social: {
    facebookPageId: "61578391757581",
    facebookUrl: "https://www.facebook.com/profile.php?id=61578391757581",
    messengerUrl: "https://m.me/61578391757581",
    whatsappNumber: "+97688008419",
    whatsappEnabled: true,
    whatsappIsPlaceholder: false,
  },
  contact: {
    phone: {
      value: "8800-8419",
      href: "tel:+97688008419",
      isPlaceholder: false,
    },
    phones: [
      { value: "8800-8419", href: "tel:+97688008419" },
      { value: "9455-5001", href: "tel:+97694555001" },
    ],
    email: {
      value: "nomunpress@gmail.com",
      href: "mailto:nomunpress@gmail.com",
      isPlaceholder: false,
    },
    officeAddress: {
      en: "Erkhet Office (North Entrance), 9th Floor, Room 901-3, West of Wrestling Palace, 6th Khoroo, Bayanzurkh District, Ulaanbaatar",
      mn: "БЗД 6-р хороо, Бөхийн өргөөний баруун талд, Эрхэт оффис, хойд хаалга, 9 давхар 901-3",
      isPlaceholder: false,
    },
    factoryAddress: {
      en: "Jargalan Town, Mahatma Gandhi Street, 15th Khoroo, Khan-Uul District, Ulaanbaatar",
      mn: "ХУД Жаргалан 15-р хороо, Жаргалан Таун хотхон, Махатма Гандигийн гудамж",
      isPlaceholder: false,
    },
    address: {
      en: "Erkhet Office 9F 901-3, Bayanzurkh District, Ulaanbaatar, Mongolia",
      mn: "БЗД 6-р хороо, Эрхэт оффис 9 давхар 901-3, Улаанбаатар",
      isPlaceholder: false,
    },
    serviceArea: {
      en: "Ulaanbaatar, Mongolia",
      mn: "Улаанбаатар, Монгол Улс",
    },
    hours: {
      en: "Always Open",
      mn: "Өдөр бүр нээлттэй",
      isPlaceholder: false,
    },
    officeMapEmbedUrl:
      "https://maps.google.com/maps?q=Erkhet+Office+Bayanzurkh+Ulaanbaatar+Mongolia&t=&z=16&ie=UTF8&iwloc=&output=embed",
    officeMapLink:
      "https://maps.google.com/?q=Бөхийн+өргөө+Эрхэт+оффис+Улаанбаатар",
    factoryMapEmbedUrl:
      "https://maps.google.com/maps?q=Jargalan+Town+Mahatma+Gandhi+Street+Ulaanbaatar+Mongolia&t=&z=16&ie=UTF8&iwloc=&output=embed",
    factoryMapLink:
      "https://maps.google.com/?q=Жаргалан+Таун+Махатма+Гандигийн+гудамж+Улаанбаатар",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Erkhet+Office+Bayanzurkh+Ulaanbaatar+Mongolia&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleMapsLink:
      "https://maps.google.com/?q=Бөхийн+өргөө+Эрхэт+оффис+Улаанбаатар",
  },
} as const;
