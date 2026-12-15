import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WorkFilter } from "@/components/work-filter";
import { Info } from "lucide-react";
import upender from "@/assets/work/upender-export-container.jpg";
import { work, inspections, footprint, fabricationGallery } from "@/content/work";
import { industries } from "@/content/industries";
import { PageHero, QuoteButtons, WorkCard } from "@/components/page-parts";
import { Container, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Our Work: Projects Manufactured, Exported and Inspected",
  description:
    "Reactor pins for 765 kV reactors, 12.5 m heat exchanger side frames, hydro turbine pipework, a hydraulic upender exported to Saudi Arabia, and third-party inspection of hydro turbine parts in eight countries.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const made = work.filter((w) => w.kind === "Manufactured").length;
  const exported = work.filter((w) => w.kind === "Exported").length;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Our work" }]}
        eyebrow="Our work"
        title={
          <>
            Real jobs, <span className="text-brand-600">photographed in our records.</span>
          </>
        }
        intro="Every photo on this page is our own. We keep manufactured work and inspection work clearly apart, and we withhold customer names to respect confidentiality."
        image={upender}
        imageAlt="Hydraulic upender built by Unique Engineers, packed for export"
      >
        <QuoteButtons />
      </PageHero>

      <section className="border-b border-steel-200 bg-white">
        <Container className="grid grid-cols-3 divide-x divide-steel-200 py-6 text-center sm:py-8">
          {[
            { n: made, l: "Manufactured jobs shown" },
            { n: exported, l: "Exported jobs shown" },
            { n: inspections.length, l: "Inspection jobs shown" },
          ].map((s) => (
            <div key={s.l} className="px-2">
              <p className="font-display text-3xl font-semibold text-brand-600 sm:text-5xl">{s.n}</p>
              <p className="mt-1 text-xs text-steel-500 sm:text-sm">{s.l}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Manufactured */}
      <section id="manufactured" className="bg-steel-50 py-16 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Manufactured & exported"
            title="Parts and machines we made."
            intro="Fabrication, machining, pressure vessels, assembly and special-purpose machines for power, process, oil and gas and defence customers."
          />
          <WorkFilter
            options={industries.filter((i) => work.some((w) => w.industries.includes(i.slug))).map((i) => ({ slug: i.slug, name: i.name }))}
            cards={work.map((w) => ({ key: w.id, industries: w.industries, node: <WorkCard w={w} /> }))}
          />
        </Container>
      </section>

      {/* Workshop gallery */}
      <section id="workshop" className="bg-white py-16 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="From our workshop"
            title="Fabrication in progress."
            intro="A look at recent fabrication work: frames, structures, pipework and galvanised parts made in our works."
          />
          <ul className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-3 [&>li]:mb-3 sm:[&>li]:mb-4">
            {fabricationGallery.map((g) => (
              <li key={g.caption} className="group relative break-inside-avoid overflow-hidden rounded-2xl bg-steel-100 sm:rounded-3xl">
                <Image
                  src={g.image}
                  alt={g.caption}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className="h-auto w-full transition duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-2 bottom-2 rounded-xl bg-white/90 px-3 py-1.5 text-xs font-medium text-brand-950 opacity-0 backdrop-blur transition group-hover:opacity-100 sm:text-sm">
                  {g.caption}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Inspection */}
      <section id="inspection" className="relative isolate overflow-hidden bg-brand-50/60 py-16 text-brand-950 sm:py-20 lg:py-28">
        <div aria-hidden className="bg-graph absolute inset-0 -z-10 opacity-60" />
        <Container>
          <SectionHeading
            eyebrow="Third-party inspection"
            title="Hydro turbine parts we inspected."
            intro="As an inspection service, we checked these large components at their makers' works for hydro power projects. We did not manufacture them."
          />
          <p className="mt-6 inline-flex items-start gap-2 rounded-2xl border border-lime-300 bg-lime-50 px-4 py-3 text-sm text-steel-700">
            <Info className="mt-0.5 size-4 shrink-0 text-signal-500" aria-hidden />
            Inspection work, not manufactured by Unique Engineers.
          </p>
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
                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-dashed border-brand-200 bg-white text-steel-700 pt-4 text-sm">
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.14em] text-steel-500 uppercase">Project</dt>
                      <dd className="mt-0.5">{it.project}</dd>
                    </div>
                    {it.spec && (
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-steel-500 uppercase">Size / spec</dt>
                        <dd className="mt-0.5">{it.spec}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </article>
            ))}
          </div>
          <Link href="/inspection" className="mt-10 inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-brand-950 hover:bg-lime-300">
            About our inspection services
          </Link>
          <div className="mt-12 flex flex-wrap gap-2">
            {footprint.map((f) => (
              <span key={f.country} className="rounded-full border border-brand-200 bg-white text-steel-700 px-3 py-1.5 text-sm" title={f.role}>
                {f.country}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
