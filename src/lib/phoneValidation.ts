const ARABIC_DIGITS: Record<string, string> = {
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

export function normalizeEgyptianPhone(raw: string): string {
  // تحويل الأرقام العربية إلى إنجليزية وإزالة المسافات والرموز
  let cleaned = raw
    .replace(/[٠-٩]/g, (d) => ARABIC_DIGITS[d] ?? d)
    .replace(/[\s\-()]/g, "");

  if (cleaned.startsWith("+20")) {
    cleaned = "0" + cleaned.slice(3);
  } else if (cleaned.startsWith("0020")) {
    cleaned = "0" + cleaned.slice(4);
  } else if (cleaned.startsWith("20") && cleaned.length === 12) {
    cleaned = "0" + cleaned.slice(2);
  }

  return cleaned;
}

export function isValidEgyptianMobile(raw: string): boolean {
  const normalized = normalizeEgyptianPhone(raw);
  return /^01[0125]\d{8}$/.test(normalized);
}
