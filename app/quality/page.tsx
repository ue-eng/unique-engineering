import type { Metadata } from "next";
import Image from "next/image";
import { Camera, ClipboardList, FileSearch, Layers, PackageCheck, Ruler, ScanLine, ShieldCheck } from "lucide-react";
import dyeTest from "@/assets/work/dye-penetrant-test.jpg";
import mpiTest from "@/assets/work/magnetic-particle-test.jpg";
import { stock } from "@/content/stock";
import { PageHero, QuoteButtons } from "@/components/page-parts";
import { Container, Eyebrow, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Quality: How We Check Every Part",
  description:
    "Drawing review, material certificates, in-process checks, dye penetrant and magnetic particle testing, final dimensional inspection and dispatch records for every order.",
  alternates: { canonical: "/quality" },
};

const steps = [
  { icon: FileSearch, title: "Drawing review", text: "We read the drawing, tolerances and notes, and raise questions before we quote or cut." },
  { icon: ClipboardList, title: "Material check", text: "Material bought to the specified grade, checked against its mill test certificate." },
  { icon: Ruler, title: "First-piece check", text: "The first part of each operation is measured before the batch continues." },
  { icon: Layers, title: "In-process checks", text: "Key dimensions checked at each stage, especially after welding and before machining." },
  { icon: ScanLine, title: "NDT where specified", text: "Dye penetrant and magnetic particle testing of welds as the drawing or specification requires." },
  { icon: ShieldCheck, title: "Final inspection", text: "Every part checked against the drawing, with a report on request." },
  { icon: Camera, title: "Photo record", text: "Photos of the finished parts and packing shared before dispatch." },
  { icon: PackageCheck, title: "Safe packing", text: "Rust protection, marking and crates suited to road or sea transport." },
];

// CONFIRM with Siraj bhai: actual measuring instruments and calibration status.
const equipment = [
  "Vernier and digital calipers",
  "Micrometers",
  "Height gauge and surface plate",
  "Bore and dial gauges",
  "Thread gauges",
  "Measuring tapes and squares for long frames",
  "Dye penetrant test kits",
  "Magnetic particle testing equipment",
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Quality" }]}
        eyebrow="Quality"
        title={
          <>
            Checked against your drawing, <span className="text-brand-600">not against our hopes.</span>
          </>
        }
        intro="Quality is built into every stage of the job, from reading the drawing to packing the crate. Here is exactly how we check your parts."
        image={stock.blueprint.src}
        imageAlt={stock.blueprint.alt}
      >
        <QuoteButtons />
      </PageHero>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Our process" title="Eight checks between your drawing and your dock." align="center" />
          <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative rounded-3xl border border-steel-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-xl hover:shadow-brand-950/5">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-600 text-lime-400">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-display text-3xl font-semibold text-steel-200">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-brand-950">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-steel-600">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-steel-50 py-20 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-2 gap-3">
            {[
              { src: dyeTest, cap: "Dye penetrant test on a pipe weld" },
              { src: mpiTest, cap: "Magnetic particle test" },
            ].map((p) => (
              <figure key={p.cap}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={p.src} alt={p.cap} fill placeholder="blur" sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 font-mono text-[10px] tracking-[0.12em] text-steel-500 uppercase">{p.cap}</figcaption>
              </figure>
            ))}
          </div>
          <div>
            <Eyebrow>Testing & equipment</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">Measuring and testing tools</h2>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {equipment.map((e) => (
                <li key={e} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm text-steel-700 ring-1 ring-steel-200">
                  <span className="size-1.5 shrink-0 rounded-full bg-lime-500" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 rounded-[2rem] border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6 text-brand-950 sm:p-10 lg:grid-cols-3 lg:p-14">
            <div className="lg:col-span-1">
              <Eyebrow>Documents</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold">What you can receive with your order</h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
              {["Material test certificates, e.g. EN 10204 3.1 from the mill", "Dimensional inspection report", "NDT reports where specified", "Photos of parts and packing before dispatch", "Third-party inspection at our works, by your inspector", "Packing list and export documents"].map((d) => (
                <li key={d} className="rounded-2xl border border-brand-100 bg-white shadow-sm shadow-brand-950/5 p-4 text-sm">{d}</li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-center text-sm text-steel-500">
            We do not claim certifications we cannot show. Ask us for sample reports from past jobs.
          </p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
