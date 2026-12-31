import type { Metadata } from "next";
import AiSecurityPageView from "@/components/services/AiSecurityPageView";
import { AI_SECURITY_DATA } from "@/data/servicesContent";

export const metadata: Metadata = {
  title: AI_SECURITY_DATA.meta.title,
  description: AI_SECURITY_DATA.meta.description,
  keywords: AI_SECURITY_DATA.meta.keywords,
};

export default function AiSecurityPage() {
  return <AiSecurityPageView data={AI_SECURITY_DATA} />;
}
