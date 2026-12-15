// One small photo per product card on the industry pages.
// Thumbnails are licensed Unsplash photos of typical parts. Our own work is shown on /work.
import type { StaticImageData } from "next/image";
import { parts, type StockImage } from "./stock";

export type ProductImage = { src: StaticImageData | string; alt: string };

const st = (img: StockImage): ProductImage => ({ src: img.src, alt: img.alt });

const map: Record<string, ProductImage> = {
  // Energy & Electrical
  "energy-electrical/Reactor pressing pins": { src: "https://images.unsplash.com/photo-1759159092038-d414f661dbf0?auto=format&fit=crop&w=800&q=80", alt: "Machined steel pins" },
  "energy-electrical/Core frames & yoke beams": { src: "https://images.unsplash.com/photo-1781157076377-3c17f8c365ee?auto=format&fit=crop&w=800&q=80", alt: "Blue structural steel beams" },
  "energy-electrical/CRGO yoke shunts": { src: "https://images.unsplash.com/photo-1727354498942-d00cfeff4849?auto=format&fit=crop&w=800&q=80", alt: "Stacked electrical steel sheets" },
  "energy-electrical/Stainless clamps & U clamps": { src: "https://images.unsplash.com/photo-1786840227651-4362347bf499?auto=format&fit=crop&w=800&q=80", alt: "Stainless steel clamp" },
  "energy-electrical/Hydro turbine pipework": { src: "https://images.unsplash.com/photo-1666172052364-4558e18a3bb7?auto=format&fit=crop&w=800&q=80", alt: "Industrial steel pipework" },
  "energy-electrical/Heatsinks": st(parts.heatsink),
  // Heat Exchange & Cooling
  "heat-exchange-cooling/ACHE side frames": { src: "https://images.unsplash.com/photo-1584099667019-c7fbb1f55664?auto=format&fit=crop&w=800&q=80", alt: "Fabricated steel frame structure" },
  "heat-exchange-cooling/Slotted tube sheets": { src: "https://images.unsplash.com/photo-1635774682886-b016235c0855?auto=format&fit=crop&w=800&q=80", alt: "Drilled metal plate" },
  "heat-exchange-cooling/Punched slot plates": st(parts.sheets),
  "heat-exchange-cooling/Condenser structures": { src: "https://images.unsplash.com/photo-1774290331891-5d759056c68d?auto=format&fit=crop&w=800&q=80", alt: "Row of condenser units" },
  "heat-exchange-cooling/Brackets & supports": st(parts.brackets),
  // Electronics & Digital
  "electronics-digital/Custom heatsinks": st(parts.heatsink),
  "electronics-digital/DIN rail channels": st(parts.panel),
  "electronics-digital/Mounting plates & brackets": st(parts.bracket),
  "electronics-digital/Machined housings": st(parts.housing),
  // Oil & Gas
  "oil-gas/Flanges & machined fittings": { src: "https://images.unsplash.com/photo-1548683726-203119be6a39?auto=format&fit=crop&w=800&q=80", alt: "Machined steel flanges" },
  "oil-gas/Stainless pipe spools": st(parts.pipes),
  "oil-gas/Skid & equipment frames": st(parts.frame),
  "oil-gas/Air-cooler structures": { src: "https://images.unsplash.com/photo-1773391558758-3390ff3b726d?auto=format&fit=crop&w=800&q=80", alt: "Industrial air cooler with large fans" },
  "oil-gas/Supports & brackets": st(parts.brackets),
  // Pumps & Valves
  "pumps-valves/Valve components": st(parts.valve),
  "pumps-valves/Flanges": st(parts.flanges),
  "pumps-valves/Shafts & sleeves": st(parts.shafts),
  "pumps-valves/Pump base frames": st(parts.pump),
  "pumps-valves/Pipe assemblies": st(parts.pipeValves),
  // Pharmaceutical
  "pharmaceutical/Stainless machine parts": st(parts.ring),
  "pharmaceutical/Aluminium components": st(parts.aluminium),
  "pharmaceutical/Gunmetal bushes": st(parts.bushes),
  "pharmaceutical/Frames & brackets": st(parts.bracket),
  // Textile Machinery
  "textile-machinery/Brass components": st(parts.brass),
  "textile-machinery/Cast-iron parts": st(parts.castIron),
  "textile-machinery/Shafts & pins": st(parts.shafts),
  "textile-machinery/Spare parts": st(parts.gears),
  // Mobility & Rail
  "mobility/Loco transformer cores": { src: "https://images.unsplash.com/photo-1761434558206-2deda18ef237?auto=format&fit=crop&w=800&q=80", alt: "Stacked steel laminations" },
  "mobility/Fabricated frames": st(parts.frame),
  "mobility/Machined pins & brackets": st(parts.discs),
  "mobility/Heatsinks": st(parts.heatsinkFins),
  // Machine Tools
  "machine-tools/Machined plates & blocks": st(parts.plate),
  "machine-tools/Machine frames & bases": st(parts.stand),
  "machine-tools/Fixtures & jigs": st(parts.fixture),
  "machine-tools/Clamps & brackets": { src: "https://images.unsplash.com/photo-1670580479846-261c4e21ff17?auto=format&fit=crop&w=800&q=80", alt: "Steel clamp" },
  // General Engineering
  "general-engineering/Special-purpose machines": { src: "https://images.unsplash.com/photo-1717386255886-6ae56e497f9a?auto=format&fit=crop&w=800&q=80", alt: "Special-purpose industrial machine" },
  "general-engineering/Structures for export": { src: "https://images.unsplash.com/photo-1609627016501-b862497c7294?auto=format&fit=crop&w=800&q=80", alt: "Fabricated steel structure" },
  "general-engineering/Standard bolts & nuts": st(parts.bolts),
  "general-engineering/FRP components": st(parts.grating),
};

