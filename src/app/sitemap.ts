import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";
import { allServiceSlugs } from "@/lib/services";
import { allPolicySlugs } from "@/lib/policies";
import { TEMPLATES } from "@/lib/templates";

const BASE_URL = "https://ticosystem.com";

// Revalidate the sitemap on the same cadence as the blog so newly published
// posts get picked up without a full rebuild.
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: { en: BASE_URL, vi: `${BASE_URL}/vi` },
      },
    },
    {
      url: `${BASE_URL}/vi`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: { en: BASE_URL, vi: `${BASE_URL}/vi` },
      },
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
      alternates: {
        languages: { en: `${BASE_URL}/blog`, vi: `${BASE_URL}/vi/blog` },
      },
    },
    {
      url: `${BASE_URL}/vi/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
      alternates: {
        languages: { en: `${BASE_URL}/blog`, vi: `${BASE_URL}/vi/blog` },
      },
    },
  ];

  // Service landing pages: one <url> per language, each carrying the full
  // EN/VI/x-default set, as Google expects for hreflang in sitemaps.
  const serviceEntries: MetadataRoute.Sitemap = allServiceSlugs().flatMap((slug) => {
    const languages = {
      en: `${BASE_URL}/services/${slug}`,
      vi: `${BASE_URL}/vi/services/${slug}`,
      "x-default": `${BASE_URL}/services/${slug}`,
    };
    return [
      { url: languages.en, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8, alternates: { languages } },
      { url: languages.vi, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages } },
    ];
  });

  // One sitemap entry per published post, with EN/VI alternates so Google
  // understands the two language versions are the same article.
  const posts = await getPublishedPosts("en");
  const postEntries: MetadataRoute.Sitemap = posts.flatMap((post) => {
    const lastModified = post.publishedAt ? new Date(post.publishedAt) : now;
    const languages = {
      en: `${BASE_URL}/blog/${post.slug}`,
      vi: `${BASE_URL}/vi/blog/${post.slug}`,
      "x-default": `${BASE_URL}/blog/${post.slug}`,
    };
    return [
      { url: languages.en, lastModified, changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages } },
      { url: languages.vi, lastModified, changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages } },
    ];
  });

  // Policy pages (EN + VI alternates).
  const policyEntries: MetadataRoute.Sitemap = ["", ...allPolicySlugs().map((s) => `/${s}`)].flatMap((path) =>
    (["", "/vi"] as const).map((lang) => ({
      url: `${BASE_URL}${lang}/policies${path}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: {
        languages: {
          en: `${BASE_URL}/policies${path}`,
          vi: `${BASE_URL}/vi/policies${path}`,
        },
      },
    })),
  );

  // Trang Mẫu giao diện + trang chi tiết từng mẫu (trang xem thử toàn màn hình /xem-thu, /demo để noindex nên không đưa vào)
  const templateLanguages = { en: `${BASE_URL}/templates`, vi: `${BASE_URL}/vi/templates`, "x-default": `${BASE_URL}/templates` };
  const templateEntries: MetadataRoute.Sitemap = [
    { url: templateLanguages.en, lastModified: now, changeFrequency: "monthly", priority: 0.8, alternates: { languages: templateLanguages } },
    { url: templateLanguages.vi, lastModified: now, changeFrequency: "monthly", priority: 0.8, alternates: { languages: templateLanguages } },
  ];

  const templateDetailEntries: MetadataRoute.Sitemap = TEMPLATES.flatMap((tpl) => {
    const languages = {
      en: `${BASE_URL}/templates/${tpl.key}`,
      vi: `${BASE_URL}/vi/templates/${tpl.key}`,
      "x-default": `${BASE_URL}/templates/${tpl.key}`,
    };
    return [
      { url: languages.vi, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages } },
      { url: languages.en, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages } },
    ];
  });

  return [...staticEntries, ...serviceEntries, ...templateEntries, ...templateDetailEntries, ...policyEntries, ...postEntries];
}
