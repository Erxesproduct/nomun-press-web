"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  Upload,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ArrowRight,
  Loader2,
  Plus,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useOrderCart } from "@/context/OrderCartContext";
import { services } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";

const STANDARD_SIZES = [
  { id: "business-card-90x50", en: "90 × 50 mm (Business Card)", mn: "90 × 50 мм (Нэрийн хуудас)" },
  { id: "a6", en: "A6 (105 × 148 mm)", mn: "A6 (105 × 148 мм)" },
  { id: "dl", en: "DL (99 × 210 mm)", mn: "DL (99 × 210 мм)" },
  { id: "a5", en: "A5 (148 × 210 mm)", mn: "A5 (148 × 210 мм)" },
  { id: "a4", en: "A4 (210 × 297 mm)", mn: "A4 (210 × 297 мм)" },
  { id: "a3", en: "A3 (297 × 420 mm)", mn: "A3 (297 × 420 мм)" },
  { id: "a2", en: "A2 (420 × 594 mm)", mn: "A2 (420 × 594 мм)" },
  { id: "a1", en: "A1 (594 × 841 mm)", mn: "A1 (594 × 841 мм)" },
  { id: "custom", en: "Custom Size (Enter dimensions)", mn: "Тусгай хэмжээ (Өөрөө бичих)" },
];

const PAPER_TYPES = [
  { id: "silk-matte", en: "Silk / Matte Coated Art Paper (130–350gsm)", mn: "Матт шохойтой цаас (130–350г)" },
  { id: "gloss-art", en: "Gloss Coated Art Paper (130–300gsm)", mn: "Гялгар шохойтой цаас (130–300г)" },
  { id: "uncoated-cotton", en: "Uncoated Cotton / Archival (300–600gsm)", mn: "Хөвөн / Архивын цаас (300–600г)" },
  { id: "offset-book", en: "Uncoated Offset / Book Paper (80–150gsm)", mn: "Офсет / Номын цаас (80–150г)" },
  { id: "pvc-card", en: "PVC Plastic / Satin Lanyard / Fabric", mn: "PVC пластик / Торгон оосор / Даавуу" },
  { id: "kraft", en: "Natural Kraft Paper / Board", mn: "Крафт цаас / Картон" },
  { id: "vinyl-adhesive", en: "Vinyl / Waterproof Adhesive / PVC Banner", mn: "Винил / Усны хамгаалалттай наалт / Хулдаас" },
  { id: "recommend", en: "Please recommend best material", mn: "Тохирох материалыг санал болгоно уу" },
  { id: "custom", en: "Custom Paper / Material (Specify)", mn: "Тусгай цаас / материал (Өөрөө бичих)" },
];

const FINISHING_OPTIONS = [
  { id: "matte-lamination", en: "Matte / Soft-Touch Lamination", mn: "Матт / Зөөлөн бүрэлт" },
  { id: "gloss-lamination", en: "Gloss Lamination", mn: "Гялгар бүрэлт" },
  { id: "hot-foil", en: "Hot Foil Stamping (Gold/Silver)", mn: "Алтан / Мөнгөн даралт" },
  { id: "emboss-deboss", en: "Embossing / Debossing", mn: "Товгор / Хотгор хэвлэл" },
  { id: "spot-uv", en: "Raised Spot UV", mn: "Хэсэгчилсэн гялгар лак (Spot UV)" },
  { id: "die-cutting", en: "Custom Die-Cutting", mn: "Захиалгат хэв зүсэлт" },
  { id: "binding", en: "Book Binding (Hardcover / PUR / Wire-O)", mn: "Хавтаслалт (Хатуу / PUR / Пүрш)" },
  { id: "folding", en: "Creasing & Folding", mn: "Нугалаас ба эвхэлт" },
];

const QUANTITY_PRESETS = ["100", "200", "500", "1,000", "2,500", "5,000+"];

interface SubmittedResult {
  referenceId: string;
  summary: {
    name: string;
    product: string;
    quantity: string;
    size: string;
    paperType: string;
    finishing: string[];
    attachmentName: string | null;
  };
}

