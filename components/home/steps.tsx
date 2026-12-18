import Image from "next/image";
import dyeTest from "@/assets/work/dye-penetrant-test.jpg";
import mpiTest from "@/assets/work/magnetic-particle-test.jpg";
import { Container } from "@/components/ui";
import { BigTitle, Kicker } from "./kit";

const steps = [
  { title: "Send your drawing", text: "PDF, STEP, DWG or DXF, with material, quantity, finish and delivery country." },
  { title: "Review & quote", text: "We check feasibility, material and tolerances, ask what is unclear, and send a clear quote." },
  { title: "Material", text: "Sourced to your specified grade, with mill test certificates and traceability on request." },
  { title: "Make", text: "Cutting, welding, machining and finishing, in-house and through approved partners." },
  { title: "Inspect", text: "Dimensional checks, plus dye penetrant or magnetic particle testing where your drawing asks." },
  { title: "Pack & ship", text: "Rust protection, strong crates and documents, by road, sea or air." },
];

export function Steps() {
  return (
    <section id="process" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div data-reveal className="lg:sticky lg:top-28">
            <Kicker>How we work</Kicker>
            <BigTitle>From drawing to dispatch, in six clear steps.</BigTitle>
            <p className="mt-6 text-lg leading-relaxed font-medium text-steel-600">
              Every job follows the same path, so you always know where your order stands.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-3">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                  <Image src={dyeTest} alt="Dye penetrant test on a stainless pipe weld" fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-xs font-bold tracking-[0.12em] text-ink/60 uppercase">Dye penetrant test</figcaption>
              </figure>
              <figure className="mt-10">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                  <Image src={mpiTest} alt="Magnetic particle inspection in progress on a fabricated frame" fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-xs font-bold tracking-[0.12em] text-ink/60 uppercase">Magnetic particle test</figcaption>
              </figure>
            </div>
          </div>
        </div>

        <ol data-reveal-stagger className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-7">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="group relative overflow-hidden rounded-[1.5rem] bg-paper-2 p-6 transition-colors duration-500 hover:bg-ink sm:p-7"
            >
              <span
                aria-hidden
                className="block font-display text-7xl leading-none font-extrabold tracking-[-0.05em] text-ink/10 transition-colors duration-500 group-hover:text-white/25"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-2xl leading-tight font-extrabold tracking-[-0.02em] text-ink transition-colors duration-500 group-hover:text-white">{s.title}</h3>
              <p className="mt-2 leading-relaxed font-medium text-steel-600 transition-colors duration-500 group-hover:text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
