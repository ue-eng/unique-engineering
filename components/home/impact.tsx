import Image from "next/image";
import welding from "@/assets/home/welding.jpg";
import bolt from "@/assets/home/bolt-macro.jpg";
import { industries } from "@/content/industries";
import { footprint } from "@/content/work";
import { Container, cn } from "@/components/ui";
import { CountUp } from "./count-up";
import { BigTitle, Kicker } from "./kit";
import { processes } from "./ribbon";

/** A stat tile: label on top, a large figure at the foot. */
function Stat({
  n,
  suffix,
  label,
  note,
  tone,
  className,
  children,
}: {
  n: number;
  suffix?: string;
  label: string;
  note: string;
  tone: "light" | "ink" | "brand" | "photo";
  className?: string;
  children?: React.ReactNode;
}) {
  const dark = tone !== "light";
  return (
    <li
      className={cn(
        "relative isolate flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 sm:min-h-[15rem] sm:p-8",
        tone === "light" && "bg-paper-2 text-ink",
        tone === "ink" && "bg-ink text-white",
        tone === "brand" && "bg-brand-600 text-white",
        tone === "photo" && "bg-ink text-white",
        className,
      )}
    >
      {children}
      <p className={cn("text-xs font-bold tracking-[0.2em] uppercase", dark ? "text-white/70" : "text-ink/60")}>{label}</p>
      <div>
        <p className="font-display text-7xl leading-[0.85] font-extrabold tracking-[-0.05em] sm:text-8xl">
          <CountUp to={n} />
          {suffix ? <span className="text-4xl tracking-[-0.03em] sm:text-5xl">{suffix}</span> : null}
        </p>
        <p className={cn("mt-3 max-w-[15rem] text-sm leading-snug font-medium", dark ? "text-white/70" : "text-steel-600")}>{note}</p>
      </div>
    </li>
  );
}

// Every figure is counted from the site's own content, so it stays true as the content changes.
export function Impact() {
  return (
    <section id="impact" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div data-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Kicker>At a glance</Kicker>
            <BigTitle>The numbers behind the work.</BigTitle>
          </div>
          <p className="max-w-sm text-base font-medium text-steel-600 lg:text-right">
            Counted from our own records: the industries we supply, the processes we manage and where our parts have gone.
          </p>
        </div>

        <ul
          data-reveal-stagger
          className="mt-12 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-4 lg:grid-rows-[repeat(2,minmax(17rem,auto))]"
        >
          <Stat n={industries.length} label="Industries" note="Supplied with made-to-drawing parts and assemblies." tone="light" />

          <li className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-ink lg:row-span-2 lg:aspect-auto">
            <div data-parallax="0.08" className="absolute inset-0">
              <Image src={welding} alt="Welder joining a steel fabrication" fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-xs font-bold tracking-[0.2em] text-white/70 uppercase">Makarpura GIDC, Vadodara</p>
              <p className="mt-2 max-w-md font-display text-2xl leading-tight font-extrabold tracking-[-0.02em] uppercase sm:text-4xl">
                Raw material in. Finished, checked parts out.
              </p>
            </div>
          </li>

          <Stat n={processes.length} label="Processes" note="Managed in-house and through approved partners." tone="ink" />

          <Stat n={footprint.length} label="Countries" note="Where our work has been delivered or installed." tone="photo">
            <Image src={bolt} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 25vw, 50vw" className="-z-20 object-cover opacity-60" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
          </Stat>

          <Stat n={1} suffix=" day" label="Reply time" note="To answer your enquiry, on working days." tone="brand" />
        </ul>
      </Container>
    </section>
  );
}
