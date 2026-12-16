import React from "react";
import { GROUPS } from "@/lib/templateGroups";
import { TEMPLATE_ANCHORS } from "@/lib/templateLinks";
import { TEMPLATES, type Lang } from "@/lib/templates";
import styles from "./TemplateLinks.module.css";

const T = {
  vi: {
    base: "/vi/templates",
    eyebrow: "Mẫu web theo ngành",
    title: "Mẫu website dùng thử ngay, theo đúng ngành của bạn",
    lead: "Mỗi mẫu là một web chạy thật: bấm xem, đặt hàng hoặc đặt lịch thử, ưng thì đưa lên tên miền riêng.",
    all: (n: number) => `Xem tất cả ${n} mẫu web`,
  },
  en: {
    base: "/templates",
    eyebrow: "Templates by industry",
    title: "Website templates you can try today, built for your industry",
    lead: "Every template is a live site: browse it, place a test order or booking, then launch it on your own domain.",
    all: (n: number) => `See all ${n} templates`,
  },
} as const;

/**
 * Khối link tới trang Mẫu và trang chi tiết từng mẫu, chữ link theo từ khoá ngành ("mẫu website nha khoa").
 * Dùng ở trang chủ và trang dịch vụ Web Development, E-commerce. `compact` cho cột nội dung hẹp của trang dịch vụ.
 */
export default function TemplateLinks({ lang, compact = false, headingLevel = 2 }: { lang: Lang; compact?: boolean; headingLevel?: 2 | 3 }) {
  const t = T[lang];
  const shown = new Set(TEMPLATES.map((x) => x.key));
  const groups = GROUPS.map((g) => ({ ...g, keys: g.keys.filter((k) => shown.has(k) && TEMPLATE_ANCHORS[k]) })).filter((g) => g.keys.length);
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <div className={`${styles.box} ${compact ? styles.compact : ""}`}>
      <div className={styles.head}>
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <H className={styles.title}>{t.title}</H>
        <p className={styles.lead}>{t.lead}</p>
      </div>
      <div className={styles.groups}>
        {groups.map((g) => (
          <div key={g.id} className={styles.group}>
            <p className={styles.groupTitle}>{g[lang].title}</p>
            <ul>
              {g.keys.map((k) => (
                <li key={k}>
                  <a href={`${t.base}/${k}`}>{TEMPLATE_ANCHORS[k][lang]}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <a href={t.base} className={styles.all}>
        {t.all(TEMPLATES.length)} →
      </a>
    </div>
  );
}
