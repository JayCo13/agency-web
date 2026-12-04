import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Có hai root layout (app/(en) và app/(vi)) nên trang 404 cho đường dẫn không tồn tại đặt ở app/global-not-found.tsx
    globalNotFound: true,
    serverActions: {
      // Blog image uploads go through a Server Action; the default 1MB body
      // limit rejects most photos. Match the Supabase bucket's 10MB cap.
      bodySizeLimit: "10mb",
    },
  },
};

export default nextConfig;
