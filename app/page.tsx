import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { Ribbon } from "@/components/home/ribbon";
import { Segments } from "@/components/home/segments";
import { Heatsinks } from "@/components/home/heatsinks";
import { Industries } from "@/components/home/industries";
import { FeaturedWork } from "@/components/home/featured-work";
import { Steps } from "@/components/home/steps";
import { GlobalBuyers } from "@/components/home/global-buyers";
import { HomeCta } from "@/components/home/cta-home";
import { ExportBand } from "@/components/home/export";
import { ScrollReveal } from "@/components/home/scroll-reveal";

export default function Home() {
  return (
    <div className="bg-paper">
      <Hero />
      <Intro />
      <Ribbon />
      <Segments />
      <Heatsinks />
      <Industries />
      <ExportBand />
      <FeaturedWork />
      <Steps />
      <GlobalBuyers />
      <HomeCta />
      <ScrollReveal />
    </div>
  );
}
