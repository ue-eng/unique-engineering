import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { industries } from "@/content/industries";
import { extraTopics, quantityUnits, quoteMaterials, type QuoteTopic } from "@/content/quote-options";
import { stock } from "@/content/stock";
import { PageHero } from "@/components/page-parts";
import { QuoteForm } from "@/components/quote-form";
import { WhatsAppIcon } from "@/components/icons";
import { Container, SectionHeading } from "@/components/ui";
import { Offices } from "@/components/offices";
import { mailtoQuote, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Send your drawing for a quote. Upload PDF, STEP, DWG or DXF files, or contact Unique Engineers in Vadodara, India by WhatsApp, phone or email. We reply within one working day.",
  alternates: { canonical: "/contact" },
};

const topics: QuoteTopic[] = [
  ...industries.map((i) => ({ name: i.name, products: i.products.map((p) => p.name) })),
  ...extraTopics,
  { name: "Something else", products: [] },
];

export default function ContactPage() {
  const channels = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.phoneDisplay, href: whatsappLink(), accent: "bg-[#25D366] text-white" },
    { icon: Mail, label: "Email", value: site.email, href: mailtoQuote, accent: "bg-lime-400 text-brand-950" },
    { icon: Phone, label: "Phone", value: site.phoneDisplay, href: `tel:${site.phoneE164}`, accent: "bg-brand-600 text-lime-400" },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Request a quote"
        title={
          <>
            Send your drawing. <span className="text-brand-600">We&rsquo;ll take it from here.</span>
          </>
        }
        intro={`Tell us about your part and attach your drawings. ${site.replyPromise}`}
        image={stock.blueprint.src}
        imageAlt={stock.blueprint.alt}
      />

      <section className="bg-steel-50 py-12 sm:py-16 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative rounded-[2rem] bg-white p-5 shadow-xl shadow-brand-950/5 ring-1 ring-steel-200 sm:p-8 lg:col-span-8 lg:p-10">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-brand-950 sm:text-3xl">Quote request</h2>
            <p className="mt-2 text-steel-600">Fields marked * are required. Everything else helps us quote faster.</p>
            <div className="mt-8">
              <QuoteForm topics={topics} materials={quoteMaterials} units={quantityUnits} />
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6 text-brand-950 sm:p-7">
              <p className="font-mono text-[11px] tracking-[0.16em] text-brand-600 uppercase">Prefer to talk?</p>
              <ul className="mt-5 space-y-3">
                {channels.map(({ icon: Icon, label, value, href, accent }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-brand-100 p-3 transition hover:border-brand-300 hover:bg-white"
                    >
                      <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${accent}`}>
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-steel-500">{label}</span>
                        <span className="block truncate font-semibold">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-start gap-2 border-t border-brand-100 pt-5 text-sm text-steel-600">
                <Clock className="mt-0.5 size-4 shrink-0 text-signal-500" aria-hidden />
                {site.hours}
              </p>
            </div>

            <a
              href="#offices"
              className="group flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-steel-200 transition hover:ring-brand-300"
            >
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-signal-500 text-white shadow-lg shadow-signal-500/30">
                <span className="absolute inset-0 animate-ping rounded-full bg-signal-500/30" />
                <MapPin className="relative size-5" aria-hidden />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold text-brand-950">Our offices</span>
                <span className="block text-sm text-steel-600">Addresses and maps for all three offices</span>
              </span>
            </a>
          </aside>
        </Container>
      </section>

      <section id="offices" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Visit us"
            title="Our offices"
            intro="Visitors are welcome by appointment. Vadodara has its own airport, and Ahmedabad international airport is about two hours away."
          />
          <Offices className="mt-10" />
        </Container>
      </section>
    </>
  );
}
