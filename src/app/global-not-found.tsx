import type { Metadata } from "next";
import Link from "next/link";
import { RootDocument } from "@/components/RootDocument";

export const metadata: Metadata = {
  title: "404 | TicoSystem",
  robots: { index: false, follow: true },
};

/** 404 cho đường dẫn không khớp trang nào (app có hai root layout nên không dùng not-found.tsx chung được). */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="vi">
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", textAlign: "center" }}>
        <div>
          <p style={{ color: "var(--brand)", fontWeight: 700 }}>404</p>
          <h1 style={{ margin: "0.5rem 0 1rem", fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>Không tìm thấy trang · Page not found</h1>
          <p style={{ color: "var(--ink-soft)" }}>
            <Link href="/vi" style={{ textDecoration: "underline" }}>Về trang chủ</Link>
            {" · "}
            <Link href="/" style={{ textDecoration: "underline" }}>Go to homepage</Link>
          </p>
        </div>
      </main>
    </RootDocument>
  );
}
