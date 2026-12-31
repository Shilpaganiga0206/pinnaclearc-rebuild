import type { Metadata } from "next";
import AiAgentPageView from "@/components/services/AiAgentPageView";
import { AI_AGENT_DEVELOPMENT_DATA } from "@/data/servicesContent";

export const metadata: Metadata = {
  title: AI_AGENT_DEVELOPMENT_DATA.meta.title,
  description: AI_AGENT_DEVELOPMENT_DATA.meta.description,
  keywords: AI_AGENT_DEVELOPMENT_DATA.meta.keywords,
};

export default function AiAgentDevelopmentPage() {
  return <AiAgentPageView data={AI_AGENT_DEVELOPMENT_DATA} />;
}
