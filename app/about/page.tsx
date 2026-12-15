import type { Metadata } from "next";
import Image from "next/image";
import { Handshake, Lock, Ruler, ShieldCheck, Target, Telescope, UserRound } from "lucide-react";
import transformerFrames from "@/assets/work/transformer-frames.jpg";
import upender from "@/assets/work/upender-turntable.jpg";
import { stock } from "@/content/stock";
import { PageHero, QuoteButtons } from "@/components/page-parts";
import { Container, Eyebrow, SectionHeading } from "@/components/ui";
import { ProofStrip } from "@/components/home/proof-strip";
import { CtaBand } from "@/components/home/cta-band";
import { site } from "@/lib/site";
import { founder, journey, team } from "@/content/company";
import { Offices } from "@/components/offices";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Unique Engineers is a make-to-drawing engineering company in Makarpura GIDC, Vadodara, India, led by Siraj Diwan, Sole Proprietor. Fabrication, machining, heatsinks and special-purpose machines.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Ruler,
    title: "Build to print",
    text: "Your drawing is the rule. If something is unclear or risky, we ask before we cut metal, and we never change a grade or tolerance without your approval.",
  },
  {
    icon: ShieldCheck,
    title: "No claim without proof",
    text: "We show only work we have done and say clearly what we made and what we inspected. What we promise, we can show.",
  },
  {
    icon: Handshake,
    title: "One accountable supplier",
    text: "Material, processing, outside processes, checking and packing are our responsibility, so you deal with one company, not five.",
  },
  {
    icon: Lock,
    title: "Your drawings are safe",
    text: "Customer drawings are used only to quote and make your parts, and are never shared or shown.",
  },
];

