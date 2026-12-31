import type { Metadata } from "next";
import IndustryHero from "@/components/shared/IndustryHero";
import EduLearningExcellence from "@/components/edu-learning/EduLearningExcellence";
import EduLearningOfferings from "@/components/edu-learning/EduLearningOfferings";
import EduLearningTailored from "@/components/edu-learning/EduLearningTailored";
import {
  EDU_LEARNING_HERO,
  EDU_LEARNING_META,
} from "@/data/eduLearningContent";

export const metadata: Metadata = {
  title: EDU_LEARNING_META.title,
  description: EDU_LEARNING_META.description,
  keywords: EDU_LEARNING_META.keywords,
};

export default function EduLearningPage() {
  return (
    <main>
      {/* 1. Compact Title & Introduction */}
      <IndustryHero
        heading={EDU_LEARNING_HERO.heading}
        subHeading={EDU_LEARNING_HERO.subHeading}
      />

      {/* 2. E-Learning Excellence + 3 Capability Pillars */}
      <EduLearningExcellence />

      {/* 3. Featured Deep Navy Our Core Offerings */}
      <EduLearningOfferings />

      {/* 4. Why Us? Tailored to Your Needs */}
      <EduLearningTailored />
    </main>
  );
}
