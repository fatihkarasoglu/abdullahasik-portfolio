import type { Locale } from "@/app/i18n/config";
import {
  getServiceUrl,
  SITE_URL,
  type ServiceContent,
} from "@/app/lib/services";

export function ServiceStructuredData({
  locale,
  content,
}: {
  locale: Locale;
  content: ServiceContent;
}) {
  const pageUrl = getServiceUrl(content.id, locale);
  const homeUrl = `${SITE_URL}/${locale}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: content.serviceSchemaName,
    description: content.metaDescription,
    serviceType: content.serviceType,
    url: pageUrl,
    provider: {
      "@id": `${SITE_URL}/#person`,
    },
    areaServed:
      content.areaServed === "adana"
        ? {
            "@type": "City",
            name: "Adana",
          }
        : [
            {
              "@type": "Country",
              name: "TR",
            },
            {
              "@type": "Place",
              name: "Worldwide",
            },
          ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: pageUrl,
      servicePhone: {
        "@type": "ContactPoint",
        telephone: "+905527787737",
        contactType: "customer support",
        availableLanguage: ["Turkish", "English"],
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: content.breadcrumbHome,
        item: homeUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: content.breadcrumbCurrent,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        id={`structured-data-service-${content.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        id={`structured-data-breadcrumb-${content.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        id={`structured-data-service-faq-${content.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
