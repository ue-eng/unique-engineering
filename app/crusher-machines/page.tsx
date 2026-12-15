import type { Metadata } from "next";
import { Bike, Car, Cog, Cpu, Factory, Recycle, Refrigerator, Trash2, Warehouse, Zap } from "lucide-react";
import shredder from "@/assets/work/crusher-shredder.webp";
import { ProductLinePage, type ProductLine } from "@/components/product-line";

export const metadata: Metadata = {
  title: "Scrap Crusher & Shredder Machines Manufacturer, India",
  description:
    "Heavy-duty crusher and shredder machines for bulky scrap: two-wheelers, car bodies, refrigerators, washing machines, e-waste and metal drums. Designed and built to order in Vadodara, India.",
  alternates: { canonical: "/crusher-machines" },
};

const u = (id: string, alt: string) => ({ src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`, alt });

// CONFIRM with Siraj bhai: machine types and models, motor power, throughput (TPH), max feed size,
// output size, and whether complete machines, spares or both are supplied.
const d: ProductLine = {
  crumb: "Crusher machines",
  eyebrow: "Crusher & shredder machines",
  title: (
    <>
      Crusher machines that turn bulky scrap <span className="text-brand-600">into small, saleable pieces.</span>
    </>
  ),
  intro:
    "Heavy-duty crushers and shredders for bikes, car bodies, refrigerators, washing machines, e-waste and other bulky scrap. Designed, fabricated, machined and assembled in our works in Vadodara.",
  hero: { src: shredder, alt: "Two-shaft scrap shredder with interlocking cutter blades and gearbox drive" },
  message: "Hello Unique Engineers, I need a crusher / shredder machine for scrap. I can share what we need to crush.",
  overviewTitle: "Built for the toughest scrap.",
  overview: [
    "Our crusher machines take whole, bulky items such as two-wheelers, car bodies, refrigerators, washing machines and air conditioners, and crush or shred them into small pieces. The output is easy to handle, transport and sort into steel, aluminium, copper and plastic for recycling.",
    "Each machine is built for the material and output you need. Heavy fabricated bodies are stress relieved, shafts are machined in-house, and cutters are made from hardened, wear-resistant steel so they can be re-sharpened or replaced quickly. Hydraulic and electrical systems are assembled and tested in our works before dispatch.",
  ],
  types: [
    { icon: Cog, title: "Two-shaft shredders", text: "Slow-speed, high-torque shredders with counter-rotating cutters for bikes, appliances, drums and mixed scrap." },
    { icon: Factory, title: "Four-shaft shredders", text: "For a smaller, more even output size in a single pass, with a built-in screen." },
    { icon: Car, title: "Car body & bike crushers", text: "Hydraulic crushers that flatten end-of-life vehicles and two-wheelers for easy transport." },
    { icon: Refrigerator, title: "White goods crushers", text: "For refrigerators, washing machines, ACs and other household appliances." },
    { icon: Zap, title: "E-waste shredders", text: "For computers, TVs, printers, cables and other electronic scrap." },
    { icon: Recycle, title: "Scrap baling presses", text: "Hydraulic presses that compact light scrap and crushed material into dense bales." },
  ],
  gallery: [
    u("1770068512613-a459a6a992eb", "Pile of crushed and flattened end-of-life cars"),
    u("1690296874252-35ff9ec958fe", "Heap of mixed metal scrap ready for crushing"),
    u("1785900976828-9d67c8b24134", "Bulky scrap including a bathtub and household items"),
  ],
  parts: [
    { group: "Cutting system", items: ["Cutter blades & discs", "Hexagonal shafts", "Spacers", "Stripper fingers", "Wear liners", "Screens"] },
    { group: "Machine structure", items: ["Cutting chamber", "Heavy base frame", "Feed hopper", "Hydraulic pusher / ram", "Discharge chute", "Discharge conveyor"] },
    { group: "Drive & controls", items: ["Motor & gearbox drive", "Couplings & bearing housings", "Hydraulic power pack", "PLC control panel", "Auto-reverse on jam", "Overload protection"] },
    { group: "Spares & service", items: ["Re-sharpening of cutters", "Replacement blade sets", "Shaft repair", "Bearing replacement"] },
  ],
  applications: [
    { icon: Bike, title: "Two-wheelers" },
    { icon: Car, title: "End-of-life vehicles" },
    { icon: Refrigerator, title: "Fridges & washing machines" },
    { icon: Cpu, title: "E-waste" },
    { icon: Trash2, title: "Drums, tins & light scrap" },
    { icon: Warehouse, title: "Scrap yards & recyclers" },
  ],
  steps: [
    { title: "Tell us what you crush", text: "The items, their size, the hourly quantity and the output size you need." },
    { title: "Machine design", text: "We size the cutting chamber, shafts, drive and hydraulics, and share the layout for approval." },
    { title: "Build & trial", text: "Fabricated, machined, assembled and trial-run in our works, with you present if you wish." },
    { title: "Dispatch & support", text: "Delivered with manuals, plus spare cutters and service when you need them." },
  ],
  sendUs: [
    "What you want to crush (for example bikes, fridges, e-waste) with photos",
    "Largest item size and weight",
    "Quantity per hour or per day",
    "Output size you need",
    "Available power supply and site space",
  ],
  contact: { title: "Get a crusher quote", text: "Tell us what you need to crush. We'll suggest the right machine and send a price." },
};

export default function CrusherMachinesPage() {
  return <ProductLinePage d={d} />;
}
