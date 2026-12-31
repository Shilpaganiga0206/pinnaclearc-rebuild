import type { Metadata } from "next";
import IndustryHero from "@/components/shared/IndustryHero";
import ManufacturingShowcase from "@/components/manufacturing/ManufacturingShowcase";
import SplitFeatureBlocks from "@/components/shared/SplitFeatureBlocks";
import IndustryCtaBanner from "@/components/shared/IndustryCtaBanner";
import {
  MANUFACTURING_BANNER,
  MANUFACTURING_FEATURE_BLOCKS,
  MANUFACTURING_HERO,
  MANUFACTURING_META,
} from "@/data/manufacturingContent";

export const metadata: Metadata = {
  title: MANUFACTURING_META.title,
  description: MANUFACTURING_META.description,
  keywords: MANUFACTURING_META.keywords,
};

export default function ManufacturingPage() {
  return (
    <main>
      {/* 1. Compact Title & Introduction */}
      <IndustryHero
        heading={MANUFACTURING_HERO.heading}
        subHeading={MANUFACTURING_HERO.subHeading}
      />

      {/* 2. Large Factory Showcase + Structured Grid (Production, Supply Chain, Quality, Data, Sustainability) */}
      <ManufacturingShowcase />

      {/* 3. Full-width Navy (Customization and Scalability) + Light (Innovation and Competitiveness) */}
      <SplitFeatureBlocks blocks={MANUFACTURING_FEATURE_BLOCKS} />

      {/* 4. Empowering Manufacturers Closing Banner */}
      <IndustryCtaBanner heading={MANUFACTURING_BANNER.heading} />
    </main>
  );
}
