"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Upload,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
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
  { id: "custom", en: "Custom Size", mn: "Тусгай хэмжээ" },
];

const PAPER_TYPES = [
  { id: "uncoated-cotton", en: "Uncoated Cotton / Archival (300–600gsm)", mn: "Хөвөн / Архивын цаас (300–600г)" },
  { id: "silk-matte", en: "Silk / Matte Coated Art Paper (130–350gsm)", mn: "Матт шохойтой цаас (130–350г)" },
  { id: "gloss-art", en: "Gloss Coated Art Paper (130–300gsm)", mn: "Гялгар шохойтой цаас (130–300г)" },
  { id: "offset-book", en: "Uncoated Offset / Book Paper (80–150gsm)", mn: "Офсет / Номын цаас (80–150г)" },
  { id: "kraft", en: "Natural Kraft Paper / Board", mn: "Крафт цаас / Картон" },
  { id: "textured-fine", en: "Textured / Specialty Designer Paper", mn: "Барзгар / Дизайнер тусгай цаас" },
  { id: "rigid-board", en: "Rigid Packaging Board / Greyboard", mn: "Хатуу хайрцагны картон" },
  { id: "vinyl-adhesive", en: "Vinyl / Waterproof Adhesive Label", mn: "Винил / Усны хамгаалалттай наалт" },
  { id: "recommend", en: "Please recommend best paper", mn: "Тохирох цаасыг санал болгоно уу" },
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

const QUANTITY_PRESETS = ["100", "250", "500", "1,000", "2,500", "5,000+"];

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

function QuoteFormInner() {
  const searchParams = useSearchParams();
  const { locale, t, localize } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("500");
  const [sizeOption, setSizeOption] = useState("a4");
  const [customSize, setCustomSize] = useState("");
  const [paperType, setPaperType] = useState("silk-matte");
  const [finishing, setFinishing] = useState<string[]>([]);
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup-office" | "pickup-factory" | "delivery">("pickup-office");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedResult | null>(null);

  useEffect(() => {
    const preselected = searchParams.get("product");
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !phone.trim() || !email.trim() || !product) {
      setErrorMsg(t.quotePage.form.requiredError);
      return;
    }

    setSubmitting(true);
    try {
      const selectedService = services.find((s) => s.id === product);
      const selectedSizeObj = STANDARD_SIZES.find((s) => s.id === sizeOption);
      const selectedPaperObj = PAPER_TYPES.find((p) => p.id === paperType);

      const finalSize =
        sizeOption === "custom"
          ? customSize.trim() || "Custom"
          : selectedSizeObj
          ? selectedSizeObj[locale]
          : sizeOption;

      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("phone", phone.trim());
      formData.append("email", email.trim());
      formData.append(
        "product",
        selectedService ? localize(selectedService.title) : product
      );
      formData.append("quantity", quantity.trim());
      formData.append("size", finalSize);
      formData.append(
        "paperType",
        selectedPaperObj ? selectedPaperObj[locale] : paperType
      );
      formData.append("deliveryMethod", deliveryMethod);
      formData.append("deliveryAddress", deliveryAddress.trim());
      formData.append("notes", notes.trim());
      formData.append("locale", locale);

      finishing.forEach((fId) => {
        const found = FINISHING_OPTIONS.find((opt) => opt.id === fId);
        formData.append("finishing", found ? found[locale] : fId);
      });

      if (file) {
        formData.append("file", file);
      }

      const response = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || t.quotePage.form.submitError);
      }

      setSubmitted({
        referenceId: data.referenceId,
        summary: data.summary,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : t.quotePage.form.submitError
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setName("");
    setPhone("");
    setEmail("");
    setQuantity("500");
    setCustomSize("");
    setFinishing([]);
    setNotes("");
    setFile(null);
    setErrorMsg(null);
  };

  return (
    <div className="bg-paper text-ink">
      {/* Header */}
      <section className="border-b border-rule bg-editorial-grid py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion">
              {t.quotePage.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium leading-[1.08] max-w-3xl">
              {t.quotePage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
              {t.quotePage.subtitle}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Form or Success Card */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="border border-ink bg-paper-warm/50 p-7 sm:p-10 space-y-6">
                <div className="inline-flex items-center gap-2 bg-ink text-paper px-3 py-1 font-mono text-xs uppercase tracking-[0.16em]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brass" />
                  <span>{t.quotePage.success.badge}</span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                    {t.quotePage.success.title}
                  </h2>
                  <p className="text-base text-ink-muted">
                    {t.quotePage.success.subtitle}
                  </p>
                </div>

                <div className="bg-paper border border-rule p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                    {t.quotePage.success.refLabel}
                  </span>
                  <span className="font-mono text-xl font-semibold text-vermilion tracking-wider">
                    {submitted.referenceId}
                  </span>
                </div>

                <div className="border-t border-rule pt-5 space-y-3 text-sm">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                    {t.quotePage.success.summaryTitle}
                  </p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <dt className="text-xs text-ink-muted">{t.quotePage.form.name}</dt>
                      <dd className="font-medium">{submitted.summary.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">{t.quotePage.form.product}</dt>
                      <dd className="font-medium">{submitted.summary.product}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">{t.quotePage.form.quantity}</dt>
                      <dd className="font-medium">{submitted.summary.quantity}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">{t.quotePage.form.size}</dt>
                      <dd className="font-medium">{submitted.summary.size}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">{t.quotePage.form.paperType}</dt>
                      <dd className="font-medium">{submitted.summary.paperType}</dd>
                    </div>
                    {submitted.summary.attachmentName && (
                      <div>
                        <dt className="text-xs text-ink-muted">{t.quotePage.form.fileUpload}</dt>
                        <dd className="font-medium">{submitted.summary.attachmentName}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 text-sm font-medium hover:bg-vermilion transition-colors cursor-pointer"
                  >
                    <span>{t.quotePage.success.newRequest}</span>
                  </button>
                  <a
                    href={siteConfig.social.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-ink bg-paper text-ink px-6 py-3.5 text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.quotePage.success.messengerCta}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-vermilion bg-vermilion/8 px-4 py-3.5 text-sm text-vermilion-dark"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Section 1: Contact Details */}
                <fieldset className="space-y-5">
                  <legend className="font-serif text-2xl font-medium pb-3 border-b border-rule w-full">
                    {t.quotePage.form.contactSection}
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="quote-name" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.name} *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.quotePage.form.namePlaceholder}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-phone" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.phone} *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.quotePage.form.phonePlaceholder}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-email" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.email} *
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.quotePage.form.emailPlaceholder}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Section 2: Print Specifications */}
                <fieldset className="space-y-6">
                  <legend className="font-serif text-2xl font-medium pb-3 border-b border-rule w-full">
                    {t.quotePage.form.projectSection}
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="quote-product" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.product} *
                      </label>
                      <select
                        id="quote-product"
                        required
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink focus:border-ink"
                      >
                        <option value="">{t.quotePage.form.productPlaceholder}</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.code} — {localize(s.title)}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Quantity */}
                    <div>
                      <label htmlFor="quote-quantity" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.quantity}
                      </label>
                      <input
                        id="quote-quantity"
                        type="text"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder={t.quotePage.form.quantityPlaceholder}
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
                                : "bg-paper-warm/70 text-ink-muted border-rule hover:border-ink"
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Size */}
                    <div>
                      <label htmlFor="quote-size" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.size}
                      </label>
                      <select
                        id="quote-size"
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
                          className="mt-2 w-full border border-rule bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink"
                        />
                      )}
                    </div>

                    {/* Paper Type */}
                    <div className="sm:col-span-2">
                      <label htmlFor="quote-paper" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                        {t.quotePage.form.paperType}
                      </label>
                      <select
                        id="quote-paper"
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
                    </div>
                  </div>

                  {/* Finishing Chips */}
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
                  </div>
                </fieldset>

                {/* Section 3: Artwork & Notes */}
                <fieldset className="space-y-6">
                  <legend className="font-serif text-2xl font-medium pb-3 border-b border-rule w-full">
                    {t.quotePage.form.filesSection}
                  </legend>

                  {/* File Upload Dropzone */}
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
                      className={`border border-dashed p-6 text-center cursor-pointer transition-colors ${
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
                      <Upload className="w-6 h-6 mx-auto text-vermilion mb-2" />
                      <p className="text-sm font-medium text-ink">
                        {dragActive
                          ? t.quotePage.form.fileDropActive
                          : t.quotePage.form.fileBrowse}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        {t.quotePage.form.fileUploadHint}
                      </p>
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

                  {/* Delivery / Pickup Option */}
                  <div className="space-y-3">
                    <span className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted">
                      {locale === "en" ? "Delivery / Pickup" : "Хүргэлт ба Хүлээн авах хэлбэр"}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        {
                          id: "pickup-office" as const,
                          en: "Pickup · BZD Office",
                          mn: "Оффисоос авах (БЗД)",
                        },
                        {
                          id: "pickup-factory" as const,
                          en: "Pickup · Khan-Uul Factory",
                          mn: "Үйлдвэрээс авах (ХУД)",
                        },
                        {
                          id: "delivery" as const,
                          en: "Delivery (Ulaanbaatar)",
                          mn: "Хүргэлтээр авах (УБ)",
                        },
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

                  {/* Additional Requirements */}
                  <div>
                    <label htmlFor="quote-notes" className="block text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-2">
                      {t.quotePage.form.notes}
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.quotePage.form.notesPlaceholder}
                      className="w-full border border-rule bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink"
                    />
                  </div>
                </fieldset>

                <div className="pt-2">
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
                </div>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-rule bg-paper-warm/50 p-6 sm:p-7 space-y-4">
              <h2 className="font-serif text-2xl font-medium">
                {t.quotePage.sidebar.title}
              </h2>
              <ul className="space-y-3 text-sm text-ink-muted leading-relaxed">
                {t.quotePage.sidebar.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-vermilion mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-ink text-paper p-6 sm:p-7 space-y-4">
              <h3 className="font-serif text-2xl font-medium">
                {t.quotePage.sidebar.directTitle}
              </h3>
              <p className="text-sm text-paper/70 leading-relaxed">
                {t.quotePage.sidebar.directDesc}
              </p>
              <a
                href={siteConfig.social.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-paper text-ink px-5 py-3 text-sm font-medium hover:bg-vermilion hover:text-paper transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.quotePage.sidebar.messengerBtn}</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default function QuotePage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-paper" />}>
      <QuoteFormInner />
    </Suspense>
  );
}
