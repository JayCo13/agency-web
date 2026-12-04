import type { Metadata } from "next";
import { RootDocument, SITE_URL } from "@/components/RootDocument";

// Mặc định cho mọi trang /vi/...: trang nào tự đặt title, canonical, openGraph thì ghi đè
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "TicoSystem | Phát Triển Phần Mềm & Web App Theo Yêu Cầu",
  description:
    "Web app, hệ thống quản lý doanh nghiệp, chatbot AI và tự động hoá, làm tại Việt Nam theo chuẩn châu Âu. Báo giá từng hạng mục, bạn sở hữu mã nguồn.",
  openGraph: {
    type: "website",
    siteName: "TicoSystem",
    locale: "vi_VN",
    images: [{ url: "/og.png", width: 1200, height: 633, alt: "TicoSystem — Web App · Hệ thống riêng · Tự động hoá AI" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="vi">{children}</RootDocument>;
}
