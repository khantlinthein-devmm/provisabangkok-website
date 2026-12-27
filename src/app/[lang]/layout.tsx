import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Cinzel,
  Cormorant_Garamond,
  Jost,
  Noto_Sans_Thai,
  Noto_Serif_Thai,
} from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatButtons from "@/components/ChatButtons";
import MobileActionBar from "@/components/MobileActionBar";
import { site } from "@/lib/site";
import { getDictionary, isLocale, localeInfo, locales, type Locale } from "@/i18n";
import { alternates } from "@/lib/seo";
import { businessSchema, websiteSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import ChristmasOverlay from "@/components/ChristmasOverlay";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const body = Jost({ variable: "--font-body", subsets: ["latin", "cyrillic"] });
// Cinzel echoes the flared capitals of the logo; used for the wordmark only.
const brand = Cinzel({ variable: "--font-brand", subsets: ["latin"] });

// Thai needs its own font. Chinese and Korean use the serif fonts built into every OS
// (see --font-serif in globals.css): CJK web fonts are huge and slow to download.
const thaiDisplay = Noto_Serif_Thai({ variable: "--font-display-alt", subsets: ["thai"], weight: ["400", "500", "600"] });
const thaiBody = Noto_Sans_Thai({ variable: "--font-body-alt", subsets: ["thai"], weight: ["400", "500", "600"] });

const scriptFonts: Partial<Record<Locale, string>> = {
  th: `${thaiDisplay.variable} ${thaiBody.variable}`,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(props: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s | ${site.name}` },
    description: dict.meta.description,
    openGraph: {
      siteName: site.name,
      type: "website",
      locale: isLocale(lang) ? localeInfo[lang].ogLocale : "en_US",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [{ url: "/images/hero.webp", width: 1200, height: 630, alt: dict.meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/images/hero.webp"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
    alternates: alternates(isLocale(lang) ? lang : "en", "/"),
  };
}

export default async function RootLayout(props: LayoutProps<"/[lang]">) {
  const { lang } = await props.params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html
      lang={localeInfo[lang].htmlLang}
      className={`${display.variable} ${body.variable} ${brand.variable} ${scriptFonts[lang] ?? ""} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] font-sans md:pb-0">
        <Analytics />
        <JsonLd data={websiteSchema(lang)} />
        <JsonLd data={businessSchema(lang, dict.meta.description)} />
        <Header lang={lang} nav={dict.nav} />
        <main className="flex-1">{props.children}</main>
        <Footer lang={lang} dict={dict} />
        <ChatButtons />
        <MobileActionBar lang={lang} bar={dict.bar} label={dict.nav.contact} />
        <ChristmasOverlay />
      </body>
    </html>
  );
}
