"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import { trackEvent } from "@/components/Analytics";
import { site } from "@/lib/site";

type Props = {
  lang: string;
  eyebrow: string;
  heading: string;
  intro: string;
  bookHref: string;
  bookLabel: string;
  lineLabel: string;
  whatsappLabel: string;
  source: string;
};

/** Inline contact CTA box with GA4 event tracking for articles and tool pages. */
export default function InlineContactCta({
  lang,
  eyebrow,
  heading,
  intro,
  bookHref,
  bookLabel,
  lineLabel,
  whatsappLabel,
  source,
}: Props) {
  return (
    <div lang={lang} className="mt-12 rounded border border-gold/60 bg-paper-2 p-6 md:p-8">
      <p className="label text-accent">{eyebrow}</p>
      <h2 className="h-display mt-2 text-2xl md:text-3xl">{heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{intro}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          href={bookHref}
          onClick={() => trackEvent("click_book", source, "Book Consultation")}
          className="btn"
        >
          {bookLabel} <Arrow />
        </Link>
        <a
          href={site.line}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("click_line", source, "LINE")}
          className="inline-flex items-center justify-center rounded bg-[#06c755] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#05b34c]"
        >
          {lineLabel}
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("click_whatsapp", source, "WhatsApp")}
          className="inline-flex items-center justify-center rounded bg-[#25d366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20bd5a]"
        >
          {whatsappLabel}
        </a>
        <a
          href={`tel:${site.phoneIntl}`}
          onClick={() => trackEvent("click_call", source, site.phoneIntl)}
          className="btn-ghost tabular-nums"
        >
          {site.phone}
        </a>
      </div>
    </div>
  );
}
