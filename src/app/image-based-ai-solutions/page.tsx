import type { Metadata } from "next";
import ImageBasedAiPageView from "@/components/services/ImageBasedAiPageView";
import { IMAGE_BASED_AI_DATA } from "@/data/servicesContent";

export const metadata: Metadata = {
  title: IMAGE_BASED_AI_DATA.meta.title,
  description: IMAGE_BASED_AI_DATA.meta.description,
  keywords: IMAGE_BASED_AI_DATA.meta.keywords,
};

export default function ImageBasedAiSolutionsPage() {
  return <ImageBasedAiPageView data={IMAGE_BASED_AI_DATA} />;
}
