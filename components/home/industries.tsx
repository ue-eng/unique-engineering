import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { Container, cn } from "@/components/ui";
import { BigTitle, Kicker, PillLink } from "./kit";

export function Industries() {
  const featured = industries.slice(0, 7);

  return (
    <section id="industries" className="bg-paper-2 py-20 sm:py-24 lg:py-28">
      <Container>
        <div data-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Kicker>Industries</Kicker>
            <BigTitle>Parts for the industries that keep the world running.</BigTitle>
          </div>
          <p className="max-w-sm text-base font-medium text-steel-600">
            From hydro power and oil &amp; gas to pharma, aerospace and defence. Pick an industry to see what we make for
            it.
          </p>
        </div>

        <ul data-reveal-stagger className="mt-12 grid auto-rows-[13rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 lg:mt-16 lg:grid-cols-4">
          {featured.map((ind, i) => (
            <li key={ind.slug} className={cn(i === 0 && "col-span-2 row-span-2", i === 3 && "lg:row-span-2")}>
              <Link
                href={`/industries/${ind.slug}`}
                className="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[1.5rem] bg-ink p-4 text-white sm:p-6"
              >
                <Image
                  src={ind.image.src}
                  alt=""
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="-z-20 object-cover transition duration-700 group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                <span className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white/90 text-ink transition duration-300 group-hover:rotate-45 group-hover:bg-lime-400">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
                {i === 0 ? <p className="text-xs font-bold tracking-[0.2em] text-lime-400 uppercase">Featured industry</p> : null}
                <h3
                  className={cn(
                    "font-display leading-[1.02] font-extrabold tracking-[-0.02em]",
                    i === 0 ? "mt-2 text-3xl sm:text-5xl" : "text-lg sm:text-2xl",
                  )}
                >
                  {ind.name}
                </h3>
                {i === 0 ? <p className="mt-3 hidden max-w-md text-sm font-medium text-white/80 sm:block">{ind.summary}</p> : null}
              </Link>
            </li>
          ))}
          <li className="hidden lg:block">
            <Link
              href="/industries"
              className="group flex h-full flex-col justify-between rounded-[1.5rem] bg-lime-400 p-4 text-ink transition hover:bg-lime-300 sm:p-6"
            >
              <span className="flex size-10 items-center justify-center self-end rounded-full bg-ink text-white transition duration-300 group-hover:rotate-45">
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
              <span>
                <span className="block font-display text-5xl leading-none font-extrabold tracking-[-0.04em] sm:text-6xl">
                  {industries.length}
                </span>
                <span className="mt-2 block text-base font-bold sm:text-lg">See all industries</span>
              </span>
            </Link>
          </li>
        </ul>

        <div className="mt-10 flex justify-center lg:hidden">
          <PillLink href="/industries">All {industries.length} industries</PillLink>
        </div>
      </Container>
    </section>
  );
}
