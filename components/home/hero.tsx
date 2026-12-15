import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, FileText, Ship } from "lucide-react";
import { stock } from "@/content/stock";
import { WhatsAppIcon } from "@/components/icons";
import { ButtonLink, Container } from "@/components/ui";
import { whatsappLink } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
      <div aria-hidden className="bg-graph absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,#000_35%,transparent_80%)]" />
      <div aria-hidden className="absolute -top-40 -right-32 -z-10 size-[38rem] rounded-full bg-lime-300/30 blur-3xl" />
      <div aria-hidden className="absolute top-1/2 -left-40 -z-10 size-[28rem] rounded-full bg-brand-200/40 blur-3xl" />

      <Container className="grid items-center gap-12 pt-10 pb-16 sm:pt-14 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="animate-rise lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-steel-200 bg-white/80 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-brand-700 uppercase shadow-sm backdrop-blur">
            <span className="size-1.5 rounded-full bg-signal-500" />
            Build-to-print manufacturer · Vadodara, India
          </p>

          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] font-semibold tracking-tight text-balance text-brand-950 sm:text-6xl lg:text-7xl">
            Your drawing, <span className="text-brand-600">made precisely</span> in India.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-steel-600 sm:text-lg">
            Fabrication, CNC machining, heatsinks, scrap crushers and special-purpose machines for power, process and
            manufacturing industries. One accountable supplier from raw material to export crate.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink()} size="lg" variant="primary">
              <WhatsAppIcon className="size-5" />
              Send your drawing
            </ButtonLink>
            <ButtonLink href="/industries" size="lg" variant="ghost" className="bg-white text-brand-950">
              Explore industries
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
            </ButtonLink>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-3 text-sm text-steel-700 sm:grid-cols-3 sm:gap-4">
            <li className="flex items-center gap-2.5">
              <FileText className="size-4 shrink-0 text-signal-500" aria-hidden /> PDF, STEP, DWG, DXF
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 shrink-0 text-signal-500" aria-hidden /> Reply in 1 working day
            </li>
            <li className="flex items-center gap-2.5">
              <Ship className="size-4 shrink-0 text-signal-500" aria-hidden /> Export packing
            </li>
          </ul>
        </div>

        {/* Feature card: drawing to finished part (illustrative photo; our own work is on /work) */}
        <div className="relative lg:col-span-5">
          <div aria-hidden className="absolute -right-3 -bottom-3 -z-10 h-3/4 w-3/4 rounded-[2rem] bg-lime-400 sm:-right-4 sm:-bottom-4" />
          <Link
            href="/capabilities"
            className="group block overflow-hidden rounded-[2rem] border border-steel-200 bg-white p-2 shadow-2xl shadow-brand-950/10 transition hover:border-brand-300"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src={stock.blueprint.src}
                alt={stock.blueprint.alt}
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-signal-500 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white uppercase">
                Made to your drawing
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-signal-600 uppercase">Drawing to finished part</p>
                <p className="mt-1 font-semibold text-brand-950">Cutting, machining, welding, finishing and checks from one supplier</p>
              </div>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white transition group-hover:translate-x-0.5">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
