import { notFound } from "next/navigation";
import { isLocale, dict } from "@/lib/i18n";
import ConsultationForm from "@/components/ConsultationForm";
import { WHATSAPP_DISPLAY, CONTACT_EMAIL, WA_CONSULT_EN, WA_CONSULT_UR } from "@/lib/contact";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const t = dict[locale];
  return <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
    <h1 className="font-display text-4xl font-bold leading-snug text-forest-950">{t.form.title}</h1>
    <p className="mb-8 mt-3 text-lg leading-relaxed text-muted">{t.form.sub}</p>
    <div className="mb-8 flex flex-wrap items-center gap-3">
      <a href={locale==="ur"?WA_CONSULT_UR:WA_CONSULT_EN} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 font-bold text-[#0B2E1A] shadow-card hover:brightness-105">WhatsApp: <span dir="ltr">{WHATSAPP_DISPLAY}</span></a>
      <a href={`mailto:${CONTACT_EMAIL}`} className="rounded-full border border-line px-6 py-3 font-semibold text-forest-900 hover:bg-sand">{CONTACT_EMAIL}</a>
    </div>
    <ConsultationForm locale={locale} />
  </section>;
}
