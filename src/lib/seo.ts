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
    "muay-thai-education-visa": {
      title: "Muay Thai Education (ED) Visa Thailand — Accredited Gyms & DTV Option",
      description:
        "Apply for a Muay Thai ED Visa or 5-year Soft Power DTV in Bangkok. Accredited gyms, enrollment documents, eligibility check, and free consultation.",
    },
    "follower-visa": {
      title: "Thailand Dependent / Follower Visa (Non-O) in Bangkok — Spouse & Child Guide",
      description:
        "Non-O Follower (Dependent) Visa help in Bangkok for spouses and unmarried children under 20 of eligible visa holders. Full document checklist and free screening.",
    },
    "smart-visa": {
      title: "Thailand SMART Visa (BOI) — Talent, Investor, Executive & Startup Guide",
      description:
        "Thailand SMART Visa support in Bangkok for S-curve talent (T), investors (I), executives (E), startups (S), and dependents (O). Work without a separate work permit.",
    },
  },
  ru: {
    "retirement-visa": {
      title: "Пенсионная виза в Таиланд (Non-O, O-A, O-X) — Условия и помощь в Бангкоке",
      description:
        "Оформление и продление пенсионной визы в Таиланд для заявителей 50+: депозит 800 000 бат или доход 65 000 бат/мес. Сравнение Non-O, O-A и O-X, бесплатная консультация.",
    },
  },
  th: {
    "education-visa": {
      title: "ED Visa Thailand | วีซ่าการศึกษาในกรุงเทพฯ",
      description:
        "ต้องการ ED Visa Thailand หรือไม่? เราช่วยตรวจหลักสูตร เอกสารจากสถานศึกษา และขั้นตอนสมัครในกรุงเทพฯ โดยข้อกำหนดขึ้นอยู่กับหลักสูตรและสถานที่ยื่น",
    },
    "retirement-visa": {
      title: "วีซ่าเกษียณอายุ (Non-O, O-A, O-X) กรุงเทพฯ — เกณฑ์ 800,000 บาท",
      description:
        "รับทำและต่อวีซ่าเกษียณอายุในไทย Non-O, O-A และ O-X อายุ 50 ปีขึ้นไป เงินฝาก 800,000 บาท หรือรายได้ 65,000 บาท/เดือน ปรึกษาฟรีในกรุงเทพฯ",
    },
    "thailand-privilege-membership": {
      title: "Thailand Privilege (Elite Visa) — Bronze 650,000 บาท ถึง 31 ธ.ค. 2026",
      description:
        "ตัวแทนจดทะเบียนบัตร Thailand Privilege (Elite Visa) ในกรุงเทพฯ แพ็กเกจ 5–20 ปี Bronze 650,000 บาท (ปิดรับ 31 ธ.ค. 2026) ถึง Reserve 5 ล้านบาท ปรึกษาฟรี",
    },
    "long-term-resident-visa": {
      title: "วีซ่า LTR ไทย (10 ปี) — BOI เกณฑ์รายได้ ค่าธรรมเนียม 50,000 บาท",
      description:
        "คู่มือและบริการยื่นวีซ่า LTR Thailand 10 ปี ครบทั้ง 4 กลุ่ม BOI ค่าธรรมเนียมรัฐ 50,000 บาท รายงานตัวปีละครั้ง ประเมินคุณสมบัติฟรีในกรุงเทพฯ",
    },
    "dtv-visa": {
      title: "รับทำ DTV Visa Thailand 5 ปี — ทุนทรัพย์ 500,000 บาท อัปเดต 2026",
      description:
        "บริการเตรียมเอกสาร DTV Visa (Destination Thailand Visa) 5 ปี อยู่ได้ครั้งละ 180 วัน ทุนทรัพย์ 500,000 บาท อัปเดตเกณฑ์ยื่น e-Visa และใบรับรองความประพฤติปี 2026",
    },
    "business-visa": {
      title: "วีซ่าธุรกิจ Non-B และ Work Permit กรุงเทพฯ — ครบทุกขั้นตอน WP3",
      description:
        "ที่ปรึกษาวีซ่าธุรกิจ Non-Immigrant B, เอกสารบริษัท, ใบขออนุญาต WP3 และ Work Permit ในกรุงเทพฯ ดูแลครบจบในที่เดียว ปรึกษาฟรี",
    },
    "marriage-visa": {
      title: "วีซ่าแต่งงาน (Non-O) กรุงเทพฯ — เงินฝาก 400,000 บาท & เอกสารครบ",
      description:
        "รับทำและต่อวีซ่าแต่งงาน Non-O สำหรับคู่สมรสชาวไทย เงินฝาก 400,000 บาท หรือรายได้ 40,000 บาท/เดือน พร้อมคำแนะนำเรื่อง Work Permit ปรึกษาฟรี",
    },
    "muay-thai-education-visa": {
      title: "วีซ่าเรียนมวยไทย (ED Visa / DTV Soft Power) กรุงเทพฯ",
      description:
        "บริการสมัครวีซ่าเรียนมวยไทย ED Visa และ DTV Soft Power กับค่ายมวยที่ได้รับรอง เตรียมเอกสารครบถ้วน ปรึกษาฟรีในกรุงเทพฯ",
    },
    "follower-visa": {
      title: "วีซ่าผู้ติดตาม (Non-O Dependent) กรุงเทพฯ — คู่สมรสและบุตร",
      description:
        "บริการยื่นวีซ่าผู้ติดตาม Non-O สำหรับคู่สมรสและบุตรที่ยังไม่สมรสอายุต่ำกว่า 20 ปีของผู้ถือวีซ่าที่เข้าเกณฑ์ ดูแลเอกสารครบ ปรึกษาฟรี",
    },
    "smart-visa": {
      title: "วีซ่า SMART Visa (BOI) — ผู้เชี่ยวชาญ นักลงทุน ผู้บริหาร สตาร์ทอัพ",
      description:
        "บริการวางแผนและยื่น SMART Visa สำหรับอุตสาหกรรมเป้าหมาย S-curve กลุ่ม T, I, E, S และผู้ติดตาม (O) ไม่ต้องขอ Work Permit แยก ปรึกษาฟรี",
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