function OrdersWorkspaceInner({ defaultTab = "basket" }: { defaultTab?: "basket" | "custom" }) {
  const searchParams = useSearchParams();
  const { locale, t, localize } = useLanguage();
  const { items, totalItems, addItem, removeItem, updateItem, clearCart } = useOrderCart();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [activeTab, setActiveTab] = useState<"basket" | "custom">(defaultTab);

  // Shared customer + delivery state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup-office" | "pickup-factory" | "delivery">("pickup-office");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Custom order fields
  const [product, setProduct] = useState("");
  const [customProduct, setCustomProduct] = useState("");
  const [quantity, setQuantity] = useState("500");
  const [sizeOption, setSizeOption] = useState("a4");
  const [customSize, setCustomSize] = useState("");
  const [paperType, setPaperType] = useState("silk-matte");
  const [customPaper, setCustomPaper] = useState("");
  const [finishing, setFinishing] = useState<string[]>([]);
  const [customFinishing, setCustomFinishing] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedResult | null>(null);

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    const preselected = searchParams.get("product");
    if (tabParam === "custom") {
      setActiveTab("custom");
    } else if (tabParam === "basket") {
      setActiveTab("basket");
    } else if (preselected) {
      setActiveTab("custom");
    }
    if (preselected && services.some((s) => s.id === preselected)) {
      setProduct(preselected);
    }
  }, [searchParams]);

  const toggleFinishing = (id: string) => {
    setFinishing((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFileSelect = (incoming: File | null) => {
    if (!incoming) return;
    if (incoming.size > 25 * 1024 * 1024) {
      setErrorMsg(t.quotePage.form.fileSizeError);
      return;
    }
    setErrorMsg(null);
    setFile(incoming);
  };

  const handleBasketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (items.length === 0) {
      setErrorMsg(
        locale === "en"
          ? "Your order basket is empty. Add a product first."
          : "Таны захиалгын сагс хоосон байна. Эхлээд бүтээгдэхүүн нэмнэ үү."
      );
      return;
    }
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg(t.quotePage.form.requiredError);
      return;
    }

    setSubmitting(true);
    try {
      const productList = items
        .map((it, i) => `${i + 1}. ${localize(it.title)} × ${it.quantity} (${it.size})`)
        .join(" | ");
      const detailedNotes = [
        ...items.map(
          (it, i) =>
            `Item ${i + 1}: ${localize(it.title)} | Qty: ${it.quantity} | Size: ${it.size} | Paper: ${localize(it.paper)}${it.note ? ` | Note: ${it.note}` : ""}`
        ),
        notes.trim() ? `Order Note: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("phone", phone.trim());
      formData.append("email", email.trim());
      formData.append("product", productList);
      formData.append("quantity", `${items.length} item(s)`);
      formData.append("size", "Per item");
      formData.append("paperType", "Per item");
      formData.append("deliveryMethod", deliveryMethod);
      formData.append("deliveryAddress", deliveryAddress.trim());
      formData.append("notes", detailedNotes);
      formData.append("locale", locale);
      if (file) formData.append("file", file);

      const res = await fetch("/api/quote", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Order submission failed");
      }
      setSubmitted({ referenceId: data.referenceId, summary: data.summary });
      clearCart();
      setFile(null);
      setNotes("");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.quotePage.form.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const finalProduct =
      product === "custom-other"
        ? customProduct.trim()
        : services.find((s) => s.id === product)
        ? localize(services.find((s) => s.id === product)!.title)
        : product;

    if (!name.trim() || !phone.trim() || !email.trim() || !finalProduct) {
      setErrorMsg(t.quotePage.form.requiredError);
      return;
    }

    setSubmitting(true);
    try {
      const selectedSizeObj = STANDARD_SIZES.find((s) => s.id === sizeOption);
      const selectedPaperObj = PAPER_TYPES.find((p) => p.id === paperType);

      const finalSize =
        sizeOption === "custom"
          ? customSize.trim() || "Custom"
          : selectedSizeObj
          ? selectedSizeObj[locale]
          : sizeOption;

      const finalPaper =
        paperType === "custom"
          ? customPaper.trim() || "Custom"
          : selectedPaperObj
          ? selectedPaperObj[locale]
          : paperType;

      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("phone", phone.trim());
      formData.append("email", email.trim());
      formData.append("product", finalProduct);
      formData.append("quantity", quantity.trim());
      formData.append("size", finalSize);
      formData.append("paperType", finalPaper);
      formData.append("deliveryMethod", deliveryMethod);
      formData.append("deliveryAddress", deliveryAddress.trim());
      formData.append("notes", notes.trim());
      formData.append("locale", locale);

      finishing.forEach((fId) => {
        const found = FINISHING_OPTIONS.find((opt) => opt.id === fId);
        formData.append("finishing", found ? found[locale] : fId);
      });
      if (customFinishing.trim()) {
        formData.append("finishing", `Custom: ${customFinishing.trim()}`);
      }
      if (file) formData.append("file", file);

      const res = await fetch("/api/quote", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Quote submission failed");
      }
      setSubmitted({ referenceId: data.referenceId, summary: data.summary });
      setFile(null);
      setNotes("");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.quotePage.form.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const renderDeliverySelector = () => (
    <div className="space-y-3">
      <span className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted">
        {locale === "en" ? "Delivery / Pickup" : "Хүргэлт ба Хүлээн авах хэлбэр"}
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          { id: "pickup-office" as const, en: "Pickup · BZD Office", mn: "Оффисоос авах (БЗД)" },
          { id: "pickup-factory" as const, en: "Pickup · Khan-Uul Factory", mn: "Үйлдвэрээс авах (ХУД)" },
          { id: "delivery" as const, en: "Delivery (Ulaanbaatar)", mn: "Хүргэлтээр авах (УБ)" },
        ].map((opt) => {
          const active = deliveryMethod === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDeliveryMethod(opt.id)}
              aria-pressed={active}
              className={`px-3.5 py-2.5 text-xs font-medium border text-left transition-colors cursor-pointer ${
                active
                  ? "bg-ink text-paper border-ink"
                  : "bg-paper text-ink-soft border-rule hover:border-ink"
              }`}
            >
              {opt[locale]}
            </button>
          );
        })}
      </div>
      {deliveryMethod === "delivery" && (
        <input
          type="text"
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
          placeholder={
            locale === "en"
              ? "Enter your Ulaanbaatar delivery address..."
              : "Хүргүүлэх хаягаа бичнэ үү (дүүрэг, хороо, байр)..."
          }
          className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink"
        />
      )}
    </div>
  );

  const renderFileDropzone = () => (
    <div>
      <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
        {t.quotePage.form.fileUpload}
      </label>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          const dropped = e.dataTransfer.files?.[0];
          if (dropped) handleFileSelect(dropped);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`border border-dashed p-5 text-center cursor-pointer transition-colors ${
          dragActive
            ? "border-vermilion bg-vermilion/5"
            : "border-ink/30 bg-paper-warm/40 hover:border-ink"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.ai,.eps,.psd,.png,.jpg,.jpeg,.webp,.svg,.zip,.tif,.tiff"
          onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
          className="hidden"
        />
        <Upload className="w-5 h-5 mx-auto text-vermilion mb-1.5" />
        <p className="text-sm font-medium text-ink">
          {dragActive ? t.quotePage.form.fileDropActive : t.quotePage.form.fileBrowse}
        </p>
        <p className="mt-1 text-xs text-ink-muted">{t.quotePage.form.fileUploadHint}</p>
      </div>

      {file && (
        <div className="mt-3 flex items-center justify-between border border-rule bg-paper-warm px-4 py-2.5 text-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-4 h-4 text-vermilion shrink-0" />
            <span className="truncate font-medium">{file.name}</span>
            <span className="text-xs font-mono text-ink-muted shrink-0">
              ({(file.size / (1024 * 1024)).toFixed(2)} MB)
            </span>
          </div>
          <button
            type="button"
            onClick={() => setFile(null)}
            className="ml-3 text-ink-muted hover:text-vermilion cursor-pointer"
            aria-label={t.quotePage.form.removeFile}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-paper text-ink">
      {/* Header & Mode Switcher Tabs */}
      <section className="border-b border-rule bg-editorial-grid py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
              {locale === "en" ? "NOMUN PRESS Orders" : "НОМУН ПРЕСС Захиалга"}
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] max-w-4xl">
              {activeTab === "basket"
                ? locale === "en"
                  ? "Your Order Basket."
                  : "Таны захиалгын сагс."
                : t.quotePage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed max-w-3xl">
              {activeTab === "basket"
                ? locale === "en"
                  ? "Review the products you added, adjust quantities or delivery options, and submit your order in one step."
                  : "Сонгосон бүтээгдэхүүнүүдээ шалгаж, тоо ширхэг болон хүргэлтийн сонголтоо тохируулан нэг дор захиалаарай."
                : t.quotePage.subtitle}
            </p>

            {/* Two Clear Tabs: Order Basket vs Custom Order */}
            <div className="mt-8 inline-flex flex-wrap border border-ink bg-white p-1 gap-1">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("basket");
                  setSubmitted(null);
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === "basket"
                    ? "bg-ink text-paper"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{locale === "en" ? "Order Basket" : "Захиалгын сагс"}</span>
                {totalItems > 0 && (
                  <span
                    className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full font-mono text-[11px] font-semibold ${
                      activeTab === "basket"
                        ? "bg-vermilion text-paper"
                        : "bg-ink text-paper"
                    }`}
                  >
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("custom");
                  setSubmitted(null);
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === "custom"
                    ? "bg-ink text-paper"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>{locale === "en" ? "Custom Order" : "Тусгай захиалга"}</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="border border-emerald-800/30 bg-emerald-50/50 p-8 sm:p-10 space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-800">
                      {t.quotePage.success.refLabel}: {submitted.referenceId}
                    </p>
                    <h2 className="font-serif text-3xl font-medium text-ink">
                      {locale === "en" ? "Order Request Received!" : "Захиалга амжилттай илгээгдлээ!"}
                    </h2>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {t.quotePage.success.subtitle}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-rule text-sm">
                  <div>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
                      {t.quotePage.form.product}
                    </dt>
                    <dd className="mt-1 font-medium text-ink">{submitted.summary.product}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
                      {t.quotePage.form.quantity}
                    </dt>
                    <dd className="mt-1 font-medium text-ink">{submitted.summary.quantity}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3 text-sm font-medium hover:bg-vermilion transition-colors"
                  >
                    <span>{locale === "en" ? "Browse More Products" : "Бүтээгдэхүүн үзэх"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="border border-ink bg-white text-ink px-6 py-3 text-sm font-medium hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                  >
                    {locale === "en" ? "New Order" : "Шинэ захиалга өгөх"}
                  </button>
                </div>
              </div>
            ) : activeTab === "basket" ? (
              /* ==================== TAB 1: ORDER BASKET + PRODUCT PICKER ==================== */
              <div className="space-y-8">
                {/* Built-in Product Picker (so customers order right inside Header Orders) */}
                <div className="border border-rule bg-white p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-rule">
                    <div>
                      <h2 className="font-serif text-2xl font-medium text-ink">
                        {locale === "en" ? "Select Products to Order" : "Захиалах бүтээгдэхүүн сонгох"}
                      </h2>
                      <p className="text-xs text-ink-muted mt-0.5">
                        {locale === "en"
                          ? "Click + Add on any product to add it to your basket below."
                          : "Хүссэн бүтээгдэхүүн дээрээ + Нэмэх дарж сагсандаа оруулна уу."}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {services.map((svc) => {
                      const inBasket = items.some((it) => it.productId === svc.id);
                      return (
                        <div
                          key={svc.id}
                          className={`flex items-center gap-3 border p-3 transition-colors ${
                            inBasket
                              ? "border-vermilion/60 bg-vermilion/[0.04]"
                              : "border-rule bg-paper-warm/35 hover:border-ink/40"
                          }`}
                        >
                          <div className="relative w-16 h-16 bg-paper-warm shrink-0 overflow-hidden">
                            <Image
                              src={svc.image}
                              alt={localize(svc.title)}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-serif text-base font-medium text-ink truncate">
                              {localize(svc.title)}
                            </p>
                            <p className="text-[11px] font-mono text-ink-muted truncate">
                              {localize(svc.specs.standardSize)}
                            </p>
                            {inBasket && (
                              <span className="inline-block mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-vermilion font-semibold">
                                {locale === "en" ? "✓ In Basket" : "✓ Сагсанд орсон"}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              addItem({
                                productId: svc.id,
                                title: svc.title,
                                image: svc.image,
                                quantity: svc.specs.minQty.replace(/\D/g, "") || "100",
                                size: localize(svc.specs.standardSize),
                                paper: svc.specs.paper,
                                finish: svc.specs.finish,
                                note: "",
                              })
                            }
                            className="inline-flex items-center gap-1 bg-ink text-paper hover:bg-vermilion px-3.5 py-2 text-xs font-medium shrink-0 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{locale === "en" ? "Add" : "Нэмэх"}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {items.length === 0 ? (
                  <div className="border border-dashed border-ink/25 bg-white p-8 text-center space-y-3">
                    <p className="text-sm text-ink-muted">
                      {locale === "en"
                        ? "Your basket is empty. Add products above or switch to Custom Order for bespoke specifications."
                        : "Сагс хоосон байна. Дээрх бүтээгдэхүүнээс нэмэх эсвэл Тусгай захиалга цэс рүү орно уу."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab("custom")}
                      className="inline-flex items-center gap-2 border border-ink bg-white text-ink px-5 py-2.5 text-xs font-medium hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>{locale === "en" ? "Switch to Custom Order" : "Тусгай захиалга руу орох"}</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBasketSubmit} className="space-y-8">
                    {errorMsg && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 border border-vermilion/40 bg-vermilion/5 p-4 text-sm text-vermilion-dark"
                      >
                        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* Visually Distinct Selected Basket Panel */}
                    <div className="border-2 border-ink bg-[#FFF7EE] shadow-[0_16px_40px_rgba(17,18,21,0.1)] overflow-hidden">
                      <div className="bg-ink text-paper px-6 py-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <ShoppingBag className="w-5 h-5 text-brass" />
                          <h2 className="font-serif text-2xl font-medium">
                            {locale === "en" ? "Selected Products" : "Сонгосон бүтээгдэхүүн"}
                          </h2>
                          <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-vermilion text-paper font-mono text-xs font-bold">
                            {items.length}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={clearCart}
                          className="text-xs font-mono uppercase tracking-[0.12em] text-paper/75 hover:text-vermilion transition-colors cursor-pointer"
                        >
                          {locale === "en" ? "Clear Basket" : "Сагс хоослох"}
                        </button>
                      </div>

                      <div className="p-5 sm:p-6 space-y-4">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="border border-vermilion/25 bg-white p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start shadow-sm"
                        >
                          <div className="relative w-full sm:w-28 aspect-[4/3] sm:aspect-square bg-paper-warm shrink-0 overflow-hidden">
                            <Image
                              src={item.image}
                              alt={localize(item.title)}
                              fill
                              sizes="120px"
                              className="object-cover"
                            />
                          </div>

                          <div className="flex-1 w-full space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="font-serif text-xl font-medium text-ink">
                                  {localize(item.title)}
                                </h3>
                                <p className="text-xs text-ink-muted mt-0.5">
                                  {localize(item.paper)} · {localize(item.finish)}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label="Remove item"
                                className="text-ink-muted hover:text-vermilion p-1.5 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-ink-muted mb-1">
                                  {locale === "en" ? "Quantity" : "Тоо ширхэг"}
                                </label>
                                <input
                                  type="text"
                                  value={item.quantity}
                                  onChange={(e) =>
                                    updateItem(item.id, { quantity: e.target.value })
                                  }
                                  className="w-full border border-rule bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-ink-muted mb-1">
                                  {locale === "en" ? "Size" : "Хэмжээ"}
                                </label>
                                <input
                                  type="text"
                                  value={item.size}
                                  onChange={(e) => updateItem(item.id, { size: e.target.value })}
                                  className="w-full border border-rule bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-ink-muted mb-1">
                                  {locale === "en" ? "Item Note" : "Тайлбар"}
                                </label>
                                <input
                                  type="text"
                                  value={item.note}
                                  onChange={(e) => updateItem(item.id, { note: e.target.value })}
                                  placeholder={locale === "en" ? "Optional..." : "Заавал биш..."}
                                  className="w-full border border-rule bg-paper px-3 py-1.5 text-sm text-ink focus:border-ink"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      </div>
                    </div>

                    {/* Customer Contact + Delivery */}
                    <fieldset className="space-y-5 border border-rule bg-white p-6">
                      <legend className="font-serif text-2xl font-medium px-2">
                        {t.quotePage.form.contactSection}
                      </legend>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                            {t.quotePage.form.name} *
                          </label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={t.quotePage.form.namePlaceholder}
                            className="w-full border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                            {t.quotePage.form.phone} *
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="8800-XXXX"
                            className="w-full border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                            {t.quotePage.form.email} *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.mn"
                            className="w-full border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink"
                          />
                        </div>
                      </div>

                      {renderDeliverySelector()}
                      {renderFileDropzone()}

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                          {t.quotePage.form.notes}
                        </label>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={t.quotePage.form.notesPlaceholder}
                          className="w-full border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-ink text-paper px-9 py-4 text-sm font-medium tracking-[0.04em] hover:bg-vermilion disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>{t.quotePage.form.submitting}</span>
                          </>
                        ) : (
                          <>
                            <span>{locale === "en" ? "Submit Order" : "Захиалга илгээх"}</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </fieldset>
                  </form>
                )}
              </div>
            ) : (
              /* ==================== TAB 2: CUSTOM ORDER ==================== */
              <form onSubmit={handleCustomSubmit} className="space-y-10 bg-white border border-rule p-6 sm:p-8">
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-vermilion/40 bg-vermilion/5 p-4 text-sm text-vermilion-dark"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Section 1: Contact Details */}
                <fieldset className="space-y-5">
                  <legend className="font-serif text-2xl font-medium pb-3 border-b border-rule w-full">
                    {t.quotePage.form.contactSection}
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.name} *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.quotePage.form.namePlaceholder}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.phone} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="8800-XXXX"
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                      {t.quotePage.form.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.mn"
                      className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                    />
                  </div>
                </fieldset>

                {/* Section 2: Custom Print Specifications */}
                <fieldset className="space-y-6">
                  <legend className="font-serif text-2xl font-medium pb-3 border-b border-rule w-full">
                    {t.quotePage.form.projectSection}
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.product} *
                      </label>
                      <select
                        required
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                      >
                        <option value="">{t.quotePage.form.productPlaceholder}</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {localize(s.title)}
                          </option>
                        ))}
                        <option value="custom-other">
                          {locale === "en"
                            ? "Custom / Other Print Product (Specify)"
                            : "Тусгай / Бусад бүтээгдэхүүн (Өөрөө бичих)"}
                        </option>
                      </select>
                      {product === "custom-other" && (
                        <input
                          type="text"
                          required
                          value={customProduct}
                          onChange={(e) => setCustomProduct(e.target.value)}
                          placeholder={
                            locale === "en"
                              ? "Describe your custom print product..."
                              : "Тусгай бүтээгдэхүүний нэрээ бичнэ үү..."
                          }
                          className="mt-2.5 w-full border border-rule bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink"
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.quantity} *
                      </label>
                      <input
                        type="text"
                        required
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="500"
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                      />
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {QUANTITY_PRESETS.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setQuantity(preset)}
                            className={`px-2.5 py-1 text-[11px] font-mono border transition-colors cursor-pointer ${
                              quantity === preset
                                ? "bg-ink text-paper border-ink"
                                : "bg-paper-warm text-ink-muted border-rule hover:border-ink"
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.size}
                      </label>
                      <select
                        value={sizeOption}
                        onChange={(e) => setSizeOption(e.target.value)}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                      >
                        {STANDARD_SIZES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s[locale]}
                          </option>
                        ))}
                      </select>
                      {sizeOption === "custom" && (
                        <input
                          type="text"
                          value={customSize}
                          onChange={(e) => setCustomSize(e.target.value)}
                          placeholder={t.quotePage.form.customSizePlaceholder}
                          className="mt-2.5 w-full border border-rule bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink"
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.paperType}
                      </label>
                      <select
                        value={paperType}
                        onChange={(e) => setPaperType(e.target.value)}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                      >
                        {PAPER_TYPES.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p[locale]}
                          </option>
                        ))}
                      </select>
                      {paperType === "custom" && (
                        <input
                          type="text"
                          value={customPaper}
                          onChange={(e) => setCustomPaper(e.target.value)}
                          placeholder={
                            locale === "en"
                              ? "Specify custom paper weight or material..."
                              : "Тусгай цаасны жин, материалаа бичнэ үү..."
                          }
                          className="mt-2.5 w-full border border-rule bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink"
                        />
                      )}
                    </div>
                  </div>

                  {/* Finishing Chips + Custom Finishing Input */}
                  <div>
                    <div className="flex items-baseline justify-between mb-2.5">
                      <span className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted">
                        {t.quotePage.form.finishing}
                      </span>
                      <span className="text-xs text-ink-muted">
                        {t.quotePage.form.finishingHint}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {FINISHING_OPTIONS.map((opt) => {
                        const active = finishing.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => toggleFinishing(opt.id)}
                            aria-pressed={active}
                            className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                              active
                                ? "bg-ink text-paper border-ink"
                                : "bg-paper text-ink-soft border-rule hover:border-ink"
                            }`}
                          >
                            {opt[locale]}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text"
                      value={customFinishing}
                      onChange={(e) => setCustomFinishing(e.target.value)}
                      placeholder={
                        locale === "en"
                          ? "Add custom finishing (e.g. numbered tickets, rounded corners, custom lanyard clip)..."
                          : "Тусгай өнгөлгөө нэмэх (жнь: дугаарлалт, булан дугуйлах, тусгай түгжээ)..."
                      }
                      className="mt-3 w-full border border-rule bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink"
                    />
                  </div>
                </fieldset>

                {/* Section 3: Artwork, Delivery & Notes */}
                <fieldset className="space-y-6">
                  <legend className="font-serif text-2xl font-medium pb-3 border-b border-rule w-full">
                    {t.quotePage.form.filesSection}
                  </legend>

                  {renderFileDropzone()}
                  {renderDeliverySelector()}

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                      {t.quotePage.form.notes}
                    </label>
                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.quotePage.form.notesPlaceholder}
                      className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink"
                    />
                  </div>
                </fieldset>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-ink text-paper px-9 py-4 text-sm font-medium tracking-[0.04em] hover:bg-vermilion disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t.quotePage.form.submitting}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.quotePage.form.submit}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-rule bg-white p-6 sm:p-7 space-y-4 shadow-[0_6px_20px_rgba(17,18,21,0.04)]">
              <h2 className="font-serif text-2xl font-medium">{t.quotePage.sidebar.title}</h2>
              <ul className="space-y-3 text-sm text-ink-muted leading-relaxed">
                {t.quotePage.sidebar.tips.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-vermilion mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-rule bg-dark-studio text-paper p-6 sm:p-7 space-y-4">
              <h3 className="font-serif text-2xl font-medium">
                {t.quotePage.sidebar.directTitle}
              </h3>
              <p className="text-sm text-paper/75 leading-relaxed">
                {t.quotePage.sidebar.directDesc}
              </p>
              <a
                href={siteConfig.social.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-paper text-ink px-5 py-3 text-sm font-medium hover:bg-vermilion hover:text-paper transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contactPage.messengerBtn}</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export function OrdersWorkspace({ defaultTab = "basket" }: { defaultTab?: "basket" | "custom" }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center bg-paper text-ink-muted font-mono text-xs uppercase tracking-[0.2em]">
          Loading...
        </div>
      }
    >
      <OrdersWorkspaceInner defaultTab={defaultTab} />
    </Suspense>
  );
}
