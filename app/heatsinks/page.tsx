import type { Metadata } from "next";
import { Bot, Car, Check, ChevronDown, Cpu, FileText, HeartPulse, Lightbulb, RadioTower, Server, Shield, Sun, TrendingUp, Zap, type LucideIcon } from "lucide-react";
import { Breadcrumbs, ContactCard, QuoteButtons } from "@/components/page-parts";
import { HeatsinkHero, HeatsinkMini } from "@/components/home/heatsink-art";
import { Container, Eyebrow, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Custom Heatsink Manufacturer in India",
  description:
    "Custom aluminium, copper and hybrid heatsinks made to your drawing in Vadodara, India, for power electronics, solar inverters, EV chargers, telecom, LED lighting, automation and data centres.",
  alternates: { canonical: "/heatsinks" },
};

const message = "Hello Unique Engineers, I need a quote for heatsinks. I can share the drawing.";

// CONFIRM all of this page with Siraj bhai: types, materials, finishes, sizes, MOQ.
const types = [
  { title: "Machined heatsinks", text: "Fins and mounting faces machined from solid aluminium or copper plate for high-performance and low-volume needs." },
  { title: "Profile heatsinks", text: "Extruded aluminium profiles cut to length, then drilled, tapped and machined to your drawing." },
  { title: "Fabricated heatsinks", text: "Larger assemblies built from plates and fins for transformers, rectifiers and power cabinets." },
  { title: "Copper heat spreaders", text: "Copper blocks and spreaders for hot spots where aluminium alone is not enough." },
];

// From Siraj bhai's heatsink brief (Heatsink.docx, Dec 2026).
const applications: { icon: LucideIcon; title: string; items: string[] }[] = [
  { icon: Cpu, title: "Electronics & consumer electronics", items: ["Computers (CPU, GPU, chipsets)", "Laptops and gaming devices", "Smartphones and tablets", "Power adapters and chargers", "LED lighting systems"] },
  { icon: Zap, title: "Power electronics", items: ["Inverters", "UPS systems", "Variable frequency drives (VFDs)", "Rectifiers and converters", "Power supplies"] },
  { icon: Sun, title: "Renewable energy", items: ["Solar inverters", "Wind turbine controllers", "Battery energy storage (BESS)", "EV charging stations"] },
  { icon: Car, title: "Automotive & electric vehicles", items: ["EV motor controllers", "Battery management systems", "On-board chargers", "DC-DC converters", "Automotive LED headlamps"] },
  { icon: RadioTower, title: "Telecommunications", items: ["Telecom base stations", "Network switches and routers", "5G equipment", "Fibre optic systems"] },
  { icon: Bot, title: "Industrial automation", items: ["PLCs", "Servo drives", "Industrial control panels", "Robotics systems"] },
  { icon: HeartPulse, title: "Medical equipment", items: ["MRI systems", "CT scanners", "Diagnostic equipment", "Laser medical devices"] },
  { icon: Shield, title: "Aerospace & defence", items: ["Radar systems", "Avionics", "Military communication", "Satellite electronics"] },
  { icon: Lightbulb, title: "LED & lighting", items: ["Street lights", "High-bay industrial lights", "Flood lights", "Architectural lighting"] },
  { icon: Server, title: "Data centres", items: ["Servers", "Storage systems", "Networking equipment", "AI and high-performance computing"] },
];

const heatsinkMaterials = [
  { name: "Aluminium", note: "Most widely used", text: "Good thermal conductivity at low cost and weight. Ideal for extruded and machined heatsinks." },
  { name: "Copper", note: "Highest conductivity", text: "Better heat transfer for hot spots, though heavier and more expensive than aluminium." },
  { name: "Aluminium-copper hybrid", note: "High performance", text: "Copper base or inserts with aluminium fins, for demanding power and computing loads." },
];

const highDemand = ["Solar inverters", "EV charging & electric vehicles", "Telecom equipment", "Industrial automation panels", "LED lighting", "Data centres & AI servers"];

const steps = [
  { title: "Share your design", text: "Drawing, 3D model or a sample, plus the heat load and mounting details." },
  { title: "Review", text: "We check material, fin geometry and flatness needs, and suggest practical changes if useful." },
  { title: "Prototype", text: "First pieces made and measured for your approval." },
  { title: "Batch production", text: "Repeat batches made to the approved sample, checked and packed." },
];

const sendUs = [
  "Drawing (PDF) and 3D model (STEP) if available",
  "Material: aluminium grade or copper",
  "Heat load and cooling method (natural or forced air)",
  "Flatness and surface finish of the mounting face",
  "Finish: plain, anodised, plated or painted",
  "Quantity per order and per year",
];

const faqs = [
  { q: "Can you make a heatsink from a sample?", a: "Yes. Send us the sample or clear photos with dimensions, and we will prepare a drawing for your approval before making it." },
  { q: "Do you make prototypes?", a: "Yes. We usually make and measure first pieces for your approval before batch production." },
  { q: "Can you supply anodised or plated heatsinks?", a: "Yes. Surface finishing is arranged through approved partners as part of the same order." },
  { q: "Do you export heatsinks?", a: "Yes. We pack for export and can quote with delivery to your country. Ask us about your volumes." },
];

