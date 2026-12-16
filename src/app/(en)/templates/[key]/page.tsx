import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TemplateDetailPage from "@/components/templates/TemplateDetailPage";
import { templateDetailMetadata } from "@/lib/templateMeta";
import { TEMPLATES, getTemplate } from "@/lib/templates";

const LANG = "en" as const;

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ key: t.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const { key } = await params;
  return getTemplate(key) ? templateDetailMetadata(key, LANG) : {};
}

export default async function Page({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!getTemplate(key)) notFound();
  return <TemplateDetailPage tplKey={key} lang={LANG} />;
}
