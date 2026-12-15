// Industry and process imagery from Unsplash (free licence: commercial use allowed,
// no attribution required — https://unsplash.com/license).
// These are illustrative only. Never present a stock photo as a Unique Engineers job:
// our own work is shown only with our own photos (content/work.ts).

export type StockImage = { src: string; alt: string };

const u = (id: string, alt: string, w = 2000): StockImage => ({
  src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`,
  alt,
});

export const stock = {
  substation: u("1509390144018-eeaf65052242", "Power transformer in an electrical substation"),
  coolingFans: u("1761115435501-bebf019aba54", "Industrial air-cooled units on a plant rooftop"),
  coolingTowers: u("1630142895963-6996ae6b3a5b", "Cooling towers at a power plant"),
  circuitBoard: u("1562408590-e32931084e23", "Close-up of a blue electronic circuit board"),
  refinery: u("1786532852011-443cba5dc9fe", "Refinery with storage tanks and pipework at sunset"),
  valves: u("1698031610493-c19fa20dfeab", "Industrial pipes and valves in a process plant"),
  pharmaVessel: u("1513828170880-00eeeac21306", "Polished stainless steel process vessel"),
  pharmaLine: u("1781330173666-11f8818d6eb2", "Row of machines in a modern production facility"),
  textile: u("1610891015188-5369212db097", "Textile mill with spinning machines and overhead ducts"),
  train: u("1762162030697-71379d89cb97", "Locomotive approaching on a railway track"),
  cncShop: u("1787039467622-ddec5c24320c", "CNC machines in a bright machining workshop"),
  lathe: u("1666634157070-6fd830fb5672", "Metal bar being machined in a lathe chuck"),
  factory: u("1717386255773-1e3037c81788", "Large machine inside an engineering works"),
  factoryHall: u("1496247749665-49cf5b1022e9", "Interior of a large industrial fabrication hall"),
  productionLine: u("1720036236855-9a1a2e4d3f26", "Factory floor with machinery"),
  welding: u("1504328345606-18bbc8c9d7d1", "Welder joining steel with sparks flying"),
  weldingBlue: u("1455165814004-1126a7199f9b", "Welder in protective gear working on metal"),
  cutting: u("1740209475472-aa7d280f7452", "Machine cutting a piece of metal"),
  blueprint: u("1769147339214-076740872485", "Machined metal parts resting on engineering drawings"),
} as const;

// Close-up photos of typical parts, used as small thumbnails on product cards.
// Illustrative only; where we have our own photo of the part, content/product-images.ts uses that instead.
export const parts = {
  heatsink: u("1741205160863-4867e590065c", "Close-up of aluminium heatsink fins", 800),
  heatsinkFins: u("1741205211851-4fbbb1f4e132", "Machined heatsink with vertical fins", 800),
  brackets: u("1701788607416-f1b5dd5a09ec", "Pile of punched steel brackets with holes", 800),
  bracket: u("1770048427702-6b42cdf78b22", "Close-up of a metal bracket with a hole", 800),
  stand: u("1787366681962-4a435fb6a8ea", "Fabricated metal base with circular cut-outs", 800),
  flanges: u("1548683726-203119be6a39", "Group of machined metal flanges", 800),
  discs: u("1715433675788-6d6a14af6238", "Stack of machined steel discs with bolt holes", 800),
  housing: u("1625464736592-fab7c7bc4e2e", "Precision-machined aluminium housing", 800),
  plate: u("1624775106346-874426ec3831", "Machined metal plate with pockets and holes", 800),
  ring: u("1625465104346-1ec72f86a54b", "Machined stainless steel ring component", 800),
  aluminium: u("1723632670536-e3104577a19c", "Machined aluminium parts on a bench", 800),
  shafts: u("1520697517317-6767553cc51a", "Bundle of round steel bars and shafts", 800),
  pipes: u("1538474705339-e87de81450e8", "Stainless steel pipework", 800),
  pipeValves: u("1620203853151-496c7228306c", "Pipe assemblies with valves in a plant", 800),
  valve: u("1759668987649-a2057d0a9f35", "Close-up of an industrial gate valve", 800),
  pump: u("1720670996646-2f5d69a10ee7", "Industrial pumps mounted on base frames", 800),
  frame: u("1785257532053-34686f5c3e10", "Fabricated blue steel framework", 800),
  sheets: u("1739105329094-70e964758e05", "Stack of cut steel sheets", 800),
  panel: u("1544724569-5f546fd6f2b5", "Control panel with breakers on DIN rails", 800),
  brass: u("1636624679304-232a9ca54736", "Pile of turned brass components", 800),
  bushes: u("1547822050-336868bcd924", "Stack of machined bushes", 800),
  castIron: u("1524514587686-e2909d726e9b", "Close-up of cast-iron gears", 800),
  gears: u("1606337321936-02d1b1a4d5ef", "Assorted gears and machine spare parts", 800),
  fixture: u("1727292486169-33eba0865c99", "Part held in a machining fixture", 800),
  bolts: u("1763888450676-f0f7a3987917", "Pile of steel nuts and bolts", 800),
  grating: u("1721501771091-cc7ee754e371", "FRP grating panel", 800),
} as const;
