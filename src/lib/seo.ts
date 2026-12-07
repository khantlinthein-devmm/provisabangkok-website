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
  th: {
    "education-visa": {
      title: "วีซ่าการศึกษา (ED Visa Thailand) รับทำและต่อวีซ่านักเรียนในกรุงเทพฯ",
      description:
        "บริการรับทำและต่อวีซ่าการศึกษา ED Visa Thailand (Education Visa Bangkok) แนะนำสถาบันที่รับรอง เตรียมเอกสารครบ จบในที่เดียว ปรึกษาฟรี ตอบไวใน 15 นาที",
    },
    "thailand-privilege-membership": {
      title: "Thailand Privilege Visa (Elite Visa) ตัวแทนจดทะเบียนอย่างเป็นทางการ",
      description:
        "สมัครบัตร Thailand Privilege Card / Thailand Elite Visa กับตัวแทนจดทะเบียนอย่างเป็นทางการ พำนักในไทย 5–20 ปี ดูแลเอกสารครบทุกขั้นตอน ปรึกษาฟรี",
    },
    "dtv-visa": {
      title: "DTV Visa Thailand คืออะไร? รับทำวีซ่า 5 ปี (Destination Thailand Visa)",
      description:
        "สรุปเงื่อนไข ค่าธรรมเนียม และบริการรับทำ DTV Visa Thailand วีซ่า 5 ปีในไทย สำหรับคนทำงานทางไกล Digital Nomad และ Soft Power ปรึกษาฟรี",
    },
  },
};

/** Returns query-matched SEO title/description overrides when available, falling back to UI copy. */
export function visaSeoMeta(lang: Locale, slug: string, fallbackTitle: string, fallbackDescription: string) {
  const override = VISA_SEO_OVERRIDES[lang]?.[slug];
  return {
    title: override?.title ?? fallbackTitle,
    description: override?.description ?? fallbackDescription,
  };
}
