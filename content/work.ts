// Jobs from the old site's Projects captions (backup taken 8 Dec 2026).
// Rules: no customer names until written permission; keep "made" and "inspected" apart;
// caption errors fixed as listed in PROJECT_BRIEF.md section 7.
// These are our own photos: the only images that may be presented as our work.
import type { StaticImageData } from "next/image";

import upenderContainer from "@/assets/work/upender-export-container.jpg";
import upenderTurntable from "@/assets/work/upender-turntable.jpg";
import upenderFrame from "@/assets/work/upender-frame.jpg";
import sideFramesDispatch from "@/assets/work/side-frames-dispatch.jpg";
import sideFramesFab from "@/assets/work/side-frames-fabrication.jpg";
import reliefPipe from "@/assets/work/relief-pipe-assembly.jpg";
import reactorPin from "@/assets/work/reactor-pressing-pin.jpg";
import reactorPin765 from "@/assets/work/reactor-pin-765kv.jpg";
import tubeSheet from "@/assets/work/slotted-tube-sheet.jpg";
import transformerFrames from "@/assets/work/transformer-frames.jpg";
import crgoShunts from "@/assets/work/crgo-yoke-shunts.jpg";
import yokeBeam from "@/assets/work/yoke-beam.jpg";
import locoCore from "@/assets/work/loco-reactor-core.jpg";
import mouldMachine from "@/assets/work/mould-removal-machine.jpg";
import accStructures from "@/assets/work/acc-structures.jpg";
import exportStructure from "@/assets/work/export-structure-hdg.jpg";
import ssClamp from "@/assets/work/ss-clamp.jpg";
import uClamp from "@/assets/work/u-clamp.jpg";
import flange from "@/assets/work/machined-flange.jpg";
import iWicket from "@/assets/work/inspection-wicket-gate.jpg";
import iRotor from "@/assets/work/inspection-rotor.jpg";
import iSpiral from "@/assets/work/inspection-spiral-casing.jpg";
import iDraftTube from "@/assets/work/inspection-draft-tube.jpg";
import iHydrotest from "@/assets/work/inspection-spiral-hydrotest.jpg";
import iHeadCover from "@/assets/work/inspection-head-cover.jpg";
import iLabyrinth from "@/assets/work/inspection-labyrinth.jpg";
import iShaft from "@/assets/work/inspection-turbine-shaft.jpg";
import iStator from "@/assets/work/inspection-stator-frame.jpg";
import iValve from "@/assets/work/inspection-valve-body.jpg";
import iFitter from "@/assets/work/inspection-fitter-bars.jpg";

// Process equipment and fabrication photos shared by Siraj bhai (Dec 2026). The originals were
// presentation slides naming customers; only the photo areas are used and customers are described, not named.
import vTank from "@/assets/work/vessel-tank-transport.jpg";
import vCoil from "@/assets/work/condensate-coil-unit.jpg";
import vFilter from "@/assets/work/pressure-filter-4m.jpg";
import vSaturation from "@/assets/work/saturation-vessel.jpg";
import vSilos from "@/assets/work/storage-silos.jpg";
import vFoam from "@/assets/work/foam-module-vessel.jpg";
import vAlu from "@/assets/work/aluminium-containers.jpg";
import vCrmb from "@/assets/work/horizontal-vessel-dispatch.jpg";
import vDeaerator from "@/assets/work/deaerator-dispatch.jpg";
import vRolls from "@/assets/work/tank-turning-rolls.jpg";
import vPainted from "@/assets/work/painted-vessel.jpg";
import fab01 from "@/assets/work/fab-01.jpg";
import fab03 from "@/assets/work/fab-03.jpg";
import fab04 from "@/assets/work/fab-04.jpg";
import fab05 from "@/assets/work/fab-05.jpg";
import fab06 from "@/assets/work/fab-06.jpg";
import fab07 from "@/assets/work/fab-07.jpg";
import fab08 from "@/assets/work/fab-08.jpg";
import fab09 from "@/assets/work/fab-09.jpg";
import fab10 from "@/assets/work/fab-10.jpg";
import fab11 from "@/assets/work/fab-11.jpg";
import fab12 from "@/assets/work/fab-12.jpg";
import fab13 from "@/assets/work/fab-13.jpg";
import fab14 from "@/assets/work/fab-14.jpg";
import fab15 from "@/assets/work/fab-15.jpg";
import fab16 from "@/assets/work/fab-16.jpg";

export type WorkKind = "Manufactured" | "Exported";

