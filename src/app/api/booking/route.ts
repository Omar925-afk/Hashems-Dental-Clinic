import { NextRequest, NextResponse } from "next/server";
import {
  isValidEgyptianMobile,
  normalizeEgyptianPhone,
} from "@/lib/phoneValidation";

// Rate limit بسيط في الذاكرة (3 طلبات لكل IP خلال 10 دقائق)
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQ = 3;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (rateMap.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (prev.length >= MAX_REQ) return true;
  prev.push(now);
  rateMap.set(ip, prev);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "تم إرسال عدة طلبات مؤخراً، من فضلك انتظر دقائق أو تواصل معنا واتساب." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // حماية Honeypot ضد البوتات
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json({ ok: true });
    }

    const name = String(body.name || "").trim();
    const rawPhone = String(body.phone || "").trim();
    const service = String(body.service || "").trim();
    const preferredTime = String(body.preferredTime || "").trim();
    const utm = body.utm || {};

    if (name.length < 2) {
      return NextResponse.json(
        { fieldErrors: { name: "من فضلك اكتب اسمك كامل" } },
        { status: 400 }
      );
    }

    if (!isValidEgyptianMobile(rawPhone)) {
      return NextResponse.json(
        {
          fieldErrors: {
            phone: "اكتب رقم موبايل مصري صحيح (يبدأ بـ 010 أو 011 أو 012 أو 015)",
          },
        },
        { status: 400 }
      );
    }

    const payload = {
      name,
      phone: normalizeEgyptianPhone(rawPhone),
      service: service || "غير محدد",
      preferredTime: preferredTime || "أي وقت مناسب",
      utm_source: String(utm.utm_source || ""),
      utm_medium: String(utm.utm_medium || ""),
      utm_campaign: String(utm.utm_campaign || ""),
      createdAt: new Date().toISOString(),
    };

    const storageMode = process.env.BOOKING_STORAGE || "demo";

    // 1. وضع التجربة السريع
    if (storageMode === "demo") {
      console.log("[DEMO BOOKING RECEIVED]", payload);
      return NextResponse.json({ ok: true, mode: "demo" });
    }

    // 2. وضع Google Sheets Webhook
    if (storageMode === "sheets") {
      const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
      if (!url) throw new Error("GOOGLE_SHEETS_WEBHOOK_URL missing");
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Sheets webhook failed");
      return NextResponse.json({ ok: true, mode: "sheets" });
    }

    // 3. وضع Supabase
    if (storageMode === "supabase") {
      const supabaseUrl = process.env.SUPABASE_URL;
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (!supabaseUrl || !supabaseKey) {
        throw new Error("Supabase env vars missing");
      }
      const res = await fetch(`${supabaseUrl}/rest/v1/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Supabase insert failed");
      return NextResponse.json({ ok: true, mode: "supabase" });
    }

    throw new Error("Invalid BOOKING_STORAGE mode");
  } catch (err) {
    console.error("[BOOKING ERROR]", err);
    return NextResponse.json(
      { error: "حدثت مشكلة أثناء حفظ الطلب. تقدر تبعتلنا مباشرة على واتساب." },
      { status: 500 }
    );
  }
}
