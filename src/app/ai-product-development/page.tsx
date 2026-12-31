import type { Metadata } from "next";
import AiProductPageView from "@/components/services/AiProductPageView";
import { AI_PRODUCT_DEVELOPMENT_DATA } from "@/data/servicesContent";

export const metadata: Metadata = {
  title: AI_PRODUCT_DEVELOPMENT_DATA.meta.title,
  description: AI_PRODUCT_DEVELOPMENT_DATA.meta.description,
  keywords: AI_PRODUCT_DEVELOPMENT_DATA.meta.keywords,
};

export default function AiProductDevelopmentPage() {
  return <AiProductPageView data={AI_PRODUCT_DEVELOPMENT_DATA} />;
}
