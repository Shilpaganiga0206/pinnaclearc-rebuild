import type { Metadata } from "next";
import AiopsPageView from "@/components/services/AiopsPageView";
import { AIOPS_DATA } from "@/data/servicesContent";

export const metadata: Metadata = {
  title: AIOPS_DATA.meta.title,
  description: AIOPS_DATA.meta.description,
  keywords: AIOPS_DATA.meta.keywords,
};

export default function AiopsPage() {
  return <AiopsPageView data={AIOPS_DATA} />;
}
