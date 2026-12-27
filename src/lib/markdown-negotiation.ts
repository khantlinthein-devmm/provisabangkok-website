import { getDictionary, isLocale, localePath, type Locale } from "@/i18n";
import { getAllPosts, getPostMarkdown, getVisaMarkdown } from "@/lib/content";
import { visaFaqs } from "@/lib/faqs";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";
import { getVisas, isVisaSlug } from "@/lib/visas";

const abs = (path: string) => new URL(path, site.url).toString();

function parseAcceptWeight(acceptHeader: string, targets: string[]): number {
  let maxQ = 0;
  for (const rawPart of acceptHeader.split(",")) {
    const [rawType, ...params] = rawPart.trim().toLowerCase().split(";");
    const type = rawType?.trim();
    if (!type || !targets.includes(type)) continue;
    let q = 1;
    for (const p of params) {
      const [k, v] = p.trim().split("=");
      if (k === "q" && v !== undefined) {
        const parsed = Number(v);
        q = Number.isFinite(parsed) ? parsed : 0;
      }
    }
    if (q > maxQ) maxQ = q;
  }
  return maxQ;
}

/**
 * Returns true only when the client explicitly asks for `text/markdown` (or
 * `text/x-markdown`) with q >= `text/html`. Wildcards (`*\/*`, `text/*`) and
 * Next.js RSC/prefetch requests always receive normal responses.
 */
export function wantsMarkdown(acceptHeader: string | null, isRsc = false): boolean {
  if (isRsc || !acceptHeader) return false;
  const qMd = parseAcceptWeight(acceptHeader, ["text/markdown", "text/x-markdown"]);
  if (qMd <= 0) return false;
  const qHtml = parseAcceptWeight(acceptHeader, ["text/html"]);
  return qMd >= qHtml;
}

function normalizePath(rawPathname: string): { lang: Locale; rest: string } {
  let clean = rawPathname.trim();
  if (!clean.startsWith("/")) clean = `/${clean}`;
  clean = clean.replace(/\.md$/i, "");
  clean = clean.replace(/\/+$/, "");

  const match = clean.match(/^\/(th|ru|zh|ko|en)(\/.*)?$/);
  if (match && isLocale(match[1])) {
    const rest = match[2] ? match[2].replace(/\/+$/, "") : "";
    return { lang: match[1], rest };
  }
  return { lang: "en", rest: clean === "/" ? "" : clean };
}

function notFoundMarkdown(rawPathname: string): string {
  return [
    `# 404 — Page Not Found | ${site.name}`,
    "",
    `The requested path \`${rawPathname}\` does not exist on ${site.url}. Check the URL for typos or use the authoritative index links below to find Thailand visa guides, free planning tools, and consultation details.`,
    "",
    "## Helpful Links",
    "",
    `- [AI Agent Summary (llms.txt)](${abs("/llms.txt")})`,
    `- [Full Reference (llms-full.txt)](${abs("/llms-full.txt")})`,
    `- [XML Sitemap](${abs("/sitemap.xml")})`,
    `- [All Visa Services](${abs("/service/")})`,
    `- [Book a Free Consultation](${abs("/book-consultation/")})`,
    "",
  ].join("\n");
}

function contactFooter(lang: Locale): string[] {
  return [
    "",
    "## Contact",
    "",
    `- Office: ${site.address.line1}, ${site.address.line2}, ${site.address.country}`,
    `- Hours: Mon–Sat, 09:00–17:00 (Asia/Bangkok)`,
    `- Phone: ${site.phoneIntl}`,
    `- Email: ${site.email}`,
    `- WhatsApp: ${site.whatsapp}`,
    `- LINE: ${site.line}`,
    `- Book online: ${abs(localePath(lang, "/book-consultation/"))}`,
    `- Full agent reference: ${abs("/llms.txt")}`,
  ];
}

