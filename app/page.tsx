import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { Ribbon } from "@/components/home/ribbon";
import { Segments } from "@/components/home/segments";
import { Heatsinks } from "@/components/home/heatsinks";
import { Industries } from "@/components/home/industries";
import { FeaturedWork } from "@/components/home/featured-work";
import { Steps } from "@/components/home/steps";
import { GlobalBuyers } from "@/components/home/global-buyers";
import { Impact } from "@/components/home/impact";
import { Why } from "@/components/home/why";
import { ExportBand } from "@/components/home/export";
import { PageMotion } from "@/components/motion";

export default function Home() {
  return (
    <div className="bg-paper">
      <Hero />
      <Intro />
      <Ribbon />
      <Impact />
      <Segments />
      <Heatsinks />
      <Industries />
      <ExportBand />
      <FeaturedWork />
      <Why />
      <Steps />
      <GlobalBuyers />
      <PageMotion />
    </div>
  );
}
