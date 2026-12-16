import type { Lang } from "@/lib/templates";

/**
 * Chữ hiển thị cho link tới trang chi tiết từng mẫu, viết theo cách khách tìm trên Google
 * ("mẫu website nha khoa", "mẫu web tiệm nail"). Dùng ở trang chủ, trang dịch vụ và bài blog.
 */
export const TEMPLATE_ANCHORS: Record<string, Record<Lang, string>> = {
  dental: { vi: "mẫu website nha khoa", en: "dental clinic website template" },
  dentalnavy: { vi: "mẫu website phòng khám nha khoa hiện đại", en: "modern dental clinic website template" },
  salon: { vi: "mẫu web tiệm nail, spa, salon", en: "nail salon and spa website template" },
  nailgold: { vi: "mẫu web tiệm nail sang trọng", en: "luxury nail salon website template" },
  dayspa: { vi: "mẫu website day spa, massage", en: "day spa and massage website template" },
  spablush: { vi: "mẫu website spa thảo dược", en: "herbal spa website template" },
  tattoo: { vi: "mẫu website tiệm xăm", en: "tattoo studio website template" },
  tattoobold: { vi: "mẫu web tiệm xăm phong cách đường phố", en: "street-style tattoo studio website template" },
  tattoolotus: { vi: "mẫu web tiệm xăm, xỏ khuyên", en: "tattoo and piercing studio website template" },
  food: { vi: "mẫu web quán ăn, cà phê, tiệm bánh", en: "restaurant, café and bakery website template" },
  brunch: { vi: "mẫu web quán brunch, cà phê", en: "brunch café website template" },
  fashion: { vi: "mẫu website shop thời trang", en: "fashion store website template" },
  beauty: { vi: "mẫu website shop mỹ phẩm", en: "cosmetics store website template" },
  tech: { vi: "mẫu web shop điện thoại, đồ công nghệ", en: "phone and electronics store website template" },
  lifestyle: { vi: "mẫu web đồ gia dụng, quà tặng", en: "homeware and gift shop website template" },
  baby: { vi: "mẫu web shop mẹ và bé", en: "baby store website template" },
  interior: { vi: "mẫu website nội thất, đồ gỗ", en: "furniture store website template" },
  workshop: { vi: "mẫu web sửa chữa, bán phụ tùng", en: "repair shop and spare parts website template" },
  company: { vi: "mẫu website công ty dịch vụ", en: "service company website template" },
  studio: { vi: "mẫu website thiết kế nội thất, kiến trúc", en: "interior design studio website template" },
  creator: { vi: "mẫu web link in bio cho KOL, TikToker", en: "link-in-bio website template for creators" },
};