export default function HeatsinksPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-steel-100 bg-gradient-to-b from-brand-50 via-white to-white">
        <div aria-hidden className="bg-graph absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,#000_30%,transparent_75%)]" />
        <div aria-hidden className="absolute -top-40 right-0 -z-10 size-[36rem] rounded-full bg-signal-500/10 blur-3xl" />
        <div aria-hidden className="absolute -bottom-40 -left-20 -z-10 size-[28rem] rounded-full bg-lime-300/25 blur-3xl" />
        <Container className="pt-8 pb-16 sm:pt-12 lg:pt-14 lg:pb-24">
          <Breadcrumbs items={[{ label: "Heatsinks" }]} />
          <div className="mt-10 grid items-center gap-12 lg:mt-12 lg:grid-cols-2">
            <div className="animate-rise">
              <p className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-brand-950 uppercase">
                Specialist product
              </p>
              <h1 className="mt-5 font-display text-[2.6rem] leading-[1.02] font-semibold tracking-tight text-balance text-brand-950 sm:text-6xl">
                Custom heatsinks, <span className="text-brand-600">made to your design.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-600">
                A heatsink carries heat away from electronic, electrical and mechanical devices so they run cool and last
                longer. We make aluminium, copper and hybrid heatsinks to order, from prototype to production batch, for
                equipment makers in India and abroad.
              </p>
              <div className="mt-8">
                <QuoteButtons message={message} />
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <div aria-hidden className="absolute -right-3 -bottom-3 -z-10 h-2/3 w-2/3 rounded-3xl bg-lime-400" />
              <div className="rounded-3xl bg-brand-950 p-4 shadow-2xl shadow-brand-950/20 sm:p-8">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-brand-200 uppercase">
                  <span>DWG · HS-001</span>
                  <span>Rev A</span>
                </div>
                <HeatsinkHero className="mt-2 w-full" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Types */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="What we make"
              title="Heatsinks for every kind of thermal job."
              intro="Tell us what you need to cool. We make heatsinks in the form that suits your design, quantity and budget."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {types.map((t) => (
                <li key={t.title} className="group flex gap-4 rounded-3xl border border-steel-200 p-6 transition hover:border-lime-500 hover:bg-lime-400/5">
                  <HeatsinkMini className="w-14 shrink-0 text-brand-950" />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-brand-950">{t.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-steel-600">{t.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-16">
              <Eyebrow>Why buy heatsinks from us</Eyebrow>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Made to your drawing, sample or thermal requirement",
                  "Flat mounting faces and accurate holes and threads",
                  "Aluminium, copper and hybrid designs, finished as you need",
                  "Prototypes first, then repeat batches",
                  "Heatsinks and other machined parts from one supplier",
                  "Export packing and documents",
                ].map((p) => (
                  <li key={p} className="flex gap-3 text-steel-700">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime-400 text-brand-950">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <ContactCard
                title="Get a heatsink quote"
                text="Send the drawing or sample details, material, heat load and quantity. We'll come back with questions or a price."
                message={message}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Applications */}
      <section className="bg-steel-50 py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Applications"
            title="Where heatsinks go to work."
            intro="Heatsinks are used wherever electronics or power equipment make heat. These are the industries we make them for."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {applications.map(({ icon: Icon, title, items }, i) => (
              <li key={title} className="group rounded-3xl bg-white p-5 ring-1 ring-steel-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-950/5 hover:ring-brand-300">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-lime-300">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] text-steel-400">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-4 font-display text-base leading-snug font-semibold text-brand-950">{title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-steel-600">
                  {items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-lime-500" />
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Materials + high demand */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Materials" title="Common heatsink materials." />
            <ul className="mt-10 space-y-4">
              {heatsinkMaterials.map((m) => (
                <li key={m.name} className="flex flex-col gap-2 rounded-3xl border border-steel-200 p-6 sm:flex-row sm:items-start sm:gap-6">
                  <div className="sm:w-56 sm:shrink-0">
                    <h3 className="font-display text-xl font-semibold text-brand-950">{m.name}</h3>
                    <span className="mt-1 inline-block rounded-full bg-lime-400/30 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-brand-800 uppercase">
                      {m.note}
                    </span>
                  </div>
                  <p className="leading-relaxed text-steel-600">{m.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <div className="relative isolate overflow-hidden rounded-[2rem] border border-brand-100 bg-gradient-to-br from-lime-50 via-white to-brand-50 p-6 text-brand-950 sm:p-8">
              <div aria-hidden className="bg-graph absolute inset-0 -z-10 opacity-60" />
              <TrendingUp className="size-7 text-signal-500" aria-hidden />
              <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">Highest demand for aluminium extruded heatsinks</h2>
              <ol className="mt-6 space-y-3">
                {highDemand.map((h, i) => (
                  <li key={h} className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-white text-steel-700 px-4 py-3">
                    <span className="font-mono text-sm text-signal-500">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-medium">{h}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* Steps + what to send */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="How it works" title="From design to delivery." />
            <ol className="mt-10 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-600 font-mono text-sm text-lime-400">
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
              {sendUs.map((s) => (
                <li key={s} className="flex gap-3 rounded-2xl border border-brand-100 bg-white shadow-sm shadow-brand-950/5 p-4 text-sm">
                  <FileText className="size-5 shrink-0 text-signal-500" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-steel-50 py-20 sm:py-24">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="Questions" title="Heatsink FAQs" align="center" />
          <div className="mt-10 divide-y divide-steel-200 rounded-3xl bg-white ring-1 ring-steel-200">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-brand-950">
                  {f.q}
                  <ChevronDown className="size-5 shrink-0 text-steel-400 transition group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 leading-relaxed text-steel-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      </section>

      <CtaBand />
    </>
  );
}
