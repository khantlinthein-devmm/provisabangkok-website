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
