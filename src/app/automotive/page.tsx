import type { Metadata } from "next";
import AutomotiveHero from "@/components/automotive/AutomotiveHero";
import DrivingInnovation from "@/components/automotive/DrivingInnovation";
import ElectricMobilityFeatured from "@/components/automotive/ElectricMobilityFeatured";
import ExploreAutomotive from "@/components/automotive/ExploreAutomotive";
import FutureMobility from "@/components/automotive/FutureMobility";
import { AUTOMOTIVE_META } from "@/data/automotiveContent";

export const metadata: Metadata = {
  title: AUTOMOTIVE_META.title,
  description: AUTOMOTIVE_META.description,
  keywords: AUTOMOTIVE_META.keywords,
};

export default function AutomotivePage() {
  return (
    <main>
      {/* 1. Compact Title & Introduction */}
      <AutomotiveHero />

      {/* 2. Wide Vehicle Engineering Split + 2 Capability Pillars */}
      <DrivingInnovation />

      {/* 3. Featured Full-Width Deep Navy Electric Mobility Section */}
      <ElectricMobilityFeatured />

      {/* 4. Explore Automotive (2x2 Grid) */}
      <ExploreAutomotive />

      {/* 5. Driving the Future of Mobility */}
      <FutureMobility />
    </main>
  );
}
