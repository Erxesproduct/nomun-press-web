"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play, X, Check, Phone, Truck, MapPin, MessageCircle, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { services, PrintService } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";
import { ProductDetailModal } from "@/components/ProductDetailModal";

type ProductFilter = "all" | "cards-ids" | "marketing" | "publishing" | "events-custom";

const productGroups: { id: ProductFilter; label: { en: string; mn: string }; ids?: string[] }[] = [
  { id: "all", label: { en: "All Products", mn: "Бүх бүтээгдэхүүн" } },
  {
    id: "cards-ids",
    label: { en: "Business Cards & IDs", mn: "Нэрийн хуудас & Үнэмлэх" },
    ids: ["business-cards", "id-cards-lanyards", "plastic-id-cards"],
  },
  {
    id: "marketing",
    label: { en: "Banners & Brochures", mn: "Стенд & Брошур" },
    ids: ["posters-banners", "flyers-brochures", "corporate-stationery"],
  },
  {
    id: "publishing",
    label: { en: "Books & Packaging", mn: "Ном & Савлагаа" },
    ids: ["books-magazines", "packaging-calendars"],
  },
  {
    id: "events-custom",
    label: { en: "Wristbands & Custom", mn: "Такс & Захиалгат" },
    ids: ["event-wristbands", "custom-printing"],
  },
];

