import Image, { type StaticImageData } from "next/image";
import lathe from "@/assets/home/lathe-shaft.jpg";
import gear from "@/assets/home/cnc-gear.jpg";
import inspection from "@/assets/work/inspection-turbine-shaft.jpg";
import dispatch from "@/assets/work/horizontal-vessel-dispatch.jpg";
import gears from "@/assets/home/gears-dark.jpg";
import { Container } from "@/components/ui";
import { BigTitle, Kicker } from "./kit";

const reasons: { title: string; text: string; img: StaticImageData; alt: string }[] = [
  { title: "Your drawing, exactly", text: "Made to your drawing and specification, from one prototype to repeat batches.", img: lathe, alt: "Shaft being turned on a lathe" },
  { title: "One supplier", text: "Cutting, welding, machining and finishing in one place. Other processes through approved partners.", img: gear, alt: "Gear being cut on a CNC machine" },
  { title: "Checked by us", text: "Dimensional checks, plus dye penetrant or magnetic particle tests where your drawing asks.", img: inspection, alt: "Inspection of a turbine shaft at our works" },
  { title: "Ready to export", text: "Rust protection, strong crates and the right papers, by sea, air or road.", img: dispatch, alt: "Horizontal vessel loaded for dispatch" },
  { title: "Clear replies", text: "A reply within one working day, and one person who follows your order through.", img: gears, alt: "Close-up of machined gears" },
];

/** Five tall photo cards with large numerals, one reason each. */
export function Why() {
  return (
    <section id="why" className="overflow-hidden bg-paper-2 py-20 sm:py-24 lg:py-28">
      <Container>
        <div data-reveal className="max-w-3xl">
          <Kicker>Why Unique Engineers</Kicker>
          <BigTitle>Five reasons to send us your drawing.</BigTitle>
        </div>

        <ol
          data-reveal-stagger
          className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:gap-4 sm:px-6 lg:mx-0 lg:mt-16 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
        >
          {reasons.map((r, i) => (
            <li key={r.title} className="w-[72%] shrink-0 snap-start sm:w-[42%] lg:w-auto">
              <article className="group">
                <div className="relative aspect-[3/4.2] overflow-hidden rounded-[1.5rem] bg-ink">
                  <Image
                    src={r.img}
                    alt={r.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 42vw, 72vw"
                    className="object-cover transition duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
                  <span
                    aria-hidden
                    className="absolute right-4 bottom-1 font-display text-[7.5rem] leading-[0.8] font-extrabold tracking-[-0.06em] text-white transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 lg:text-[8.5rem]"
                  >
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl leading-tight font-extrabold tracking-[-0.01em] text-ink uppercase">
                  <span className="sr-only">{i + 1}. </span>
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed font-medium text-steel-600">{r.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
