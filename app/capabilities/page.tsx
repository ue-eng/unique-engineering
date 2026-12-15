import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Check, FileText } from "lucide-react";
import dyeTest from "@/assets/work/dye-penetrant-test.jpg";
import ultrasonic from "@/assets/work/ultrasonic-testing.jpg";
import stressRelieving from "@/assets/work/stress-relieving.jpg";
import paintShop from "@/assets/work/paint-shop.jpg";
import fabFrame from "@/assets/work/fab-05.jpg";
import wicketGate from "@/assets/work/inspection-wicket-gate.jpg";
import flange from "@/assets/work/machined-flange.jpg";
import { stock, type StockImage } from "@/content/stock";
import { PageHero, QuoteButtons } from "@/components/page-parts";
import { Container, Eyebrow, SectionHeading, cn } from "@/components/ui";
import { Process } from "@/components/home/process";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Capabilities: Fabrication, CNC Machining & Special Machines",
  description:
    "Cutting, fabrication, welding, CNC turning, VMC machining, finishing, NDT, special-purpose machines, third-party inspection and procurement. One supplier in Vadodara, India.",
  alternates: { canonical: "/capabilities" },
};

type Capability = {
  id: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  image: StockImage;
  proof: { image: StaticImageData; caption: string };
  tag?: string;
  more?: { href: string; label: string };
};

// Order and names set by Siraj bhai (Dec 2026 review).
// CONFIRM: in-house vs partner split, and any machine sizes, with Siraj bhai.
const capabilities: Capability[] = [
  {
    id: "procurement",
    label: "01",
    title: "Procurement",
    text: "We source raw material to your specified grade and buy in standard parts, so the complete kit arrives together with one point of contact.",
    points: ["Raw material to your specified grade, with mill certificates", "Standard bolts, nuts and fasteners", "Bought-out and imported components", "Kitting and labelling", "One invoice, one delivery"],
    image: stock.valves,
    proof: { image: flange, caption: "Machined flange" },
  },
  {
    id: "testing",
    label: "02",
    title: "Testing as per ITP",
    text: "Every test your Inspection and Test Plan calls for, carried out, witnessed where required and recorded.",
    points: ["Hydro and pneumatic pressure tests", "Dye penetrant and magnetic particle testing", "Ultrasonic thickness and flaw testing", "Radiography, acid etching and hardness testing", "Coating thickness checks and test reports"],
    image: stock.blueprint,
    proof: { image: ultrasonic, caption: "Ultrasonic testing" },
    more: { href: "/quality", label: "How we check every part" },
  },
  {
    id: "heat-treatment",
    label: "03",
    title: "Heat treatment",
    text: "The right heat treatment relieves welding stress and gives the part the hardness and toughness it needs in service.",
    points: ["Stress relieving of fabrications", "Stress relieving of vessels by internal firing", "Hardening, tempering and normalising through approved partners", "Hardness testing after treatment", "Treatment records with each lot"],
    image: stock.factory,
    proof: { image: stressRelieving, caption: "Vessel insulated for stress relieving" },
  },
  {
    id: "machining-fabrication",
    label: "04",
    title: "Machining & fabrication",
    text: "From plate and bar to welded frames, vessels and precision-machined parts, on single pieces or repeat batches.",
    points: ["Water-jet cutting, bending and plate rolling", "MIG, TIG and argon-purged welding", "CNC turning of shafts, pins, bushes and flanges", "VMC milling, drilling, tapping and boring", "Frames and structures up to 12.5 m long"],
    image: stock.lathe,
    proof: { image: fabFrame, caption: "Fabricated frames in our works" },
  },
  {
    id: "surface-finishing",
    label: "05",
    title: "Surface finishing",
    text: "The part leaves ready to install, protected for its journey and its service life.",
    points: ["Sand and shot blasting", "Airless spray painting in our 150 m² paint shop", "Humidity, dry film thickness and surface profile checks", "Hot-dip galvanising, plating and anodising through approved partners", "Deburring and polishing"],
    image: stock.welding,
    proof: { image: paintShop, caption: "Our paint shop" },
  },
  {
    id: "inspection",
    label: "06",
    title: "Inspection",
    text: "Every part is checked against the drawing before it is packed, and the results are shared with you.",
    points: ["Dimensional inspection against the drawing", "Stage and final inspection", "Material certificates traceable to the mill", "Photo and inspection records before dispatch", "Customer and third-party inspector visits welcome"],
    image: stock.cncShop,
    proof: { image: dyeTest, caption: "Dye penetrant test on a pipe weld" },
    more: { href: "/quality", label: "Our quality process" },
  },
  {
    id: "third-party-inspection",
    label: "07",
    title: "Third-party inspection",
    text: "A separate service: we inspect large components at other makers' works on behalf of buyers and project owners.",
    points: ["Stage and final machining inspection", "Trial shop assembly inspection", "Hydrostatic test witness", "Paint thickness and pull-off tests", "Material identification and ultrasonic test witness"],
    image: stock.productionLine,
    proof: { image: wicketGate, caption: "Wicket gate profile inspection" },
    tag: "Inspection service",
    more: { href: "/inspection", label: "About our inspection services" },
  },
];

const materials = [
  { group: "Carbon steels", items: ["IS 2062 E250", "SAILMA 350", "EN8", "High-tensile plate"] },
  { group: "Stainless steels", items: ["SS 304 / 304L", "SS 316 / 316L", "J4 (200 series)"] },
  { group: "Non-ferrous", items: ["Aluminium", "Copper", "Brass", "Gunmetal"] },
  { group: "Other", items: ["Cast iron", "CRGO electrical steel", "FRP"] },
];

