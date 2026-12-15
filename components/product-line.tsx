import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { FileText, type LucideIcon } from "lucide-react";
import type { StockImage } from "@/content/stock";
import { ContactCard, PageHero, QuoteButtons } from "./page-parts";
import { Container, Eyebrow, SectionHeading } from "./ui";
import { CtaBand } from "./home/cta-band";

export type ProductLine = {
  crumb: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  hero: { src: string | StaticImageData; alt: string };
  message: string;
  overviewTitle: string;
  overview: string[];
  types: { icon: LucideIcon; title: string; text: string }[];
  parts: { group: string; items: string[] }[];
  gallery?: StockImage[];
  applications: { icon: LucideIcon; title: string }[];
  steps: { title: string; text: string }[];
  sendUs: string[];
  contact: { title: string; text: string };
};

/** Shared layout for the product-line pages (crusher machines, HVAC). */
export function ProductLinePage({ d }: { d: ProductLine }) {
  return (
    <>
      <PageHero crumbs={[{ label: d.crumb }]} eyebrow={d.eyebrow} title={d.title} intro={d.intro} image={d.hero.src} imageAlt={d.hero.alt}>
        <QuoteButtons message={d.message} />
      </PageHero>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-16 lg:col-span-8">
            <div>
              <SectionHeading eyebrow="Overview" title={d.overviewTitle} />
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-steel-700">
                {d.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div>
              <Eyebrow>What we make</Eyebrow>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {d.types.map(({ icon: Icon, title, text }, i) => (
                  <li
                    key={title}
                    className="group relative overflow-hidden rounded-3xl border border-steel-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-xl hover:shadow-brand-950/5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-lime-300">
                        <Icon className="size-6" aria-hidden />
                      </span>
                      <span className="font-mono text-xs text-steel-400">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-brand-700">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel-600">{text}</p>
                  </li>
                ))}
              </ul>
            </div>

            {d.gallery?.length ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {d.gallery.map((g, i) => (
                  <div key={g.src} className={`relative overflow-hidden rounded-3xl bg-steel-100 ${i === 0 ? "col-span-2 row-span-2 aspect-square sm:aspect-auto" : "aspect-square"}`}>
                    <Image src={g.src} alt={g.alt} fill sizes={i === 0 ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 20vw, 50vw"} className="object-cover" />
                  </div>
                ))}
              </div>
            ) : null}

            <div className="rounded-3xl border border-steel-200 bg-steel-50/60 p-5 sm:p-7">
              <Eyebrow>Parts & components</Eyebrow>
              <div className="mt-6 space-y-6">
                {d.parts.map((g) => (
                  <div key={g.group}>
                    <h3 className="font-mono text-[11px] tracking-[0.16em] text-signal-600 uppercase">{g.group}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <li key={item} className="inline-flex items-center gap-2 rounded-full border border-steel-200 bg-white px-3 py-1.5 text-sm text-steel-700">
                          <span aria-hidden className="size-1.5 rounded-full bg-lime-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <ContactCard title={d.contact.title} text={d.contact.text} message={d.message} />
            </div>
          </div>
        </Container>
      </section>

      {/* Applications */}
      <section className="bg-steel-50 py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Applications" title="Where they are used." />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {d.applications.map(({ icon: Icon, title }) => (
              <li key={title} className="flex flex-col items-start gap-3 rounded-2xl bg-white p-5 ring-1 ring-steel-200">
                <Icon className="size-6 text-signal-500" aria-hidden />
                <span className="font-medium text-brand-950">{title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Steps + what to send */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="How it works" title="From enquiry to delivery." />
            <ol className="mt-10 space-y-6">
              {d.steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-600 font-mono text-sm text-lime-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="font-display text-xl font-semibold text-brand-950">{s.title}</h3>
                    <p className="mt-1 text-steel-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[2rem] border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6 text-brand-950 sm:p-10">
            <Eyebrow>For an accurate quote</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold">What to send us</h2>
            <ul className="mt-6 space-y-3">
              {d.sendUs.map((s) => (
                <li key={s} className="flex gap-3 rounded-2xl border border-brand-100 bg-white text-steel-700 p-4 text-sm">
                  <FileText className="size-5 shrink-0 text-signal-500" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
