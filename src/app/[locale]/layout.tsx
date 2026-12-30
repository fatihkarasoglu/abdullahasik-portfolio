import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/app/i18n/config";
import { getDict } from "@/app/i18n/dict";
import { StructuredData } from "@/app/components/seo/StructuredData";
import { DocumentShell } from "@/app/components/DocumentShell";

const getBaseUrl = () => {
  if (process.env.VERCEL_ENV === "production")
    return "https://www.abdullahasik.com";

  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;

  return "http://localhost:3000";
};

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
  const locale = raw as Locale;

  const baseUrl = getBaseUrl();
  const dict = await getDict(locale);
  const ogImageUrl = `${baseUrl}/${locale}/opengraph-image`;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: dict.main.title,
      template: "%s | Abdullah Aşık",
    },
    description: dict.main.description,
    verification: {
      google: "6cX3ARsZBfKRZL4gjX3gjLYK4CaQXkjAKR02euUO58s",
    },
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        "tr-TR": `${baseUrl}/tr`,
        "en-US": `${baseUrl}/en`,
        "x-default": `${baseUrl}/tr`,
      },
    },
    openGraph: {
      type: "website",
      url: `${baseUrl}/${locale}`,
      title: dict.main.title,
      description: dict.main.description,
      siteName: "Abdullah Aşık",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: locale === "tr" ? ["en_US"] : ["tr_TR"],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "Abdullah Aşık",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.main.title,
      description: dict.main.description,
      images: [ogImageUrl],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <DocumentShell locale={locale}>
      <StructuredData locale={locale} />
      {children}
    </DocumentShell>
  );
}
