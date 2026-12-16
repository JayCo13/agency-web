import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TemplatePreview from "@/components/templates/TemplatePreview";
import { PREVIEW_COPY } from "@/components/templates/previewCopy";
import { templatePreviewMetadata } from "@/lib/templateMeta";
import { TEMPLATES, demoUrl, getTemplate } from "@/lib/templates";

const LANG = "en" as const;

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ key: t.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const { key } = await params;
  return getTemplate(key) ? templatePreviewMetadata(key, LANG) : {};
}

/** Web mẫu chạy thật toàn màn hình (không index; nội dung để Google đọc nằm ở trang chi tiết) */
export default async function Page({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const tpl = getTemplate(key);
  if (!tpl) notFound();
  // copy truyền vào component client: bỏ hàm contactFor (không gửi hàm qua ranh giới server/client được)
  const { contactFor, ...copy } = PREVIEW_COPY[LANG];
  return (
    <TemplatePreview
      url={demoUrl(tpl)}
      title={tpl.shopName}
      industry={tpl[LANG].industry}
      backHref={`${copy.base}/${tpl.key}`}
      useHref={contactFor(tpl.key)}
      copy={copy}
    />
  );
}
