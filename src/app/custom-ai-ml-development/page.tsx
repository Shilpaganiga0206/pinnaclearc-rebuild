import type { Metadata } from "next";
import CustomAiMlPageView from "@/components/services/CustomAiMlPageView";
import { CUSTOM_AI_ML_DATA } from "@/data/servicesContent";

export const metadata: Metadata = {
  title: CUSTOM_AI_ML_DATA.meta.title,
  description: CUSTOM_AI_ML_DATA.meta.description,
  keywords: CUSTOM_AI_ML_DATA.meta.keywords,
};

export default function CustomAiMlDevelopmentPage() {
  return <CustomAiMlPageView data={CUSTOM_AI_ML_DATA} />;
}
