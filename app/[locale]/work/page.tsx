import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { Work, Cta } from "@/components/Sections";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  return <><Work locale={locale} /><Cta locale={locale} /></>;
}
