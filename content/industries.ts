// Industries served, with the products we make for each.
// Products marked from records come from the old site's project captions or the IndiaMART listing.
// Everything else is "typical" and must be confirmed with Siraj bhai before launch (CONFIRM).
import { stock, type StockImage } from "./stock";
import { extraComponents, extraIndustries, industryOrder } from "./industries-extra";

export type IndustryIcon =
  | "zap"
  | "thermometer"
  | "flame"
  | "droplets"
  | "pill"
  | "spool"
  | "cog"
  | "train"
  | "cpu"
  | "factory"
  | "waves"
  | "wind"
  | "flask"
  | "car"
  | "plane"
  | "shield"
  | "ship"
  | "construction"
  | "tractor"
  | "disc"
  | "fan"
  | "package"
  | "washer"
  | "bolt"
  | "grid";

export type Product = { name: string; detail: string };
export type ServePoint = { title: string; text: string };

export type Industry = {
  slug: string;
  name: string;
  short: string;
  icon: IndustryIcon;
  image: StockImage;
  /** one-line summary for cards */
  summary: string;
  /** page headline */
  headline: string;
  overview: string[];
  products: Product[];
  /** full component list from the client, grouped (shown as a compact list under the product cards) */
  components?: { group: string; items: string[] }[];
  serve: ServePoint[];
  materials: string[];
  processes: string[];
  /** true when our own project records show work in this industry */
  proven?: boolean;
};