const sendUs = [
  "Drawing as PDF, plus STEP, DWG or DXF if you have it",
  "Material grade and any certificate needed (e.g. EN 10204 3.1)",
  "Quantity, and whether it is a one-off or repeat order",
  "Finish, coating and testing requirements",
  "Required date and delivery country",
];

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Capabilities" }]}
        eyebrow="Capabilities"
        title={
          <>
            Everything between <span className="text-brand-600">your drawing</span> and a finished part.
          </>
        }
        intro="Cutting, fabrication, machining, finishing, testing and packing, managed by one accountable supplier. Processes we do not run ourselves are carried out by approved partners, under our control."
        image={stock.cncShop.src}
        imageAlt={stock.cncShop.alt}
      >
        <QuoteButtons />
      </PageHero>

      {/* Jump links */}
      <div className="sticky top-16 z-30 border-b border-steel-200 bg-white/95 backdrop-blur lg:top-20">
        <Container>
          <ul className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 py-2.5 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
            {capabilities.map((c) => (
              <li key={c.id} className="shrink-0">
                <a
                  href={`#${c.id}`}
                  className="flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium text-steel-600 transition hover:bg-brand-50 hover:text-brand-700"
                >
                  <span className="font-mono text-[11px] text-signal-500">{c.label}</span>
                  {c.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="space-y-20 lg:space-y-28">
          {capabilities.map((c, i) => (
            <article id={c.id} key={c.id} className="grid scroll-mt-36 items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={cn("relative", i % 2 === 1 && "lg:order-2")}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-steel-100">
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-brand-950/40 to-transparent" />
                </div>
                {/* Real photo from our own records */}
                <figure className="absolute -bottom-6 w-40 rounded-2xl bg-white p-1.5 shadow-xl shadow-brand-950/15 sm:w-48 lg:-bottom-8 lg:w-56 right-4 lg:-right-6">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image src={c.proof.image} alt={c.proof.caption} fill placeholder="blur" sizes="14rem" className="object-cover" />
                  </div>
                  <figcaption className="px-1.5 pt-2 pb-1">
                    <span className="block font-mono text-[9px] tracking-[0.14em] text-signal-500 uppercase">
                      {c.tag ? "Our inspection" : "Our work"}
                    </span>
                    <span className="block text-xs font-medium text-brand-950">{c.proof.caption}</span>
                  </figcaption>
                </figure>
              </div>
              <div className="pt-6 lg:pt-0">
                <p className="font-mono text-sm text-signal-500">{c.label}</p>
                {c.tag && (
                  <span className="mt-2 inline-block rounded-full bg-brand-50 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-brand-700 uppercase">
                    {c.tag}
                  </span>
                )}
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">{c.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-steel-600">{c.text}</p>
                <ul className="mt-6 space-y-2.5">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-3 text-steel-700">
                      <Check className="mt-0.5 size-5 shrink-0 text-lime-600" strokeWidth={2.5} aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                {c.more && (
                  <Link href={c.more.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800">
                    {c.more.label} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </Container>
      </section>

      {/* We also build */}
      <section className="bg-white pb-20 sm:pb-24">
        <Container>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { href: "/special-machines", title: "Special-purpose machines", text: "Upenders, handling and removal machines, designed and built." },
              { href: "/crusher-machines", title: "Crusher machines", text: "Shredders and crushers for bikes, car bodies, fridges, e-waste and other bulky scrap." },
              { href: "/hvac", title: "HVAC", text: "Ducting, AHU frames, dampers and fabricated HVAC parts." },
            ].map((x) => (
              <Link
                key={x.href}
                href={x.href}
                className="group flex flex-col rounded-3xl border border-steel-200 bg-brand-50/50 p-6 transition hover:border-brand-300 hover:bg-brand-50"
              >
                <p className="font-mono text-[11px] tracking-[0.16em] text-signal-600 uppercase">We also build</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-brand-950">{x.title}</h3>
                <p className="mt-2 text-sm text-steel-600">{x.text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600">
                  Learn more <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Materials */}
      <section className="bg-steel-50 py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Materials" title="Materials we work with every day." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((m) => (
              <div key={m.group} className="rounded-3xl bg-white p-6 ring-1 ring-steel-200">
                <h3 className="font-display text-lg font-semibold text-brand-950">{m.group}</h3>
                <ul className="mt-4 space-y-2 font-mono text-sm text-steel-600">
                  {m.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-lime-500" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-steel-500">
            We never substitute one grade for another without the buyer&rsquo;s written approval.
          </p>
        </Container>
      </section>

      <Process />

      {/* What to send */}
      <section className="bg-white pb-8">
        <Container>
          <div className="grid gap-8 rounded-[2rem] border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6 text-brand-950 sm:p-10 lg:grid-cols-2 lg:p-14">
            <div>
              <Eyebrow>Getting a quote</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">What to send us</h2>
              <p className="mt-4 text-steel-600">
                The more we know, the faster and more accurate the quote. If you only have part of this, send what you
                have and we&rsquo;ll ask for the rest.
              </p>
              <Link href="/industries" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800">
                See the industries we serve <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <ul className="space-y-3">
              {sendUs.map((s) => (
                <li key={s} className="flex gap-3 rounded-2xl border border-brand-100 bg-white shadow-sm shadow-brand-950/5 p-4">
                  <FileText className="mt-0.5 size-5 shrink-0 text-signal-500" aria-hidden />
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
