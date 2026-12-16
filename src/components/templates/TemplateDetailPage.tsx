import React from "react";
import BlogShell from "@/components/blog/BlogShell";
import { COMPANY } from "@/lib/company";
import { templateDetail } from "@/lib/templateDetail";
import { siblingsOf } from "@/lib/templateGroups";
import { demoUrl, getTemplate, type Lang } from "@/lib/templates";
import styles from "./templates.module.css";

const SITE = "https://ticosystem.com";

const T = {
  vi: {
    home: "/vi",
    homeLabel: "Trang chủ",
    list: "/vi/templates",
    listLabel: "Mẫu web",
    alt: (key: string) => `/templates/${key}`,
    preview: (key: string) => `/vi/templates/${key}/xem-thu`,
    contact: (key: string) => `/vi/?template=${key}#contact`,
    try: "Xem thử web mẫu",
    tryFull: "Xem thử toàn màn hình",
    demoNote: "Web mẫu chạy thật, đơn và lịch đặt thử không gửi đi đâu cả.",
    demoOf: "Web mẫu",
    shotsTitle: "Giao diện trên máy tính và điện thoại",
    related: "Mẫu khác cùng nhóm",
    allTemplates: "Xem tất cả mẫu web",
    service: { href: "/vi/services/web-development", label: "Dịch vụ thiết kế web" },
    chatbot: { href: "/vi/services/ai-chatbots", label: "Dịch vụ chatbot AI" },
    ctaTitle: "Muốn có website như thế này?",
    ctaText: "Nhắn Zalo hoặc để lại lời nhắn, chúng tôi trả lời trong giờ làm việc và gửi báo giá bằng văn bản.",
    zalo: "Nhắn Zalo",
    view: "Xem mẫu",
  },
  en: {
    home: "/",
    homeLabel: "Home",
    list: "/templates",
    listLabel: "Templates",
    alt: (key: string) => `/vi/templates/${key}`,
    preview: (key: string) => `/templates/${key}/demo`,
    contact: (key: string) => `/?template=${key}#contact`,
    try: "Try the demo",
    tryFull: "Open the full-screen demo",
    demoNote: "A live demo store. Test orders and bookings aren't sent anywhere.",
    demoOf: "Demo store",
    shotsTitle: "On desktop and on phones",
    related: "More templates in this group",
    allTemplates: "See all templates",
    service: { href: "/services/web-development", label: "Web development service" },
    chatbot: { href: "/services/ai-chatbots", label: "AI chatbot service" },
    ctaTitle: "Want a website like this?",
    ctaText: "Message us on Zalo or leave a note. We reply during business hours and send a written quote.",
    zalo: "Message us on Zalo",
    view: "View template",
  },
} as const;

/** Dịch vụ chatbot là link phù hợp hơn cho nhóm spa/salon (tài liệu SEO), các nhóm khác dẫn về dịch vụ thiết kế web */
const CHATBOT_LINK = new Set(["salon", "nailgold", "dayspa", "spablush"]);

/**
 * Trang chi tiết một mẫu: nội dung cho người đọc và Google (H1, tính năng, phù hợp với ai, quy trình, câu hỏi thường gặp),
 * nút mở web mẫu chạy thật toàn màn hình ở /xem-thu (/demo). Kèm schema BreadcrumbList + FAQPage, nội dung trùng chữ trên trang.
 */