export type WorkItem = {
  id: string;
  title: string;
  kind: WorkKind;
  /** industry slugs from content/industries.ts */
  industries: string[];
  client: string;
  material: string;
  scope: string;
  image: StaticImageData;
  alt: string;
};

export const work: WorkItem[] = [
  {
    id: "upender",
    title: "Hydraulic upender, designed and built for export",
    kind: "Exported",
    industries: ["energy-electrical", "general-engineering"],
    client: "An electrical equipment maker, Saudi Arabia",
    material: "Fabricated structure, gears, motors, hydraulics",
    scope: "Design, machining, fabrication, assembly, painting, export packing",
    image: upenderContainer,
    alt: "Yellow hydraulic upender packed inside a shipping container for export",
  },
  {
    id: "side-frames",
    title: "Air-cooled heat exchanger side frames, 12.5 m long",
    kind: "Manufactured",
    industries: ["heat-exchange-cooling", "oil-gas"],
    client: "A leading EPC contractor, India",
    material: "IS 2062 E250 (Grade B) steel",
    scope: "Fabrication, machining, magnetic particle testing, hot-dip galvanising",
    image: sideFramesDispatch,
    alt: "Galvanised 12.5 metre side frames loaded on a trailer for dispatch",
  },
  {
    id: "relief-pipe",
    title: "Stainless relief pipe assembly for a hydro turbine",
    kind: "Manufactured",
    industries: ["energy-electrical", "pumps-valves"],
    client: "A global hydro turbine maker",
    material: "SS 316L seamless pipe, Schedule 40, 6 inch",
    scope: "Fabrication, purged TIG welding, flange machining, dye penetrant testing",
    image: reliefPipe,
    alt: "Stainless steel relief pipe assembly with machined flanges",
  },
  {
    id: "reactor-pin",
    title: "Pressing pins for 765 kV shunt reactors",
    kind: "Manufactured",
    industries: ["energy-electrical"],
    client: "A leading transformer manufacturer",
    material: "J4 grade stainless steel",
    scope: "Water-jet cutting, fabrication, machining, painting",
    image: reactorPin,
    alt: "Slotted stainless steel reactor pressing pin wrapped for dispatch",
  },
  {
    id: "tube-sheet",
    title: "Slotted tube sheets, 16 × 490 × 2300 mm",
    kind: "Manufactured",
    industries: ["heat-exchange-cooling"],
    client: "A cooling tower manufacturer",
    material: "IS 2062 E250 (Grade B) steel",
    scope: "Slot machining on a vertical machining centre",
    image: tubeSheet,
    alt: "Long steel tube sheet with a row of machined slots",
  },
  {
    id: "transformer-frames",
    title: "Fabricated frames for power transformers",
    kind: "Manufactured",
    industries: ["energy-electrical"],
    client: "A leading transformer manufacturer",
    material: "SAILMA 350 and E250 steel, 32 mm plate",
    scope: "Fabrication, machining, sand blasting, painting",
    image: transformerFrames,
    alt: "Row of fabricated and painted steel transformer frames on the shop floor",
  },
  {
    id: "crgo-shunts",
    title: "Welded CRGO yoke shunts",
    kind: "Manufactured",
    industries: ["energy-electrical"],
    client: "A leading transformer manufacturer",
    material: "M4 grade CRGO electrical steel",
    scope: "Stack assembly, welding, heat treatment, finishing",
    image: crgoShunts,
    alt: "Technician inspecting assembled CRGO yoke shunt blocks",
  },
  {
    id: "yoke-beam",
    title: "Yoke beam for transformer core clamping",
    kind: "Manufactured",
    industries: ["energy-electrical"],
    client: "A leading transformer manufacturer",
    material: "High-tensile 32 mm plate, EN8, structural steel",
    scope: "Fabrication, machining, assembly, painting",
    image: yokeBeam,
    alt: "Painted fabricated yoke beam with machined bolt holes",
  },
  {
    id: "loco-core",
    title: "Reactor core assembly for 7.5 MVA locomotive transformers",
    kind: "Manufactured",
    industries: ["mobility", "energy-electrical"],
    client: "An electrical equipment maker",
    material: "M4 grade CRGO, flats, pipes, varnish",
    scope: "Assembly, welding, finishing, varnishing",
    image: locoCore,
    alt: "Reactor core assembly for a locomotive transformer",
  },
  {
    id: "reactor-pin-765",
    title: "Pins for holding 765 kV reactor core blocks",
    kind: "Manufactured",
    industries: ["energy-electrical"],
    client: "A leading transformer manufacturer",
    material: "J4 grade stainless steel, 16 mm plate",
    scope: "Water-jet cutting, critical welding, assembly, machining, painting",
    image: reactorPin765,
    alt: "Long slotted stainless pins for reactor core blocks",
  },
  {
    id: "acc-structures",
    title: "Structures for air-cooled condensers",
    kind: "Manufactured",
    industries: ["heat-exchange-cooling"],
    client: "A heat exchanger manufacturer",
    material: "H and I beams, channels, pipes, plates, angles",
    scope: "Fabrication, sand blasting, painting",
    image: accStructures,
    alt: "Fabricated steel structures loaded on a trailer",
  },
  {
    id: "side-frames-fab",
    title: "Side frames under fabrication",
    kind: "Manufactured",
    industries: ["heat-exchange-cooling"],
    client: "A leading EPC contractor, India",
    material: "IS 2062 E250 (Grade B) steel",
    scope: "Fabrication and machining",
    image: sideFramesFab,
    alt: "Long steel side frames laid out on the shop floor during fabrication",
  },
  {
    id: "export-structure",
    title: "Galvanised structure for export",
    kind: "Exported",
    industries: ["general-engineering"],
    client: "A composites manufacturer",
    material: "MS square pipes, castings",
    scope: "Assembly, welding, hot-dip galvanising",
    image: exportStructure,
    alt: "Galvanised steel structures being lifted for dispatch",
  },
  {
    id: "mould-machine",
    title: "Hydraulic mould-removal machine",
    kind: "Manufactured",
    industries: ["general-engineering", "energy-electrical"],
    client: "An electrical equipment plant",
    material: "Mild steel, hydraulic cylinders, control panel",
    scope: "Machining, fabrication, assembly",
    image: mouldMachine,
    alt: "Hydraulic mould removal machine with control panel and safety guarding",
  },
  {
    id: "ss-clamps",
    title: "Stainless steel clamps",
    kind: "Manufactured",
    industries: ["energy-electrical", "machine-tools"],
    client: "A leading transformer manufacturer",
    material: "SS 304 plate",
    scope: "Cutting, bending, machining",
    image: ssClamp,
    alt: "Bent stainless steel clamp with machined holes",
  },
  {
    id: "u-clamps",
    title: "Stainless steel U clamps",
    kind: "Manufactured",
    industries: ["energy-electrical"],
    client: "A leading transformer manufacturer",
    material: "SS 304",
    scope: "Cutting, machining, fabrication",
    image: uClamp,
    alt: "Stainless steel U clamp with turned pin",
  },
  {
    id: "flange",
    title: "Machined special flange",
    kind: "Manufactured",
    industries: ["pumps-valves", "oil-gas"],
    client: "A leading transformer manufacturer",
    material: "Round bar stock", // CONFIRM: caption says "SS Special Flange" but material "MS Round"
    scope: "Cutting, machining, plating",
    image: flange,
    alt: "Machined round flange with drilled and tapped holes",
  },
  {
    id: "upender-frame",
    title: "Upender base frame during assembly",
    kind: "Manufactured",
    industries: ["general-engineering"],
    client: "An electrical equipment maker, Saudi Arabia",
    material: "Fabricated structure, hydraulic cylinders",
    scope: "Design, fabrication, machining, assembly",
    image: upenderFrame,
    alt: "Yellow upender frame with hydraulic cylinders in the workshop",
  },
  // Process equipment and vessels (client slides, Dec 2026). CONFIRM details, and whether U-stamp work was under our own or a partner's stamp.
  {
    id: "storage-silos",
    title: "Storage silos, designed, fabricated and installed",
    kind: "Manufactured",
    industries: ["chemical-process"],
    client: "A speciality chemicals plant, Dahej, India",
    material: "Steel plate, staircases and platforms",
    scope: "Design, fabrication, supply and installation",
    image: vSilos,
    alt: "Three tall steel storage silos with spiral staircases at a chemical plant",
  },
  {
    id: "oxidiser-containers",
    title: "Aluminium oxidiser containers, 10 nos.",
    kind: "Manufactured",
    industries: ["defence", "chemical-process"],
    client: "A defence production facility, India",
    material: "Aluminium A-6061 T6; ASME Sec VIII Div 1; 6 kg/cm² design pressure",
    scope: "Fabrication of 1150 mm dia × 2300 mm containers, 1950 litres each, on wheeled frames",
    image: vAlu,
    alt: "Row of aluminium pressure containers on wheeled frames in a workshop",
  },
  {
    id: "crmb-vessels",
    title: "CRMB vessels, 2236 mm ID × 12.6 m long, 4 nos.",
    kind: "Manufactured",
    industries: ["oil-gas", "chemical-process"],
    client: "A refinery in Assam, India",
    material: "Steel shell with internal 40 NB steam coil",
    scope: "Fabrication, heat-resistant aluminium paint, third-party inspected, road dispatch",
    image: vCrmb,
    alt: "Long horizontal vessel loaded on a multi-axle trailer",
  },
  {
    id: "condensate-recovery",
    title: "Condensate recovery coil unit for LPG augmentation",
    kind: "Manufactured",
    industries: ["oil-gas", "heat-exchange-cooling"],
    client: "A national oil and gas company, India",
    material: "Steel pipe coils on a fabricated frame",
    scope: "Coil bending, fabrication, assembly and dispatch",
    image: vCoil,
    alt: "Large helical pipe coil assembly standing in a workshop",
  },
  {
    id: "deaerator",
    title: "Deaerator tank, flash vessel and condensate accumulator",
    kind: "Manufactured",
    industries: ["chemical-process", "energy-electrical"],
    client: "A boiler and energy equipment maker, India",
    material: "Pressure vessel steel; ASME U-stamp vessels",
    scope: "Fabrication of 4 vessels including heads and bottoms, testing, painting",
    image: vDeaerator,
    alt: "White deaerator and flash vessels loaded on a trailer",
  },
  {
    id: "foam-modules",
    title: "Foam module pressure vessels, 42 nos.",
    kind: "Manufactured",
    industries: ["chemical-process", "oil-gas"],
    client: "A fire protection equipment maker, India",
    material: "Carbon steel; ASME U-stamp vessels",
    scope: "Fabrication, pressure testing and painting",
    image: vFoam,
    alt: "Yellow vertical foam module vessel with nameplates",
  },
  {
    id: "pressure-filter",
    title: "Pressure filter, 4.0 m diameter, for a DM water plant",
    kind: "Manufactured",
    industries: ["chemical-process"],
    client: "A water treatment company, India",
    material: "Steel plate",
    scope: "Fabrication, testing and primer coating",
    image: vFilter,
    alt: "Large horizontal pressure filter vessel on a trailer",
  },
  {
    id: "brine-tank",
    title: "Hot and cold well (brine) tank",
    kind: "Manufactured",
    industries: ["chemical-process"],
    client: "An agrochemicals company, India",
    material: "Steel plate with ladder and platform",
    scope: "Fabrication, painting and road dispatch",
    image: vTank,
    alt: "Large cylindrical tank with access ladder loaded on a truck",
  },
  {
    id: "saturation-vessel",
    title: "Saturation vessel",
    kind: "Manufactured",
    industries: ["chemical-process"],
    client: "An infrastructure company, India",
    material: "Pressure vessel steel",
    scope: "Fabrication, testing and painting",
    image: vSaturation,
    alt: "Tall vertical saturation vessel standing in a workshop",
  },
  {
    id: "painted-vessel",
    title: "Horizontal pressure vessel, painted in our paint shop",
    kind: "Manufactured",
    industries: ["chemical-process"],
    client: "A process plant, India",
    material: "Pressure vessel steel",
    scope: "Fabrication, blasting and airless spray painting",
    image: vPainted,
    alt: "White painted horizontal pressure vessel with a manway",
  },
  {
    id: "turning-rolls",
    title: "Tank turning rolls",
    kind: "Manufactured",
    industries: ["general-engineering"],
    client: "Vessel fabrication equipment",
    material: "Fabricated steel frames with polyurethane wheels",
    scope: "Fabrication, machining, assembly and painting",
    image: vRolls,
    alt: "Set of orange tank turning rolls with red wheels",
  },
];

