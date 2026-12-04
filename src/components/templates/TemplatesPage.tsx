import React from "react";
import BlogShell from "@/components/blog/BlogShell";
import { COMPANY } from "@/lib/company";
import { TEMPLATES, demoUrl, type Lang, type ShopTemplate } from "@/lib/templates";
import styles from "./templates.module.css";

const T = {
  vi: {
    base: "/vi/templates",
    alt: "/templates",
    contact: "/vi/#contact",
    title: "Mẫu web bán hàng, bấm vào là dùng thử",
    note: "Web mẫu chạy thật: thêm giỏ, đặt lịch, đặt hàng như web thật. Đơn đặt thử không được gửi đi đâu cả.",
    count: (n: number) => `${n} mẫu`,
    filter: "Xem theo ngành",
    allTpl: "Tất cả",
    demoOf: "Web mẫu",
    preview: "Xem thử",
    use: "Dùng mẫu này",
    allTitle: "Mẫu nào cũng có",
    all: ["Tên miền riêng", "App quản lý đơn", "Chatbot AI (tuỳ gói)", "Chuyển khoản VietQR", "Tự sửa nội dung", "Chạy tốt trên điện thoại"],
    ctaTitle: "Chưa thấy mẫu hợp với shop của bạn?",
    ctaText: "Gửi ngành hàng và vài web bạn thích, bên mình đề xuất mẫu gần nhất hoặc làm giao diện riêng theo thương hiệu.",
    ctaZalo: "Nhắn Zalo",
    ctaBook: "Đặt lịch tư vấn",
    other: { title: "Ngành khác", text: "Các mẫu dùng được cho nhiều ngành." },
  },
  en: {
    base: "/templates",
    alt: "/vi/templates",
    contact: "/#contact",
    title: "Online store templates you can try right now",
    note: "Every demo is a live store: add to cart, book, check out like the real thing. Test orders are not sent anywhere.",
    count: (n: number) => `${n} templates`,
    filter: "Browse by industry",
    allTpl: "All",
    demoOf: "Demo store",
    preview: "Try it",
    use: "Use this template",
    allTitle: "Included with every template",
    all: ["Your own domain", "Order app", "AI chatbot (plan dependent)", "VietQR bank transfer", "Edit it yourself", "Built for phones"],
    ctaTitle: "Don't see a fit for your shop?",
    ctaText: "Tell us your industry and a few sites you like. We'll point you to the closest template or design one around your brand.",
    ctaZalo: "Message us on Zalo",
    ctaBook: "Book a call",
    other: { title: "More templates", text: "Templates that work across industries." },
  },
} as const;

