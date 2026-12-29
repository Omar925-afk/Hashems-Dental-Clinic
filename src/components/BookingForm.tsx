"use client";

import { useState } from "react";
import { CLINIC } from "@/lib/clinicData";
import { isValidEgyptianMobile } from "@/lib/phoneValidation";
import { trackEvent } from "@/lib/analytics";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [preferredTime, setPreferredTime] = useState("مساءً (5 – 10)");
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  function getUtmParams() {
    if (typeof window === "undefined") return {};
    const params = new URLSearchParams(window.location.search);
    return {
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
    };
  }

  function buildWhatsappFallback() {
    const msg = `مرحباً ${CLINIC.nameAr}، أرغب في حجز كشف.\nالاسم: ${name || "—"}\nالخدمة: ${service || "كشف عام"}\nالوقت المفضل: ${preferredTime}`;
    return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading" || status === "success") return;

    const nextErrors: { name?: string; phone?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = "من فضلك اكتب اسمك كامل";
    }
    if (!isValidEgyptianMobile(phone)) {
      nextErrors.phone = "اكتب رقم موبايل مصري صحيح (010 / 011 / 012 / 015)";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    setServerError("");

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          service,
          preferredTime,
          website,
          utm: getUtmParams(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          setStatus("idle");
          return;
        }
        throw new Error(data.error || "تعذر إرسال الطلب");
      }

      setStatus("success");
      trackEvent("booking_submit_success");
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : "حدثت مشكلة في الاتصال، من فضلك احجز عبر واتساب مباشرة."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-sage-light border border-sage/30 p-6 text-center">
        <p className="text-xl font-bold text-sage-dark mb-2">
          استلمنا طلبك، وهنكلمك للتأكيد خلال {CLINIC.callbackEta}
        </p>
        <p className="text-sm text-charcoal-muted mb-5">
          لو محتاج رد أسرع دلوقتي، تقدر تبعتلنا على واتساب.
        </p>
        <a
          href={buildWhatsappFallback()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click")}
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-sage px-6 font-semibold text-white hover:bg-sage-dark transition"
        >
          تواصل عبر واتساب
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name" className="block text-sm font-semibold mb-1.5">
          الاسم <span className="text-red-600">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="مثال: أحمد محمد"
          className={`w-full min-h-[48px] rounded-xl border bg-white px-4 text-base outline-none focus:ring-2 focus:ring-sage ${
            errors.name ? "border-red-500" : "border-charcoal/20"
          }`}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-semibold mb-1.5">
          رقم الموبايل <span className="text-red-600">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          dir="ltr"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="01012345678"
          className={`w-full min-h-[48px] rounded-xl border bg-white px-4 text-right text-base outline-none focus:ring-2 focus:ring-sage ${
            errors.phone ? "border-red-500" : "border-charcoal/20"
          }`}
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
        )}
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-semibold mb-1.5">
          الخدمة المطلوبة (اختياري)
        </label>
        <select
          id="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full min-h-[48px] rounded-xl border border-charcoal/20 bg-white px-4 text-base outline-none focus:ring-2 focus:ring-sage"
        >
          <option value="">كشف واستشارة عامة</option>
          <option value="زراعة وتركيبات">زراعة وتركيبات</option>
          <option value="تقويم الأسنان">تقويم الأسنان</option>
          <option value="علاج ألم / حشو">علاج ألم / حشو</option>
          <option value="تنظيف وتبييض">تنظيف وتبييض</option>
        </select>
      </div>

      <div>
        <label htmlFor="time" className="block text-sm font-semibold mb-1.5">
          الوقت المفضل للتواصل
        </label>
        <select
          id="time"
          value={preferredTime}
          onChange={(e) => setPreferredTime(e.target.value)}
          className="w-full min-h-[48px] rounded-xl border border-charcoal/20 bg-white px-4 text-base outline-none focus:ring-2 focus:ring-sage"
        >
                   <option value="صباحاً (12 – 3)">صباحاً (12 – 3)</option>
          <option value="عصراً (3 – 5)">عصراً (3 – 5)</option>
          <option value="مساءً (5 – 10)">مساءً (5 – 10)</option>
        </select>
      </div>

      {status === "error" && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          <p className="mb-3">{serverError}</p>
          <a
            href={buildWhatsappFallback()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click")}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-sage px-4 font-semibold text-white"
          >
            ابعت طلبك عبر واتساب برسالة جاهزة
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full min-h-[52px] rounded-xl bg-sage text-white font-bold text-base hover:bg-sage-dark disabled:opacity-60 transition"
      >
        {status === "loading" ? "جاري إرسال طلبك..." : "احجز كشفك دلوقتي"}
      </button>
    </form>
  );
}
