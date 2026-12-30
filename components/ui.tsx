"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { dict } from "@/lib/i18n";
import { WHATSAPP_DISPLAY, CONTACT_EMAIL, WA_CONSULT_EN, WA_CONSULT_UR } from "@/lib/contact";

export function Logo({size=40,variant="olive"}:{size?:number;variant?:"olive"|"cream"}){
  return (<img src={variant==="cream"?"/brand/logo-mark-cream.svg":"/brand/logo-mark.svg"} width={size} height={Math.round(size*0.98)} alt="EvolveMyCo logo" style={{display:"block"}}/>);
}

export function Header({locale}:{locale:Locale}){
  const t=dict[locale]; const [open,setOpen]=useState(false);
  const links=[["services",t.nav.services],["work",t.nav.work],["about",t.nav.about]] as const;
  return (<header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
    <div className="mx-auto flex max-w-site items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <Link href={`/${locale}`} className="flex items-center gap-2.5 font-sans text-[22px] font-light lowercase tracking-tight text-forest-900"><Logo/>evolvemyco</Link>
      <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
        {links.map(([p,l])=><Link key={p} className="hover:text-emerald2" href={`/${locale}/${p}`}>{l}</Link>)}
        <Link href={locale==="en"?"/ur":"/en"} className="rounded-full border border-line px-3 py-1.5">{locale==="en"?"اردو":"English"}</Link>
        <a href={locale==="ur"?WA_CONSULT_UR:WA_CONSULT_EN} target="_blank" rel="noreferrer" className="font-semibold text-forest-900 hover:text-emerald2" dir="ltr">WhatsApp {WHATSAPP_DISPLAY}</a>
        <Link href={`/${locale}/contact`} className="rounded-full bg-forest-900 px-4 py-2 text-cream hover:bg-forest-700">{t.nav.contact}</Link>
      </nav>
      <button aria-expanded={open} onClick={()=>setOpen(!open)} className="rounded-full border border-line px-4 py-2 text-sm font-semibold md:hidden">{open?"✕":"☰"}</button>
    </div>
    {open&&<nav className="border-t border-line px-4 py-3 md:hidden">
      {links.map(([p,l])=><Link key={p} onClick={()=>setOpen(false)} className="block py-2.5 text-base font-medium" href={`/${locale}/${p}`}>{l}</Link>)}
      <Link onClick={()=>setOpen(false)} className="block py-2.5 text-base font-medium" href={locale==="en"?"/ur":"/en"}>{locale==="en"?"اردو":"English"}</Link>
      <Link onClick={()=>setOpen(false)} className="mt-2 block rounded-full bg-forest-900 px-4 py-3 text-center font-semibold text-cream" href={`/${locale}/contact`}>{t.nav.contact}</Link>
    </nav>}
  </header>);
}

export function Footer({locale}:{locale:Locale}){
  const t=dict[locale];
  return (<footer className="bg-forest-950 text-mint">
    <div className="mx-auto grid max-w-site gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
      <div><div className="flex items-center gap-2.5 font-sans text-[22px] font-light lowercase tracking-tight text-cream"><Logo variant="cream"/>evolvemyco</div>
      <p className="mt-3 text-sm leading-relaxed text-mint/80">{t.footer}</p></div>
      <nav className="text-sm"><p className="mb-3 font-semibold text-cream">{t.nav.services}</p>
        <Link className="block py-1 hover:text-amber2" href={`/${locale}/services`}>{t.nav.services}</Link>
        <Link className="block py-1 hover:text-amber2" href={`/${locale}/work`}>{t.nav.work}</Link>
        <Link className="block py-1 hover:text-amber2" href={`/${locale}/about`}>{t.nav.about}</Link></nav>
      <div className="text-sm"><p className="mb-3 font-semibold text-cream">{t.nav.contact}</p>
        <Link className="inline-block rounded-full bg-amber2 px-4 py-2 font-semibold text-forest-950" href={`/${locale}/contact`}>{t.nav.contact}</Link>
        <p className="mt-4"><a className="font-semibold text-cream hover:text-amber2" href={locale==="ur"?WA_CONSULT_UR:WA_CONSULT_EN} target="_blank" rel="noreferrer">WhatsApp: <span dir="ltr">{WHATSAPP_DISPLAY}</span></a></p>
        <p className="mt-1"><a className="text-mint/90 hover:text-amber2" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        <p className="mt-4 text-mint/70">{t.footerNote}</p></div>
    </div></footer>);
}

export function Reveal({children,delay=0,className=""}:{children:React.ReactNode;delay?:number;className?:string}){
  const ref=useRef<HTMLDivElement>(null); const [seen,setSeen]=useState(false);
  useEffect(()=>{const el=ref.current; if(!el) return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setSeen(true);return;}
    const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){setSeen(true);o.disconnect();}},{threshold:0.12});
    o.observe(el); return ()=>o.disconnect();},[]);
  return <div ref={ref} className={className} style={{opacity:seen?1:0,transform:seen?"none":"perspective(900px) rotateX(9deg) translateY(28px)",transformOrigin:"top center",transition:`opacity .8s ease ${delay}ms, transform .8s cubic-bezier(.22,1,.36,1) ${delay}ms`}}>{children}</div>;
}

export function CursorDot(){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x=-100,y=-100,tx=x,ty=y,raf=0,down=false;
    const move=(e:MouseEvent)=>{tx=e.clientX;ty=e.clientY;};
    const press=()=>{down=true;}; const release=()=>{down=false;};
    const loop=()=>{x+=(tx-x)*0.18;y+=(ty-y)*0.18;const el=ref.current;
      if(el) el.style.transform=`translate(${x-18}px,${y-18}px) scale(${down?0.55:1})`;
      if(el) el.style.filter=`blur(6px) brightness(${down?0.45:1})`;
      raf=requestAnimationFrame(loop);};
    window.addEventListener("mousemove",move);window.addEventListener("mousedown",press);window.addEventListener("mouseup",release);
    raf=requestAnimationFrame(loop);
    return ()=>{cancelAnimationFrame(raf);window.removeEventListener("mousemove",move);window.removeEventListener("mousedown",press);window.removeEventListener("mouseup",release);};
  },[]);
  return <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-50 h-9 w-9 rounded-full opacity-50" style={{background:"radial-gradient(circle,#fff 0%,rgba(31,163,122,.55) 55%,transparent 72%)",filter:"blur(6px)"}}/>;
}

export function SectionHead({eyebrow,title,sub}:{eyebrow?:string;title:string;sub?:string}){
  return <Reveal><div className="mb-10 max-w-2xl">
    {eyebrow&&<p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-emerald2">{eyebrow}</p>}
    <h2 className="font-display text-3xl font-bold leading-snug text-forest-950 sm:text-4xl">{title}</h2>
    {sub&&<p className="mt-3 leading-relaxed text-muted">{sub}</p>}</div></Reveal>;
}
