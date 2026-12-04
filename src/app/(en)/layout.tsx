import type { Metadata } from "next";
import { RootDocument, SITE_URL } from "@/components/RootDocument";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "TicoSystem | Custom Software & Web App Development, Vietnam",
  description:
    "Custom web apps, business management systems, AI chatbots and automation, built in Vietnam to European standards. Itemised quotes, you own the code.",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      vi: "/vi",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "TicoSystem",
    title: "TicoSystem | Custom Software & Web App Development, Vietnam",
    description:
      "We build web apps, custom business systems, AI chatbots and automation bots to European standards.",
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 633, alt: "TicoSystem — Web Apps · Custom Systems · AI Automation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TicoSystem | Custom Software & Web App Development, Vietnam",
    description:
      "We build web apps, custom business systems, AI chatbots and automation bots to European standards.",
    images: ["/og.png"],
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
