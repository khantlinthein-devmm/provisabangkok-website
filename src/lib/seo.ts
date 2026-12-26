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
    "dtv-visa": {
      title: "DTV Visa Agent Bangkok — 5-Year Destination Thailand Visa, ฿500,000 Requirement",
      description:
        "DTV (Destination Thailand Visa) help in Bangkok: 5-year multiple entry, 180 days per stay, ฿500,000 funds. Apply from your home country with police clearance — we prepare your e-Visa file.",
    },
    "thailand-privilege-membership": {
      title: "Thailand Privilege (Elite) Visa — Bronze ฿650,000 Until 31 Dec 2026",
      description:
        "Thailand Privilege membership from ฿650,000 (Bronze, 5 years, closes 31 Dec 2026) to ฿5,000,000 Reserve. Registered agent in Bangkok — free eligibility check.",
    },
    "retirement-visa": {
      title: "Thailand Retirement Visa (Non-O, O-A, O-X) in Bangkok — Requirements & 2026 Guide",
      description:
        "Thailand retirement visa help in Bangkok: Non-O, O-A & O-X, ฿800,000 deposit or ฿65,000/month income, age 50+. First-time and renewal support with 7 top retirement cities.",
    },
    "long-term-resident-visa": {
      title: "Thailand LTR Visa (10-Year) — BOI Categories, Income & Cost",
      description:
        "Thailand LTR Visa (10-year) guide: 4 BOI categories, income & investment rules, ฿50,000 government fee, insurance, and Bangkok eligibility screening.",
    },
    "business-visa": {
      title: "Non-B Business Visa & Work Permit in Bangkok — Requirements & WP3 Guide",
      description:
        "Trusted business visa consultant and service in Thailand. Full support for Non-Immigrant B visa, WP3 approval, Work Permit, and company documents in Bangkok.",
    },
    "marriage-visa": {
      title: "Thai Marriage Visa (Non-O) in Bangkok — ฿400,000 Requirement & Documents",
      description:
        "Thai Marriage Visa (Non-O) in Bangkok: ฿400,000 bank deposit or ฿40,000/month income. Eligibility, document checklist, work permit rules, FAQ, and free consultation.",
    },
    "education-visa": {
      title: "Thailand Education (ED) Visa in Bangkok — Requirements & Application Support",
      description:
        "Apply or extend your Thailand Education (ED) Visa in Bangkok for language study or Muay Thai. Accredited schools, document checklist, and free consultation.",
    },
  },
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
