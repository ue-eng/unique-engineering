import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Boxes, ScanSearch } from "lucide-react";
import upender from "@/assets/work/upender-turntable.jpg";
import inspection from "@/assets/work/inspection-wicket-gate.jpg";
import { stock } from "@/content/stock";
import { Container, SectionHeading } from "@/components/ui";
import { HeatsinkMini } from "./heatsink-art";

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-steel-50 py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              One supplier, from <span className="text-brand-500">raw material</span> to a finished, inspected part.
            </>
          }
          intro="You send the drawing. We source the material, cut, weld, machine, finish and check it, then pack it for the journey. Processes we do not run ourselves are handled through approved partners, under our control."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {/* Fabrication & machining */}
          <article className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl bg-brand-950 p-6 text-white sm:col-span-2 lg:col-span-7 lg:row-span-2 lg:min-h-[34rem] lg:p-8">
            <Image
              src={stock.welding.src}
              alt={stock.welding.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="-z-10 object-cover opacity-70 transition duration-700 group-hover:scale-[1.03]"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/70 to-brand-950/10" />
            <p className="font-mono text-[11px] tracking-[0.18em] text-lime-400 uppercase">01 · Core service</p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight lg:text-4xl">
              Fabrication & precision machining to drawing
            </h3>
            <p className="mt-3 max-w-lg text-brand-100/80">
              Frames, structures, flanges, clamps, pins, tube sheets and stainless pipe assemblies, in mild steel,
              stainless steel and special grades. One-off prototypes to repeat batches.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["Cutting", "Welding", "CNC turning", "VMC", "Finishing", "NDT"].map((t) => (
                <li key={t} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs">
                  {t}
                </li>
              ))}
            </ul>
          </article>

          {/* Heatsinks */}
          <Link
            href="/heatsinks"
            className="group relative flex flex-col overflow-hidden rounded-3xl bg-lime-400 p-6 text-brand-950 transition hover:bg-lime-300 lg:col-span-5 lg:p-8"
          >
            <div className="flex items-start justify-between">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase">02 · Specialist product</p>
              <ArrowUpRight className="size-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </div>
            <div className="flex flex-1 items-end justify-between gap-4">
              <div>
                <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight">Heatsinks</h3>
                <p className="mt-2 max-w-xs text-sm text-brand-950/75">
                  Custom heatsinks for power electronics and electrical equipment, made to your design.
                </p>
              </div>
              <HeatsinkMini className="w-28 shrink-0 sm:w-32" />
            </div>
          </Link>

          {/* Special-purpose machines */}
          <article className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl bg-brand-900 p-6 text-white lg:col-span-5 lg:p-8">
            <Image
              src={upender}
              alt="Yellow hydraulic upender during assembly"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
              className="-z-10 object-cover opacity-60 transition duration-700 group-hover:scale-[1.03]"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/60 to-transparent" />
            <p className="font-mono text-[11px] tracking-[0.18em] text-lime-400 uppercase">03 · Machines</p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">Special-purpose machines</h3>
            <p className="mt-2 text-sm text-brand-100/80">
              Hydraulic upenders and handling machines, designed, built, tested and exported.
            </p>
          </article>

          {/* Inspection */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-steel-200 bg-white lg:col-span-4">
            <div className="relative aspect-[16/9]">
              <Image
                src={inspection}
                alt="Inspector checking machined wicket gates for a hydro power project"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-brand-700 uppercase">
                Inspection service
              </span>
            </div>
            <div className="p-6">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-brand-600 uppercase">
                <ScanSearch className="size-4" aria-hidden /> 04 · Inspection
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-brand-950">Third-party inspection</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-600">
                Stage and final inspection of large hydro turbine parts at makers&rsquo; works, for projects across Asia,
                Africa and South America.
              </p>
            </div>
          </article>

          {/* Procurement */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-steel-200 bg-white sm:col-span-2 lg:col-span-8 lg:flex-row">
            <div className="flex-1 p-6 lg:p-8">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-brand-600 uppercase">
                <Boxes className="size-4" aria-hidden /> 05 · Procurement
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-brand-950 lg:text-2xl">
                Procurement & standard parts
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-steel-600">
                Bolts, nuts, fasteners and bought-out items sourced and checked alongside your machined parts, so one
                delivery carries the complete kit.
              </p>
            </div>
            <div className="relative aspect-[16/9] lg:aspect-auto lg:w-64">
              <Image
                src={stock.valves.src}
                alt={stock.valves.alt}
                fill
                sizes="(min-width: 1024px) 16rem, 100vw"
                className="object-cover"
              />
            </div>
          </article>
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href="/capabilities"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            All capabilities <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