/** Nhóm ngành trên trang Mẫu. Mẫu mới chưa xếp nhóm sẽ tự vào nhóm "Ngành khác" ở cuối. */
const GROUPS: Array<{ id: string; keys: string[]; vi: { title: string; text: string }; en: { title: string; text: string } }> = [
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

function groupTemplates(lang: Lang) {
  const used = new Set<string>();
  const groups = GROUPS.map((g) => {
    const items = g.keys.map((k) => TEMPLATES.find((tpl) => tpl.key === k)).filter((tpl): tpl is ShopTemplate => Boolean(tpl));
    items.forEach((tpl) => used.add(tpl.key));
    return { id: g.id, ...g[lang], items };
  });
  const rest = TEMPLATES.filter((tpl) => !used.has(tpl.key));
  if (rest.length) groups.push({ id: "khac", ...T[lang].other, items: rest });
  return groups.filter((g) => g.items.length > 0);
}

/**
 * Trang danh sách mẫu, chia theo ngành. Thanh chọn ngành dính dưới thanh menu để nhảy nhanh tới nhóm cần xem.
 * Máy tính: tên nhóm cột trái (dính khi cuộn), thẻ mẫu 2 cột bên phải. Điện thoại: 2 cột, chỉ hiện ảnh khổ điện thoại.
 */
export default function TemplatesPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const groups = groupTemplates(lang);
  // Tường ảnh chạy chậm phía sau đầu trang: ảnh điện thoại của các mẫu, chia 4 cột
  const wall = [0, 1, 2, 3].map((c) => TEMPLATES.filter((_, i) => i % 4 === c));
  let index = 0;

  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.title,
    itemListElement: TEMPLATES.map((tpl, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${tpl[lang].industry}: ${tpl.shopName}`,
      url: `https://ticosystem.com${t.base}/${tpl.key}`,
    })),
  };

  return (
    <BlogShell lang={lang} altHref={t.alt}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />

      <section className={styles.hero}>
        <div className={styles.wall} aria-hidden="true">
          {wall.map((col, c) => (
            <div key={c} className={styles.wallCol}>
              <div className={styles.wallTrack}>
                {/* Lặp danh sách 2 lần để vòng chạy nối liền */}
                {[...col, ...col].map((tpl, i) => (
                  <img key={`${tpl.key}-${i}`} src={`/templates/${tpl.key}-mobile.webp`} alt="" width={390} height={844} decoding="async" />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <p className={styles.count}>{t.count(TEMPLATES.length)}</p>
            <h1>{t.title}</h1>
            <p className={styles.note}>{t.note}</p>
          </div>
          <aside className={styles.included} aria-labelledby="tpl-all">
            <h2 id="tpl-all">{t.allTitle}</h2>
            <ul>
              {t.all.map((title) => (
                <li key={title}>{title}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <nav className={styles.filter} aria-label={t.filter}>
        <div className={`container ${styles.filterInner}`}>
          <a href="#top" className={styles.chip}>
            {t.allTpl} <span>{TEMPLATES.length}</span>
          </a>
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className={styles.chip}>
              {g.title} <span>{g.items.length}</span>
            </a>
          ))}
        </div>
      </nav>

      <div className={`container ${styles.top}`} id="top">
        {groups.map((g) => (
          <section key={g.id} id={g.id} className={styles.group} aria-labelledby={`h-${g.id}`}>
            <header className={styles.groupHead}>
              <h2 id={`h-${g.id}`}>{g.title}</h2>
              <p className={styles.groupCount}>{t.count(g.items.length)}</p>
              <p className={styles.groupText}>{g.text}</p>
            </header>

            <ul className={styles.grid}>
              {g.items.map((tpl) => {
                const eager = index++ < 4;
                const host = new URL(demoUrl(tpl)).host;
                const href = `${t.base}/${tpl.key}`;
                const copy = tpl[lang];
                return (
                  <li key={tpl.key} id={tpl.key} className={styles.card}>
                    <a href={href} className={styles.stage} aria-label={`${t.preview}: ${copy.industry}, ${tpl.shopName}`}>
                      <span className={styles.browser}>
                        <span className={styles.address}>{host}</span>
                        <img src={`/templates/${tpl.key}-desktop.webp`} alt="" width={1200} height={750} loading={eager ? "eager" : "lazy"} />
                      </span>
                      <span className={styles.phone}>
                        <img src={`/templates/${tpl.key}-mobile.webp`} alt="" width={390} height={844} loading={eager ? "eager" : "lazy"} />
                      </span>
                    </a>
                    <div className={styles.body}>
                      <h3>
                        <a href={href}>{copy.industry}</a>
                      </h3>
                      <p className={styles.shop}>
                        {t.demoOf}: {tpl.shopName}
                      </p>
                      {copy.features[0] && <p className={styles.feature}>{copy.features[0]}</p>}
                      <div className={styles.actions}>
                        <a href={href} className={`${styles.btn} ${styles.btnSm} ${styles.btnPrimary}`}>
                          {t.preview}
                        </a>
                        <a href={t.contact} className={styles.useLink}>
                          {t.use}
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <section className={styles.cta} aria-labelledby="tpl-cta">
          <div>
            <h2 id="tpl-cta">{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
          </div>
          <div className={styles.ctaActions}>
            <a href={COMPANY.zalo} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnSun}`}>
              {t.ctaZalo}
            </a>
            <a href={t.contact} className={`${styles.btn} ${styles.btnOnDark}`}>
              {t.ctaBook}
            </a>
          </div>
        </section>
      </div>
    </BlogShell>
  );
}
