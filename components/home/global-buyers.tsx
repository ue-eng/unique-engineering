import Image from "next/image";
import { Clock, Languages, Lock, Ship } from "lucide-react";
import { inspectionHighlights } from "@/content/work";
import { Container } from "@/components/ui";
import { BigTitle, Kicker } from "./kit";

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
    <section id="global" className="relative isolate overflow-hidden bg-paper-2 py-20 text-ink sm:py-24 lg:py-28">
      <div aria-hidden className="bg-dots absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
            <Container>
        <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Kicker>For buyers outside India</Kicker>
            <BigTitle>
              Built in India. <span className="text-brand-600">Ready for buyers abroad.</span>
            </BigTitle>
          </div>
          <p className="text-base font-medium text-steel-600 lg:col-span-4">
            Working with a supplier in another country should feel as easy as one down the road. Here is how we make that
            happen.
          </p>
        </div>

        <div data-reveal-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-[1.5rem] bg-white p-6 shadow-sm shadow-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 sm:p-7">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-600 text-white"><Icon className="size-5" aria-hidden /></span>
              <h3 className="mt-6 font-display text-xl leading-tight font-extrabold tracking-[-0.01em]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed font-medium text-steel-600">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-4 rounded-[1.5rem] bg-ink p-6 text-white sm:flex-row sm:items-center sm:gap-8 lg:p-8">
          <span className="font-display text-6xl leading-none font-extrabold tracking-[-0.04em]">UK</span>
          <p className="font-medium text-white/70">
            <strong className="font-extrabold text-white">Buying from the United Kingdom?</strong> The India–UK trade
            agreement, in force since 15 July 2026, removes import duty on many engineering goods that meet its origin
            rules. Ask us about your part.
          </p>
        </div>

        <div className="mt-16 grid gap-10 border-t border-ink/10 pt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-3xl font-extrabold tracking-[-0.02em] uppercase">Checked before it ships</h3>
            <p className="mt-3 text-sm leading-relaxed text-steel-600">
              Dye penetrant, magnetic particle and dimensional checks, recorded and sent with your parts. We also carry
              out third-party inspection for hydro turbine projects abroad.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:col-span-7">
            {inspectionHighlights.map((p) => (
              <figure key={p.alt} className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem]">
                <Image src={p.image} alt={p.alt} fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 30vw" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-2 pt-8 font-mono text-[9px] tracking-[0.12em] text-white/80 uppercase sm:p-3 sm:text-[10px]">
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
