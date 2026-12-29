declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

// ممنوع إرسال الاسم أو الرقم أو الخدمة أو الشكوى هنا
export function trackEvent(
  eventName: "booking_submit_success" | "whatsapp_click" | "phone_click"
) {
  if (typeof window === "undefined") return;
  if (window.gtag) {
    window.gtag("event", eventName, { event_category: "conversion" });
  }
  if (window.fbq) {
    if (eventName === "booking_submit_success") {
      window.fbq("track", "Lead");
    } else {
      window.fbq("trackCustom", eventName);
    }
  }
}
