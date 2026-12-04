import type { Lang } from "@/lib/templates";

export const PREVIEW_COPY: Record<Lang, { base: string; contact: string; contactFor: (key: string) => string; back: string; desktop: string; mobile: string; newTab: string; use: string; loading: string; device: string; title: string }> = {
  vi: {
    base: "/vi/templates",
    contact: "/vi/#contact",
    // Kèm mẫu đang xem để form liên hệ ghi nhận khách đến từ mẫu nào
    contactFor: (key) => `/vi/?template=${key}#contact`,
    back: "Chi tiết mẫu",
    desktop: "Máy tính",
    mobile: "Điện thoại",
    newTab: "Mở tab mới",
    use: "Dùng mẫu này",
    loading: "Đang mở web mẫu…",
    device: "Khổ màn hình",
    title: "Xem thử mẫu",
  },
  en: {
    base: "/templates",
    contact: "/#contact",
    contactFor: (key) => `/?template=${key}#contact`,
    back: "Template details",
    desktop: "Desktop",
    mobile: "Phone",
    newTab: "Open in new tab",
    use: "Use this template",
    loading: "Loading the demo store…",
    device: "Screen size",
    title: "Try the template",
  },
};
