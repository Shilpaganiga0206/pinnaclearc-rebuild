import type { Metadata } from "next";
import GenerativeAiPageView from "@/components/services/GenerativeAiPageView";
import { GENERATIVE_AI_DATA } from "@/data/servicesContent";

export const metadata: Metadata = {
  title: GENERATIVE_AI_DATA.meta.title,
  description: GENERATIVE_AI_DATA.meta.description,
  keywords: GENERATIVE_AI_DATA.meta.keywords,
};

export default function GenerativeAiDevelopmentServicesPage() {
  return <GenerativeAiPageView data={GENERATIVE_AI_DATA} />;
}
