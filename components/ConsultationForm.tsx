"use client";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { dict } from "@/lib/i18n";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/contact";

type State = { type: string; businessType: string; location: string; customers: string; hasWebsite: string; tools: string[]; goals: string[]; budget: string; name: string; phone: string; message: string; consent: boolean; website: string };

export default function ConsultationForm({ locale }: { locale: Locale }) {
  const t = dict[locale].form;
  const started = useRef(Date.now());
  const [step, setStep] = useState(0);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [s, setS] = useState<State>({ type: "", businessType: "", location: "", customers: "", hasWebsite: "", tools: [], goals: [], budget: "", name: "", phone: "", message: "", consent: false, website: "" });
  const set = (k: keyof State, v: string | boolean | string[]) => setS({ ...s, [k]: v });
  const toggle = (k: "tools" | "goals", v: string) => set(k, s[k].includes(v) ? s[k].filter((x) => x !== v) : [...s[k], v]);

  const valid = [
    () => !!s.type,
    () => !!s.businessType && s.location.trim().length > 1 && !!s.customers,
    () => !!s.hasWebsite && s.goals.length > 0,
    () => s.name.trim().length > 1 && s.phone.replace(/\D/g, "").length >= 10,
  ];
  const next = () => { if (!valid[step]()) { setErr(t.required); return; } setErr(""); setStep(step + 1); window.scrollTo({ top: 0, behavior: "smooth" }); };

  async function submit() {
    if (!valid[3]()) { setErr(t.required); return; }
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/consultation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...s, locale, consentMarketResearch: s.consent, honeypot: s.website, elapsedMs: Date.now() - started.current }) });
      if (!r.ok) throw new Error();
      setDone(true);
    } catch { setErr(t.error); } finally { setBusy(false); }
  }

  const chip = (active: boolean) => `min-h-[52px] rounded-2xl border-2 px-4 py-3 text-start text-base font-medium transition ${active ? "border-forest-900 bg-forest-900 text-cream" : "border-line bg-white text-ink hover:border-emerald2"}`;
  const label = "mb-3 block text-lg font-semibold text-forest-950";
  const input = "w-full rounded-2xl border-2 border-line bg-white px-4 py-3.5 text-base outline-none focus:border-emerald2";

  if (done) return (
    <div className="rounded-3xl bg-mint p-8 text-center shadow-card">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-forest-900 text-3xl text-cream">✓</div>
      <h2 className="font-display text-2xl font-bold text-forest-950">{t.successTitle}</h2>
      <p className="mt-2 text-muted">{t.successText}</p>
      <a href={whatsappLink(locale==="ur"?"السلام علیکم EvolveMyCo، میں نے مشورے کا فارم جمع کر دیا ہے۔":"Assalam-o-Alaikum EvolveMyCo, I just submitted the consultation form.")} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-[#25D366] px-6 py-3 font-bold text-[#0B2E1A] hover:brightness-105">WhatsApp: <span dir="ltr">{WHATSAPP_DISPLAY}</span></a>
    </div>
  );

  return (
    <div className="rounded-3xl bg-white/70 p-5 shadow-card sm:p-8">
      <div className="mb-2 flex items-center justify-between text-sm font-semibold text-muted">
        <span>{t.step} {step + 1} {t.of} 4</span><span>{Math.round(((step + 1) / 4) * 100)}%</span>
      </div>
      <div className="mb-8 h-2.5 overflow-hidden rounded-full bg-sand" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={4}>
        <div className="h-full rounded-full bg-emerald2 transition-all duration-500" style={{ width: `${((step + 1) / 4) * 100}%` }} />
      </div>

      {step === 0 && (
        <fieldset><legend className={label}>{t.typeTitle}</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {([["online", t.typeA, t.typeADesc, "✦"], ["existing", t.typeB, t.typeBDesc, "▦"]] as const).map(([v, title, desc, icon]) => (
              <button key={v} type="button" aria-pressed={s.type === v} onClick={() => set("type", v)} className={`${chip(s.type === v)} !p-6`}>
                <span className="mb-3 block text-3xl">{icon}</span>
                <span className="block text-lg font-bold leading-snug">{title}</span>
                <span className={`mt-1 block text-sm leading-relaxed ${s.type === v ? "text-mint/85" : "text-muted"}`}>{desc}</span>
              </button>
            ))}
          </div></fieldset>
      )}

      {step === 1 && (
        <div className="space-y-7">
          <fieldset><legend className={label}>{t.bizType}</legend>
            <div className="grid grid-cols-2 gap-3">{t.bizTypes.map((b) => <button key={b} type="button" aria-pressed={s.businessType === b} onClick={() => set("businessType", b)} className={chip(s.businessType === b)}>{b}</button>)}</div></fieldset>
          <div><label className={label} htmlFor="loc">{t.location}</label>
            <input id="loc" className={input} value={s.location} onChange={(e) => set("location", e.target.value)} autoComplete="address-level2" /></div>
          <fieldset><legend className={label}>{t.customers}</legend>
            <div className="flex flex-wrap gap-3">{t.customerTypes.map((c) => <button key={c} type="button" aria-pressed={s.customers === c} onClick={() => set("customers", c)} className={chip(s.customers === c)}>{c}</button>)}</div></fieldset>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-7">
          <fieldset><legend className={label}>{t.hasWebsite}</legend>
            <div className="flex flex-wrap gap-3">{([["yes", t.yes], ["no", t.no], ["unsure", t.notSure]] as const).map(([v, l]) => <button key={v} type="button" aria-pressed={s.hasWebsite === v} onClick={() => set("hasWebsite", v)} className={chip(s.hasWebsite === v)}>{l}</button>)}</div></fieldset>
          <fieldset><legend className={label}>{t.tools}</legend>
            <div className="flex flex-wrap gap-3">{t.toolTypes.map((x) => <button key={x} type="button" aria-pressed={s.tools.includes(x)} onClick={() => toggle("tools", x)} className={chip(s.tools.includes(x))}>{x}</button>)}</div></fieldset>
          <fieldset><legend className={label}>{t.goals}</legend>
            <div className="flex flex-wrap gap-3">{t.goalTypes.map((x) => <button key={x} type="button" aria-pressed={s.goals.includes(x)} onClick={() => toggle("goals", x)} className={chip(s.goals.includes(x))}>{x}</button>)}</div></fieldset>
          <div><label className={label} htmlFor="budget">{t.budget}</label>
            <select id="budget" className={input} value={s.budget} onChange={(e) => set("budget", e.target.value)}>
              <option value="">—</option>{t.budgets.map((b) => <option key={b}>{b}</option>)}
            </select></div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div><label className={label} htmlFor="name">{t.name}</label>
            <input id="name" className={input} value={s.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></div>
          <div><label className={label} htmlFor="phone">{t.phone}</label>
            <input id="phone" className={input} dir="ltr" inputMode="tel" placeholder="03xx xxxxxxx" value={s.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></div>
          <div><label className={label} htmlFor="msg">{t.message}</label>
            <textarea id="msg" rows={3} className={input} value={s.message} onChange={(e) => set("message", e.target.value)} /></div>
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-cream p-4 text-sm leading-relaxed">
            <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-emerald-700" checked={s.consent} onChange={(e) => set("consent", e.target.checked)} />
            <span>{t.consent}</span></label>
          <p className="text-sm text-muted">{t.privacy}</p>
          <input aria-hidden tabIndex={-1} autoComplete="off" className="hidden" value={s.website} onChange={(e) => set("website", e.target.value)} />
        </div>
      )}

      {err && <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 font-medium text-red-800">{err}</p>}

      <div className="mt-8 flex items-center justify-between gap-3">
        <button type="button" disabled={step === 0} onClick={() => { setErr(""); setStep(step - 1); }} className="min-h-[52px] rounded-full border-2 border-line px-6 font-semibold disabled:opacity-30">{t.back}</button>
        {step < 3
          ? <button type="button" onClick={next} className="min-h-[52px] rounded-full bg-forest-900 px-8 font-semibold text-cream hover:bg-forest-700">{t.next} →</button>
          : <button type="button" disabled={busy} onClick={submit} className="min-h-[52px] rounded-full bg-amber2 px-8 font-bold text-forest-950 disabled:opacity-50">{busy ? t.sending : t.submit}</button>}
      </div>
    </div>
  );
}
