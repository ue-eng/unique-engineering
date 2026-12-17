import Image from "next/image";
import { featuredWork } from "@/content/work";
import { Container, cn } from "@/components/ui";
import { BigTitle, Kicker, PillLink } from "./kit";

export function FeaturedWork() {
  return (
    <section id="work" className="bg-paper-2 py-20 sm:py-24 lg:py-28">
      <Container>
        <div data-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Kicker>Selected work</Kicker>
            <BigTitle>Real parts. Made, checked and shipped.</BigTitle>
          </div>
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-sm text-base font-medium text-steel-600 lg:text-right">
              Jobs from our own records and our own photos. Customer names are withheld to respect confidentiality.
            </p>
            <PillLink href="/work" tone="outline">
              See all our work
            </PillLink>
          </div>
        </div>

        <ul data-reveal-stagger className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-16 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
          {featuredWork.map((w) => (
            <li key={w.id} className="w-[84%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white p-2.5 shadow-sm shadow-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-paper-2">
                  <Image
                    src={w.image}
                    alt={w.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 84vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span
                    className={cn(
                      "absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.12em] uppercase",
                      w.kind === "Exported" ? "bg-signal-500 text-white" : "bg-lime-400 text-ink",
                    )}
                  >
                    {w.kind}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="font-display text-xl leading-tight font-extrabold tracking-[-0.01em] text-ink">{w.title}</h3>
                  <p className="mt-1.5 text-sm font-medium text-steel-500">{w.client}</p>
                  <p className="mt-4 border-t border-ink/10 pt-4 text-sm font-medium text-steel-700">
                    <span className="font-bold text-ink">Material: </span>
                    {w.material}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
