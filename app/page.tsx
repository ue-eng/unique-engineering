import { Hero } from "@/components/home/hero";
import { ProofStrip } from "@/components/home/proof-strip";
import { Capabilities } from "@/components/home/capabilities";
import { Heatsinks } from "@/components/home/heatsinks";
import { Industries } from "@/components/home/industries";
import { FeaturedWork } from "@/components/home/featured-work";
import { Process } from "@/components/home/process";
import { GlobalBuyers } from "@/components/home/global-buyers";
import { CtaBand } from "@/components/home/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <Capabilities />
      <Heatsinks />
      <Industries />
      <FeaturedWork />
      <Process />
      <GlobalBuyers />
      <CtaBand />
    </>
  );
}
