import Image from "next/image";
import Link from "next/link";
import { FileUp, Mail, Phone } from "lucide-react";
import gears from "@/assets/home/gears-dark.jpg";
import { Container } from "@/components/ui";
import { mailtoQuote, site, whatsappLink } from "@/lib/site";
import { Kicker, PillLink } from "./kit";

export function HomeCta() {
  return (
    <section className="bg-paper pt-4 pb-16 sm:pb-20">
      <Container>
        <div data-reveal className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-24">
          <Image
            src={gears}
            alt=""
            fill
            placeholder="blur"
            sizes="(min-width: 1280px) 1250px, 100vw"
            className="-z-20 object-cover object-right"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />

          <div className="max-w-3xl">
            <Kicker light>Request a quote</Kicker>
            <h2 className="mt-5 font-display text-[2.6rem] leading-[0.95] font-extrabold tracking-[-0.04em] text-white text-balance sm:text-6xl lg:text-7xl">
              Have a drawing ready? <span className="text-lime-400">Send it today.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg font-medium text-white/75">
              {site.replyPromise} Tell us the material, quantity and where it needs to go.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <PillLink href={whatsappLink()} tone="light">
                WhatsApp your drawing
              </PillLink>
              <Link
                href="/contact"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-2 border-white/40 px-6 text-[15px] font-bold text-white transition hover:border-white hover:bg-white/10"
              >
                <FileUp className="size-5" aria-hidden /> Upload drawings
              </Link>
            </div>
            <div className="mt-8 flex flex-col gap-3 text-sm font-semibold text-white/80 sm:flex-row sm:gap-8">
              <a href={mailtoQuote} className="inline-flex items-center gap-2 transition hover:text-lime-400">
                <Mail className="size-4" aria-hidden /> {site.email}
              </a>
              <a href={`tel:${site.phoneE164}`} className="inline-flex items-center gap-2 transition hover:text-lime-400">
                <Phone className="size-4" aria-hidden /> {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
