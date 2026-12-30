import { notFound } from "next/navigation";
import { isLocale, dict } from "@/lib/i18n";
import { Reveal, SectionHead, Logo } from "@/components/ui";
import { Cta } from "@/components/Sections";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const t = dict[locale];
  return <><section className="mx-auto max-w-site px-4 py-16 sm:px-6">
    <SectionHead eyebrow="EvolveMyCo" title={t.aboutTitle} />
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">
      <div className="space-y-5 text-lg leading-relaxed text-muted">{t.about.map((p) => <Reveal key={p.slice(0, 24)}><p>{p}</p></Reveal>)}</div>
      <Reveal delay={120}><div className="rounded-3xl bg-forest-950 p-8 text-center text-cream">
        <div className="flex justify-center"><Logo size={88} /></div>
        <p className="mt-4 font-display text-2xl font-bold">EvolveMyCo</p>
        <p className="mt-2 text-sm leading-relaxed text-mint/85">The ascending E: three steps up, a leaf at the top — your company, growing step by step.</p>
      </div></Reveal>
    </div>
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {t.values.map((v, i) => <Reveal key={v.title} delay={i * 90}>
        <article className="h-full rounded-3xl border border-line bg-white p-6 shadow-card">
          <h3 className="font-display text-lg font-bold text-forest-950">{v.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p></article></Reveal>)}
    </div></section><Cta locale={locale} /></>;
}
