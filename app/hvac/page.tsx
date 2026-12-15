import type { Metadata } from "next";
import { AirVent, Building2, Factory, Fan, Grid3x3, Hospital, LayoutPanelTop, Server, SlidersHorizontal, Snowflake, Warehouse, Wind } from "lucide-react";
import { ProductLinePage, type ProductLine } from "@/components/product-line";

export const metadata: Metadata = {
  title: "HVAC Fabrication: Ducting, AHU Frames & Dampers, India",
  description:
    "HVAC (heating, ventilation and air conditioning) fabrication in Vadodara, India: ducting, AHU frames and casings, dampers, louvres, plenums, drain pans and equipment supports, made to drawing.",
  alternates: { canonical: "/hvac" },
};

const u = (id: string, alt: string) => ({ src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`, alt });

// CONFIRM with Siraj bhai: HVAC scope (fabrication only, or supply and install), materials and sizes.
const d: ProductLine = {
  crumb: "HVAC",
  eyebrow: "HVAC · Heating, ventilation & air conditioning",
  title: (
    <>
      HVAC fabrication, <span className="text-brand-600">made to fit first time.</span>
    </>
  ),
  intro:
    "Ducting, air handling unit frames and casings, dampers, louvres, plenums and equipment supports, fabricated to drawing for HVAC contractors and equipment makers.",
  hero: u("1774290331891-5d759056c68d", "Row of HVAC units on a building rooftop"),
  message: "Hello Unique Engineers, I need a quote for HVAC fabrication. I can share the drawing.",
  overviewTitle: "The metalwork behind clean, comfortable air.",
  overview: [
    "Heating, ventilation and air conditioning systems depend on accurate sheet metal and structures: ducts that seal, frames that stay square, dampers that move freely and supports that carry heavy equipment safely.",
    "We fabricate HVAC components in galvanised, stainless and mild steel for contractors and equipment makers, including cleanroom parts for pharmaceutical plants such as pass boxes and laminar air flow units.",
  ],
  types: [
    { icon: Wind, title: "Ducting & fittings", text: "Rectangular and round ducts, bends, transitions and plenums in GI and stainless steel." },
    { icon: LayoutPanelTop, title: "AHU frames & casings", text: "Air handling unit frames, panels, doors and base frames." },
    { icon: SlidersHorizontal, title: "Dampers", text: "Volume control, non-return and fire damper bodies and blades." },
    { icon: Grid3x3, title: "Louvres & grilles", text: "Weather louvres, grilles and diffuser parts." },
    { icon: Snowflake, title: "Coil frames & drain pans", text: "Cooling coil casings and stainless drain pans." },
    { icon: Fan, title: "Equipment supports", text: "Skids, stands and supports for chillers, AHUs, fans and cooling towers." },
  ],
  parts: [
    { group: "Air distribution", items: ["Rectangular ducts", "Spiral & round ducts", "Bends & transitions", "Plenum boxes", "Collars & flanges", "Access doors"] },
    { group: "Equipment parts", items: ["AHU base frames", "AHU panels & doors", "Fan housings & bases", "Coil casings", "Drain pans", "Filter frames"] },
    { group: "Cleanroom & pharma", items: ["Dynamic & static pass boxes", "Laminar air flow units", "HEPA filter housings", "Return air risers", "SS cleanroom panels"] },
    { group: "Structures", items: ["Chiller skids", "Cooling tower supports", "Rooftop platforms", "Pipe & duct supports"] },
  ],
  applications: [
    { icon: Building2, title: "Commercial buildings" },
    { icon: Factory, title: "Industrial plants" },
    { icon: AirVent, title: "Pharma cleanrooms" },
    { icon: Hospital, title: "Hospitals" },
    { icon: Server, title: "Data centres" },
    { icon: Warehouse, title: "Warehouses" },
  ],
  steps: [
    { title: "Share the layout", text: "Duct drawings, schedules or equipment details." },
    { title: "Review", text: "We confirm gauges, materials, joints and finishes before cutting." },
    { title: "Fabricate", text: "Cut, folded, welded or seamed and assembled in our works." },
    { title: "Check & deliver", text: "Dimensions and leak-tightness checked, then labelled for easy installation." },
  ],
  sendUs: [
    "Drawings or duct schedule (PDF, DWG)",
    "Material and sheet thickness (GI, SS 304/316, MS)",
    "Finish: plain, powder coated or painted",
    "Quantity and phasing of deliveries",
    "Site location and required date",
  ],
  contact: { title: "Get an HVAC quote", text: "Send drawings or a schedule. We'll come back with questions or a price." },
};

export default function HvacPage() {
  return <ProductLinePage d={d} />;
}
