// Nội dung trang chi tiết từng mẫu (/vi/templates/<key>, /templates/<key>).
// Ba mẫu nha khoa, spa/salon/nail, tiệm xăm có nội dung SEO viết riêng (tài liệu "Nội dung SEO cho 3 trang mẫu", 04/12/2026);
// các mẫu còn lại dựng từ dữ liệu sẵn có trong lib/templates.ts. Chỉ ghi những gì mẫu làm được thật.

import { getTemplate, type Lang, type ShopTemplate } from "@/lib/templates";

export type Faq = { q: string; a: string };
export type Feature = { title: string; text: string };

export interface TemplateDetail {
  /** <title>, không gồm "| TicoSystem" */
  title: string;
  description: string;
  h1: string;
  /** Tên ngắn ở breadcrumb và schema */
  crumb: string;
  intro: string[];
  useLabel: string;
  featuresTitle: string;
  features: Feature[];
  fitTitle: string;
  fit: string[];
  processTitle: string;
  process: string[];
  faqTitle: string;
  faqs: Faq[];
  alt: { desktop: string; mobile: string };
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
// "Web công ty, dịch vụ" → "công ty, dịch vụ" để không thành "Mẫu website web công ty"; tương tự "… websites" ở tiếng Anh
const industryVi = (s: string) => s.replace(/^web\s+/i, "");
const industryEn = (s: string) => s.replace(/\s+websites?$/i, "");

// Câu trả lời dùng chung (đã có trong tài liệu, khớp trang chính sách giá)
const PRICE_VI =
  "Tùy số trang và tính năng bạn cần. Sau khi trao đổi, TicoSystem gửi báo giá bằng văn bản ghi rõ từng hạng mục, thời gian và chi phí; báo giá có hiệu lực 30 ngày. Tên miền, hosting và dịch vụ bên thứ ba (nếu có) được báo riêng trước khi tính.";
const PRICE_EN =
  "It depends on the pages and features you need. After a short call, TicoSystem sends a written quote listing every item, the timeline and the cost; quotes are valid for 30 days. Domain, hosting and any third-party services are quoted separately before you pay.";
const GOOGLE_VI =
  "Có. Web chạy trên tên miền riêng, tải nhanh trên điện thoại và có sẵn tiêu đề, mô tả, sitemap để Google đọc được. Để lên top cần thêm nội dung và thời gian.";
const GOOGLE_EN =
  "Yes. The site runs on your own domain, loads fast on phones and ships with titles, descriptions and a sitemap Google can read. Ranking at the top still takes content and time.";
const CUSTOM_VI = "Gửi cho chúng tôi web bạn thích, chúng tôi sẽ gợi ý mẫu gần nhất hoặc thiết kế riêng.";
const CUSTOM_EN = "Send us a few sites you like and we'll suggest the closest template or design one for you.";

// ── Ba mẫu có nội dung viết riêng (tiếng Việt) ─────────────────────────────

const DENTAL_VI: TemplateDetail = {
  title: "Mẫu Website Nha Khoa Có Đặt Lịch Online",
  description:
    "Mẫu website nha khoa chạy thật: khách tự đặt lịch khám theo giờ trống trong 4 bước, xem bảng giá và đội ngũ bác sĩ. Bấm xem thử, rồi lên tên miền riêng.",
  h1: "Mẫu website nha khoa có đặt lịch khám online",
  crumb: "Nha khoa",
  intro: [
    "Đây là mẫu website nha khoa đang chạy thật: bạn có thể bấm đặt lịch, xem bảng giá, xem trang bác sĩ giống hệt khách của phòng khám sẽ thấy. Lịch đặt thử không gửi đi đâu cả.",
    "Ưng thì chúng tôi thay logo, hình ảnh, dịch vụ của phòng khám bạn và đưa lên tên miền riêng.",
  ],
  useLabel: "Dùng mẫu này cho phòng khám",
  featuresTitle: "Mẫu web nha khoa này có gì",
  features: [
    { title: "Đặt lịch khám 4 bước theo giờ trống", text: "Khách chọn dịch vụ, chọn ngày, chọn giờ còn trống rồi để lại thông tin. Giờ đã có người đặt thì không chọn được nữa, lễ tân bớt phải trả lời tin nhắn hỏi lịch." },
    { title: "Bảng giá dịch vụ rõ ràng", text: "Cạo vôi, trám răng, tẩy trắng, niềng răng, implant… Khách xem trước nên đến phòng khám đã sẵn sàng." },
    { title: "Giới thiệu bác sĩ", text: "Ảnh, tên và chuyên môn của từng bác sĩ, yếu tố khách cân nhắc nhiều nhất khi chọn nha khoa." },
    { title: "Ảnh trước – sau và giờ làm việc", text: "Khách kéo thanh để so sánh kết quả điều trị, xem giờ mở cửa từng ngày ngay trên trang." },
    { title: "Tự sửa nội dung", text: "Đổi giá, thêm dịch vụ, cập nhật khuyến mãi mà không cần gọi kỹ thuật." },
    { title: "Chạy mượt trên điện thoại", text: "Có thể gắn chatbot AI trả lời câu hỏi thường gặp (tùy gói)." },
  ],
  fitTitle: "Phù hợp với phòng khám nào",
  fit: [
    "Phòng khám nha khoa tư nhân 1–5 ghế, nha khoa gia đình, phòng khám chuyên niềng răng hoặc implant đang nhận lịch chủ yếu qua Facebook, Zalo và điện thoại.",
    "Mẫu dùng tông sáng, sạch, hợp với phòng khám muốn tạo cảm giác nhẹ nhàng. Nếu thích phong cách hiện đại, đậm màu hơn, xem mẫu Nha khoa, phòng khám hiện đại.",
  ],
  processTitle: "Từ mẫu đến website của phòng khám",
  process: [
    "Xem thử mẫu và gửi yêu cầu qua nút \"Dùng mẫu này\" hoặc Zalo.",
    "Gửi logo, ảnh phòng khám, danh sách dịch vụ và bảng giá.",
    "Chúng tôi dựng web trên tên miền riêng, bạn xem và góp ý.",
    "Bàn giao, hướng dẫn tự sửa nội dung và quản lý lịch hẹn.",
  ],
  faqTitle: "Câu hỏi thường gặp về website nha khoa",
  faqs: [
    { q: "Làm website nha khoa giá bao nhiêu?", a: PRICE_VI },
    { q: "Khách đặt lịch trên web thì phòng khám nhận ở đâu?", a: "Lịch hẹn hiện trong trang quản trị đi kèm website và được báo qua email. Hệ thống chỉ cho đặt vào giờ còn trống nên không bị trùng lịch." },
    { q: "Tôi có tự sửa bảng giá, thêm bác sĩ được không?", a: "Được. Bạn tự sửa chữ, giá, hình ảnh và thêm hoặc bớt dịch vụ trong trang quản trị, không cần biết lập trình." },
    { q: "Website nha khoa có lên Google được không?", a: GOOGLE_VI },
    { q: "Tôi muốn giao diện khác hẳn mẫu thì sao?", a: CUSTOM_VI },
  ],
  alt: {
    desktop: "Mẫu website nha khoa tông sáng trên máy tính, có nút đặt lịch khám",
    mobile: "Mẫu website nha khoa trên điện thoại, màn hình chọn giờ khám còn trống",
  },
};

const SALON_VI: TemplateDetail = {
  title: "Mẫu Website Spa, Salon, Nail Có Đặt Lịch",
  description:
    "Mẫu website spa, salon tóc, tiệm nail chạy thật: bảng giá dịch vụ, khách tự đặt lịch theo giờ trống, không lo trùng giờ. Xem thử rồi lên tên miền riêng.",
  h1: "Mẫu website spa, salon tóc, nail có đặt lịch online",
  crumb: "Spa, salon, nail",
  intro: [
    "Khách của spa và tiệm nail thường hỏi hai câu: \"Giá bao nhiêu?\" và \"Mấy giờ còn chỗ?\". Mẫu website này trả lời cả hai ngay trên web: bảng giá dịch vụ rõ ràng, và khách tự chọn giờ còn trống để đặt lịch.",
    "Bấm xem thử, đặt lịch thử thoải mái vì lịch thử không gửi đi đâu cả.",
  ],
  useLabel: "Dùng mẫu này cho tiệm",
  featuresTitle: "Mẫu web spa, salon này có gì",
  features: [
    { title: "Đặt lịch theo giờ trống, chặn trùng giờ", text: "Khách chỉ chọn được khung giờ còn chỗ theo số ghế của tiệm, tiệm không phải gọi lại xin đổi lịch." },
    { title: "Bảng giá dịch vụ", text: "Gội, cắt, nhuộm, sơn gel, đắp bột, chăm sóc da, massage… chia theo nhóm, kèm thời gian làm, dễ xem trên điện thoại." },
    { title: "Bộ sưu tập ảnh mẫu", text: "Khách xem mẫu móng, mẫu tóc rồi chọn kiểu trước khi đến." },
    { title: "Lịch hẹn báo về trang quản trị và email", text: "Tiệm xem lịch trong ngày ở một chỗ, không phải lục lại tin nhắn." },
    { title: "Tự sửa nội dung", text: "Đổi giá, thêm combo, đăng khuyến mãi theo mùa." },
    { title: "Chatbot AI", text: "Trả lời giá và giờ mở cửa ngoài giờ làm (tùy gói)." },
  ],
  fitTitle: "Phù hợp với tiệm nào",
  fit: [
    "Tiệm nail, salon tóc, spa chăm sóc da và gội đầu dưỡng sinh quy mô 1–10 nhân viên, đang nhận lịch qua Facebook, Zalo, Instagram. Mẫu đang dùng tên mẫu \"Mộc Lan Nail & Spa\", sẽ thay bằng tên, logo, ảnh và bảng giá của tiệm bạn.",
    "Muốn phong cách khác? Xem thêm Tiệm nail sang trọng, Day spa, massage, chăm sóc da hoặc Spa cổ điển, thảo dược.",
  ],
  processTitle: "Từ mẫu đến website của tiệm",
  process: [
    "Xem thử mẫu và gửi yêu cầu qua nút \"Dùng mẫu này\" hoặc Zalo.",
    "Gửi logo, ảnh tiệm, ảnh mẫu móng/tóc, bảng giá và giờ mở cửa.",
    "Chúng tôi dựng web trên tên miền riêng, bạn xem và góp ý.",
    "Bàn giao, hướng dẫn tự sửa giá và quản lý lịch hẹn.",
  ],
  faqTitle: "Câu hỏi thường gặp về website spa, salon, nail",
  faqs: [
    { q: "Làm website cho tiệm nail, spa giá bao nhiêu?", a: PRICE_VI.replace("Tùy số trang và tính năng bạn cần.", "Tùy số trang và tính năng.") },
    { q: "Hai khách đặt cùng một giờ thì sao?", a: "Mỗi khung giờ nhận tối đa đúng số ghế của tiệm. Khi đã đủ chỗ, khách sau sẽ không chọn được giờ đó nữa." },
    { q: "Tiệm có nhiều thợ, khách chọn thợ được không?", a: "Mẫu xếp lịch theo số ghế của tiệm, chưa có bước chọn thợ. Khách muốn làm với thợ nào thì ghi vào ô ghi chú khi đặt lịch." },
    { q: "Tôi đã có fanpage, còn cần website không?", a: "Fanpage giúp tiếp cận khách, website giúp khách tìm thấy bạn trên Google, xem giá và tự đặt lịch mà không phải nhắn tin chờ trả lời. Hai kênh bổ sung cho nhau." },
    { q: "Tôi muốn giao diện khác hẳn mẫu thì sao?", a: CUSTOM_VI },
  ],
  alt: {
    desktop: "Mẫu website spa, salon tóc, nail trên máy tính với bảng giá dịch vụ",
    mobile: "Mẫu website tiệm nail trên điện thoại, màn hình đặt lịch theo giờ trống",
  },
};

const TATTOO_VI: TemplateDetail = {
  title: "Mẫu Website Tiệm Xăm Có Đặt Lịch, Báo Giá",
  description:
    "Mẫu website tiệm xăm chạy thật: tường mẫu lọc theo phong cách, thước ước tính giá theo cỡ hình, khách tự đặt lịch theo giờ trống. Xem thử ngay.",
  h1: "Mẫu website tiệm xăm, studio xăm hình có đặt lịch",
  crumb: "Tiệm xăm",
  intro: [
    "Khách đến tiệm xăm muốn biết ba điều: tiệm xăm đẹp không, hình mình muốn giá khoảng bao nhiêu, và khi nào có lịch. Mẫu website tiệm xăm này đưa cả ba lên web: tường mẫu lọc theo phong cách, thước ước tính giá theo cỡ hình và đặt lịch theo giờ trống.",
    "Bấm xem thử, đặt lịch thử thoải mái vì lịch thử không gửi đi đâu cả.",
  ],
  useLabel: "Dùng mẫu này cho tiệm",
  featuresTitle: "Mẫu web tiệm xăm này có gì",
  features: [
    { title: "Tường mẫu lọc theo phong cách", text: "Khách lọc theo kiểu xăm (ví dụ old school, blackwork, Nhật cổ, màu nước) để xem mẫu của tiệm. Portfolio đẹp là lý do số một khách chọn tiệm." },
    { title: "Thước ước tính giá theo cỡ hình (cm)", text: "Khách kéo thước chọn kích thước và thấy giá tham khảo ngay. Tiệm bớt hẳn tin nhắn \"hình này bao nhiêu\"." },
    { title: "Đặt lịch theo giờ trống", text: "Khách chọn ngày giờ còn trống và để lại ý tưởng hình xăm trong ô ghi chú." },
    { title: "Lịch hẹn báo về trang quản trị và email", text: "Thợ xem lịch, ý tưởng và số điện thoại của khách ở một chỗ." },
    { title: "Tự sửa nội dung", text: "Thêm tác phẩm mới, đổi bảng giá, đăng flash design." },
    { title: "Chạy mượt trên điện thoại", text: "Nơi phần lớn khách tìm tiệm xăm, và có thể gắn chatbot AI (tùy gói)." },
  ],
  fitTitle: "Phù hợp với tiệm nào",
  fit: [
    "Tiệm xăm và studio xăm hình 1–5 thợ, artist xăm tự do có portfolio riêng, tiệm xăm kèm xỏ khuyên. Mẫu đang dùng tên mẫu \"Kim Mực Tattoo\", sẽ thay bằng tên, logo, tác phẩm và bảng giá của tiệm bạn.",
    "Muốn phong cách khác? Xem Tiệm xăm phong cách đường phố (báo đang mở / đã đóng theo giờ thật) hoặc Tiệm xăm, xỏ khuyên.",
  ],
  processTitle: "Từ mẫu đến website của tiệm",
  process: [
    "Xem thử mẫu và gửi yêu cầu qua nút \"Dùng mẫu này\" hoặc Zalo.",
    "Gửi logo, ảnh tác phẩm chia theo phong cách, bảng giá theo kích thước.",
    "Chúng tôi dựng web trên tên miền riêng và cài thước giá theo mức giá của tiệm.",
    "Bàn giao, hướng dẫn tự thêm tác phẩm và quản lý lịch hẹn.",
  ],
  faqTitle: "Câu hỏi thường gặp về website tiệm xăm",
  faqs: [
    { q: "Làm website tiệm xăm giá bao nhiêu?", a: PRICE_VI.replace("Tùy số trang và tính năng bạn cần.", "Tùy số trang và tính năng.") },
    { q: "Thước ước tính giá hoạt động thế nào?", a: "Khách chọn kích thước hình theo cm, web hiện giá tham khảo theo mức giá tiệm cài sẵn. Giá chốt vẫn do thợ báo sau khi xem ý tưởng." },
    { q: "Tôi có tự đăng tác phẩm mới được không?", a: "Được. Bạn tự thêm ảnh và gắn phong cách để ảnh hiện đúng mục lọc, không cần biết lập trình." },
    { q: "Khách có gửi ảnh ý tưởng khi đặt lịch được không?", a: "Form đặt lịch có ô ghi chú để khách tả ý tưởng, vị trí và cỡ hình. Ảnh tham khảo khách gửi tiếp qua Zalo của tiệm." },
    { q: "Website tiệm xăm có lên Google được không?", a: "Có. Mỗi phong cách xăm có thể thành một mục riêng, giúp tiệm xuất hiện khi khách tìm \"xăm blackwork [quận/thành phố]\". Để lên top cần thêm nội dung và thời gian." },
  ],
  alt: {
    desktop: "Mẫu website tiệm xăm trên máy tính với tường mẫu hình xăm",
    mobile: "Mẫu website tiệm xăm trên điện thoại, thước ước tính giá theo cỡ hình",
  },
};

const WRITTEN: Partial<Record<string, Partial<Record<Lang, TemplateDetail>>>> = {
  dental: { vi: DENTAL_VI },
  salon: { vi: SALON_VI },
  tattoo: { vi: TATTOO_VI },
};

// ── Các mẫu còn lại: dựng từ dữ liệu mẫu ──────────────────────────────────

function genericVi(t: ShopTemplate): TemplateDetail {
  const c = t.vi;
  const name = industryVi(c.industry);
  const ind = lower(name);
  return {
    title: `Mẫu Website ${name.charAt(0).toUpperCase()}${name.slice(1)}`,
    description: c.blurb.length > 158 ? `${c.blurb.slice(0, 155).replace(/\s+\S*$/, "")}…` : c.blurb,
    h1: `Mẫu website ${ind}`,
    crumb: c.industry,
    intro: [
      c.blurb,
      "Đây là web mẫu đang chạy thật, bấm xem thử thoải mái vì đơn và lịch đặt thử không gửi đi đâu cả. Ưng thì chúng tôi thay logo, hình ảnh, sản phẩm của bạn và đưa lên tên miền riêng.",
    ],
    useLabel: "Dùng mẫu này",
    featuresTitle: "Mẫu web này có gì",
    features: [
      ...c.features.map((f) => ({ title: f, text: "" })),
      { title: "Tên miền riêng", text: "" },
      { title: "Tự sửa nội dung, giá, hình ảnh", text: "" },
      { title: "Chạy tốt trên điện thoại", text: "" },
    ],
    fitTitle: "Phù hợp với ai",
    fit: [
      `Mẫu dành cho ${ind}, nhất là nơi đang bán hoặc nhận khách chủ yếu qua Facebook, Zalo và điện thoại. Web mẫu đang dùng tên "${t.shopName}", sẽ thay bằng tên, logo, ảnh và nội dung của bạn.`,
    ],
    processTitle: "Từ mẫu đến website của bạn",
    process: [
      "Xem thử mẫu và gửi yêu cầu qua nút \"Dùng mẫu này\" hoặc Zalo.",
      "Gửi logo, hình ảnh, danh sách sản phẩm hoặc dịch vụ và bảng giá.",
      "Chúng tôi dựng web trên tên miền riêng, bạn xem và góp ý.",
      "Bàn giao, hướng dẫn tự sửa nội dung và quản lý đơn, lịch hẹn.",
    ],
    faqTitle: "Câu hỏi thường gặp",
    faqs: [
      { q: "Làm website theo mẫu này giá bao nhiêu?", a: PRICE_VI },
      { q: "Tôi có tự sửa nội dung được không?", a: "Được. Bạn tự sửa chữ, giá, hình ảnh và thêm hoặc bớt sản phẩm, dịch vụ trong trang quản trị, không cần biết lập trình." },
      { q: "Website có lên Google được không?", a: GOOGLE_VI },
      { q: "Tôi muốn giao diện khác hẳn mẫu thì sao?", a: CUSTOM_VI },
    ],
    alt: {
      desktop: `Mẫu website ${ind} trên máy tính`,
      mobile: `Mẫu website ${ind} trên điện thoại`,
    },
  };
}

function genericEn(t: ShopTemplate): TemplateDetail {
  const c = t.en;
  const name = industryEn(c.industry);
  const ind = lower(name);
  return {
    title: `Website Template for ${name}`,
    description: c.blurb.length > 158 ? `${c.blurb.slice(0, 155).replace(/\s+\S*$/, "")}…` : c.blurb,
    h1: `Website template for ${ind}`,
    crumb: c.industry,
    intro: [
      c.blurb,
      "It's a live demo store: try it freely, test orders and bookings aren't sent anywhere. When you're happy, we swap in your logo, photos and products and launch it on your own domain.",
    ],
    useLabel: "Use this template",
    featuresTitle: "What's in this template",
    features: [
      ...c.features.map((f) => ({ title: f, text: "" })),
      { title: "Your own domain", text: "" },
      { title: "Edit text, prices and photos yourself", text: "" },
      { title: "Built for phones", text: "" },
    ],
    fitTitle: "Who it's for",
    fit: [
      `Made for ${ind}, especially businesses selling or taking bookings mostly through Facebook, Zalo and phone calls. The demo uses the name "${t.shopName}"; we replace it with your name, logo, photos and content.`,
    ],
    processTitle: "From template to your website",
    process: [
      "Try the demo and send a request with \"Use this template\" or on Zalo.",
      "Send your logo, photos, product or service list and prices.",
      "We build the site on your own domain; you review and comment.",
      "Handover, with a walkthrough of editing content and managing orders or bookings.",
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "How much does a website from this template cost?", a: PRICE_EN },
      { q: "Can I edit the content myself?", a: "Yes. You edit text, prices and photos and add or remove products or services in the admin, no coding needed." },
      { q: "Will the website show up on Google?", a: GOOGLE_EN },
      { q: "What if I want a completely different design?", a: CUSTOM_EN },
    ],
    alt: {
      desktop: `${name} website template on a desktop screen`,
      mobile: `${name} website template on a phone`,
    },
  };
}

export function templateDetail(key: string, lang: Lang): TemplateDetail | null {
  const t = getTemplate(key);
  if (!t) return null;
  return WRITTEN[key]?.[lang] ?? (lang === "vi" ? genericVi(t) : genericEn(t));
}

/** Alt ảnh thẻ mẫu trên trang danh sách: lấy đúng alt của trang chi tiết */
export function templateAlt(key: string, lang: Lang): { desktop: string; mobile: string } {
  return templateDetail(key, lang)?.alt ?? { desktop: "", mobile: "" };
}
