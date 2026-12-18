import { Anchor, FileCheck2, Globe2, PackageCheck } from "lucide-react";
import cargo from "@/assets/home/cargo-ship.jpg";
import { footprint } from "@/content/work";
import { Container } from "@/components/ui";
import { FixedBackdrop } from "./fixed-backdrop";
import { Kicker, PillLink } from "./kit";

// Illustrative photo (Unsplash licence): a container ship, not one of our own shipments.
// CONFIRM: export packing and document wording with Siraj bhai.
const strengths = [
  { icon: PackageCheck, title: "Packed for the voyage", text: "Rust protection, sea-worthy crating and clear marking on every case." },
  { icon: FileCheck2, title: "Papers in order", text: "Inspection reports, material certificates and export documents sent with the goods." },
  { icon: Globe2, title: "Overseas buyers welcome", text: "Clear English, drawings in your standard and replies within one working day." },
];

export function ExportBand() {
  return (
    <FixedBackdrop
      id="export"
      src={cargo}
      alt=""
      position="50% 45%"
      overlay={<div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/60 to-ink/90" />}
    >
      <Container className="py-24 text-white sm:py-28 lg:py-36">
        <div data-reveal className="max-w-4xl">
          <Kicker light>We export</Kicker>
          <h2 className="mt-5 font-display text-[2.2rem] leading-[0.98] font-extrabold tracking-[-0.025em] uppercase sm:text-6xl lg:text-[4.75rem]">
            From Vadodara <span className="text-white/55">to your dock.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed font-medium text-white/80 sm:text-lg">
            We make for buyers outside India and look after the parts all the way to the port: export packing,
            documents and a single point of contact who answers your questions.
          </p>
        </div>

        <ul data-reveal-stagger className="mt-12 grid gap-3 sm:grid-cols-3 lg:mt-16 lg:gap-4">
          {strengths.map((s) => (
            <li key={s.title} className="rounded-[1.5rem] border border-white/15 bg-white/10 p-6 backdrop-blur-md">
              <s.icon className="size-7 text-white" aria-hidden />
              <h3 className="mt-5 font-display text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{s.text}</p>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-white/60 uppercase">
              <Anchor className="size-4 text-white" aria-hidden /> Where our work has gone
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {footprint.map((f) => (
                <li
                  key={f.country}
                  title={f.role}
                  className={
                    f.role === "Machine exported"
                      ? "rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-ink"
                      : f.country === "India"
                        ? "rounded-full bg-brand-600 px-3.5 py-1.5 text-sm font-bold text-white"
                        : "rounded-full border border-white/25 bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-white"
                  }
                >
                  {f.country}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-white/55">
              Orange: machine exported. Outlined: third-party inspection of hydro turbine parts for projects there.
            </p>
          </div>
          <PillLink href="/contact" tone="light">
            Talk to us about exporting
          </PillLink>
        </div>
      </Container>
    </FixedBackdrop>
  );
}
