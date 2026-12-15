import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { industryIcons } from "@/components/icons";
import { Container, SectionHeading } from "@/components/ui";

export function Industries() {
  return (
    <section id="industries" className="bg-white py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Industries"
            title="Components for the industries that keep the world running."
            intro="Pick your industry to see what we make for it. Our deepest track record is in power transformers, reactors and heat exchangers."
          />
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-steel-300 px-5 py-2.5 text-sm font-semibold text-brand-950 transition hover:border-brand-400 lg:self-auto"
          >
            All industries <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-5">
          {industries.map((ind) => {
            const Icon = industryIcons[ind.icon];
            return (
              <li key={ind.slug}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-brand-950 p-4 text-white sm:p-5"
                >
                  <Image
                    src={ind.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="-z-20 object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-55"
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/50 to-transparent" />
                  <span className="absolute top-3 left-3 flex size-9 items-center justify-center rounded-xl bg-white/15 text-lime-400 backdrop-blur sm:top-4 sm:left-4">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <ArrowUpRight className="absolute top-4 right-4 size-4 text-white/70 transition group-hover:text-lime-400" aria-hidden />
                  <h3 className="font-display text-base leading-snug font-semibold sm:text-lg">{ind.name}</h3>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