const fallback = st(parts.plate);

// For products without a hand-picked photo, choose a typical-part photo by keyword.
const keywordImages: [RegExp, ProductImage][] = [
  [/heatsink|heat sink/i, st(parts.heatsink)],
  [/fastener|bolt|nut|stud|rivet|anchor/i, st(parts.bolts)],
  [/frp|fibreglass|grating|cable tray|pultruded/i, st(parts.grating)],
  [/flange/i, st(parts.flanges)],
  [/valve/i, st(parts.valve)],
  [/pump|impeller/i, st(parts.pump)],
  [/gear|sprocket|coupling|spline/i, st(parts.gears)],
  [/bush|bearing|pillow|sleeve|liner|guide/i, st(parts.bushes)],
  [/shaft|pin|rod|trunnion|spindle|tappet|plug/i, st(parts.shafts)],
  [/pipe|tube|quill|fitting|hydraulic/i, st(parts.pipeValves)],
  [/housing|casing|cover|enclosure|canop/i, st(parts.housing)],
  [/ring|wheel|disc|blade/i, st(parts.ring)],
  [/bracket|mount|support|clamp|hitch/i, st(parts.brackets)],
  [/frame|structure|boom|arm|chassis|skid|base|stand/i, st(parts.frame)],
  [/fixture|jig|tooling|change part|cam|indexing/i, st(parts.fixture)],
  [/vessel|tank|silo|filter|column|container|coil|separator/i, st(parts.pipes)],
  [/bucket|blade|wear|teeth/i, st(parts.castIron)],
  [/press|sheet|panel/i, st(parts.sheets)],
  [/aluminium|aluminum/i, st(parts.aluminium)],
  [/brass|copper/i, st(parts.brass)],
];

export function productImage(industrySlug: string, productName: string): ProductImage {
  const exact = map[`${industrySlug}/${productName}`];
  if (exact) return exact;
  const hit = keywordImages.find(([re]) => re.test(productName));
  return hit ? hit[1] : fallback;
}

export const productImageKeys = Object.keys(map);
