export const processes = [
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

/** A calm, straight strip of the processes we manage, scrolling slowly. */
export function Ribbon() {
  return (
    <section aria-label="Processes we manage" className="bg-ink py-5 text-white sm:py-6">
      <p className="sr-only">Processes we manage, in-house and through approved partners:</p>
      <ul className="sr-only">
        {processes.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <div
        aria-hidden
        className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        <ul className="flex shrink-0 animate-marquee items-center gap-8 pr-8 font-display text-lg font-bold tracking-[0.06em] whitespace-nowrap uppercase sm:gap-12 sm:pr-12 sm:text-2xl">
          {[...processes, ...processes].map((p, i) => (
            <li key={i} className="flex items-center gap-8 sm:gap-12">
              <span>{p}</span>
              <span className="size-1.5 rounded-full bg-white/40" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
