import type { Metadata } from "next";
import Image from "next/image";
import { Check, Cog, Cpu, Gauge, PackageCheck, PenTool, Wrench } from "lucide-react";
import upenderContainer from "@/assets/work/upender-export-container.jpg";
import upenderTurntable from "@/assets/work/upender-turntable.jpg";
import upenderFrame from "@/assets/work/upender-frame.jpg";
import mouldMachine from "@/assets/work/mould-removal-machine.jpg";
import { stock } from "@/content/stock";
import { ContactCard, PageHero, QuoteButtons } from "@/components/page-parts";
import { Container, Eyebrow, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Special-Purpose Machines: Design & Build",
  description:
    "Hydraulic upenders, handling and removal machines designed and built to order in Vadodara, India, and exported. Mechanical design, fabrication, hydraulics, control panels and trials.",
  alternates: { canonical: "/special-machines" },
};

const message = "Hello Unique Engineers, I need a special-purpose machine. I can share the requirement.";

const steps = [
  { icon: PenTool, title: "Understand the job", text: "Load, size, cycle time, space and safety needs, from your brief or a site visit." },
  { icon: Cpu, title: "Concept & design", text: "Mechanical layout, hydraulic circuit and controls, shared for your approval." },
  { icon: Wrench, title: "Build", text: "Fabrication, machining, gears and drives, hydraulics and control panel." },
  { icon: Gauge, title: "Trial", text: "Assembled and run in our works before dispatch, with you or your inspector if wished." },
  { icon: PackageCheck, title: "Pack & ship", text: "Painted, packed for export and documented for installation." },
];

export default function SpecialMachinesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Special-purpose machines" }]}
        eyebrow="Special-purpose machines"
        title={
          <>
            When no standard machine fits, <span className="text-brand-600">we build one that does.</span>
          </>
        }
        intro="We design and build handling and process machines for a single job: hydraulic upenders, removal machines, fixtures and more. One team handles design, fabrication, hydraulics, controls and trials."
        image={stock.productionLine.src}
        imageAlt={stock.productionLine.alt}
      >
        <QuoteButtons message={message} />
      </PageHero>

      {/* Upender case study */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span className="inline-flex rounded-full bg-signal-500 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-white uppercase">
              Exported · Saudi Arabia
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-950 sm:text-5xl">Hydraulic upender</h2>
            <p className="mt-4 text-lg leading-relaxed text-steel-600">
              An upender turns heavy loads such as coils and core assemblies from flat to upright, safely and under
              control. We designed and built this machine in-house, ran it in our works, and packed it in a container
              for a customer in Saudi Arabia.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {["Fabricated main frame and turntable", "Hydraulic tilting system", "Machined pivots and bearings", "Control panel and safety features", "Painted and export packed", "Trial run before dispatch"].map((p) => (
                <li key={p} className="flex gap-3 text-steel-700">
                  <Check className="mt-0.5 size-5 shrink-0 text-lime-600" strokeWidth={2.5} aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {[
                { src: upenderTurntable, alt: "Upender turntable during assembly", cap: "Assembly" },
                { src: upenderFrame, alt: "Upender main frame", cap: "Main frame" },
                { src: upenderContainer, alt: "Upender packed in a shipping container", cap: "Shipped" },
              ].map((p) => (
                <figure key={p.cap}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl">
                    <Image src={p.src} alt={p.alt} fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 33vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-1.5 font-mono text-[10px] tracking-[0.12em] text-steel-500 uppercase">{p.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <ContactCard
                title="Tell us about your machine"
                text="Describe the job: what it handles, the size and weight, and any space or safety limits. A sketch or photo helps."
                message={message}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Mould removal machine */}
      <section className="bg-steel-50 py-20 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={mouldMachine} alt="Hydraulic mould-removal machine with control panel" fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <span className="absolute top-4 left-4 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-brand-700 uppercase">
              Our work
            </span>
          </div>
          <div>
            <Eyebrow>Built for an electrical equipment plant</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">Hydraulic mould-removal machine</h2>
            <p className="mt-4 text-lg leading-relaxed text-steel-600">
              A machine that uses hydraulic cylinders to remove moulds safely, with its own control panel and guarding.
              Fabricated, machined and assembled by our team.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-dashed border-steel-300 pt-6 text-sm">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-steel-500 uppercase">Materials</dt>
                <dd className="mt-1 text-brand-950">Mild steel, hydraulic cylinders, control panel</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-steel-500 uppercase">Our scope</dt>
                <dd className="mt-1 text-brand-950">Fabrication, machining, assembly</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* How we build */}
      <section className="relative isolate overflow-hidden bg-brand-50/60 py-20 text-brand-950 sm:py-24 lg:py-28">
        <div aria-hidden className="bg-graph absolute inset-0 -z-10 opacity-60" />
        <Container>
          <SectionHeading eyebrow="How we build" title="From your problem to a working machine." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="rounded-3xl border border-brand-100 bg-white shadow-sm shadow-brand-950/5 p-6">
                <div className="flex items-center justify-between">
                  <Icon className="size-6 text-signal-500" aria-hidden />
                  <span className="font-mono text-xs text-steel-500">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-600">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Ideas */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="What we can build" title="Machines for handling, assembly and testing." />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {["Upenders and tilters", "Coil and core handling", "Hydraulic presses and pullers", "Mould and part removal", "Assembly and welding fixtures", "Turntables and positioners", "Test rigs and stands", "Material handling trolleys"].map((t) => (
              <li key={t} className="flex items-center gap-3 rounded-2xl border border-steel-200 p-4 font-medium text-brand-950">
                <Cog className="size-5 shrink-0 text-signal-500" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
