import { localePath, type Locale } from "@/i18n/config";
import { site } from "@/lib/site";
import type { Post } from "@/lib/content";

// schema.org structured data (JSON-LD) so search engines understand the business and pages.
// Test changes with https://search.google.com/test/rich-results

const abs = (path: string) => new URL(path, site.url).toString();
const businessId = `${site.url}/#business`;

/** The office itself, shown on every page. */
export function businessSchema(lang: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": businessId,
    name: site.name,
    description,
    url: abs(localePath(lang, "/")),
    logo: abs("/brand/logo.png"),
    image: abs("/images/hero.webp"),
    telephone: site.phoneIntl,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: "Suan Luang, Bangkok",
      postalCode: "10250",
      addressCountry: "TH",
    },
    hasMap: site.mapUrl,
    areaServed: { "@type": "Country", name: "Thailand" },
    knowsLanguage: ["en", "th", "ru", "zh", "ko"],
    sameAs: [site.facebook, site.line, site.whatsapp],
  };
}

/** Home > section > page trail. */
export function breadcrumbSchema(lang: Locale, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(localePath(lang, item.path)),
    })),
  };
}

/** A blog post, including translated articles when available. */
export function articleSchema(post: Post) {
  const lang = post.lang === "th" ? "th" : "en";
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: lang,
    mainEntityOfPage: abs(localePath(lang, `/${post.slug}/`)),
    image: post.image ? abs(post.image) : undefined,
    author: { "@id": businessId },
    publisher: { "@id": businessId },
  };
}

/** FAQ schema for rich search results. */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
