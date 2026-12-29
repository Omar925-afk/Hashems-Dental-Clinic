import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { CLINIC } from "@/lib/clinicData";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${CLINIC.name} | كشف واستشارة أسنان في مدينة نصر`,
  description:
    "احجز كشفك في Hashems Dental Clinic بمدينة نصر. تعقيم واضح أمامك وخطة علاج وتكلفة مكتوبة قبل البدء.",
  openGraph: {
    title: `${CLINIC.name} | عيادة أسنان في مدينة نصر`,
    description:
      "فحص هادئ، تعقيم بأوتوكلاف، وخطة علاج واضحة قبل أي خطوة.",
    locale: "ar_EG",
    type: "website",
  },
};

const dentistSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC.name,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nasr City",
    addressRegion: "Cairo",
    addressCountry: "EG",
  },
  telephone: CLINIC.phoneDisplay,
  openingHours: "Sa-Th 12:00-22:00",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-cairo antialiased pb-20 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