/** Fabrication photos from our workshop, shown as a gallery on /work. */
export const fabricationGallery: { image: StaticImageData; caption: string }[] = [
  { image: fab06, caption: "Large fabricated structure loaded for dispatch" },
  { image: fab04, caption: "Fabricated frames on a trailer" },
  { image: fab01, caption: "Stainless pipe spools and bends" },
  { image: fab05, caption: "Fabricated steel frame" },
  { image: fab14, caption: "Painted fabricated assembly" },
  { image: fab03, caption: "Large welded frame" },
  { image: fab13, caption: "Galvanised bracket assembly" },
  { image: fab09, caption: "Circular fabrication in progress" },
  { image: fab10, caption: "Galvanised fabricated parts" },
  { image: fab16, caption: "Stainless pipework in fabrication" },
  { image: fab08, caption: "Galvanised plates" },
  { image: fab12, caption: "Galvanised panel" },
  { image: fab11, caption: "Machined blocks" },
  { image: fab07, caption: "Long fabricated sections" },
  { image: fab15, caption: "Sections ready for fabrication" },
];


export const workById = (id: string) => work.find((w) => w.id === id);
export const workForIndustry = (slug: string) => work.filter((w) => w.industries.includes(slug));

export const featuredWork = ["upender", "side-frames", "relief-pipe", "reactor-pin", "tube-sheet", "transformer-frames"]
  .map((id) => workById(id))
  .filter((w): w is WorkItem => Boolean(w));

