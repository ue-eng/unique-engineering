import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredWork } from "@/content/work";
import { CardRail, WorkCard } from "@/components/page-parts";
import { Container, SectionHeading } from "@/components/ui";

export function FeaturedWork() {
  return (
    <section id="work" className="bg-steel-50 py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Real parts, made and shipped."
            intro="Jobs from our own records. Customer names are withheld to respect confidentiality."
          />
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-steel-300 bg-white px-5 py-2.5 text-sm font-semibold text-brand-950 transition hover:border-brand-400 lg:self-auto"
          >
            See all our work <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-12 lg:mt-16">
          <CardRail>
            {featuredWork.map((w) => (
              <WorkCard key={w.id} w={w} />
            ))}
          </CardRail>
        </div>
      </Container>
    </section>
  );
}