export default function TemplateDetailPage({ tplKey, lang }: { tplKey: string; lang: Lang }) {
  const tpl = getTemplate(tplKey)!;
  const d = templateDetail(tplKey, lang)!;
  const t = T[lang];
  const pageUrl = `${SITE}${lang === "vi" ? "/vi" : ""}/templates/${tpl.key}`;
  const host = new URL(demoUrl(tpl)).host;
  const siblings = siblingsOf(tpl.key);
  const extraLink = CHATBOT_LINK.has(tpl.key) ? t.chatbot : t.service;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.homeLabel, item: `${SITE}${t.home === "/" ? "" : t.home}` },
        { "@type": "ListItem", position: 2, name: t.listLabel, item: `${SITE}${t.list}` },
        { "@type": "ListItem", position: 3, name: d.crumb, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <BlogShell lang={lang} altHref={t.alt(tpl.key)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className={styles.dHero}>
        <div className={`container ${styles.dHeroInner}`}>
          <div className={styles.dHeroText}>
            <nav aria-label="Breadcrumb">
              <ol className={styles.crumbs}>
                <li>
                  <a href={t.home}>{t.homeLabel}</a>
                </li>
                <li>
                  <a href={t.list}>{t.listLabel}</a>
                </li>
                <li aria-current="page">{d.crumb}</li>
              </ol>
            </nav>
            <h1>{d.h1}</h1>
            {d.intro.map((p) => (
              <p key={p} className={styles.dLead}>
                {p}
              </p>
            ))}
            <div className={styles.dActions}>
              <a href={t.preview(tpl.key)} className={`${styles.btn} ${styles.btnPrimary}`}>
                {t.try}
              </a>
              <a href={t.contact(tpl.key)} className={`${styles.btn} ${styles.btnGhost}`}>
                {d.useLabel}
              </a>
            </div>
            <p className={styles.dNote}>
              {t.demoOf}: {tpl.shopName} · {host}
            </p>
          </div>

          <a href={t.preview(tpl.key)} className={styles.dShots} aria-label={`${t.tryFull}: ${tpl.shopName}`}>
            <span className={styles.dBrowser}>
              <span className={styles.address}>{host}</span>
              <img src={`/templates/${tpl.key}-desktop.webp`} alt={d.alt.desktop} width={1200} height={750} fetchPriority="high" />
            </span>
            <span className={styles.dPhone}>
              <img src={`/templates/${tpl.key}-mobile.webp`} alt={d.alt.mobile} width={390} height={844} />
            </span>
          </a>
        </div>
      </section>

      <div className="container">
        <section className={styles.dSection} aria-labelledby="d-features">
          <h2 id="d-features">{d.featuresTitle}</h2>
          <ul className={`${styles.dFeatures} ${d.features.some((f) => f.text) ? "" : styles.dFeaturesCompact}`}>
            {d.features.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                {f.text && <p>{f.text}</p>}
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.dTwo}>
          <section className={styles.dSection} aria-labelledby="d-fit">
            <h2 id="d-fit">{d.fitTitle}</h2>
            {d.fit.map((p) => (
              <p key={p} className={styles.dText}>
                {p}
              </p>
            ))}
          </section>

          <section className={styles.dSection} aria-labelledby="d-process">
            <h2 id="d-process">{d.processTitle}</h2>
            <ol className={styles.dSteps}>
              {d.process.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
        </div>

        <section className={styles.dTry} aria-label={t.tryFull}>
          <p>{t.demoNote}</p>
          <a href={t.preview(tpl.key)} className={`${styles.btn} ${styles.btnPrimary}`}>
            {t.tryFull}
          </a>
        </section>

        <section className={styles.dSection} aria-labelledby="d-faq">
          <h2 id="d-faq">{d.faqTitle}</h2>
          <div className={styles.dFaq}>
            {d.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.dSection} aria-labelledby="d-related">
          <h2 id="d-related">{siblings.length ? t.related : t.allTemplates}</h2>
          {siblings.length > 0 && (
            <ul className={styles.dRelated}>
              {siblings.map((s) => (
                <li key={s.key}>
                  <a href={`${t.list}/${s.key}`}>
                    <img src={`/templates/${s.key}-desktop.webp`} alt="" width={1200} height={750} loading="lazy" />
                    <strong>{s[lang].industry}</strong>
                    <span>
                      {t.demoOf}: {s.shopName}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className={styles.dLinks}>
            <a href={t.list}>{t.allTemplates}</a>
            <a href={extraLink.href}>{extraLink.label}</a>
          </p>
        </section>

        <section className={styles.cta} aria-labelledby="d-cta">
          <div>
            <h2 id="d-cta">{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
          </div>
          <div className={styles.ctaActions}>
            <a href={COMPANY.zalo} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnSun}`}>
              {t.zalo}
            </a>
            <a href={t.contact(tpl.key)} className={`${styles.btn} ${styles.btnOnDark}`}>
              {d.useLabel}
            </a>
          </div>
        </section>
      </div>
    </BlogShell>
  );
}
