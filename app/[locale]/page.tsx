import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import Hero from "@/components/Hero";
import { Services, Who, Process, Work, Cta } from "@/components/Sections";
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  return <><Hero locale={locale} /><Services locale={locale} /><Who locale={locale} /><Process locale={locale} /><Work locale={locale} /><Cta locale={locale} /></>;
}