export async function renderMarkdownForPath(rawPathname: string): Promise<{ status: 200 | 404; markdown: string }> {
  const { lang, rest } = normalizePath(rawPathname);
  const dict = await getDictionary(lang);
  const visas = getVisas(dict);
  const p = (path: string) => abs(localePath(lang, path));

  if (rest === "") {
    const h = dict.home;
    const lines = [
      `# ${site.name}`,
      "",
      `> ${h.intro}`,
      "",
      `Canonical URL: ${p("/")}`,
      "",
      "## When to Use Pro Visa Bangkok",
      "",
      "Thailand visa agency in Bangkok and registered Thailand Privilege Card agent (25+ years experience, 200+ clients across 70+ countries). Multilingual support in English, Thai, Russian, Chinese, and Korean. Fast reply within 15 minutes.",
      "",
      "## Visa Services",
      "",
      ...visas.map((v) => `- [${v.title}](${p(`/${v.slug}/`)}): ${v.short}`),
      "",
      "## Free Planning Tools",
      "",
      ...tools.map((t) => `- [${dict.tools[t.key].title}](${p(t.path)}): ${dict.tools[t.key].short}`),
      "",
      "## Recent Guides",
      "",
      ...getAllPosts().slice(0, 6).map((post) => `- [${post.title}](${abs(`/${post.slug}/`)}) (${post.date})`),
      ...contactFooter(lang),
      "",
    ];
    return { status: 200, markdown: lines.join("\n") };
  }

  if (rest === "/service") {
    const lines = [
      `# ${dict.nav.visas} — ${site.name}`,
      "",
      `Canonical URL: ${p("/service/")}`,
      "",
      ...visas.flatMap((v) => [
        `## [${v.title}](${p(`/${v.slug}/`)})`,
        v.short,
        ...v.facts.map(([k, val]) => `- **${k}:** ${val}`),
        "",
      ]),
      ...contactFooter(lang),
      "",
    ];
    return { status: 200, markdown: lines.join("\n") };
  }

  if (rest === "/tools") {
    const lines = [
      `# ${dict.nav.tools} — ${site.name}`,
      "",
      `Canonical URL: ${p("/tools/")}`,
      "",
      ...tools.map((t) => `- [${dict.tools[t.key].title}](${p(t.path)}): ${dict.tools[t.key].short}`),
      ...contactFooter(lang),
      "",
    ];
    return { status: 200, markdown: lines.join("\n") };
  }

  const matchedTool = tools.find((t) => t.path.replace(/\/+$/, "") === rest);
  if (matchedTool) {
    const toolCopy = dict.tools[matchedTool.key];
    const lines = [
      `# ${toolCopy.title} — ${site.name}`,
      "",
      `Canonical URL: ${p(matchedTool.path)}`,
      "",
      toolCopy.short,
      "",
      `Use the interactive tool directly at [${p(matchedTool.path)}](${p(matchedTool.path)}).`,
      ...contactFooter(lang),
      "",
    ];
    return { status: 200, markdown: lines.join("\n") };
  }

  if (rest === "/about") {
    const lines = [
      `# ${dict.about.title} — ${site.name}`,
      "",
      `Canonical URL: ${p("/about/")}`,
      "",
      dict.about.welcome,
      "",
      ...dict.about.paras.flatMap((para) => [para, ""]),
      ...site.stats.map((s, i) => `- **${s.value}** ${dict.home.stats[i] ?? s.label}`),
      ...contactFooter(lang),
      "",
    ];
    return { status: 200, markdown: lines.join("\n") };
  }

  if (rest === "/customer") {
    const lines = [
      `# ${dict.nav.customers} — ${site.name}`,
      "",
      `Canonical URL: ${p("/customer/")}`,
      "",
      site.description,
      ...contactFooter(lang),
      "",
    ];
    return { status: 200, markdown: lines.join("\n") };
  }

  if (rest === "/contact-us") {
    const lines = [
      `# ${dict.nav.contact} — ${site.name}`,
      "",
      `Canonical URL: ${p("/contact-us/")}`,
      "",
      dict.contact.intro,
      ...contactFooter(lang),
      "",
    ];
    return { status: 200, markdown: lines.join("\n") };
  }

  if (rest === "/privacy-policy-2") {
    const pr = dict.privacy;
    const lines = [
      `# ${pr.title} — ${site.name}`,
      "",
      `Canonical URL: ${p("/privacy-policy-2/")}`,
      "",
      `## ${pr.collectTitle}`,
      pr.collect,
      "",
      `## ${pr.useTitle}`,
      pr.use,
      "",
      `## ${pr.choicesTitle}`,
      pr.choices,
      "",
    ];
    return { status: 200, markdown: lines.join("\n") };
  }

  if (rest === "/blog") {
    const posts = getAllPosts();
    const lines = [
      `# ${dict.nav.blog} — ${site.name}`,
      "",
      `Canonical URL: ${p("/blog/")}`,
      "",
      ...posts.map((post) => `- [${post.title}](${abs(`/${post.slug}/`)}) (${post.date}): ${post.description}`),
      ...contactFooter(lang),
      "",
    ];
    return { status: 200, markdown: lines.join("\n") };
  }

  const slug = rest.replace(/^\//, "");
  if (!slug.includes("/")) {
    if (isVisaSlug(slug)) {
      const visa = visas.find((v) => v.slug === slug)!;
      const body = getVisaMarkdown(slug, lang);
      const faqs = visaFaqs[slug] ?? [];
      const lines = [
        `# ${visa.title}`,
        "",
        `Canonical URL: ${p(`/${slug}/`)}`,
        "",
        `> ${visa.short}`,
        "",
        `## ${dict.common.atAGlance}`,
        "",
        ...visa.facts.map(([k, val]) => `- **${k}:** ${val}`),
        "",
        body,
      ];
      if (faqs.length > 0) {
        lines.push("", "## Frequently Asked Questions", "");
        for (const faq of faqs) {
          lines.push(`### ${faq.question}`, "", faq.answer, "");
        }
      }
      lines.push(...contactFooter(lang), "");
      return { status: 200, markdown: lines.join("\n") };
    }

    const post = getPostMarkdown(slug, lang);
    if (post) {
      const postLang: Locale = post.meta.lang === "th" ? "th" : "en";
      const lines = [
        `# ${post.meta.title}`,
        "",
        `Canonical URL: ${abs(localePath(postLang, `/${post.meta.slug}/`))}`,
        `Published: ${post.meta.date}`,
        "",
        post.meta.description ? `> ${post.meta.description}` : "",
        "",
        post.markdown,
        ...contactFooter(postLang),
        "",
      ];
      return { status: 200, markdown: lines.join("\n") };
    }
  }

  return { status: 404, markdown: notFoundMarkdown(rawPathname) };
}
