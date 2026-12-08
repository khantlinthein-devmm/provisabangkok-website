import type { Dict } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";
import { visaSlugs } from "@/lib/visas";
import CollapsibleForm from "./CollapsibleForm";
import ContactForm from "./ContactForm";
import Ornament from "./Ornament";
import TrackedAnchor from "./TrackedAnchor";

// Dark closing section used at the bottom of most pages.
export default function ContactBlock({ dict, heading, intro }: { dict: Dict; heading?: string; intro?: string }) {
  const c = dict.contact;
  const rows: [string, React.ReactNode][] = [
    [c.email, <TrackedAnchor key="e" href={`mailto:${site.email}`} action="click_email" category="contact_block" label={site.email} className="break-all hover:text-gold-light">{site.email}</TrackedAnchor>],
    [c.line, <TrackedAnchor key="l" href={site.line} target="_blank" rel="noopener noreferrer" action="click_line" category="contact_block" label="LINE" className="hover:text-gold-light">{c.lineCta}</TrackedAnchor>],
    [c.whatsapp, <TrackedAnchor key="w" href={site.whatsapp} target="_blank" rel="noopener noreferrer" action="click_whatsapp" category="contact_block" label="WhatsApp" className="hover:text-gold-light">{c.whatsappCta}</TrackedAnchor>],
    [c.office, `${site.address.line1}, ${site.address.line2}`],
    [c.facebook, <TrackedAnchor key="f" href={site.facebook} target="_blank" rel="noopener noreferrer" action="click_facebook" category="contact_block" label="Facebook" className="hover:text-gold-light">{c.facebookCta}</TrackedAnchor>],
  ];
  return (
    <section className="bg-deep text-paper">
      <div className="wrap grid gap-10 py-14 md:py-24 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5" data-reveal>
          <p className="label text-gold-light">{c.eyebrow}</p>
          <Ornament className="mt-4 max-w-24" />
          <h2 className="h-display mt-6 text-3xl leading-tight md:text-5xl">{heading ?? c.heading}</h2>
          <p className="mt-6 text-paper/70">{intro ?? c.intro}</p>
          <TrackedAnchor href={`tel:${site.phoneIntl}`} action="click_call" category="contact_block" label={site.phoneIntl} className="text-metal mt-8 inline-block font-serif text-4xl lining-nums tabular-nums md:mt-10 md:text-5xl">
            {site.phone}
          </TrackedAnchor>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
            <TrackedAnchor href={site.line} target="_blank" rel="noopener noreferrer" action="click_line" category="contact_block_mobile" label="LINE" className="flex min-h-12 items-center justify-center bg-[#06c755] text-sm font-medium text-white">
              LINE
            </TrackedAnchor>
            <TrackedAnchor href={site.whatsapp} target="_blank" rel="noopener noreferrer" action="click_whatsapp" category="contact_block_mobile" label="WhatsApp" className="flex min-h-12 items-center justify-center bg-[#25d366] text-sm font-medium text-white">
              WhatsApp
            </TrackedAnchor>
          </div>
          <dl className="mt-8 hidden space-y-3 text-sm lg:block">
            {rows.map(([k, v]) => (
              <div key={k} className="flex gap-4">
                <dt className="w-24 shrink-0 text-paper/50">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ "--reveal-delay": "150ms" } as React.CSSProperties}>
          <CollapsibleForm label={c.writeMessage}>
            <ContactForm dark form={c.form} visaTitles={visaSlugs.map((s) => dict.visas[s].title)} />
          </CollapsibleForm>
          <p className="mt-6 text-sm text-paper/60 lg:hidden">
            {c.office}: {site.address.line1}, {site.address.line2}
          </p>
        </div>
      </div>
    </section>
  );
}