// CONFIRM: mission and vision wording with Siraj bhai (rewritten from the old website).
const mission = [
  "Deliver parts that match the drawing, on the promised date, at a fair price.",
  "Keep investing in machines and methods, and pass the savings on to customers.",
  "Grow exports to about 30% of our output, starting with the UK and Europe.",
];
const vision = [
  "To be the supplier engineering buyers abroad trust first when they source from India.",
  "To build long relationships in which we understand each customer's needs before they ask.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About us" }]}
        eyebrow="About Unique Engineers"
        title={
          <>
            Engineering you can <span className="text-brand-600">trust from the drawing up.</span>
          </>
        }
        intro="We are a procurement and engineering services company in Vadodara, India. Customers send us a drawing; we supply the material, cutting, welding, machining, finishing and checking, and deliver a finished part."
        image={stock.factoryHall.src}
        imageAlt={stock.factoryHall.alt}
      >
        <QuoteButtons />
      </PageHero>

      {/* Story */}
      <section className="bg-white py-20 sm:py-24 lg:py-32">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Our story"
              title="A make-to-drawing workshop that grew with demanding customers."
            />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-steel-700">
              <p>
                Unique Engineers is based in the GIDC industrial estate at Makarpura, Vadodara, one of Gujarat&rsquo;s
                established engineering centres. We make parts to our customers&rsquo; drawings, from single prototypes
                to repeat batches.
              </p>
              <p>
                Our work grew with some of the most demanding equipment makers in India: pressing pins and core frames
                for 765 kV shunt reactors and power transformers, 12.5 metre side frames for air-cooled heat
                exchangers, stainless pipe assemblies for hydro turbines, and heatsinks for power electronics.
              </p>
              <p>
                We also design and build special-purpose machines. One of them, a hydraulic upender, was designed,
                built and exported to Saudi Arabia. And through third-party inspection of hydro turbine parts, our
                team has checked work for projects in Nepal, Bhutan, Vietnam, Indonesia, the Philippines, Uganda and
                Colombia.
              </p>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-5 gap-3 sm:gap-4">
              <figure className="col-span-3">
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={transformerFrames} alt="Transformer frames made by Unique Engineers" fill placeholder="blur" sizes="(min-width: 1024px) 28vw, 60vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 font-mono text-[10px] tracking-[0.12em] text-steel-500 uppercase">Transformer frames, made by us</figcaption>
              </figure>
              <figure className="col-span-2 mt-16">
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={upender} alt="Hydraulic upender built by Unique Engineers" fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 font-mono text-[10px] tracking-[0.12em] text-steel-500 uppercase">Upender, exported</figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      <ProofStrip />

      {/* Founder */}
      <section className="relative isolate overflow-hidden bg-steel-50 py-20 sm:py-24 lg:py-32">
        <div aria-hidden className="bg-graph absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(180deg,#000,transparent)]" />
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:sticky lg:top-28">
              <div aria-hidden className="absolute -right-4 -bottom-4 -z-10 h-3/4 w-3/4 rounded-[2rem] bg-lime-400" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white bg-brand-100 shadow-2xl shadow-brand-950/15">
                {founder.photo ? (
                  <Image src={founder.photo} alt={`${founder.name}, ${founder.role}, Unique Engineers`} fill sizes="(min-width: 1024px) 28vw, 80vw" className="object-cover" />
                ) : (
                  <div className="flex size-full flex-col items-center justify-center bg-gradient-to-br from-brand-600 to-brand-800 text-white">
                    <span className="font-display text-7xl font-semibold text-lime-300">SD</span>
                    <span className="mt-3 font-mono text-[10px] tracking-[0.16em] text-brand-100/70 uppercase">Photo coming soon</span>
                  </div>
                )}
              </div>
              <div className="absolute -bottom-6 left-6 rounded-2xl bg-white px-5 py-3 shadow-xl shadow-brand-950/10 ring-1 ring-steel-200">
                <p className="font-display text-lg font-semibold text-brand-950">{founder.name}</p>
                <p className="text-sm text-signal-600">{founder.role}, {site.name}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>Meet the founder</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance text-brand-950 sm:text-4xl lg:text-5xl">
              {founder.name}: the journey behind Unique Engineers.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-steel-700">
              {founder.intro.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>

            <ol className="relative mt-12 space-y-8 border-l-2 border-brand-200 pl-8">
              {journey.map((step, i) => (
                <li key={step.title} className="relative">
                  <span
                    aria-hidden
                    className="absolute top-1 -left-[2.6rem] flex size-5 items-center justify-center rounded-full bg-white ring-2 ring-brand-600"
                  >
                    <span className={i === journey.length - 1 ? "size-2.5 rounded-full bg-lime-500" : "size-2 rounded-full bg-brand-600"} />
                  </span>
                  {step.year && <p className="font-mono text-xs tracking-[0.14em] text-signal-600 uppercase">{step.year}</p>}
                  <h3 className="mt-1 font-display text-xl font-semibold text-brand-950">{step.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-steel-600">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Our team"
            title="The people who make it happen."
            intro="Engineers, machinists, welders and inspectors who turn your drawing into a finished part."
            align="center"
          />
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-16 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={`${m.name}-${i}`} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-steel-100 ring-1 ring-steel-200">
                  {m.photo ? (
                    <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="flex size-full items-end justify-center bg-gradient-to-b from-brand-50 to-brand-100">
                      <UserRound className="mb-[-8%] size-[70%] text-brand-200" strokeWidth={1.25} aria-hidden />
                    </div>
                  )}
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-brand-600 via-lime-400 to-signal-500 opacity-0 transition group-hover:opacity-100" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-brand-950">{m.name}</h3>
                <p className="text-sm text-steel-500">{m.role}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-24 lg:py-32">
        <Container>
          <SectionHeading
            eyebrow="What we stand for"
            title="Four promises behind every job."
            align="center"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl border border-steel-200 p-6 transition hover:border-brand-300 hover:shadow-xl hover:shadow-brand-950/5">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-brand-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-600">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="relative isolate overflow-hidden bg-brand-50/60 py-20 text-brand-950 sm:py-24 lg:py-28">
        <div aria-hidden className="bg-graph absolute inset-0 -z-10 opacity-60" />
        <Container className="grid gap-6 lg:grid-cols-2">
          {[
            { icon: Target, label: "Our mission", items: mission },
            { icon: Telescope, label: "Our vision", items: vision },
          ].map(({ icon: Icon, label, items }) => (
            <div key={label} className="rounded-3xl border border-brand-100 bg-white shadow-sm shadow-brand-950/5 p-6 sm:p-8">
              <Icon className="size-7 text-signal-500" aria-hidden />
              <h2 className="mt-5 font-display text-3xl font-semibold">{label}</h2>
              <ul className="mt-6 space-y-4">
                {items.map((t, i) => (
                  <li key={t} className="flex gap-4 text-steel-600">
                    <span className="font-mono text-sm text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      {/* Offices */}
      <section className="bg-steel-50 py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Our offices"
            title="Three offices in India's engineering belt."
            intro="Vadodara is home to many of India's power equipment, heat exchanger and process plant makers, with the west-coast ports of Hazira, Mundra and Nhava Sheva within a day's drive. Visitors are welcome by appointment."
          />
          <Offices className="mt-10 lg:mt-12" />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
