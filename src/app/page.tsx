import HomeHero from "@/components/home/HomeHero";
import HomeFuturePossibilities from "@/components/home/HomeFuturePossibilities";
import HomeWhyAI from "@/components/home/HomeWhyAI";
import HomeServicesInclude from "@/components/home/HomeServicesInclude";
import HomeAiStrategy from "@/components/home/HomeAiStrategy";
import HomeDigitalEngineering from "@/components/home/HomeDigitalEngineering";
import HomeCoreServices from "@/components/home/HomeCoreServices";
import HomePartnerCta from "@/components/home/HomePartnerCta";

export default function Home() {
  return (
    <main className="bg-white">
      {/* 1. Hero Banner (headline & intro left, AI ops visual right, contact actions) */}
      <HomeHero />

      {/* 2. Future Possibilities Driven by AI (4-card responsive grid) */}
      <HomeFuturePossibilities />

      {/* 3. Why AI with Pinnacle Arc? (2-column split) */}
      <HomeWhyAI />

      {/* 4. Our AI Consulting Services Include (scannable 8-service grid) */}
      <HomeServicesInclude />

      {/* 5. AI Strategy Development (dedicated light architectural section) */}
      <HomeAiStrategy />

      {/* 6. Digital Product Engineering (dedicated deep-navy reversed section) */}
      <HomeDigitalEngineering />

      {/* 7. Our Core Services: Future-Ready with Pinnacle Arc (scannable 2x2 grid) */}
      <HomeCoreServices />

      {/* 8. Partner with Us for AI Excellence (closing contact section) */}
      <HomePartnerCta />
    </main>
  );
}
