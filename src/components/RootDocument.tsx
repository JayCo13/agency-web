import { Be_Vietnam_Pro } from "next/font/google";
import "@/app/globals.css";
import { COMPANY } from "@/lib/company";

/**
 * Khung <html> dùng chung cho hai root layout: app/(en)/layout.tsx (lang="en") và app/(vi)/layout.tsx (lang="vi").
 * Tách hai root layout để trang /vi/... có <html lang="vi"> ngay trong HTML trả về mà trang vẫn dựng tĩnh được.
 */

// Be Vietnam Pro: drawn for Vietnamese diacritics first, reads cleanly in
// English too. One family for the whole site.
const sans = Be_Vietnam_Pro({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const SITE_URL = "https://ticosystem.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.brand,
  legalName: COMPANY.legalNameVi,
  alternateName: [COMPANY.legalNameEn, COMPANY.shortNameEn],
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: COMPANY.email,
  telephone: COMPANY.phoneE164,
  ...(COMPANY.taxId ? { taxID: COMPANY.taxId } : {}),
  ...(COMPANY.address.vi
    ? { address: { "@type": "PostalAddress", streetAddress: COMPANY.address.vi, addressCountry: "VN" } }
    : { address: { "@type": "PostalAddress", addressCountry: "VN" } }),
  sameAs: [COMPANY.linkedin],
  description:
    "Web development, custom business systems, AI chatbots and process automation",
  founder: {
    "@type": "Person",
    name: "Tyler Tai Co",
    jobTitle: "Tech Lead",
  },
  areaServed: ["Vietnam", "Switzerland", "Austria", "Germany", "Worldwide"],
  knowsAbout: [
    "Web Development",
    "AI Chatbots",
    "Business Automation",
    "Product Configurators",
  ],
};

export function RootDocument({ lang, children }: { lang: "en" | "vi"; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body className={sans.variable}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
