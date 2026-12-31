import type { Metadata } from "next";
import IndustryHero from "@/components/shared/IndustryHero";
import TechnologyShowcase from "@/components/technology/TechnologyShowcase";
import SplitFeatureBlocks from "@/components/shared/SplitFeatureBlocks";
import IndustryCtaBanner from "@/components/shared/IndustryCtaBanner";
import {
  TECHNOLOGY_BANNER,
  TECHNOLOGY_FEATURE_BLOCKS,
  TECHNOLOGY_HERO,
  TECHNOLOGY_META,
} from "@/data/technologyContent";

export const metadata: Metadata = {
  title: TECHNOLOGY_META.title,
  description: TECHNOLOGY_META.description,
  keywords: TECHNOLOGY_META.keywords,
};

export default function TechnologyPage() {
  return (
    <main>
      {/* 1. Compact Title & Introduction */}
      <IndustryHero
        heading={TECHNOLOGY_HERO.heading}
        subHeading={TECHNOLOGY_HERO.subHeading}
      />

      {/* 2. Large Technology Architecture Showcase + 5-Card Grid */}
      <TechnologyShowcase />

      {/* 3. Full-width Navy (API Development & Integration) + Light (DevOps and Continuous Integration) */}
      <SplitFeatureBlocks blocks={TECHNOLOGY_FEATURE_BLOCKS} />

      {/* 4. Closing Banner */}
      <IndustryCtaBanner heading={TECHNOLOGY_BANNER.heading} />
    </main>
  );
}
