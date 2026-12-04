import type { Metadata } from "next";
import { templateDetail } from "@/lib/templateDetail";
import type { Lang } from "@/lib/templates";

/** Metadata trang chi tiết mẫu: canonical tự trỏ, hreflang theo cặp, og/twitter riêng từng trang */
export function templateDetailMetadata(key: string, lang: Lang): Metadata {
  const d = templateDetail(key, lang);
  if (!d) return {};
  const vi = `/vi/templates/${key}`;
  const en = `/templates/${key}`;
  const self = lang === "vi" ? vi : en;
  const title = `${d.title} | TicoSystem`;
  const image = { url: `/templates/${key}-desktop.webp`, width: 1200, height: 750, alt: d.alt.desktop };
  return {
    title,
    description: d.description,
    alternates: { canonical: self, languages: { vi, en, "x-default": en } },
    openGraph: {
      type: "website",
      url: `https://ticosystem.com${self}`,
      siteName: "TicoSystem",
      title,
      description: d.description,
      locale: lang === "vi" ? "vi_VN" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: d.description, images: [image.url] },
  };
}

/** Trang xem thử toàn màn hình: không index, canonical về trang chi tiết */
export function templatePreviewMetadata(key: string, lang: Lang): Metadata {
  const d = templateDetail(key, lang);
  if (!d) return {};
  return {
    title: `${lang === "vi" ? "Xem thử" : "Demo"}: ${d.h1} | TicoSystem`,
    description: d.description,
    robots: { index: false, follow: true },
    alternates: { canonical: lang === "vi" ? `/vi/templates/${key}` : `/templates/${key}` },
  };
}
