import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/app/i18n/dict";
import { buildServiceMetadata, servicesData } from "@/app/lib/services";
import { ServiceLanding } from "@/app/components/sections/ServiceLanding";

export function generateStaticParams() {
  return [{ locale: "tr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "tr") notFound();
  return buildServiceMetadata("online-coaching", "tr");
}

export default async function OnlineFitnessKocluguPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "tr") notFound();
  const dict = await getDict("tr");

  return (
    <ServiceLanding
      locale="tr"
      dict={dict}
      content={servicesData["online-coaching"].tr}
    />
  );
}
