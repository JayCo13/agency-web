import type { Metadata } from "next";
import TemplatesPage from "@/components/templates/TemplatesPage";
import { TEMPLATES } from "@/lib/templates";

const title = "Mẫu Web Bán Hàng Dùng Thử Ngay | TicoSystem";
const description = `${TEMPLATES.length} mẫu web chạy thật cho cửa hàng bán lẻ, quán ăn và cà phê, spa, salon, tiệm nail, nha khoa, tiệm xăm, công ty dịch vụ. Bấm xem thử, đặt hàng hoặc đặt lịch thử, rồi đưa lên tên miền riêng.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/vi/templates",
    languages: { en: "/templates", vi: "/vi/templates", "x-default": "/templates" },
  },
  openGraph: {
    type: "website",
    url: "https://ticosystem.com/vi/templates",
    title,
    description,
    images: ["/templates/food-desktop.webp"],
    locale: "vi_VN",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/templates/food-desktop.webp"] },
};

export default function Page() {
  return <TemplatesPage lang="vi" />;
}