export default function ProductsPage() {
  const { locale, t, localize } = useLanguage();
  const [filter, setFilter] = useState<ProductFilter>("all");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<PrintService | null>(null);

  const activeGroup = productGroups.find((g) => g.id === filter);
  const filteredProducts =
    filter === "all" || !activeGroup?.ids
      ? services
      : services.filter((s) => activeGroup.ids?.includes(s.id));

  return (
    <div className="bg-paper text-ink">
      {/* Header */}
      <section className="border-b border-rule bg-editorial-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
              {locale === "en" ? "NOMUN PRESS Catalog" : "НОМУН ПРЕСС Бүтээгдэхүүн"}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] max-w-4xl">
              {locale === "en"
                ? "Printed products crafted for real impact."
                : "Чанартай хэвлэлийн бүх төрлийн бүтээгдэхүүн."}
            </h1>
            <p className="mt-5 text-lg text-ink-muted leading-relaxed max-w-3xl">
              {locale === "en"
                ? "Browse our confirmed printing products with real studio photos and production videos. Click any product to watch it being printed or request an instant quote."
                : "Номун принт хэвлэлийн төвийн бодит зураг, бичлэгтэй бүтээгдэхүүний каталогоос сонголтоо хийж шууд захиалга өгөөрэй."}
            </p>

            {/* Category Filter Pills */}
            <div className="mt-9 flex flex-wrap gap-2.5">
              {productGroups.map((group) => {
                const active = filter === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => {
                      setFilter(group.id);
                      setPlayingId(null);
                    }}
                    className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                      active
                        ? "bg-ink text-paper border-ink"
                        : "bg-paper text-ink-muted border-rule hover:border-ink hover:text-ink"
                    }`}
                  >
                    {group.label[locale]}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product, idx) => {
              const isPlaying = playingId === product.id && Boolean(product.video);
              return (
                <Reveal key={product.id} delay={(idx % 3) * 0.05}>
                  <article className="group h-full flex flex-col border border-rule bg-paper hover:border-ink/40 transition-all duration-300">
                    {/* Media */}
                    <div
                      onClick={() => {
                        if (!isPlaying) setSelectedProduct(product);
                      }}
                      className={`relative aspect-square overflow-hidden bg-[#F6F3EC] ${
                        !isPlaying ? "cursor-pointer" : ""
                      }`}
                    >
                      {isPlaying && product.video ? (
                        <div className="relative w-full h-full bg-black">
                          <video
                            src={product.video}
                            poster={product.image}
                            controls
                            autoPlay
                            playsInline
                            className="absolute inset-0 w-full h-full object-contain bg-black"
                          />
                          <button
                            type="button"
                            onClick={() => setPlayingId(null)}
                            aria-label="Close video"
                            className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-8 h-8 bg-ink/85 text-paper hover:bg-vermilion transition-colors cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <Image
                            src={product.image}
                            alt={localize(product.title)}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          <span className="absolute top-3 left-3 bg-paper/92 px-2.5 py-1 font-mono text-[11px] font-medium text-ink">
                            {product.code}
                          </span>
                          <span className="absolute top-3 right-3 bg-ink/82 text-paper px-2.5 py-1 font-mono text-[10px] tracking-[0.06em]">
                            {locale === "en" ? `Min ${product.specs.minQty}` : `Доод хэмжээ ${product.specs.minQty}`}
                          </span>
                          {product.video && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPlayingId(product.id);
                              }}
                              className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-ink/88 hover:bg-vermilion text-paper px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.1em] transition-colors cursor-pointer shadow"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              <span>{locale === "en" ? "Watch Video" : "Бичлэг үзэх"}</span>
                            </button>
                          )}
                        </>
                      )}
                    </div>

                    {/* Details (clickable to open Product Detail Popup) */}
                    <div
                      onClick={() => setSelectedProduct(product)}
                      className="p-6 flex-1 flex flex-col justify-between gap-5 cursor-pointer"
                    >
                      <div className="space-y-3">
                        <h2 className="font-serif text-2xl font-medium text-ink group-hover:text-vermilion transition-colors">
                          {localize(product.title)}
                        </h2>
                        <p className="text-sm text-ink-muted leading-relaxed">
                          {localize(product.shortDesc)}
                        </p>
                        <ul className="pt-1 space-y-1.5">
                          {product.highlights[locale].slice(0, 2).map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs text-ink-soft"
                            >
                              <Check className="w-3.5 h-3.5 text-vermilion shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-rule space-y-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
                          <span>{localize(product.specs.paper)}</span>
                        </div>
                        <div className="flex items-center justify-between gap-2.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProduct(product);
                            }}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-ink text-paper px-4 py-2.5 text-xs font-medium tracking-[0.04em] hover:bg-vermilion transition-colors cursor-pointer"
                          >
                            <span>{locale === "en" ? "View Details & Size" : "Дэлгэрэнгүй · Хэмжээ"}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                          <a
                            href={siteConfig.contact.phone.href}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center justify-center w-10 h-10 border border-rule text-ink hover:border-ink hover:text-vermilion transition-colors"
                            aria-label="Call NOMUN PRESS"
                            title={siteConfig.contact.phone.value}
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Order & Delivery Guide */}
      <section className="py-16 sm:py-24 border-t border-rule bg-warm-tint">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
                {locale === "en" ? "How to Order & Delivery" : "Захиалга өгөх заавар ба Хүргэлт"}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1]">
                {locale === "en"
                  ? "4 simple steps from idea to delivery."
                  : "Хэвлэлийн захиалга өгөх 4 энгийн алхам."}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                enTitle: "Share Order Details",
                mnTitle: "Мэдээлэл солилцох",
                enDesc:
                  "Choose your product, quantity, and size via our online order form, Messenger, or by calling 8800-8419 / 9455-5001.",
                mnDesc:
                  "Хэвлэлийн захиалгын дэлгэрэнгүй мэдээлэл (төрөл, тоо ширхэг, хэмжээ)-ээ веб, Messenger эсвэл 8800-8419, 9455-5001 утсаар өгнө.",
              },
              {
                num: "02",
                enTitle: "Send Artwork for Check",
                mnTitle: "Эх бэлтгэл шалгуулах",
                enDesc:
                  "Upload your file directly on our quote page or email nomunpress@gmail.com for pre-press inspection.",
                mnDesc:
                  "Эх бэлтгэл болон мэдээллээ вебээр хавсаргах эсвэл nomunpress@gmail.com и-мэйлээр явуулж шалгуулна.",
              },
              {
                num: "03",
                enTitle: "Approve Your Design",
                mnTitle: "Загвараа баталгаажуулах",
                enDesc:
                  "Need design help? Our graphic designers prepare the layout and send a proof for your final approval.",
                mnDesc:
                  "Эхээ бэлтгүүлж, хэвлэлийн өмнөх загвараа шалган эцсийн байдлаар баталгаажуулна.",
              },
              {
                num: "04",
                enTitle: "Confirm & Receive",
                mnTitle: "Төлбөр төлж баталгаажуулах",
                enDesc:
                  "Complete payment to start printing, then pick up at our office/factory or request delivery in Ulaanbaatar.",
                mnDesc:
                  "Төлбөр төлж захиалгаа баталгаажуулснаар хэвлэл эхэлж, оффисоос авах эсвэл хүргэлтээр хүлээн авна.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-white border border-rule p-6 space-y-3 shadow-[0_6px_20px_rgba(17,18,21,0.04)]"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 bg-ink text-paper font-mono text-xs font-medium">
                  {step.num}
                </span>
                <h3 className="font-serif text-xl font-medium text-ink">
                  {locale === "en" ? step.enTitle : step.mnTitle}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {locale === "en" ? step.enDesc : step.mnDesc}
                </p>
              </div>
            ))}
          </div>

          {/* Delivery & Pickup Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-rule p-6 sm:p-8 flex items-start gap-4">
              <div className="inline-flex items-center justify-center w-11 h-11 bg-paper-warm border border-rule text-vermilion shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-medium text-ink">
                  {locale === "en" ? "Delivery in Ulaanbaatar" : "Улаанбаатар хот доторх хүргэлт"}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {locale === "en"
                    ? "Select 'Delivery' in our online order form and enter your address. Delivery timing and fee are confirmed with your order by our team."
                    : "Онлайн захиалгын маягт дээр 'Хүргэлтээр авах' сонголтыг хийж хаягаа оруулна уу. Хүргэлтийн хугацаа болон нөхцөлийг захиалга баталгаажуулах үед тохирно."}
                </p>
              </div>
            </div>

            <div className="bg-white border border-rule p-6 sm:p-8 flex items-start gap-4">
              <div className="inline-flex items-center justify-center w-11 h-11 bg-paper-warm border border-rule text-vermilion shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-medium text-ink">
                  {locale === "en" ? "Office & Factory Pickup" : "Оффис болон Үйлдвэрээс авах"}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  <strong className="text-ink">
                    {locale === "en" ? "Office: " : "Оффис: "}
                  </strong>
                  {localize(siteConfig.contact.officeAddress)}
                  <br />
                  <strong className="text-ink">
                    {locale === "en" ? "Factory: " : "Үйлдвэр: "}
                  </strong>
                  {localize(siteConfig.contact.factoryAddress)}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/orders"
              className="inline-flex items-center gap-2 bg-ink text-paper px-7 py-3.5 text-sm font-medium hover:bg-vermilion transition-colors"
            >
              <span>{locale === "en" ? "Go to Orders" : "Захиалгын хэсэг рүү орох"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.social.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-ink bg-white text-ink px-7 py-3.5 text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{locale === "en" ? "Order via Messenger" : "Messenger-ээр захиалах"}</span>
            </a>
          </div>
        </div>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
