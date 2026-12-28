import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { OrderCartProvider } from "@/context/OrderCartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { siteConfig } from "@/data/siteConfig";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "NOMUN PRESS — Bringing Your Ideas to Print | Printing & Publishing",
    template: "%s | NOMUN PRESS",
  },
  description:
    "NOMUN PRESS delivers professional printing and publishing solutions in Mongolia. Offset & digital printing, luxury business cards, books, catalogues, bespoke packaging, and custom finishing.",
  keywords: [
    "NOMUN PRESS",
    "Номун Пресс",
    "printing company Mongolia",
    "хэвлэлийн үйлдвэр",
    "offset printing Ulaanbaatar",
    "business cards",
    "book printing",
    "packaging boxes",
    "brochures catalogues",
  ],
  openGraph: {
    title: "NOMUN PRESS — Bringing Your Ideas to Print.",
    description:
      "Professional Printing Solutions. Quality You Can Trust. Premium offset, digital, book publishing, and luxury packaging.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["mn_MN"],
    siteName: "NOMUN PRESS",
    images: [
      {
        url: "/images/fb/cover.jpg",
        width: 960,
        height: 640,
        alt: "NOMUN PRESS — Номун принт хэвлэлийн төв",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOMUN PRESS — Bringing Your Ideas to Print.",
    description: "Professional Printing Solutions. Quality You Can Trust.",
    images: ["/images/fb/cover.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${siteConfig.brandName} (${siteConfig.brandNameMn})`,
    description:
      "Printing Service & Graphic Design — offset printing, digital press, books, catalogues, luxury business cards, and bespoke packaging in Ulaanbaatar, Mongolia.",
    url: siteConfig.siteUrl,
    sameAs: [siteConfig.social.facebookUrl],
    telephone: "+976-8800-8419",
    email: siteConfig.contact.email.value,
    openingHours: "Mo-Su 00:00-23:59",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.officeAddress.en,
      addressLocality: "Ulaanbaatar",
      addressCountry: "MN",
    },
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <OrderCartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingContact />
          </OrderCartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
