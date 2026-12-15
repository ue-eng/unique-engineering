const processes = [
  "Procurement",
  "Water-jet cutting",
  "CNC turning",
  "VMC machining",
  "TIG & MIG welding",
  "Purged stainless welding",
  "Heat treatment",
  "Sand blasting",
  "Painting",
  "Hot-dip galvanising",
  "Dye penetrant testing",
  "Magnetic particle testing",
  "Ultrasonic testing",
  "Third-party inspection",
  "Assembly",
  "Export packing",
];

function Row({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <ul
        aria-hidden
        className={
          "flex shrink-0 animate-marquee items-center gap-6 pr-6 whitespace-nowrap sm:gap-10 sm:pr-10" +
          (reverse ? " [animation-direction:reverse]" : "")
        }
      >
        {[...processes, ...processes].map((p, i) => (
          <li key={i} className="flex items-center gap-6 sm:gap-10">
            {p}
            <span className="size-2 rotate-45 bg-lime-400 sm:size-2.5" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProofStrip() {
  return (
    <section aria-label="Processes we manage" className="relative overflow-hidden bg-brand-600 py-5 text-white sm:py-7">
      <div aria-hidden className="bg-blueprint absolute inset-0 opacity-60" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-lime-400 via-lime-300 to-signal-500" />
      <p className="sr-only">Processes we manage, in-house and through approved partners:</p>
      <div className="relative space-y-3 font-display text-xl font-semibold tracking-tight sm:space-y-4 sm:text-3xl">
        <Row />
        <div className="text-white/45">
          <Row reverse />
        </div>
      </div>
      <ul className="sr-only">
        {processes.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  );
}
