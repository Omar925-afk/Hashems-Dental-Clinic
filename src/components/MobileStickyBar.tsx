"use client";

import { CLINIC } from "@/lib/clinicData";
import { trackEvent } from "@/lib/analytics";

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 border-t border-charcoal/10 bg-white/95 backdrop-blur px-3 py-2 md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href="#booking"
          className="flex min-h-[48px] items-center justify-center rounded-xl bg-sage text-white text-sm font-bold"
        >
          احجز الآن
        </a>
        <a
          href={`https://wa.me/${CLINIC.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click")}
          className="flex min-h-[48px] items-center justify-center rounded-xl bg-sage-light text-sage-dark text-sm font-bold border border-sage/20"
        >
          واتساب
        </a>
        <a
          href={CLINIC.phoneHref}
          onClick={() => trackEvent("phone_click")}
          className="flex min-h-[48px] items-center justify-center rounded-xl bg-sand text-charcoal text-sm font-bold border border-charcoal/15"
        >
          اتصال
        </a>
      </div>
    </div>
  );
}