const coreIndustries: Industry[] = [
  {
    slug: "energy-electrical",
    name: "Energy & Electrical",
    short: "Energy",
    icon: "zap",
    image: stock.substation,
    proven: true,
    summary: "Frames, clamps, pins and core parts for power transformers and shunt reactors up to 765 kV.",
    headline: "Parts for the transformers and reactors that carry the grid.",
    overview: [
      "Power transformers and shunt reactors need heavy, accurate structural parts that hold the magnetic core and windings tightly for decades. A frame that is out of square or a pin with a poor weld can hold up a whole assembly line.",
      "This is our deepest track record. We have made pressing pins for 765 kV shunt reactors, core frames and yoke beams in 32 mm plate, CRGO yoke shunts and stainless clamps for leading transformer manufacturers, plus stainless pipe assemblies for hydro turbines.",
    ],
    products: [
      { name: "Reactor pressing pins", detail: "Water-jet cut, welded and machined pins for holding 765 kV reactor core blocks." },
      { name: "Core frames & yoke beams", detail: "Fabricated and machined clamping frames in high-tensile and E250 plate up to 32 mm." },
      { name: "CRGO yoke shunts", detail: "Stacked and welded M4 grade CRGO shunts, heat treated and finished." },
      { name: "Stainless clamps & U clamps", detail: "SS 304 clamps cut, bent, machined and finished to drawing." },
      { name: "Hydro turbine pipework", detail: "SS 316L relief pipe assemblies with purged welds and machined flanges." },
      { name: "Heatsinks", detail: "Custom heatsinks for rectifiers, drives and power electronics." },
    ],
    serve: [
      { title: "We know the equipment", text: "Years of supplying transformer and reactor makers means we understand why each frame, pin and clamp matters." },
      { title: "Heavy and precise together", text: "Thick-plate fabrication and accurate machining in one job, so parts fit at assembly." },
      { title: "Tested before dispatch", text: "Dimensional checks and NDT such as dye penetrant and magnetic particle testing where specified." },
      { title: "Special-purpose machines too", text: "We also design and build handling machines such as upenders for electrical equipment plants." },
    ],
    materials: ["IS 2062 E250", "SAILMA 350", "EN8", "SS 304 / 304L", "SS 316L", "J4 stainless", "CRGO M4"],
    processes: ["Water-jet cutting", "Plate fabrication", "VMC machining", "TIG welding", "Heat treatment", "Sand blasting & painting"],
  },
  {
    slug: "heat-exchange-cooling",
    name: "Heat Exchange & Cooling",
    short: "Heat exchange",
    icon: "thermometer",
    image: stock.coolingFans,
    proven: true,
    summary: "Side frames, slotted tube sheets and structures for air-cooled heat exchangers and cooling towers.",
    headline: "Long, straight, galvanised: structures for air-cooled heat exchangers.",
    overview: [
      "Air-cooled heat exchangers, condensers and cooling towers depend on long fabricated frames and accurately slotted plates. Straightness, hole and slot position and a lasting coating decide how quickly they go together on site.",
      "We have fabricated and machined 12.5 metre side frames for a leading EPC contractor, slotted tube sheets for a cooling tower maker and complete steel structures for air-cooled condensers.",
    ],
    products: [
      { name: "ACHE side frames", detail: "Fabricated and machined side frames up to 12.5 m, hot-dip galvanised." },
      { name: "Slotted tube sheets", detail: "Plates such as 16 × 490 × 2300 mm with rows of machined slots." },
      { name: "Punched slot plates", detail: "Repeat slots such as 16 × 220 mm produced on a 450-tonne power press." },
      { name: "Condenser structures", detail: "Beams, channels, pipes and plates fabricated, blasted and painted." },
      { name: "Brackets & supports", detail: "Fan, header and walkway supports made to drawing." },
    ],
    serve: [
      { title: "Long parts, handled well", text: "Long frames are fixtured and checked for straightness before and after galvanising." },
      { title: "Accurate slot patterns", text: "Slots and holes machined on VMC so tubes and fasteners fit first time on site." },
      { title: "Coating included", text: "Sand blasting, painting or hot-dip galvanising arranged as part of the order." },
      { title: "Ready to ship", text: "Long loads planned and loaded for safe road transport and export." },
    ],
    materials: ["IS 2062 E250", "Structural sections", "Galvanised steel"],
    processes: ["Fabrication", "VMC machining", "Power press punching", "Magnetic particle testing", "Hot-dip galvanising"],
  },
  {
    slug: "electronics-digital",
    name: "Electronics & Digital Industries",
    short: "Electronics",
    icon: "cpu",
    image: stock.circuitBoard,
    summary: "Heatsinks and machined parts for power electronics, drives and control panels.",
    headline: "Heatsinks and precision parts for power electronics.",
    overview: [
      "Drives, inverters, rectifiers and control panels need to shed heat and hold components firmly. Heatsinks with a flat mounting face and accurate holes, and clean, burr-free metal parts, keep electronics cool and reliable.",
      "Heatsinks are a specialist product that few engineering shops take on. We make them to your drawing, alongside mounting plates, brackets and DIN rail channels.",
    ],
    products: [
      { name: "Custom heatsinks", detail: "Made to your drawing or thermal requirement, with machined mounting faces and holes." },
      { name: "DIN rail channels", detail: "Mounting rails cut and finished for control panels." },
      { name: "Mounting plates & brackets", detail: "Flat, drilled and tapped plates for panels and enclosures." },
      { name: "Machined housings", detail: "Aluminium and steel housings and covers machined to drawing." },
    ],
    serve: [
      { title: "Heatsinks are our speciality", text: "A product few suppliers make to custom drawings, from prototype to batch." },
      { title: "Flat faces, clean holes", text: "Mounting faces and threads machined so devices sit flat and transfer heat well." },
      { title: "Finished as you need", text: "Deburred and surface finished to suit your assembly." },
      { title: "One supplier for the kit", text: "Heatsinks, plates and brackets from one source, delivered together." },
    ],
    materials: ["Aluminium", "Copper", "Mild steel", "SS 304"],
    processes: ["CNC machining", "Drilling & tapping", "Cutting", "Deburring & finishing"],
  },
  {
    slug: "oil-gas",
    name: "Oil & Gas",
    short: "Oil & gas",
    icon: "flame",
    image: stock.refinery,
    summary: "Machined and fabricated components to drawing for process plant and equipment makers.",
    headline: "Fabricated and machined parts for process plant equipment.",
    overview: [
      "Refineries, gas plants and process skids use flanges, pipe spools, frames and machined fittings that must match the drawing, the material certificate and the test record.",
      "We supply machined and fabricated components to the drawings of equipment makers and contractors, with material traceability and NDT where your specification asks for it. Our heat exchanger structures already serve this sector.",
    ],
    products: [
      { name: "Flanges & machined fittings", detail: "Special flanges and fittings machined from plate, bar or forgings." },
      { name: "Stainless pipe spools", detail: "SS 304L/316L spools with purged TIG welds and machined flanges." },
      { name: "Skid & equipment frames", detail: "Fabricated base frames and structures, blasted and painted." },
      { name: "Air-cooler structures", detail: "Side frames and supports for air-cooled heat exchangers." },
      { name: "Supports & brackets", detail: "Pipe supports, clamps and brackets made to drawing." },
    ],
    serve: [
      { title: "Material you can trace", text: "Material bought to your specified grade, with mill test certificates on request." },
      { title: "Welds that are checked", text: "Dye penetrant and magnetic particle testing where the drawing calls for it." },
      { title: "Pipework experience", text: "Purged stainless welding keeps the inside of the joint clean and corrosion resistant." },
      { title: "Export packing", text: "Rust protection and seaworthy crates for overseas sites." },
    ],
    materials: ["IS 2062 E250", "SS 304L", "SS 316L", "Carbon steel forgings"],
    processes: ["Fabrication", "Purged TIG welding", "CNC machining", "NDT", "Painting & galvanising"],
  },
  {
    slug: "pumps-valves",
    name: "Pumps & Valves",
    short: "Pumps & valves",
    icon: "droplets",
    image: stock.valves,
    summary: "Flanges, valve components, housings and turned parts machined to your drawing and grade.",
    headline: "Machined components for pumps and valves.",
    overview: [
      "Pump and valve makers need components that seal, align and run true: flanges, bodies, bonnets, shafts and base frames made exactly to drawing and grade.",
      "We machine valve components and flanges, fabricate pump base frames and supply stainless pipe assemblies with machined flanges, as we have for hydro turbine pipework.",
    ],
    products: [
      { name: "Valve components", detail: "Bodies, bonnets, glands and discs machined to drawing." },
      { name: "Flanges", detail: "Standard and special flanges in carbon and stainless steel." },
      { name: "Shafts & sleeves", detail: "Turned shafts, sleeves and bushes to your tolerances." },
      { name: "Pump base frames", detail: "Fabricated and machined base plates and frames." },
      { name: "Pipe assemblies", detail: "Stainless pipe and flange assemblies, welded and tested." },
    ],
    serve: [
      { title: "Sealing faces done right", text: "Flange faces and bores machined to the finish and tolerance on your drawing." },
      { title: "Right grade, every time", text: "We never substitute a material grade without your written approval." },
      { title: "Prototype to batch", text: "One-off samples for approval, then repeat batches to the same standard." },
      { title: "Checked before dispatch", text: "Dimensional inspection with records on request." },
    ],
    materials: ["Carbon steel", "SS 304 / 316", "EN8", "Cast iron"],
    processes: ["CNC turning", "VMC machining", "Fabrication", "Welding", "Inspection"],
  },
  {
    slug: "pharmaceutical",
    name: "Pharmaceutical",
    short: "Pharma",
    icon: "pill",
    image: stock.pharmaVessel,
    summary: "Stainless steel, aluminium and gunmetal parts for pharmaceutical machinery.",
    headline: "Clean, accurate parts for pharmaceutical machinery.",
    overview: [
      "Pharmaceutical machines such as granulators, tablet presses and packing lines need parts that are accurate, easy to clean and made in the right material.",
      "We machine pharmaceutical machinery parts in stainless steel, aluminium, mild steel and gunmetal for machine builders and plants.",
    ],
    products: [
      { name: "Stainless machine parts", detail: "SS 304 and 316 parts machined and finished for process contact areas." },
      { name: "Aluminium components", detail: "Light, accurately machined plates, guides and housings." },
      { name: "Gunmetal bushes", detail: "Bushes and wear parts in gunmetal." },
      { name: "Frames & brackets", detail: "Fabricated machine frames and mounting brackets." },
    ],
    serve: [
      { title: "Hygienic finish", text: "Smooth, burr-free finishing on stainless parts, with passivation through approved partners." },
      { title: "Material certificates", text: "Grade-verified stainless steel with certificates on request." },
      { title: "Replacement parts", text: "We make spares from your drawing or a worn sample." },
      { title: "Small batches welcome", text: "Practical for machine builders with low-volume, high-mix needs." },
    ],
    materials: ["SS 304", "SS 316L", "Aluminium", "Gunmetal", "Mild steel"],
    processes: ["CNC turning", "VMC machining", "Polishing", "Fabrication"],
  },
  {
    slug: "textile-machinery",
    name: "Textile Machinery",
    short: "Textile",
    icon: "spool",
    image: stock.textile,
    summary: "Brass and cast-iron components for textile machine builders.",
    headline: "Components for textile machine builders.",
    overview: [
      "Textile machines run fast and long. Their bushes, housings, shafts and brackets must be accurate and wear well.",
      "We supply brass and cast-iron textile machine components, machined to drawing for machine builders and mills.",
    ],
    products: [
      { name: "Brass components", detail: "Turned and milled brass bushes, fittings and wear parts." },
      { name: "Cast-iron parts", detail: "Machined cast-iron housings, brackets and bases." },
      { name: "Shafts & pins", detail: "Turned and ground shafts and pins." },
      { name: "Spare parts", detail: "Replacement parts made from a drawing or sample." },
    ],
    serve: [
      { title: "Repeatable batches", text: "Parts made to the same standard order after order." },
      { title: "Wear-resistant choices", text: "Advice on material and finish for long-running parts." },
      { title: "Spares on demand", text: "Reverse-engineered spares from worn samples." },
      { title: "Fair pricing", text: "Practical costing for batch production." },
    ],
    materials: ["Brass", "Cast iron", "EN8", "Mild steel"],
    processes: ["CNC turning", "Milling", "Drilling", "Finishing"],
  },
  {
    slug: "mobility",
    name: "Railway & Mobility",
    short: "Rail",
    icon: "train",
    image: stock.train,
    proven: true,
    summary: "Core assemblies for locomotive transformers and fabricated parts for rail equipment.",
    headline: "Parts for locomotives and rail equipment.",
    overview: [
      "Rail equipment makes heavy demands on electrical and structural parts: vibration, heat and decades of service.",
      "We have built reactor core assemblies for 7.5 MVA locomotive transformers, and we fabricate and machine frames, brackets and pins for rail equipment makers.",
    ],
    products: [
      { name: "Loco transformer cores", detail: "Reactor core assemblies in M4 CRGO for 7.5 MVA locomotive transformers." },
      { name: "Fabricated frames", detail: "Welded and machined frames and mountings." },
      { name: "Machined pins & brackets", detail: "Pins, clamps and brackets made to drawing." },
      { name: "Heatsinks", detail: "Heatsinks for traction converters and auxiliary power." },
    ],
    serve: [
      { title: "Proven rail work", text: "Core assemblies already in service in locomotive transformers." },
      { title: "Built for vibration", text: "Weld quality and fastening details checked against your drawing." },
      { title: "Varnish and finish", text: "Assembly, varnishing and finishing in the same order." },
      { title: "Documented checks", text: "Inspection records supplied on request." },
    ],
    materials: ["CRGO M4", "Mild steel", "SS 304", "Aluminium"],
    processes: ["Assembly", "Welding", "Machining", "Varnishing"],
  },
  {
    slug: "machine-tools",
    name: "Machine Tools",
    short: "Machine tools",
    icon: "cog",
    image: stock.cncShop,
    summary: "Precision machined plates, blocks, fixtures and frames for machine builders.",
    headline: "Precision parts and fixtures for machine builders.",
    overview: [
      "Machine builders need flat plates, square blocks, rigid frames and fixtures that make their own machines accurate.",
      "We machine plates and blocks on VMC, fabricate stress-relieved frames and build fixtures to drawing.",
    ],
    products: [
      { name: "Machined plates & blocks", detail: "Flat, square plates and blocks with accurate hole patterns." },
      { name: "Machine frames & bases", detail: "Welded, stress-relieved and machined frames." },
      { name: "Fixtures & jigs", detail: "Holding fixtures made to your design." },
      { name: "Clamps & brackets", detail: "Machined clamps and brackets in steel and stainless." },
    ],
    serve: [
      { title: "Flatness that matters", text: "Mounting faces machined and checked for flatness before dispatch." },
      { title: "Stable frames", text: "Stress relief before final machining, so frames stay true." },
      { title: "Build to print", text: "We follow your drawing and ask before changing anything." },
      { title: "Fast repeat orders", text: "Programs and fixtures kept ready for your next batch." },
    ],
    materials: ["Mild steel", "EN8", "SS 304", "Aluminium"],
    processes: ["VMC machining", "CNC turning", "Fabrication", "Stress relieving"],
  },
  {
    slug: "general-engineering",
    name: "General Engineering",
    short: "General",
    icon: "factory",
    image: stock.factoryHall,
    proven: true,
    summary: "Special-purpose machines, structures for export and procurement of standard parts.",
    headline: "Special machines, structures and one-off builds.",
    overview: [
      "Some jobs do not fit one industry: a machine built for one task, a galvanised structure for an overseas project, or a kit of bought-out parts.",
      "We have designed and built a hydraulic upender exported to Saudi Arabia, a hydraulic mould-removal machine, galvanised structures for export, and we procure bolts, nuts and standard items alongside machined parts.",
    ],
    products: [
      { name: "Special-purpose machines", detail: "Hydraulic upenders, handling and removal machines, designed and built." },
      { name: "Structures for export", detail: "Welded and hot-dip galvanised structures, packed for shipping." },
      { name: "Standard bolts & nuts", detail: "MS standard bolts, nuts and fasteners supplied with your parts." },
      { name: "FRP components", detail: "Fibreglass components in a range of thicknesses." },
    ],
    serve: [
      { title: "From idea to machine", text: "Design, machining, fabrication, assembly and painting under one order." },
      { title: "Export proven", text: "A complete machine already shipped and running in Saudi Arabia." },
      { title: "One kit, one delivery", text: "Machined parts and bought-out items delivered together." },
      { title: "Honest advice", text: "We tell you early if a requirement adds cost or risk." },
    ],
    materials: ["Mild steel", "Structural sections", "Hydraulics", "FRP"],
    processes: ["Design", "Fabrication", "Machining", "Assembly", "Galvanising"],
  },
];

const merged = [...coreIndustries, ...extraIndustries].map((i) =>
  extraComponents[i.slug] ? { ...i, components: [...(i.components ?? []), ...extraComponents[i.slug]] } : i,
);

// Removed from the website at Siraj bhai's request (Dec 2026). The content stays above so any of them can be
// brought back by deleting its slug from this list. Their pages now return 404.
const hiddenIndustries = new Set([
  "energy-electrical",
  "heat-exchange-cooling",
  "construction-equipment",
  "agricultural-machinery",
  "bearings-transmission",
  "home-appliances",
  "fasteners",
  "chemical-process",
  "engines-gensets",
  "marine",
  "machine-tools",
]);

export const industries: Industry[] = merged.filter((i) => !hiddenIndustries.has(i.slug)).sort(
  (a, b) => (industryOrder.indexOf(a.slug) + 1 || 999) - (industryOrder.indexOf(b.slug) + 1 || 999),
);

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
