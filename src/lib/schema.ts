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
    "@type": ["ProfessionalService", "LegalService", "LocalBusiness"],
    "@id": businessId,
    name: site.name,
    description,
    url: abs(localePath(lang, "/")),
    logo: abs("/brand/logo.png"),
    image: abs("/images/hero.webp"),
    telephone: site.phoneIntl,
    email: site.email,
    priceRange: "฿฿",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: "Suan Luang",
      addressRegion: "Bangkok",
      postalCode: "10250",
      addressCountry: "TH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 13.7088,
      longitude: 100.6085,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: site.phoneIntl,
      email: site.email,
      availableLanguage: ["en", "th", "ru", "zh", "ko"],
    },
    hasMap: site.mapUrl,
    areaServed: { "@type": "Country", name: "Thailand" },
    knowsLanguage: ["en", "th", "ru", "zh", "ko"],
    knowsAbout: [
      "Thailand Retirement Visa",
      "Thailand Privilege Card",
      "Long-Term Resident (LTR) Visa",
      "Destination Thailand Visa (DTV)",
      "Non-Immigrant B Business Visa",
      "Thailand Work Permit",
      "Thai Marriage Visa",
      "Education (ED) Visa",
      "TM30 Notification",
      "90-Day Reporting",
    ],
    sameAs: [site.facebook, site.line, site.whatsapp],
  };
}

/** Site-level WebSite entity linking back to the business. */
export function websiteSchema(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: lang === "zh" ? "zh-Hans" : lang,
    publisher: { "@id": businessId },
  };
}

/** Individual visa service entity for GEO and rich results. */
export function visaServiceSchema(
  lang: Locale,
  visa: { slug: string; title: string; short: string; image: string },
) {
  const url = abs(localePath(lang, `/${visa.slug}/`));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: visa.title,
    serviceType: visa.title,
    description: visa.short,
    url,
    image: abs(visa.image),
    provider: { "@id": businessId },
    areaServed: { "@type": "Country", name: "Thailand" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: abs(localePath(lang, "/book-consultation/")),
      servicePhone: site.phoneIntl,
    },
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
