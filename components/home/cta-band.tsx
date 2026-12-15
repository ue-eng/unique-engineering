import { FileUp, Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { ButtonLink, Container } from "@/components/ui";
import { mailtoQuote, site, whatsappLink } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-lime-400 px-6 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16">
          <div aria-hidden className="bg-graph absolute inset-0 -z-10 opacity-30 mix-blend-multiply" />
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.18em] text-brand-800 uppercase">Request a quote</p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight text-brand-950 text-balance sm:text-4xl lg:text-5xl">
              Have a drawing ready? Send it today.
            </h2>
            <p className="mt-4 text-brand-950/75">{site.replyPromise} Tell us the material, quantity and where it needs to go.</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <ButtonLink href={whatsappLink()} variant="secondary" size="lg">
              <WhatsAppIcon className="size-5" /> WhatsApp your drawing
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost" size="lg" className="border-2 border-brand-950! bg-white/40 text-brand-950 hover:bg-white/70!">
              <FileUp className="size-5" aria-hidden /> Upload drawings
            </ButtonLink>
            <ButtonLink href={mailtoQuote} variant="ghost" size="lg" className="text-brand-950">
              <Mail className="size-5" aria-hidden /> {site.email}
            </ButtonLink>
            <ButtonLink href={`tel:${site.phoneE164}`} variant="ghost" size="lg" className="text-brand-950">
              <Phone className="size-5" aria-hidden /> {site.phoneDisplay}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
