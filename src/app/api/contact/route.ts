import { NextRequest, NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export const runtime = "nodejs";

interface ContactMessage {
  id: string;
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const record: ContactMessage = {
      id: `MSG-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      name,
      email,
      phone,
      message,
    };

    const storageRoot = process.env.VERCEL
      ? path.join(os.tmpdir(), "nomun-press")
      : process.cwd();
    const dataDir = path.join(storageRoot, "data");
    const dbPath = path.join(dataDir, "messages.json");
    await mkdir(dataDir, { recursive: true });

    let existing: ContactMessage[] = [];
    try {
      const raw = await readFile(dbPath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.unshift(record);
    await writeFile(dbPath, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch (err) {
    console.error("[NOMUN PRESS] Contact API Error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to save contact message." },
      { status: 500 }
    );
  }
}
