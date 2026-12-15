// Machines and facilities. Only facts from our records are listed.
// CONFIRM with Siraj bhai at the factory visit: quantities, maximum sizes, and in-house vs partner for each line.
export type Facility = {
  area: string;
  items: { name: string; use: string; capacity?: string; partner?: boolean }[];
};

export const facilities: Facility[] = [
  {
    area: "Cutting",
    items: [
      { name: "Water-jet cutting", use: "Stainless and thick plate profiles without heat distortion", partner: true },
      { name: "Plate and section cutting", use: "Blanks and sections for fabrication" },
    ],
  },
  {
    area: "Forming & punching",
    items: [
      { name: "Power press", use: "Repeat slot punching, e.g. 16 × 220 mm slots", capacity: "450 tonnes" },
      { name: "Bending", use: "Brackets, clamps and formed plates" },
    ],
  },
  {
    area: "Fabrication & welding",
    items: [
      { name: "MIG welding", use: "Frames, structures and assemblies" },
      { name: "TIG welding with argon purge", use: "Stainless pipe and critical joints" },
      { name: "Fabrication bay", use: "Long frames and structures", capacity: "Parts up to 12.5 m long" },
    ],
  },
  {
    area: "Machining",
    items: [
      { name: "CNC turning", use: "Shafts, pins, bushes and flanges" },
      { name: "VMC (vertical machining centre)", use: "Plates, blocks, slot and hole patterns" },
      { name: "Drilling and tapping", use: "Hole patterns and threads" },
    ],
  },
  {
    area: "Finishing & treatment",
    items: [
      { name: "Stress relieving / heat treatment", use: "Welded frames and CRGO assemblies", partner: true },
      { name: "Sand blasting and painting", use: "Industrial paint systems" },
      { name: "Hot-dip galvanising", use: "Structures for outdoor and export use", partner: true },
    ],
  },
  {
    area: "Testing & inspection",
    items: [
      { name: "Dimensional inspection", use: "Checking against the drawing before dispatch" },
      { name: "Dye penetrant testing", use: "Surface cracks in welds" },
      { name: "Magnetic particle testing", use: "Surface and near-surface flaws in steel" },
    ],
  },
];
