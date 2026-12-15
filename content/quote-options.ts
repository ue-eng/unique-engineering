// Lists for the quote form. Plain data so the client form stays light.

export type QuoteTopic = { name: string; products: string[] };

export const extraTopics: QuoteTopic[] = [
  { name: "Heatsinks", products: ["Machined heatsink", "Profile (extruded) heatsink", "Fabricated heatsink", "Copper heat spreader"] },
  {
    name: "Special-purpose machine",
    products: ["Upender / tilter", "Coil or core handling", "Hydraulic press or puller", "Mould or part removal", "Assembly or welding fixture", "Test rig or stand"],
  },
  {
    name: "Third-party inspection",
    products: ["Stage / final machining inspection", "On-machine inspection", "Trial shop assembly", "Hydrostatic test witness", "Paint & coating checks", "Material & NDT witness"],
  },
];

export const OTHER = "Other (describe below)";
export const AS_DRAWING = "As per drawing";

export const quoteMaterials: { group: string; items: string[] }[] = [
  { group: "Carbon & alloy steel", items: ["Mild steel (IS 2062 E250 / S275)", "High-tensile steel (SAILMA 350 / S355)", "EN8 / C45", "EN19 / 42CrMo4"] },
  { group: "Stainless steel", items: ["SS 304 / 304L (1.4301 / 1.4307)", "SS 316 / 316L (1.4401 / 1.4404)", "J4 / 200 series"] },
  { group: "Non-ferrous", items: ["Aluminium", "Copper", "Brass", "Gunmetal / bronze"] },
  { group: "Other", items: ["Cast iron", "CRGO electrical steel", "FRP (fibreglass)"] },
];

export const quantityUnits = ["pcs", "sets", "kg", "metres"];
