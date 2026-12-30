import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/app/i18n/dict";
import { buildServiceMetadata, servicesData } from "@/app/lib/services";
import { ServiceLanding } from "@/app/components/sections/ServiceLanding";

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") notFound();
  return buildServiceMetadata("online-coaching", "en");
}

export default async function OnlineFitnessCoachingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  const dict = await getDict("en");

  return (
    <ServiceLanding
      locale="en"
      dict={dict}
      content={servicesData["online-coaching"].en}
    />
  );
}
