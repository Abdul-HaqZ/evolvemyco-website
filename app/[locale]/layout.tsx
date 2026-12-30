import { notFound } from "next/navigation";
import { isLocale, dict } from "@/lib/i18n";
import { Header, Footer, CursorDot } from "@/components/ui";
export function generateStaticParams() { return [{ locale: "en" }, { locale: "ur" }]; }
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <div dir={dict[locale].dir} lang={locale} className={locale === "ur" ? "leading-[1.9]" : ""}>
      <CursorDot /><Header locale={locale} /><main>{children}</main><Footer locale={locale} />
    </div>
  );
}
