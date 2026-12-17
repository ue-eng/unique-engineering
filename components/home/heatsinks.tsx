import { Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { ButtonLink, Container } from "@/components/ui";
import { BigTitle, Kicker } from "./kit";
import { whatsappLink } from "@/lib/site";
import { HeatsinkHero } from "./heatsink-art";

// Applications from Siraj bhai's heatsink brief (Dec 2026).
const points = [
  "Made to your drawing, sample or thermal requirement",
  "Fins, mounting faces, holes and threads machined to your tolerances",
  "Aluminium, copper and hybrid, finished as your application needs",
  "Prototypes and repeat production batches",
];

const applications = [
  "Solar inverters",
  "EV chargers & EVs",
  "Telecom & 5G",
  "Automation panels",
  "LED lighting",
  "Data centres",
  "VFDs & UPS",
  "Medical & defence",
];

export function Heatsinks() {
  return (
    <section id="heatsinks" className="relative isolate overflow-hidden bg-white py-20 text-ink sm:py-24 lg:py-28">
      <div aria-hidden className="bg-dots absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_at_right,#000_20%,transparent_70%)]" />
      <div aria-hidden className="absolute top-1/2 right-0 -z-10 size-[30rem] -translate-y-1/2 rounded-full bg-signal-500/10 blur-3xl" />
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <Kicker>Specialist product</Kicker>
          <BigTitle>
            Heatsinks, <span className="text-brand-600">made to your design.</span>
          </BigTitle>
          <p className="mt-6 text-lg leading-relaxed font-medium text-steel-600">
            Heatsinks are a specialist product that few engineering shops take on. We make them to order for equipment
            makers who need parts that fit and perform the first time.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 font-medium text-steel-700">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime-400 text-brand-950">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <p className="text-xs font-bold tracking-[0.2em] text-ink/60 uppercase">Used in</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {applications.map((a) => (
                <li key={a} className="rounded-full border border-ink/10 bg-white px-3.5 py-1.5 text-sm font-semibold text-ink">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/heatsinks" size="lg" variant="ghost" className="border-2 border-ink/80 font-bold text-ink hover:bg-ink! hover:text-white">
              Explore heatsinks
            </ButtonLink>
            <ButtonLink
              href={whatsappLink("Hello Unique Engineers, I need a quote for heatsinks. I can share the drawing.")}
              size="lg"
            >
              <WhatsAppIcon className="size-5" />
              Get a heatsink quote
            </ButtonLink>
          </div>
        </div>

        <div data-reveal className="relative">
          <div className="relative mx-auto max-w-lg rotate-1 rounded-[2rem] border-4 border-white bg-ink p-4 shadow-2xl shadow-brand-950/20 sm:p-8">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-brand-200 uppercase">
              <span>DWG · HS-001</span>
              <span>Rev A</span>
            </div>
            <HeatsinkHero className="mt-2 w-full" />
            <div className="grid grid-cols-3 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.12em] text-brand-200 uppercase">
              <span>Scale 1:1</span>
              <span className="text-center">To your drawing</span>
              <span className="text-right text-lime-400">Made in India</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
