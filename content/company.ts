// People and places. Fill in the CONFIRM items as Siraj bhai sends them.
import type { StaticImageData } from "next/image";

export type Office = {
  id: string;
  label: string;
  /** null until the client shares the address */
  address: string[] | null;
  mapsUrl?: string;
  /** lat,lng for the embedded map */
  coords?: string;
};

// The client's link (maps.app.goo.gl/itZaTPzfbCxqX9CR6) resolves to 492/A/1, Makarpura GIDC,
// the same address the site already showed. CONFIRM the other two offices.
export const offices: Office[] = [
  {
    id: "makarpura",
    label: "Works · Makarpura GIDC",
    address: ["492/A/1, near Himalaya Machinery", "Makarpura GIDC, Makarpura", "Vadodara 390010, Gujarat, India"],
    mapsUrl: "https://maps.app.goo.gl/itZaTPzfbCxqX9CR6",
    coords: "22.2520911,73.1816757",
  },
  {
    id: "makarpura-250",
    // CONFIRM with Siraj bhai: what this site is used for (second works, store, office) to name it better.
    label: "Unit 2 · Makarpura GIDC",
    address: ["250/6, Makarpura GIDC", "Makarpura", "Vadodara 390010, Gujarat, India"],
    mapsUrl: "https://maps.app.goo.gl/5MkNYCp2Cb5evp4YA",
    coords: "22.255888,73.189188",
  },
  { id: "office-3", label: "Office 3", address: null },
];

export type Person = { name: string; role: string; photo?: StaticImageData | string };

export const founder = {
  name: "Siraj Diwan",
  role: "Sole Proprietor",
  /** CONFIRM: add Siraj bhai's photo, e.g. import photo from "@/assets/team/siraj-diwan.jpg" */
  photo: undefined as StaticImageData | string | undefined,
  intro: [
    "Unique Engineers is a proprietorship led by Siraj Diwan. Buyers deal directly with the person who makes the decisions: no layers, no hand-offs, and quick answers on price, delivery and technical questions.",
    "His experience spans fabrication and machining for power equipment, special-purpose machine building, process equipment and the inspection of large hydro turbine components, which gives the team a strict eye for quality.",
  ],
};

/** CONFIRM: Siraj bhai's journey. Years and wording to be supplied; these stages are placeholders built from known facts. */
export const journey: { year?: string; title: string; text: string }[] = [
  { year: "Year", title: "The early years", text: "Where it began: training and first years in engineering. Details to be added." },
  { year: "Year", title: "Unique Engineers is founded", text: "A make-to-drawing workshop opens in Makarpura GIDC, Vadodara." },
  { year: "Year", title: "Growing with power equipment makers", text: "Frames, pins and core parts for transformers and shunt reactors." },
  { year: "Year", title: "Process equipment and vessels", text: "Tanks, silos, pressure vessels and coil units for process plants." },
  { year: "Year", title: "Machines and exports", text: "Special-purpose machines designed and built, including an upender exported to Saudi Arabia." },
  { year: "Today", title: "Serving buyers worldwide", text: "Manufacturing, procurement and third-party inspection for customers in India and abroad." },
];

/** CONFIRM: team members' names, job titles and photos. */
export const team: Person[] = [
  { name: "Team member", role: "Job title" },
  { name: "Team member", role: "Job title" },
  { name: "Team member", role: "Job title" },
  { name: "Team member", role: "Job title" },
];
