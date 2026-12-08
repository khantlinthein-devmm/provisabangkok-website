import type { Metadata } from "next";
import Link from "next/link";
import NinetyDay from "@/components/tools/NinetyDay";
import ToolPage from "@/components/tools/ToolPage";
import { getDictionary, localeInfo, localePath, type Locale } from "@/i18n";
import { alternates } from "@/lib/seo";

export async function generateMetadata(props: PageProps<"/[lang]/90-day-report-calculator">): Promise<Metadata> {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);
  const t = dict.tools.report;
  return { title: t.title, description: t.short, alternates: alternates(lang as Locale, "/90-day-report-calculator/") };
}

export default async function Page(props: PageProps<"/[lang]/90-day-report-calculator">) {
  const lang = (await props.params).lang as Locale;
  const dict = await getDictionary(lang);
  const relatedVisas = (["retirement-visa", "business-visa", "education-visa", "marriage-visa"] as const).map((slug) => ({
    slug,
    title: dict.visas[slug].title,
  }));
  return (
    <ToolPage lang={lang} dict={dict} tool="report">
      <NinetyDay
        t={dict.tools.report}
        common={{ chatLine: dict.common.chatLine, whatsapp: dict.common.whatsapp }}
        dateLocale={localeInfo[lang].dateLocale}
        helpHref={localePath(lang, "/book-consultation/")}
      />
      <div className="mt-12 border-t border-line pt-8">
        <p className="label text-accent">{dict.nav.visas}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {relatedVisas.map((v) => (
            <Link
              key={v.slug}
              href={localePath(lang, `/${v.slug}/`)}
              className="rounded border border-line bg-paper-2 px-4 py-2 text-sm transition hover:border-gold hover:text-accent"
            >
              {v.title} →
            </Link>
          ))}
        </div>
      </div>
    </ToolPage>
  );
}
