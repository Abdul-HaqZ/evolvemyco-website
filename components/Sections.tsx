import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { dict } from "@/lib/i18n";
import { Reveal, SectionHead } from "./ui";

export function Services({ locale, detail = false }: { locale: Locale; detail?: boolean }) {
  const t = dict[locale];
  return <section className="mx-auto max-w-site px-4 py-16 sm:px-6">
    <SectionHead eyebrow="01" title={t.servicesTitle} sub={t.servicesSub} />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {t.services.map((s, i) => <Reveal key={s.title} delay={i * 90}>
        <article className="group h-full rounded-3xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-1.5 hover:shadow-lift">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-2xl text-forest-900">{s.icon}</div>
          <h3 className="font-display text-xl font-bold leading-snug text-forest-950">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          {detail && <ul className="mt-4 space-y-1.5 text-sm">{s.points.map((p) => <li key={p}><span className="text-emerald2">✓</span> {p}</li>)}</ul>}
        </article></Reveal>)}
    </div></section>;
}
export function Who({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return <section className="bg-forest-950 py-16 text-cream"><div className="mx-auto max-w-site px-4 sm:px-6">
    <Reveal><h2 className="mb-10 font-display text-3xl font-bold leading-snug sm:text-4xl">{t.whoTitle}</h2></Reveal>
    <div className="grid gap-5 md:grid-cols-3">{t.who.map((w, i) => <Reveal key={w.title} delay={i * 110}>
      <article className="h-full rounded-3xl border border-cream/15 bg-cream/5 p-6">
        <p className="font-mono text-sm text-amber2">0{i + 1}</p>
        <h3 className="mt-2 font-display text-xl font-bold leading-snug">{w.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mint/85">{w.text}</p></article></Reveal>)}
    </div></div></section>;
}
export function Process({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return <section className="mx-auto max-w-site px-4 py-16 sm:px-6">
    <SectionHead eyebrow="02" title={t.processTitle} sub={t.processSub} />
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{t.process.map((p, i) => <Reveal key={p.title} delay={i * 110}>
      <li className="relative h-full rounded-3xl bg-sand/60 p-6">
        <span className="font-display text-4xl font-bold text-emerald2/40">{i + 1}</span>
        <h3 className="mt-2 font-display text-lg font-bold text-forest-950">{p.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p></li></Reveal>)}
    </ol></section>;
}
export function Work({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return <section className="mx-auto max-w-site px-4 py-16 sm:px-6">
    <SectionHead eyebrow="03" title={t.workTitle} sub={t.workSub} />
    <div className="grid gap-5 md:grid-cols-2">{t.work.map((w, i) => <Reveal key={w.title} delay={i * 90}>
      <article className="h-full rounded-3xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amber2">{w.tag}</p>
          <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest-900">{w.status}</span></div>
        <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-forest-950">{w.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{w.text}</p></article></Reveal>)}
    </div></section>;
}
export function Cta({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return <section className="mx-auto max-w-site px-4 pb-20 sm:px-6"><Reveal>
    <div className="rounded-[2rem] bg-forest-900 px-6 py-12 text-center text-cream sm:px-12">
      <h2 className="font-display text-3xl font-bold leading-snug sm:text-4xl">{t.ctaTitle}</h2>
      <p className="mx-auto mt-3 max-w-xl leading-relaxed text-mint/85">{t.ctaText}</p>
      <Link href={`/${locale}/contact`} className="mt-7 inline-block rounded-full bg-amber2 px-8 py-3.5 font-bold text-forest-950 hover:brightness-110">{t.nav.contact} →</Link>
    </div></Reveal></section>;
}
