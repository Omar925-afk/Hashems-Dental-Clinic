import Image from "next/image";
import { CLINIC } from "@/lib/clinicData";
import BookingForm from "@/components/BookingForm";
import FaqAccordion from "@/components/FaqAccordion";
import MobileStickyBar from "@/components/MobileStickyBar";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-sand text-charcoal">
      {/* Header بسيط بدون تشتيت */}
      <header className="border-b border-charcoal/10 bg-sand/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <p className="font-bold text-lg text-charcoal">{CLINIC.name}</p>
            <p className="text-xs text-charcoal-muted">{CLINIC.city}</p>
          </div>
          <a
            href="#booking"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-sage px-4 text-sm font-bold text-white"
          >
            احجز كشفك
          </a>
        </div>
      </header>

      {/* 1. Hero */}
      <section className="mx-auto max-w-5xl px-4 py-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <h1 className="text-3xl font-bold leading-snug text-charcoal md:text-4xl">
              كشف واستشارة أسنان في مدينة نصر بخطة علاج واضحة قبل ما تبدأ
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted md:text-lg">
              في {CLINIC.name} بنهتم بهدوئك وتعقيم كل أداة قدامك، وبنشرحلك السبب
              والحل والتكلفة المتوقعة قبل أي خطوة.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#booking"
                className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-sage px-7 font-bold text-white hover:bg-sage-dark transition"
              >
                احجز كشفك دلوقتي
              </a>
              <a
                href={`https://wa.me/${CLINIC.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-sage/30 bg-white px-7 font-bold text-sage-dark hover:bg-sage-light transition"
              >
                اسألنا على واتساب
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-sage/20 bg-sage-light">
              <Image
                alt="دكتور يعالج مريضاً داخل Hashems Dental Clinic في مدينة نصر"
                className="object-cover object-center"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                src="/images/clinic-hero.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. دليل ثقة سريع */}
      <section className="border-y border-charcoal/10 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-5">
          <ul className="grid grid-cols-2 gap-3 text-sm font-semibold text-charcoal md:grid-cols-4">
            {CLINIC.trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sage shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. الخدمات بلغة مشكلة المريض */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">إزاي نقدر نساعدك؟</h2>
        <div className="divide-y divide-charcoal/10 rounded-2xl bg-white border border-charcoal/10">
          {CLINIC.services.map((srv) => (
            <div key={srv.title} className="p-5 md:flex md:items-center md:justify-between md:gap-6">
              <div>
                <h3 className="font-bold text-lg text-charcoal">{srv.title}</h3>
                <p className="mt-1 text-charcoal-muted">{srv.desc}</p>
              </div>
              <span className="mt-3 inline-block shrink-0 rounded-lg bg-sage-light px-3 py-1 text-xs font-bold text-sage-dark md:mt-0">
                {srv.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. الطبيب وكسر حاجز الخوف */}
      <section className="bg-white border-y border-charcoal/10">
        <div className="mx-auto max-w-5xl px-4 py-12 grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-charcoal/10 bg-sand">
              <Image
                alt="د. محمد هاشم أثناء عمله داخل Hashems Dental Clinic"
                className="object-cover object-top"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                src="/images/doctor.jpg"
              />
            </div>
          </div>
          <div className="md:col-span-8">
            <p className="text-sm font-bold text-sage">{CLINIC.doctor.experience}</p>
            <h2 className="mt-1 text-2xl font-bold">{CLINIC.doctor.name}</h2>
            <p className="text-sm text-charcoal-muted">{CLINIC.doctor.title}</p>
            <p className="mt-4 leading-relaxed text-charcoal">
              {CLINIC.doctor.reassurance}
            </p>
          </div>
        </div>
      </section>

      {/* 5. ماذا يحدث في أول زيارة */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">إيه اللي هيحصل في أول زيارة؟</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {CLINIC.firstVisitSteps.map((s) => (
            <div key={s.step} className="border-r-2 border-sage pr-4">
              <p className="text-sm font-bold text-sage">{s.step}</p>
              <h3 className="mt-1 font-bold text-lg">{s.title}</h3>
              <p className="mt-1 text-sm text-charcoal-muted leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. آراء المرضى */}
      <section className="bg-sand-dark/60 border-y border-charcoal/10">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h2 className="text-2xl font-bold mb-6">آراء مرضانا</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {CLINIC.reviews.map((rev) => (
              <blockquote
                key={rev.name}
                className="rounded-2xl bg-white p-5 border border-charcoal/10"
              >
                <p className="text-charcoal leading-relaxed">“{rev.text}”</p>
                <footer className="mt-3 text-xs font-semibold text-charcoal-muted">
                  {rev.name} — {rev.source}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. الأسعار والتقسيط + 9. الأسئلة الشائعة */}
      <section className="mx-auto max-w-5xl px-4 py-12 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="text-2xl font-bold mb-3">السعر وطريقة تحديده</h2>
          <p className="text-charcoal-muted leading-relaxed">
            التكلفة النهائية بتتحدد بعد الكشف علشان كل حالة ليها تفاصيلها.{" "}
            <span className="font-semibold text-charcoal">
              [تجريبي: الكشف 300 جنيه يُخصم من العلاج]
            </span>
            ، وتقدر تسأل عن أنظمة التقسيط المتاحة حسب الخدمة.
          </p>
        </div>
        <div className="md:col-span-7">
          <h2 className="text-2xl font-bold mb-3">أسئلة شائعة</h2>
          <FaqAccordion />
        </div>
      </section>

      {/* 10. نموذج الحجز + الخريطة */}
      <section id="booking" className="bg-white border-t border-charcoal/10">
        <div className="mx-auto max-w-5xl px-4 py-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="text-2xl font-bold mb-2">احجز كشفك دلوقتي</h2>
            <p className="text-sm text-charcoal-muted mb-6">
              سيب اسمك ورقمك وهنكلمك للتأكيد خلال {CLINIC.callbackEta}.
            </p>
            <BookingForm />
            <p className="mt-3 text-xs text-charcoal-muted">
              بياناتك بتُستخدم فقط لتأكيد ميعاد الكشف ولا تُشارك مع أي طرف ثالث.
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col justify-between gap-4">
            <div className="space-y-1 text-sm">
              <p className="font-bold text-base">{CLINIC.name}</p>
              <p className="text-charcoal-muted">{CLINIC.address}</p>
              <p className="text-charcoal-muted">{CLINIC.workingHours}</p>
            </div>
            <iframe
              title="موقع عيادة هاشم للأسنان في مدينة نصر"
              src={CLINIC.mapEmbedUrl}
              className="h-64 w-full rounded-2xl border border-charcoal/10"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <MobileStickyBar />
    </main>
  );
}
