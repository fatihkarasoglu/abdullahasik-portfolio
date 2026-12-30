import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.abdullahasik.com";
  const lastModified = new Date();

  const homeAlternates = {
    languages: {
      "tr-TR": `${baseUrl}/tr`,
      "en-US": `${baseUrl}/en`,
      "x-default": `${baseUrl}/tr`,
    },
  };

  const adanaPtAlternates = {
    languages: {
      "tr-TR": `${baseUrl}/tr/adana-personal-trainer`,
      "en-US": `${baseUrl}/en/adana-personal-trainer`,
      "x-default": `${baseUrl}/tr/adana-personal-trainer`,
    },
  };

  const onlineAlternates = {
    languages: {
      "tr-TR": `${baseUrl}/tr/online-fitness-koclugu`,
      "en-US": `${baseUrl}/en/online-fitness-coaching`,
      "x-default": `${baseUrl}/tr/online-fitness-koclugu`,
    },
  };

  const privacyAlternates = {
    languages: {
      "tr-TR": `${baseUrl}/tr/privacy`,
      "en-US": `${baseUrl}/en/privacy`,
      "x-default": `${baseUrl}/tr/privacy`,
    },
  };

  return [
    {
      url: `${baseUrl}/tr`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: homeAlternates,
    },
    {
      url: `${baseUrl}/en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: homeAlternates,
    },
    {
      url: `${baseUrl}/tr/adana-personal-trainer`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: adanaPtAlternates,
    },
    {
      url: `${baseUrl}/en/adana-personal-trainer`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: adanaPtAlternates,
    },
    {
      url: `${baseUrl}/tr/online-fitness-koclugu`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: onlineAlternates,
    },
    {
      url: `${baseUrl}/en/online-fitness-coaching`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: onlineAlternates,
    },
    {
      url: `${baseUrl}/tr/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: privacyAlternates,
    },
    {
      url: `${baseUrl}/en/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: privacyAlternates,
    },
  ];
}
