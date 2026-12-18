import Image from "next/image";
import milling from "@/assets/home/cnc-milling.jpg";
import { Container } from "@/components/ui";
import { BigTitle, Kicker, PillLink } from "./kit";

export function Intro() {
  return (
    <section id="who-we-are" className="relative isolate z-10 -mt-8 overflow-hidden rounded-t-[2rem] bg-paper pt-16 pb-20 shadow-[0_-24px_60px_-20px_rgba(18,16,25,0.35)] sm:-mt-10 sm:rounded-t-[2.75rem] sm:pt-20 lg:pt-24 lg:pb-28">
      <div aria-hidden className="bg-dots absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />

      <p
        aria-hidden
        className="pointer-events-none -z-10 overflow-hidden px-4 font-display text-[17vw] leading-[0.85] font-extrabold tracking-[-0.05em] whitespace-nowrap text-ink/[0.04] select-none lg:text-[13vw]"
      >
        PRECISION
      </p>

      <Container className="mt-4 grid gap-12 lg:-mt-[6vw] lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-7 lg:pt-10">
          <Kicker>Who we are</Kicker>
          <BigTitle>
            One supplier, from raw material to a <span className="text-brand-600">finished, inspected</span> part.
          </BigTitle>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed font-medium text-steel-600">
            Unique Engineers is a make-to-drawing manufacturer in Makarpura GIDC, Vadodara. You send the drawing; we
            source the material, cut, weld, machine, finish and check it, then pack it for the journey. Processes we do
            not run ourselves are handled through approved partners, under our control.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <PillLink href="/about">About us</PillLink>
            <PillLink href="/capabilities" tone="outline">
              Our capabilities
            </PillLink>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div data-reveal="image" className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/15">
            <div data-parallax="0.06" className="absolute inset-0">
            <Image
              src={milling}
              alt="CNC milling machine cutting an aluminium part"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
            </div>
          </div>
          <div data-reveal className="absolute -bottom-6 left-4 max-w-[16rem] rounded-2xl bg-white p-5 shadow-xl shadow-ink/10 sm:-left-8">
            <p className="font-display text-3xl font-extrabold tracking-tight text-ink">Build to print</p>
            <p className="mt-1 text-sm font-medium text-steel-600">Prototypes to repeat batches, in steel, stainless and special grades.</p>
          </div>
        </div>
      </Container>

    </section>
  );
}
