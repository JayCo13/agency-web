import type { Metadata } from "next";
import TemplatesPage from "@/components/templates/TemplatesPage";
import { TEMPLATES } from "@/lib/templates";

const title = "Online Store Templates You Can Try | TicoSystem";
const description = `${TEMPLATES.length} live website templates for retail stores, restaurants and cafés, spas, salons and nail bars, dental clinics, tattoo studios and service companies. Try them, place a test order or booking, then launch on your own domain.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/templates",
    languages: { en: "/templates", vi: "/vi/templates", "x-default": "/templates" },
  },
  openGraph: {
    type: "website",
    url: "https://ticosystem.com/templates",
    title,
    description,
    images: ["/templates/food-desktop.webp"],
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/templates/food-desktop.webp"] },
};

export default function Page() {
  return <TemplatesPage lang="en" />;
}
