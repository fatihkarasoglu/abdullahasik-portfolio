import type { Locale } from "@/app/i18n/config";

type Props = { locale: Locale };

export function StructuredData({ locale }: Props) {
  const isTR = locale === "tr";

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.abdullahasik.com/#person",
    name: "Abdullah Aşık",
    jobTitle: isTR
      ? "Adana Personal Trainer & Online Fitness Koçu"
      : "Adana Personal Trainer & Online Fitness Coach",
    url: `https://www.abdullahasik.com/${locale}`,
    image: "https://www.abdullahasik.com/og-image.png",
    sameAs: [
      "https://www.instagram.com/pt.abdullahasik",
      "https://www.tiktok.com/@pt.abdullahasik",
    ],
    knowsAbout: isTR
      ? [
          "Personal Training",
          "Online Fitness Koçluğu",
          "Kuvvet ve Hipertrofi Antrenmanı",
          "Kilo Yönetimi",
          "Postür Analizi ve Düzeltici Egzersiz",
          "Kardiyovasküler Antrenman Planlaması",
        ]
      : [
          "Personal Training",
          "Online Fitness Coaching",
          "Strength and Hypertrophy Training",
          "Weight Management",
          "Posture Analysis and Corrective Exercise",
          "Cardiovascular Training Planning",
        ],
    workLocation: {
      "@type": "Place",
      name: "MACFit Optimum AVM Adana",
      address: {
        "@type": "PostalAddress",
        addressCountry: "TR",
        addressLocality: "Adana",
        streetAddress: "Optimum AVM, MACFit",
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+905527787737",
      areaServed: ["TR"],
      availableLanguage: ["Turkish", "English"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: isTR
        ? "Personal Training ve Online Fitness Koçluğu Hizmetleri"
        : "Personal Training and Online Fitness Coaching Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isTR
              ? "Adana Yüz Yüze Personal Training"
              : "In-Person Personal Training in Adana",
            description: isTR
              ? "Adana MACFit Optimum AVM bünyesinde kişiye özel program, ölçüm ve birebir antrenman koçluğu."
              : "One-on-one personalized training, assessment, and coaching at MACFit Optimum AVM in Adana.",
            serviceType: "Personal Training",
            areaServed: {
              "@type": "City",
              name: "Adana",
            },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isTR ? "Online Fitness Koçluğu" : "Online Fitness Coaching",
            description: isTR
              ? "Dünya genelinde kişiselleştirilmiş antrenman planı, düzenli takip ve sürekli iletişim desteği."
              : "Personalized training programming, regular progress tracking, and continuous coaching support worldwide.",
            serviceType: "Online Fitness Coaching",
            areaServed: [
              {
                "@type": "Country",
                name: "TR",
              },
              "Worldwide",
            ],
          },
        },
      ],
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.abdullahasik.com/#website",
    name: "Abdullah Aşık",
    url: "https://www.abdullahasik.com",
    inLanguage: isTR ? "tr-TR" : "en-US",
    publisher: {
      "@id": "https://www.abdullahasik.com/#person",
    },
  };

  return (
    <>
      <script
        id="structured-data-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        id="structured-data-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
