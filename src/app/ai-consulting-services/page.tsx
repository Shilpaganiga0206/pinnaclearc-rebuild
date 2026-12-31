import type { Metadata } from "next";
import AiConsultingPageView from "@/components/services/AiConsultingPageView";
import { AI_CONSULTING_SERVICES_DATA } from "@/data/servicesContent";

export const metadata: Metadata = {
  title: AI_CONSULTING_SERVICES_DATA.meta.title,
  description: AI_CONSULTING_SERVICES_DATA.meta.description,
  keywords: AI_CONSULTING_SERVICES_DATA.meta.keywords,
};

export default function AiConsultingServicesPage() {
  return <AiConsultingPageView data={AI_CONSULTING_SERVICES_DATA} />;
}
