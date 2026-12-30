"use client";
import Link from "next/link";
import { useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { dict } from "@/lib/i18n";
import { Logo } from "./ui";

export default function Hero({ locale }: { locale: Locale }) {
  const t = dict[locale]; const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  };
  return (
    <section className="relative overflow-hidden" onMouseMove={onMove}>
      <div aria-hidden className="absolute -top-32 end-[-10%] h-96 w-96 rounded-full bg-mint blur-3xl opacity-70" />
      <div aria-hidden className="absolute bottom-[-20%] start-[-8%] h-80 w-80 rounded-full bg-sand blur-3xl opacity-80" />
      <div className="relative mx-auto grid max-w-site items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-2 lg:pt-20">
        <div>
          <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald2">{t.hero.eyebrow}</p>
          <h1 className="font-display text-5xl font-bold leading-[1.12] text-forest-950 sm:text-6xl lg:text-7xl">
            {t.hero.titleA}<br /><span className="text-emerald2">{t.hero.titleB}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.hero.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/contact`} className="rounded-full bg-forest-900 px-7 py-3.5 font-semibold text-cream shadow-card hover:bg-forest-700">{t.hero.cta1} →</Link>
            <Link href={`/${locale}/work`} className="rounded-full border-2 border-forest-900/20 bg-white/60 px-7 py-3.5 font-semibold text-forest-900 hover:border-emerald2">{t.hero.cta2}</Link>
          </div>
          <p className="mt-5 text-sm text-muted">{t.hero.note}</p>
        </div>
        <div ref={ref} className="relative mx-auto w-full max-w-md transition-transform duration-300 ease-out" style={{ transformStyle: "preserve-3d" }}>
          <div aria-hidden className="absolute inset-8 rounded-full border-2 border-dashed border-emerald2/30" />
          <div className="relative space-y-4 py-6">
            {t.hero.cards.map((c, i) => (
              <article key={c.title} className="hero-card rounded-3xl border border-line bg-white p-6 shadow-card"
                style={{ animationDelay: `${i * 180}ms, ${i * 700}ms`, marginInlineStart: `${i * 2.2}rem`, ["--r" as string]: `${(i - 1) * 1.6}deg` }}>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amber2">{c.tag}</p>
                <h2 className="mt-1.5 font-display text-xl font-bold leading-snug text-forest-950">{c.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">{c.text}</p>
              </article>
            ))}
            <div className="hero-card flex items-center gap-3 ps-4" style={{ animationDelay: "560ms, 2100ms" }}>
              <Logo size={44} />
              <p className="font-sans text-xl font-light lowercase tracking-tight text-forest-900">evolvemyco <span className="block text-sm font-normal text-muted">evolve · your company · step by step</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
