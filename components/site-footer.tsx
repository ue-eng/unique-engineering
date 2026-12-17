import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { industries } from "@/content/industries";
import { homeOnlyPreview, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { Container } from "./ui";

/** A short, balanced set for the footer; the full list lives on /industries. */
const footerIndustrySlugs = [
  "hydro-power",
  "oil-gas",
  "pharmaceutical",
  "aerospace",
  "defence",
];
const footerIndustries = footerIndustrySlugs
  .map((slug) => industries.find((i) => i.slug === slug))
  .filter((i): i is (typeof industries)[number] => Boolean(i));

// Three columns of six links each.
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
  { label: "Get a quote", href: "/contact" },
];

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-brand-600 uppercase">
        <span aria-hidden className="h-px w-5 bg-signal-500" />
        {title}
      </h3>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

const linkCls = "text-steel-600 transition hover:text-brand-700";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-brand-100 bg-gradient-to-b from-brand-50/80 to-white pb-24 lg:pb-0">
      <div aria-hidden className="h-1 bg-gradient-to-r from-brand-600 via-lime-400 to-signal-500" />
      <div aria-hidden className="bg-graph absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)] opacity-60" />

      <Container className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
        {/* Brand + contact */}
        <div className="lg:col-span-4">
          <Image src="/logo-transparent.png" alt={site.name} width={678} height={261} className="h-12 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel-600">
            Contract fabrication, precision machining, heatsinks, scrap crushers and special-purpose machines. Made to
            your drawing in Vadodara, India, for customers in India and abroad.
          </p>
          <address className="mt-6 space-y-3 text-sm not-italic text-steel-700">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-signal-500" aria-hidden />
              <span>
                {site.address.street}, {site.address.city} {site.address.postalCode}, {site.address.region}
              </span>
            </p>
            <a href={`tel:${site.phoneE164}`} className="flex gap-3 transition hover:text-brand-700">
              <Phone className="mt-0.5 size-4 shrink-0 text-signal-500" aria-hidden /> {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="flex gap-3 transition hover:text-brand-700">
              <Mail className="mt-0.5 size-4 shrink-0 text-signal-500" aria-hidden /> {site.email}
            </a>
          </address>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-[#073b1c] transition hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="size-4" /> Chat on WhatsApp
          </a>
        </div>

        {/* Link columns: equal lengths */}
        <div className={homeOnlyPreview ? "hidden" : "grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-6"}>
          <Column title="Company">
            {company.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkCls}>
                  {item.label}
                </Link>
              </li>
            ))}
          </Column>
          <Column title="What we make">
            {services.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkCls}>
                  {item.label}
                </Link>
              </li>
            ))}
          </Column>
          <div className="col-span-2 sm:col-span-1">
            <Column title="Industries">
              {footerIndustries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className={linkCls}>
                    {i.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-1.5 font-semibold text-brand-600 transition hover:text-brand-800"
                >
                  All {industries.length} industries <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            </Column>
          </div>
        </div>
      </Container>

      <div className="border-t border-brand-100">
        <Container className="flex flex-col gap-2 py-6 text-xs text-steel-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.name}, Vadodara, India. All rights reserved.{" "}
            {homeOnlyPreview ? null : <Link href="/contact" className="hover:text-brand-700">Contact us</Link>}
          </p>
          <p className="font-mono">{site.hours}</p>
        </Container>
      </div>
    </footer>
  );
}
