import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { industries } from "@/content/industries";
import { homeNav, homeOnlyPreview, mailtoQuote, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { Container } from "./ui";

/** A short, balanced set for the footer; the full list lives on /industries. */
const footerIndustrySlugs = ["hydro-power", "oil-gas", "pharmaceutical", "aerospace", "defence"];
const footerIndustries = footerIndustrySlugs
  .map((slug) => industries.find((i) => i.slug === slug))
  .filter((i): i is (typeof industries)[number] => Boolean(i));

const company = [
  { label: "About us", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Our work", href: "/work" },
  { label: "Quality", href: "/quality" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Contact", href: "/contact" },
];
const services = [
  { label: "Heatsinks", href: "/heatsinks" },
  { label: "Crusher Machine", href: "/crusher-machines" },
  { label: "HVAC", href: "/hvac" },
  { label: "Special machines", href: "/special-machines" },
  { label: "Inspection services", href: "/inspection" },
];

type FooterLink = { label: string; href: string };

function Column({ title, links, wide = false }: { title: string; links: readonly FooterLink[]; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2 sm:col-span-3" : undefined}>
      <h3 className="text-xs font-bold tracking-[0.2em] text-ink/50 uppercase">{title}</h3>
      <ul className={wide ? "mt-5 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3" : "mt-5 space-y-3"}>
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink/80 transition-colors hover:text-brand-600"
            >
              {l.label}
              <ArrowUpRight
                className="size-3.5 -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const columns: { title: string; links: readonly FooterLink[] }[] = homeOnlyPreview
    ? [{ title: "On this page", links: homeNav.filter((l) => l.href !== "#contact") }]
    : [
        { title: "Company", links: company },
        { title: "What we make", links: services },
        {
          title: "Industries",
          links: [
            ...footerIndustries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
            { label: `All ${industries.length} industries`, href: "/industries" },
          ],
        },
      ];

  return (
    <footer id="contact" className="relative isolate overflow-hidden bg-white pb-24 lg:pb-0">
      {/* Call to action */}
      <Container className="border-t border-ink/10 pt-20 sm:pt-24 lg:pt-32">
        <div data-reveal className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-ink/70 uppercase">
              <span aria-hidden className="h-0.5 w-6 bg-brand-600" />
              Start a project
            </p>
            <h2 className="mt-6 font-display text-[2.75rem] leading-[0.92] font-extrabold tracking-[-0.04em] text-ink uppercase sm:text-7xl lg:text-[6.5rem]">
              Have a drawing?
              <span className="block text-ink/30">Send it today.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed font-medium text-steel-600">
              {site.replyPromise} Tell us the material, quantity and where it needs to go.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-14 items-center justify-between gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-6 text-[15px] font-bold text-white transition-colors duration-300 hover:bg-brand-600"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="size-5" /> WhatsApp us
                </span>
                <span className="flex size-11 items-center justify-center rounded-full bg-white text-ink transition duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </a>
              <a
                href={mailtoQuote}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-ink/15 px-6 text-[15px] font-bold text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white"
              >
                <Mail className="size-4" aria-hidden /> Email a drawing
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/* Contact and links */}
      <Container className="mt-20 grid gap-12 border-t border-ink/10 pt-14 lg:mt-28 lg:grid-cols-12 lg:gap-10">
        <address className="grid gap-8 not-italic sm:grid-cols-2 lg:col-span-7">
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-ink/50 uppercase">Works</h3>
            <p className="mt-5 flex gap-3 text-[15px] leading-relaxed font-semibold text-ink/80">
              <MapPin className="mt-1 size-4 shrink-0 text-brand-600" aria-hidden />
              <span>
                {site.address.street}, {site.address.city} {site.address.postalCode}, {site.address.region}, India
              </span>
            </p>
            <p className="mt-4 flex gap-3 text-[15px] font-semibold text-ink/80">
              <Clock className="mt-1 size-4 shrink-0 text-brand-600" aria-hidden />
              <span>{site.hours}</span>
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-ink/50 uppercase">Talk to us</h3>
            <a
              href={`tel:${site.phoneE164}`}
              className="mt-5 flex items-center gap-3 text-[15px] font-semibold text-ink/80 transition-colors hover:text-brand-600"
            >
              <Phone className="size-4 shrink-0 text-brand-600" aria-hidden /> {site.phoneDisplay}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 flex items-center gap-3 text-[15px] font-semibold break-all text-ink/80 transition-colors hover:text-brand-600"
            >
              <Mail className="size-4 shrink-0 text-brand-600" aria-hidden /> {site.email}
            </a>
          </div>
        </address>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          {columns.map((c) => (
            <Column key={c.title} title={c.title} links={c.links} wide={columns.length === 1} />
          ))}
        </nav>
      </Container>

      {/* Wordmark */}
      <div aria-hidden className="mt-16 overflow-hidden lg:mt-24">
        <p className="mx-auto max-w-[1600px] translate-y-[0.14em] px-3 text-center font-display text-[10.4vw] leading-[0.8] font-extrabold tracking-[-0.05em] whitespace-nowrap text-ink uppercase select-none min-[1600px]:text-[10.4rem]">
          Unique Engineers
        </p>
      </div>

      <div className="relative z-10 border-t border-ink/10 bg-white text-ink/50">
        <Container className="flex flex-col gap-2 py-5 text-xs font-medium sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name}, Vadodara, India. All rights reserved.</p>
          <p>Made to your drawing. Checked before it ships.</p>
        </Container>
      </div>
    </footer>
  );
}
