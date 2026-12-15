import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { stock } from "@/content/stock";
import { industryIcons } from "@/components/icons";
import { PageHero, QuoteButtons } from "@/components/page-parts";
import { Container } from "@/components/ui";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Components made to drawing for energy, hydro, renewables, oil and gas, chemical plants, pharmaceutical, automotive, aerospace, defence, rail, marine, construction equipment, packaging and more.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries" }]}
        eyebrow="Industries we serve"
        title={
          <>
            Components for <span className="text-brand-600">{industries.length} industries</span>, made to your drawing.
          </>
        }
        intro="Choose your industry to see the parts we make for it, the materials we work in and how we support buyers like you."
        image={stock.factory.src}
        imageAlt={stock.factory.alt}
      >
        <QuoteButtons />
      </PageHero>

      <section className="bg-steel-50 py-16 sm:py-20 lg:py-28">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {industries.map((ind, i) => {
              const Icon = industryIcons[ind.icon];
              return (
                <li key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="group relative isolate flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-brand-950 p-6 text-white"
                  >
                    <Image
                      src={ind.image.src}
                      alt={ind.image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="-z-20 object-cover opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-50"
                    />
                    <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/70 to-brand-950/10" />
                    <div className="absolute top-5 right-5 left-5 flex items-start justify-between">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-lime-400 backdrop-blur">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="font-mono text-[11px] text-white/60">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold tracking-tight">{ind.name}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-brand-100/80">{ind.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-lime-400">
                      Products & details
                      <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-center text-xs text-steel-500">
            Industry photographs are illustrative. Photos of our own work are on the{" "}
            <Link href="/work" className="font-medium text-brand-600 underline underline-offset-2">
              Our work
            </Link>{" "}
            page.
          </p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
