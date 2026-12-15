import type { Metadata } from "next";
import Image from "next/image";
import { ClipboardCheck, Droplets, FileCheck2, Gauge, Layers, PaintBucket, Ruler, ScanSearch } from "lucide-react";
import { inspections, footprint } from "@/content/work";
import { stock } from "@/content/stock";
import { ContactCard, PageHero, QuoteButtons } from "@/components/page-parts";
import { Container, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Third-Party Inspection Services",
  description:
    "Independent stage, final and on-machine inspection of large machined and fabricated components, hydro tests and paint checks. Hydro turbine parts inspected for projects in Nepal, Bhutan, Vietnam, Indonesia, Uganda and more.",
  alternates: { canonical: "/inspection" },
};

const message = "Hello Unique Engineers, I need a third-party inspection. I can share the details.";

const services = [
  { icon: Ruler, title: "Stage & final machining inspection", text: "Dimensions, profiles, bores and faces checked against the drawing and the agreed test plan." },
  { icon: ScanSearch, title: "On-machine inspection", text: "Large parts measured while still set up on the machine, so errors are corrected before unloading." },
  { icon: Layers, title: "Trial shop assembly", text: "Assemblies such as spiral casings and draft tubes checked for fit and alignment before shipping." },
  { icon: Droplets, title: "Hydrostatic test witness", text: "Pressure tests witnessed and recorded, such as a spiral casing held at 37.5 bar." },
  { icon: PaintBucket, title: "Paint & coating checks", text: "Dry film thickness and pull-off adhesion tests." },
  { icon: Gauge, title: "Material & NDT witness", text: "Material identification and ultrasonic test witness." },
];

export default function InspectionPage() {
  const countries = footprint.filter((f) => f.role.includes("inspection"));
  return (
    <>
      <PageHero
        crumbs={[{ label: "Inspection services" }]}
        eyebrow="Third-party inspection"
        title={
          <>
            Independent eyes on <span className="text-brand-600">your most critical parts.</span>
          </>
        }
        intro="Buyers and project owners use us to inspect large components at their makers' works. We have inspected hydro turbine parts for power projects across Asia and Africa."
        image={stock.cncShop.src}
        imageAlt={stock.cncShop.alt}
      >
        <QuoteButtons message={message} />
      </PageHero>

      <section className="border-b border-steel-200 bg-white">
        <Container className="grid grid-cols-3 divide-x divide-steel-200 py-6 text-center sm:py-8">
          {[
            { n: `${countries.length + 1}`, l: "Countries, incl. India" },
            { n: "3974 mm", l: "Largest part OD shown" },
            { n: "0.05 mm", l: "Tightest bore checked" },
          ].map((s) => (
            <div key={s.l} className="px-2">
              <p className="font-display text-2xl font-semibold text-brand-600 sm:text-4xl">{s.n}</p>
              <p className="mt-1 text-xs text-steel-500 sm:text-sm">{s.l}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="What we inspect"
              title="Inspection services"
              intro="Each job follows the inspection and test plan agreed with you. You receive a written report with photos and measurements."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {services.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-3xl border border-steel-200 p-6">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-brand-950">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-steel-600">{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="flex gap-4 rounded-3xl bg-steel-50 p-6">
                <ClipboardCheck className="size-6 shrink-0 text-signal-500" aria-hidden />
                <p className="text-sm leading-relaxed text-steel-700">
                  <strong className="text-brand-950">Clear scope.</strong> We agree the drawings, hold points and
                  acceptance criteria before the visit.
                </p>
              </div>
              <div className="flex gap-4 rounded-3xl bg-steel-50 p-6">
                <FileCheck2 className="size-6 shrink-0 text-signal-500" aria-hidden />
                <p className="text-sm leading-relaxed text-steel-700">
                  <strong className="text-brand-950">Written reports.</strong> Measurements, photos and a clear accept
                  or reject, sent promptly after each visit.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <ContactCard
                title="Book an inspection"
                text="Share the part, the maker's location, the stage and the dates. We'll confirm availability and scope."
                message={message}
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-brand-50/60 py-20 text-brand-950 sm:py-24 lg:py-28">
        <div aria-hidden className="bg-graph absolute inset-0 -z-10 opacity-60" />
        <Container>
          <SectionHeading
            eyebrow="Inspection record"
            title="Hydro turbine parts we inspected."
            intro="These parts were made by others and inspected by us for the projects named."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {countries.map((c) => (
              <span key={c.country} className="rounded-full border border-brand-200 bg-white text-steel-700 px-3 py-1.5 text-sm">
                {c.country}
              </span>
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {inspections.map((it) => (
              <article key={`${it.item}-${it.project}`} className="overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-sm shadow-brand-950/5">
                <div className="relative aspect-[4/3]">
                  <Image src={it.image} alt={`${it.item} under inspection, ${it.project}, ${it.country}`} fill placeholder="blur" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-brand-700 uppercase">
                    Inspected · {it.country}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold">{it.item}</h3>
                  <p className="mt-1 text-sm text-steel-600">{it.stage}</p>
                  <p className="mt-3 font-mono text-xs text-brand-600">
                    {it.project}
                    {it.spec ? ` · ${it.spec}` : ""}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
