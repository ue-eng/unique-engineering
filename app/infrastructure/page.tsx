import type { Metadata } from "next";
import Image from "next/image";
import { Handshake } from "lucide-react";
import sideFramesFab from "@/assets/work/side-frames-fabrication.jpg";
import tubeSheet from "@/assets/work/slotted-tube-sheet.jpg";
import { facilities } from "@/content/infrastructure";
import { stock } from "@/content/stock";
import { PageHero, QuoteButtons } from "@/components/page-parts";
import { Container, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Infrastructure & Machines",
  description:
    "Cutting, a 450-tonne power press, MIG and TIG welding, CNC turning, VMC machining, finishing and NDT at our works in Makarpura GIDC, Vadodara, with approved partners for galvanising and heat treatment.",
  alternates: { canonical: "/infrastructure" },
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Infrastructure" }]}
        eyebrow="Infrastructure"
        title={
          <>
            The machines behind <span className="text-brand-600">every part we ship.</span>
          </>
        }
        intro="Our works in Makarpura GIDC, Vadodara, covers cutting, forming, welding, machining, finishing and testing. Specialist processes are carried out by approved partners nearby, under our control."
        image={stock.factoryHall.src}
        imageAlt={stock.factoryHall.alt}
      >
        <QuoteButtons />
      </PageHero>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Machine list"
            title="Equipment and processes"
            intro="Grouped by stage of manufacture. Processes marked as partner work are done by approved partners, under our supervision."
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {facilities.map((f, i) => (
              <section key={f.area} className="overflow-hidden rounded-3xl border border-steel-200">
                <header className="flex items-center justify-between bg-steel-50 px-6 py-4">
                  <h3 className="font-display text-lg font-semibold text-brand-950">{f.area}</h3>
                  <span className="font-mono text-xs text-signal-500">{String(i + 1).padStart(2, "0")}</span>
                </header>
                <ul className="divide-y divide-steel-200">
                  {f.items.map((it) => (
                    <li key={it.name} className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <div>
                        <p className="font-semibold text-brand-950">
                          {it.name}
                          {it.partner && (
                            <span className="ml-2 inline-flex translate-y-[-1px] items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 align-middle font-mono text-[9px] tracking-[0.12em] text-brand-700 uppercase">
                              <Handshake className="size-3" aria-hidden /> Partner
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-steel-600">{it.use}</p>
                      </div>
                      {it.capacity && (
                        <span className="shrink-0 self-start rounded-full bg-lime-400 px-3 py-1 font-mono text-xs font-medium text-brand-950 sm:self-auto">
                          {it.capacity}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-steel-50 py-20 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="In use"
              title="Long frames and accurate slot patterns."
              intro="Our fabrication bay handles frames up to 12.5 metres long, and our VMC machines rows of slots in large tube sheets so parts fit first time on site."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { src: sideFramesFab, cap: "Side frames in fabrication" },
              { src: tubeSheet, cap: "Tube sheet slots, VMC machined" },
            ].map((p) => (
              <figure key={p.cap}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={p.src} alt={p.cap} fill placeholder="blur" sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 font-mono text-[10px] tracking-[0.12em] text-steel-500 uppercase">{p.cap}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
