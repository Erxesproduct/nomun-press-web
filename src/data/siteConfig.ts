export type Locale = "en" | "mn";

export interface LocalizedText {
  en: string;
  mn: string;
}

/**
 * Centralized brand & contact configuration for NOMUN PRESS.
 * Update any field marked `isPlaceholder: true` with verified company details
 * from the NOMUN PRESS Facebook page or brand guidelines.
 */
export const siteConfig = {
  brandName: "NOMUN PRESS",
  brandNameMn: "НОМУН ПРЕСС",
  tagline: {
    en: "Printing & Publishing House",
    mn: "Хэвлэл ба Нийтлэлийн Үйлдвэр",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nomunpress.mn",
  social: {
    facebookPageId: "61578391757581",
    facebookUrl: "https://www.facebook.com/profile.php?id=61578391757581",
    messengerUrl: "https://m.me/61578391757581",
    whatsappNumber: "+97699000000", // Replace with verified WhatsApp number
    whatsappEnabled: true,
    whatsappIsPlaceholder: true,
  },
  contact: {
    phone: {
      value: "+976 7700-0000",
      href: "tel:+97677000000",
      isPlaceholder: true,
    },
    email: {
      value: "info@nomunpress.mn",
      href: "mailto:info@nomunpress.mn",
      isPlaceholder: true,
    },
    address: {
      en: "Sukhbaatar District, Ulaanbaatar, Mongolia",
      mn: "Монгол Улс, Улаанбаатар хот, Сүхбаатар дүүрэг",
      isPlaceholder: true,
    },
    hours: {
      en: "Mon – Fri: 09:00 – 18:00 · Sat: 10:00 – 15:00",
      mn: "Дав – Баа: 09:00 – 18:00 · Бям: 10:00 – 15:00",
      isPlaceholder: true,
    },
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d42785.39476926227!2d106.8794689!3d47.9184676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d9692442297c949%3A0x705c224f1f009912!2sUlaanbaatar%2C%20Mongolia!5e0!3m2!1sen!2smn!4v1700000000000!5m2!1sen!2smn",
    googleMapsLink: "https://maps.google.com/?q=Ulaanbaatar,Mongolia",
  },
} as const;
