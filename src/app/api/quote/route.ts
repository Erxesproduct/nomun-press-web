import { NextRequest, NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

export const runtime = "nodejs";

const MAX_FILE_BYTES = 25 * 1024 * 1024; // 25 MB
const ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".ai",
  ".eps",
  ".psd",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".svg",
  ".zip",
  ".tif",
  ".tiff",
]);

interface QuoteRecord {
  referenceId: string;
  submittedAt: string;
  name: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  size: string;
  paperType: string;
  finishing: string[];
  deliveryMethod: string;
  deliveryAddress: string;
  notes: string;
  locale: string;
  attachment: {
    originalName: string;
    storedName: string;
    sizeBytes: number;
    mimeType: string;
  } | null;
}

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `NP-${year}-${suffix}`;
}

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120);
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const product = String(formData.get("product") || "").trim();
    const quantity = String(formData.get("quantity") || "").trim();
    const size = String(formData.get("size") || "").trim();
    const paperType = String(formData.get("paperType") || "").trim();
    const deliveryMethod = String(formData.get("deliveryMethod") || "pickup-office").trim();
    const deliveryAddress = String(formData.get("deliveryAddress") || "").trim();
    const notes = String(formData.get("notes") || "").trim();
    const locale = String(formData.get("locale") || "en").trim();

    const finishingRaw = formData.getAll("finishing");
    const finishing = finishingRaw
      .map((item) => String(item).trim())
      .filter(Boolean);

    if (!name || !phone || !email || !product) {
      return NextResponse.json(
        {
          ok: false,
          error: "Missing required fields (name, phone, email, product).",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = generateReferenceId();
    const submittedAt = new Date().toISOString();
    let attachment: QuoteRecord["attachment"] = null;

    const fileEntry = formData.get("file");
    if (fileEntry && fileEntry instanceof File && fileEntry.size > 0) {
      if (fileEntry.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { ok: false, error: "Uploaded file exceeds 25 MB limit." },
          { status: 413 }
        );
      }

      const ext = path.extname(fileEntry.name).toLowerCase();
      if (ext && !ALLOWED_EXTENSIONS.has(ext)) {
        return NextResponse.json(
          {
            ok: false,
            error: `Unsupported file type (${ext}). Allowed: PDF, AI, EPS, PSD, PNG, JPG, SVG, TIFF, ZIP.`,
          },
          { status: 400 }
        );
      }

      const baseDir = process.env.VERCEL
        ? path.join(os.tmpdir(), "nomun-press")
        : process.cwd();
      const uploadsDir = path.join(baseDir, "uploads");
      await mkdir(uploadsDir, { recursive: true });

      const storedName = `${referenceId}-${sanitizeFileName(fileEntry.name)}`;
      const buffer = Buffer.from(await fileEntry.arrayBuffer());
      await writeFile(path.join(uploadsDir, storedName), buffer);

      attachment = {
        originalName: fileEntry.name,
        storedName,
        sizeBytes: fileEntry.size,
        mimeType: fileEntry.type || "application/octet-stream",
      };
    }

    const record: QuoteRecord = {
      referenceId,
      submittedAt,
      name,
      phone,
      email,
      product,
      quantity,
      size,
      paperType,
      finishing,
      deliveryMethod,
      deliveryAddress,
      notes,
      locale,
      attachment,
    };

    // Persist locally to data/quotes.json (or /tmp on Vercel serverless)
    const storageRoot = process.env.VERCEL
      ? path.join(os.tmpdir(), "nomun-press")
      : process.cwd();
    const dataDir = path.join(storageRoot, "data");
    const dbPath = path.join(dataDir, "quotes.json");
    await mkdir(dataDir, { recursive: true });

    let existing: QuoteRecord[] = [];
    try {
      const raw = await readFile(dbPath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.unshift(record);
    await writeFile(dbPath, JSON.stringify(existing, null, 2), "utf8");

    // Optional production webhook hook (Slack / CRM / Email bridge)
    const webhookUrl = process.env.QUOTE_WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      }).catch(() => {
        // Non-blocking webhook error
      });
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        submittedAt,
        summary: {
          name,
          product,
          quantity: quantity || "—",
          size: size || "—",
          paperType: paperType || "—",
          finishing,
          attachmentName: attachment?.originalName || null,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[NOMUN PRESS] Quote API Error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to process quote request." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "NOMUN PRESS Quote Inquiry API",
  });
}