export const specialMachines = [
  {
    title: "Hydraulic upender",
    text: "Turns heavy loads such as coils from flat to upright. Designed, built and exported to Saudi Arabia.",
    image: upenderTurntable,
    alt: "Yellow hydraulic upender turntable during assembly",
  },
  {
    title: "Hydraulic mould-removal machine",
    text: "Machine with hydraulic cylinders and its own control panel, built for an electrical equipment plant.",
    image: mouldMachine,
    alt: "Hydraulic mould removal machine with control panel and safety guarding",
  },
];

export type InspectionItem = {
  item: string;
  stage: string;
  project: string;
  country: string;
  spec?: string;
  image: StaticImageData;
};

/** Third-party inspection jobs. Inspected, NOT manufactured by Unique Engineers. */
export const inspections: InspectionItem[] = [
  { item: "Wicket gates", stage: "Final machining and hydraulic profile inspection", project: "Hirakud", country: "India", spec: "Length 2791 mm", image: iWicket },
  { item: "Rotor for hydro turbine", stage: "Final machining inspection", project: "Alin B1", country: "Vietnam", spec: "OD 2100 mm", image: iRotor },
  { item: "Spiral casing", stage: "Trial shop assembly inspection", project: "Rasuwagadhi", country: "Nepal", spec: "ID 2450 mm", image: iSpiral },
  { item: "Draft tube elbow", stage: "Trial shop assembly inspection", project: "Rasuwagadhi", country: "Nepal", spec: "Centre height 4450 mm", image: iDraftTube },
  { item: "Spiral casing", stage: "Hydrostatic test", project: "Lower Hewa Khola", country: "Nepal", spec: "Test pressure 37.5 bar", image: iHydrotest },
  { item: "Head cover", stage: "Final machining inspection", project: "Sontra", country: "Vietnam", spec: "OD 2010 mm", image: iHeadCover },
  { item: "Lower fixed labyrinth", stage: "On-machine inspection", project: "Salal", country: "India", spec: "OD 3974 mm", image: iLabyrinth },
  { item: "Turbine shaft", stage: "Machining and bore template inspection", project: "Poso, Central Sulawesi", country: "Indonesia", spec: "Bore within 0.05 mm", image: iShaft },
  { item: "Stator frame", stage: "On-machine inspection", project: "Nikachhu", country: "Bhutan", spec: "6010 × 2697 mm; faces within 0.4 mm", image: iStator },
  { item: "Valve body", stage: "Final machining inspection", project: "Achwa", country: "Uganda", spec: "ID 1250 mm", image: iValve },
  { item: "Fitter bars", stage: "Flatness and T-slot machining inspection", project: "Hydro turbine works", country: "India", spec: "Flatness 0.2 mm per metre", image: iFitter },
];

export const inspectionHighlights = [inspections[0], inspections[1], inspections[2]].map((i) => ({
  image: i.image,
  alt: `${i.item}: ${i.stage.toLowerCase()}, ${i.project}, ${i.country}`,
}));

/** Countries where project work has gone (made, exported or inspected). */
export const footprint = [
  { country: "Saudi Arabia", role: "Machine exported" },
  { country: "Nepal", role: "Hydro inspection" },
  { country: "Bhutan", role: "Hydro inspection" },
  { country: "Vietnam", role: "Hydro inspection" },
  { country: "Philippines", role: "Hydro inspection" },
  { country: "Indonesia", role: "Hydro inspection" },
  { country: "Uganda", role: "Hydro inspection" },
  { country: "Colombia", role: "Hydro inspection" },
  { country: "India", role: "Home base, nationwide supply" },
] as const;
