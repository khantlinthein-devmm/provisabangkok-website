import type { Metadata } from "next";
import NinetyDay from "@/components/tools/NinetyDay";
import ToolPage from "@/components/tools/ToolPage";
import { getDictionary, localeInfo, localePath, type Locale } from "@/i18n";
import { alternates } from "@/lib/seo";

export async function generateMetadata(props: PageProps<"/[lang]/90-day-report-calculator">): Promise<Metadata> {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);
  const t = dict.tools.report;
  const title =
    lang === "en"
      ? { absolute: "Thailand 90-Day Report Calculator (TM.47) – Check Your Due Date" }
      : lang === "th"
        ? { absolute: "คำนวณวันรายงานตัว 90 วัน (ตม.47) – เช็กกำหนดยื่นฟรี | Pro Visa Bangkok" }
        : lang === "ko"
          ? { absolute: "태국 90일 거주 신고 계산기 (TM.47) – 신고 기한 무료 확인" }
          : t.title;
  const description =
    lang === "en"
      ? "Free Thailand 90-day report calculator (90 days report / TM.47). Enter your arrival date to get exact due dates, 15-day early & 7-day grace windows, plus calendar reminders."
      : lang === "th"
        ? "เครื่องคำนวณวันรายงานตัว 90 วัน (ตม.47) ฟรี ใส่วันเข้าประเทศเพื่อดูวันครบกำหนด ช่วงยื่นล่วงหน้า 15 วันถึงหลังกำหนด 7 วัน พร้อมตั้งเตือนปฏิทินได้ทันที"
        : lang === "ko"
          ? "태국 90일 신고(TM.47) 무료 계산기. 입국일을 입력하면 정확한 신고 기한과 사전 15일~사후 7일 접수 기간을 바로 확인할 수 있습니다."
          : t.short;
  return {
    title,
    description,
    alternates: alternates(lang as Locale, "/90-day-report-calculator/"),
  };
}

export default async function Page(props: PageProps<"/[lang]/90-day-report-calculator">) {
  const lang = (await props.params).lang as Locale;
  const dict = await getDictionary(lang);
  return (
    <ToolPage lang={lang} dict={dict} tool="report">
      <NinetyDay t={dict.tools.report} dateLocale={localeInfo[lang].dateLocale} helpHref={localePath(lang, "/book-consultation/")} />
    </ToolPage>
  );
}
