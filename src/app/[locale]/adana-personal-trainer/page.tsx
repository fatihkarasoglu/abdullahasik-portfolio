import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/app/i18n/config";
import { getDict } from "@/app/i18n/dict";
import { buildServiceMetadata, servicesData } from "@/app/lib/services";
import { ServiceLanding } from "@/app/components/sections/ServiceLanding";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return buildServiceMetadata("adana-pt", raw as Locale);
}

export default async function AdanaPersonalTrainerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = await getDict(locale);

  return (
    <ServiceLanding
      locale={locale}
      dict={dict}
      content={servicesData["adana-pt"][locale]}
    />
  );
}
