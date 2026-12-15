import type { Metadata } from "next";
import { localePath, locales, type Locale } from "@/i18n/config";

/** Canonical URL and hreflang links for a page that exists in every language. */
export function alternates(lang: Locale, path: string, opts: { canonicalLang?: Locale } = {}): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l === "zh" ? "zh-Hans" : l] = localePath(l, path);
  languages["x-default"] = localePath("en", path);
  return { canonical: localePath(opts.canonicalLang ?? lang, path), languages };
}

const VISA_SEO_OVERRIDES: Partial<Record<Locale, Record<string, { title: string; description: string }>>> = {
  en: {
    "education-visa": {
      title: "ED Visa Bangkok | Education Visa Thailand",
      description:
        "Need an ED visa in Bangkok? Get help checking eligible study programmes, school documents and application steps. Requirements vary by course and application location.",
    },
  },
  th: {
    "education-visa": {
      title: "ED Visa Thailand | วีซ่าการศึกษาในกรุงเทพฯ",
      description:
        "ต้องการ ED Visa Thailand หรือไม่? เราช่วยตรวจหลักสูตร เอกสารจากสถานศึกษา และขั้นตอนสมัครในกรุงเทพฯ โดยข้อกำหนดขึ้นอยู่กับหลักสูตรและสถานที่ยื่น",
    },
  },
};

/** Returns query-matched SEO text when available without changing the visible page heading. */
export function visaSeoMeta(lang: Locale, slug: string, fallbackTitle: string, fallbackDescription: string) {
  const override = VISA_SEO_OVERRIDES[lang]?.[slug];
  return {
    title: override?.title ?? fallbackTitle,
    description: override?.description ?? fallbackDescription,
  };
}
