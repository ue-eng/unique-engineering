import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Clock, FileText, Ship } from "lucide-react";
import heroImg from "@/assets/home/hero-cutting.jpg";
import welding from "@/assets/home/welding.jpg";
import shredder from "@/assets/work/crusher-shredder.webp";
import { parts } from "@/content/stock";
import { Container } from "@/components/ui";
import { whatsappLink } from "@/lib/site";
import { FixedBackdrop } from "./fixed-backdrop";
import { PillLink } from "./kit";

// Illustrative stock photography (Unsplash licence). Our own jobs are shown with our own photos in "Selected work".
const segments = [
  { href: "/capabilities", label: "Fabrication & machining", img: welding, alt: "Welder at work with sparks" },
  { href: "/heatsinks", label: "Heatsinks", img: parts.heatsink.src, alt: parts.heatsink.alt },
  { href: "/crusher-machines", label: "Crusher machines", img: shredder, alt: "Two-shaft scrap shredder" },
];

export function Hero() {
  return (
    <FixedBackdrop
      src={heroImg}
      alt="Steel sections being cut, with a shower of sparks"
      preload
      position="60% 55%"
      overlay={
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent" />
        </>
      }
    >
      <div className="flex min-h-[calc(100svh-5rem)] flex-col justify-end lg:min-h-[calc(100svh-6rem)]">
        <Container className="max-w-[1600px] pt-16 pb-10 sm:pb-14 lg:px-12 lg:pt-20 lg:pb-16">
          <p className="inline-flex animate-rise items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.12em] text-white uppercase backdrop-blur-md sm:text-[11px] sm:tracking-[0.18em]">
            <span className="size-1.5 rounded-full bg-white" />
            Build-to-print manufacturer · Vadodara, India
          </p>

          <h1 className="mt-6 font-display text-[2.6rem] leading-[0.95] font-extrabold tracking-[-0.035em] text-white uppercase sm:text-7xl lg:text-[clamp(4rem,5.9vw,7.25rem)]">
            <span className="line-mask">
              <span style={{ animationDelay: "150ms" }}>Built to your drawing.</span>
            </span>
            <span className="line-mask">
              <span className="text-white/55" style={{ animationDelay: "300ms" }}>
                Made precisely in India.
              </span>
            </span>
          </h1>

          <div className="mt-8 grid animate-rise gap-8 [animation-delay:550ms] [animation-duration:1s] lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="max-w-xl text-base leading-relaxed font-medium text-white/85 sm:text-lg">
                Fabrication, CNC machining, heatsinks, scrap crushers and special-purpose machines. One accountable
                supplier from raw material to export crate.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PillLink href={whatsappLink()} tone="light">
                  Send your drawing
                </PillLink>
                <Link
                  href="#segments"
                  className="inline-flex h-13 items-center justify-center rounded-full border-2 border-white/40 px-6 text-[15px] font-bold text-white transition hover:border-white hover:bg-white/10"
                >
                  Explore what we make
                </Link>
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/80">
                <li className="flex items-center gap-2">
                  <FileText className="size-4 text-white/70" aria-hidden /> PDF, STEP, DWG, DXF
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="size-4 text-white/70" aria-hidden /> Reply in 1 working day
                </li>
                <li className="flex items-center gap-2">
                  <Ship className="size-4 text-white/70" aria-hidden /> Export packing
                </li>
              </ul>
            </div>

            <ul className="hidden gap-3 lg:col-span-6 lg:grid lg:grid-cols-3">
              {segments.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="group block rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-md transition hover:border-white/40 hover:bg-white/15"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                      <Image src={s.img} alt={s.alt} fill sizes="12vw" className="object-cover transition duration-700 group-hover:scale-110" />
                    </div>
                    <p className="flex items-center justify-between gap-2 px-1.5 pt-2.5 pb-1 text-sm font-bold text-white">
                      {s.label}
                      <ArrowUpRight className="size-4 shrink-0 text-white/70 transition group-hover:rotate-45" aria-hidden />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#who-we-are"
            className="mt-10 hidden items-center gap-2 text-xs font-bold tracking-[0.2em] text-white/70 uppercase transition hover:text-white lg:inline-flex"
          >
            <ChevronDown className="size-4 animate-bounce" aria-hidden /> Scroll to explore
          </a>
        </Container>
      </div>
    </FixedBackdrop>
  );
}
