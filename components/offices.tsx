import { Clock3, MapPin, Navigation } from "lucide-react";
import { offices } from "@/content/company";
import { cn } from "./ui";

/** Our offices, each with an embedded Google map. Used on About and Contact. */
export function Offices({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <ul className={cn("grid gap-4", compact ? "sm:grid-cols-1" : "md:grid-cols-3", className)}>
      {offices.map((o, i) => (
        <li key={o.id} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-steel-200">
          <div className="relative h-48 bg-brand-50">
            {o.coords ? (
              <iframe
                title={`Map of ${o.label}`}
                src={`https://maps.google.com/maps?q=${o.coords}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
              />
            ) : (
              <div className="bg-graph flex size-full items-center justify-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-white text-steel-400 shadow ring-1 ring-steel-200">
                  <MapPin className="size-5" aria-hidden />
                </span>
              </div>
            )}
            <span className="absolute top-3 left-3 rounded-full bg-brand-600 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white uppercase shadow">
              Office {String(i + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-lg font-semibold text-brand-950">{o.address ? o.label : "Address coming soon"}</h3>
            {o.address ? (
              <address className="mt-2 text-sm leading-relaxed text-steel-600 not-italic">
                {o.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            ) : (
              <p className="mt-2 flex items-center gap-2 text-sm text-steel-500">
                <Clock3 className="size-4" aria-hidden /> Details will be added shortly.
              </p>
            )}
            {o.mapsUrl && (
              <a
                href={o.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-600 hover:text-brand-800"
              >
                <Navigation className="size-4" aria-hidden /> Get directions
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
