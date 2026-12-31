import type { Metadata } from "next";
import IndustryHero from "@/components/shared/IndustryHero";
import HealthcareEditorial from "@/components/healthcare/HealthcareEditorial";
import TelehealthFeatured from "@/components/healthcare/TelehealthFeatured";
import HealthcareEditorialSplits from "@/components/healthcare/HealthcareEditorialSplits";
import IndustryCtaBanner from "@/components/shared/IndustryCtaBanner";
import {
  HEALTHCARE_BANNER,
  HEALTHCARE_HERO,
  HEALTHCARE_META,
} from "@/data/healthcareContent";

export const metadata: Metadata = {
  title: HEALTHCARE_META.title,
  description: HEALTHCARE_META.description,
  keywords: HEALTHCARE_META.keywords,
};

export default function HealthcarePage() {
  return (
    <main>
      {/* 1. Compact Title & Introduction */}
      <IndustryHero
        heading={HEALTHCARE_HERO.heading}
        subHeading={HEALTHCARE_HERO.subHeading}
      />

      {/* 2. Editorial Lead Split (Clinical Photo) + 3 Clinical Capabilities */}
      <HealthcareEditorial />

      {/* 3. Featured Full-Width Deep Navy Telehealth Section */}
      <TelehealthFeatured />

      {/* 4. Alternating Editorial Splits (Patient Engagement & Clinical AI Innovation) */}
      <HealthcareEditorialSplits />

      {/* 5. Empowering Care Closing Banner */}
      <IndustryCtaBanner heading={HEALTHCARE_BANNER.heading} />
    </main>
  );
}
