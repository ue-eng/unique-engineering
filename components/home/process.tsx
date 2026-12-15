import Image from "next/image";
import dyeTest from "@/assets/work/dye-penetrant-test.jpg";
import mpiTest from "@/assets/work/magnetic-particle-test.jpg";
import { Container, SectionHeading } from "@/components/ui";

const steps = [
  { title: "Send your drawing", text: "PDF, STEP, DWG or DXF, with material, quantity, finish and delivery country." },
  { title: "Review & quote", text: "We check feasibility, material and tolerances, ask what is unclear, and send a clear quote." },
  { title: "Material", text: "Sourced to your specified grade, with mill test certificates and traceability on request." },
  { title: "Make", text: "Cutting, welding, machining and finishing, in-house and through approved partners." },
  { title: "Inspect", text: "Dimensional checks, plus dye penetrant or magnetic particle testing where your drawing asks." },
  { title: "Pack & ship", text: "Rust protection, strong crates and documents, by road, sea or air." },
];

export function Process() {
  return (
    <section id="process" className="bg-white py-20 sm:py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="How we work"
              title="From drawing to dispatch, in six clear steps."
              intro="Every job follows the same path, so you always know where your order stands."
            />
            <div className="mt-10 grid grid-cols-2 gap-3">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image src={dyeTest} alt="Dye penetrant test on a stainless pipe weld" fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 font-mono text-[10px] tracking-[0.12em] text-steel-500 uppercase">Dye penetrant test</figcaption>
              </figure>
              <figure className="mt-8">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image src={mpiTest} alt="Magnetic particle inspection in progress on a fabricated frame" fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 font-mono text-[10px] tracking-[0.12em] text-steel-500 uppercase">Magnetic particle test</figcaption>
              </figure>
            </div>
          </div>
        </div>

        <ol className="relative lg:col-span-7">
          <span aria-hidden className="absolute top-2 bottom-2 left-[1.375rem] w-px bg-gradient-to-b from-brand-200 via-brand-200 to-transparent" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 pb-10 last:pb-0 sm:gap-7">
              <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border border-brand-200 bg-white font-mono text-sm font-medium text-brand-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1.5">
                <h3 className="font-display text-xl font-semibold text-brand-950 sm:text-2xl">{s.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-steel-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
