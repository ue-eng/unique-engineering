import Image from "next/image";
import { Clock, Languages, Lock, Ship } from "lucide-react";
import { footprint, inspectionHighlights } from "@/content/work";
import { Container, SectionHeading } from "@/components/ui";

// CONFIRM: shipping terms and confidentiality wording with Siraj bhai.
const reasons = [
  {
    icon: Clock,
    title: "A time zone that works for you",
    text: "India is 3½ to 5½ hours ahead of the UK and Europe. Send your drawing at the end of your day and find our questions or quote waiting in the morning.",
  },
  {
    icon: Languages,
    title: "Clear communication in English",
    text: "Quotes, drawings and inspection reports in English. We work to metric and imperial drawings.",
  },
  {
    icon: Lock,
    title: "Your drawings stay confidential",
    text: "Your files are used only to quote and make your parts. They are never shared or shown.",
  },
  {
    icon: Ship,
    title: "Ready for export",
    text: "Seaworthy packing and shipping documents. Quotes on EXW, FOB or CIF terms.",
  },
];

export function GlobalBuyers() {
  return (
    <section id="global" className="relative isolate overflow-hidden bg-brand-50/60 py-20 text-brand-950 sm:py-24 lg:py-32">
      <div aria-hidden className="bg-graph absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute -top-32 left-1/3 -z-10 size-[32rem] rounded-full bg-lime-300/30 blur-3xl" />
      <Container>
        <SectionHeading
          eyebrow="For buyers outside India"
          title={
            <>
              Built in India. <span className="text-brand-600">Ready for buyers abroad.</span>
            </>
          }
          intro="Working with a supplier in another country should feel as easy as one down the road. Here is how we make that happen."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-brand-100 bg-white shadow-sm shadow-brand-950/5 p-6 backdrop-blur-sm">
              <Icon className="size-6 text-signal-500" aria-hidden />
              <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-600">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-lime-300 bg-lime-50 p-6 sm:flex-row sm:items-center sm:gap-6 lg:p-8">
          <span className="font-display text-4xl font-semibold text-brand-600">UK</span>
          <p className="text-steel-600">
            <strong className="font-semibold text-brand-950">Buying from the United Kingdom?</strong> The India–UK trade
            agreement, in force since 15 July 2026, removes import duty on many engineering goods that meet its origin
            rules. Ask us about your part.
          </p>
        </div>

        <div className="mt-16 grid gap-10 border-t border-brand-100 pt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold">Where our work has gone</h3>
            <p className="mt-3 text-sm leading-relaxed text-steel-600">
              A special-purpose machine exported to Saudi Arabia, and third-party inspection of hydro turbine parts for
              projects in seven more countries.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {footprint.map((f) => (
                <li
                  key={f.country}
                  className={
                    f.role === "Machine exported"
                      ? "rounded-full bg-signal-500 px-3 py-1.5 text-sm font-medium text-white"
                      : f.country === "India"
                        ? "rounded-full bg-lime-400 px-3 py-1.5 text-sm font-medium text-brand-950"
                        : "rounded-full border border-brand-200 bg-white text-steel-700 px-3 py-1.5 text-sm"
                  }
                  title={f.role}
                >
                  {f.country}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.12em] text-steel-500 uppercase">
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-signal-500" /> Exported</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full border border-steel-400" /> Inspection</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-lime-400" /> Home base</span>
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:col-span-7">
            {inspectionHighlights.map((p) => (
              <figure key={p.alt} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image src={p.image} alt={p.alt} fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 30vw" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/90 to-transparent p-2 pt-8 font-mono text-[9px] tracking-[0.12em] text-lime-400 uppercase sm:p-3 sm:text-[10px]">
                  Inspected
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
