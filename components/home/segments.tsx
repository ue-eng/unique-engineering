"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useState } from "react";
import cncGear from "@/assets/home/cnc-gear.jpg";
import welding from "@/assets/home/welding.jpg";
import upender from "@/assets/work/upender-turntable.jpg";
import { Container, cn } from "@/components/ui";
import { BigTitle, Kicker, PillLink } from "./kit";

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`;

type Segment = {
  id: string;
  tab: string;
  title: string;
  text: string;
  chips: string[];
  href: string;
  cta: string;
  img: StaticImageData | string;
  alt: string;
  /** our own photo, as opposed to illustrative stock */
  own?: boolean;
};

const segments: Segment[] = [
  {
    id: "fabrication",
    tab: "Fabrication",
    title: "Steel fabrication to drawing",
    text: "Frames, structures, tanks, pressure vessels and stainless pipe assemblies in mild steel, stainless steel and special grades. One-off prototypes to repeat batches.",
    chips: ["Cutting", "TIG & MIG welding", "Stress relieving", "Painting & galvanising"],
    href: "/capabilities",
    cta: "Explore fabrication",
    img: welding,
    alt: "Welder joining steel with sparks flying",
  },
  {
    id: "machining",
    tab: "CNC machining",
    title: "Precision machining",
    text: "Flanges, pins, clamps, tube sheets and machined assemblies, turned and milled to your tolerances and checked before dispatch.",
    chips: ["CNC turning", "VMC machining", "Drilling & tapping", "Dimensional checks"],
    href: "/capabilities",
    cta: "Explore machining",
    img: cncGear,
    alt: "CNC machine milling a metal gear",
  },
  {
    id: "heatsinks",
    tab: "Heatsinks",
    title: "Heatsinks, made to your design",
    text: "A specialist product few engineering shops take on. Aluminium, copper and hybrid heatsinks for inverters, EV chargers, telecom, drives and power electronics.",
    chips: ["Aluminium & copper", "Machined faces", "Prototypes", "Repeat batches"],
    href: "/heatsinks",
    cta: "Explore heatsinks",
    img: u("1741205160863-4867e590065c"),
    alt: "Close-up of aluminium heatsink fins",
  },
  {
    id: "crusher",
    tab: "Crusher machines",
    title: "Scrap crushers & shredders",
    text: "Machines that crush and shred bikes, car bodies, fridges, washing machines, e-waste and other bulky scrap, with cutters, spares and service.",
    chips: ["Two & four-shaft shredders", "Car body crushers", "Baling presses", "Spares"],
    href: "/crusher-machines",
    cta: "Explore crusher machines",
    img: u("1690296874252-35ff9ec958fe"),
    alt: "Heap of mixed metal scrap ready for crushing",
  },
  {
    id: "hvac",
    tab: "HVAC",
    title: "HVAC fabrication",
    text: "Ducting, AHU frames, dampers, louvres and equipment supports, plus cleanroom items such as pass boxes and HEPA housings.",
    chips: ["Ducting", "AHU frames", "Dampers & louvres", "Cleanroom items"],
    href: "/hvac",
    cta: "Explore HVAC",
    img: u("1774290331891-5d759056c68d"),
    alt: "Row of HVAC units on a building rooftop",
  },
  {
    id: "machines",
    tab: "Special machines",
    title: "Special-purpose machines",
    text: "Hydraulic upenders and handling machines, designed, built, tested and exported. Our own build, shown here during assembly.",
    chips: ["Design", "Build", "Testing", "Export"],
    href: "/special-machines",
    cta: "Explore machines",
    img: upender,
    alt: "Yellow hydraulic upender during assembly in our workshop",
    own: true,
  },
];

export function Segments() {
  const [active, setActive] = useState(0);
  const base = useId();
  const s = segments.at(active) ?? segments[0];

  return (
    <section id="segments" className="bg-paper-2 py-20 sm:py-24 lg:py-28">
      <Container>
        <div data-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Kicker>What we make</Kicker>
            <BigTitle>Six product lines. One accountable supplier.</BigTitle>
          </div>
          <p className="max-w-sm text-base font-medium text-steel-600">
            Pick a line to see what we make. Every job is built to your drawing and checked before it leaves.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Product lines"
          className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-14"
        >
          {segments.map((seg, i) => (
            <button
              key={seg.id}
              type="button"
              role="tab"
              id={`${base}-tab-${seg.id}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              onClick={() => setActive(i)}
              className={cn(
                "h-11 shrink-0 rounded-full px-5 text-sm font-bold whitespace-nowrap transition duration-300",
                i === active
                  ? "bg-ink text-white shadow-lg shadow-ink/20"
                  : "border border-ink/15 bg-white text-ink hover:border-ink/40",
              )}
            >
              {seg.tab}
            </button>
          ))}
        </div>

        <div
          data-reveal
          role="tabpanel"
          id={`${base}-panel`}
          aria-labelledby={`${base}-tab-${s.id}`}
          className="mt-6 grid gap-4 rounded-[2rem] bg-white p-3 shadow-xl shadow-ink/5 sm:p-4 lg:grid-cols-12 lg:gap-0"
        >
          <div key={`img-${s.id}`} className="relative aspect-[4/3] animate-rise overflow-hidden rounded-[1.5rem] lg:col-span-7 lg:aspect-[16/11]">
            <Image src={s.img} alt={s.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-ink uppercase backdrop-blur">
              {s.own ? "Our own work" : "Illustrative photo"}
            </span>
          </div>

          <div key={`text-${s.id}`} className="flex animate-rise flex-col justify-center p-4 sm:p-6 lg:col-span-5 lg:p-12">
            <p className="text-xs font-bold tracking-[0.2em] text-signal-600 uppercase">
              {String(active + 1).padStart(2, "0")} / {String(segments.length).padStart(2, "0")}
            </p>
            <h3 className="mt-4 font-display text-3xl leading-[1.02] font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              {s.title}
            </h3>
            <p className="mt-5 text-base leading-relaxed font-medium text-steel-600">{s.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.chips.map((c) => (
                <li key={c} className="rounded-full bg-paper-2 px-3.5 py-1.5 text-sm font-semibold text-ink">
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PillLink href={s.href}>{s.cta}</PillLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
