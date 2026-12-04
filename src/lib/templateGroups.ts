import { TEMPLATES, type Lang, type ShopTemplate } from "@/lib/templates";

/** Nhóm ngành trên trang Mẫu. Mẫu mới chưa xếp nhóm sẽ tự vào nhóm "Ngành khác" ở cuối. */
export const GROUPS: Array<{ id: string; keys: string[]; vi: { title: string; text: string }; en: { title: string; text: string } }> = [
  {
    id: "cua-hang",
    keys: ["fashion", "beauty", "tech", "lifestyle", "baby", "interior", "workshop"],
    vi: { title: "Cửa hàng bán lẻ", text: "Giỏ hàng, thanh toán online, quản lý tồn kho và đơn hàng." },
    en: { title: "Retail stores", text: "Cart, online payment, stock and order management." },
  },
  {
    id: "an-uong",
    keys: ["food", "brunch"],
    vi: { title: "Quán ăn & cà phê", text: "Thực đơn online, đặt món, hẹn giờ đến lấy hoặc đặt bàn." },
    en: { title: "Food & coffee", text: "Online menu, ordering, pickup times and table booking." },
  },
  {
    id: "spa-salon",
    keys: ["salon", "nailgold", "dayspa", "spablush"],
    vi: { title: "Spa, salon & nail", text: "Bảng giá dịch vụ, đặt lịch theo giờ còn trống." },
    en: { title: "Spas, salons & nails", text: "Service menus and booking by open time slots." },
  },
  {
    id: "nha-khoa",
    keys: ["dental", "dentalnavy"],
    vi: { title: "Nha khoa", text: "Đặt lịch khám, bảng giá, giới thiệu bác sĩ." },
    en: { title: "Dental clinics", text: "Appointment booking, price lists and your dentists." },
  },
  {
    id: "tiem-xam",
    keys: ["tattoo", "tattoobold", "tattoolotus"],
    vi: { title: "Tiệm xăm", text: "Tường mẫu lọc theo phong cách, đặt lịch theo giờ trống." },
    en: { title: "Tattoo studios", text: "Flash walls filtered by style and booking by open slots." },
  },
  {
    id: "cong-ty",
    keys: ["company", "studio", "creator"],
    vi: { title: "Công ty & studio", text: "Giới thiệu dịch vụ, dự án và form nhận tư vấn." },
    en: { title: "Companies & studios", text: "Services, projects and an enquiry form." },
  },
];


/** Các mẫu cùng nhóm ngành với mẫu này (không gồm chính nó), theo thứ tự trong nhóm */
export function siblingsOf(key: string): ShopTemplate[] {
  const g = GROUPS.find((x) => x.keys.includes(key));
  if (!g) return [];
  return g.keys.filter((k) => k !== key).map((k) => TEMPLATES.find((t) => t.key === k)).filter((t): t is ShopTemplate => Boolean(t));
}

export function groupOf(key: string, lang: Lang): { id: string; title: string } | null {
  const g = GROUPS.find((x) => x.keys.includes(key));
  return g ? { id: g.id, title: g[lang].title } : null;
}
