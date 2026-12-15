import {
  Bolt,
  Car,
  Construction,
  Disc3,
  Fan,
  FlaskConical,
  Grid3x3,
  Package,
  Plane,
  Shield,
  Ship,
  Tractor,
  WashingMachine,
  Waves,
  Wind,
  Cog,
  Cpu,
  Droplets,
  Factory,
  Flame,
  Pill,
  Spool,
  Thermometer,
  TrainFront,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { IndustryIcon } from "@/content/industries";

export const industryIcons: Record<IndustryIcon, LucideIcon> = {
  zap: Zap,
  thermometer: Thermometer,
  flame: Flame,
  droplets: Droplets,
  pill: Pill,
  spool: Spool,
  cog: Cog,
  train: TrainFront,
  cpu: Cpu,
  factory: Factory,
  waves: Waves,
  wind: Wind,
  flask: FlaskConical,
  car: Car,
  plane: Plane,
  shield: Shield,
  ship: Ship,
  construction: Construction,
  tractor: Tractor,
  disc: Disc3,
  fan: Fan,
  package: Package,
  washer: WashingMachine,
  bolt: Bolt,
  grid: Grid3x3,
};

/** WhatsApp Business mark: the WhatsApp speech bubble with a "B". */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88ZM20.46 3.48A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z" />
      <path
        fillRule="evenodd"
        d="M8.7 6.4h4.15c2.2 0 3.5 1 3.5 2.75 0 1.05-.55 1.85-1.45 2.25 1.2.33 1.95 1.3 1.95 2.6 0 2-1.5 3.1-3.85 3.1H8.7V6.4Zm2.1 1.8v2.6h1.85c.95 0 1.5-.48 1.5-1.3s-.55-1.3-1.5-1.3H10.8Zm0 4.3v2.8h2.1c1.1 0 1.7-.5 1.7-1.4s-.6-1.4-1.7-1.4h-2.1Z"
      />
    </svg>
  );
}
