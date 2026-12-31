import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import AiopsOperationsMap from "@/components/services/AiopsOperationsMap";
import ServiceCtaBlock from "@/components/services/ServiceCtaBlock";
import type { ServicePlatformPageData } from "@/types/service";

interface AiopsPageViewProps {
  data: ServicePlatformPageData;
}

export default function AiopsPageView({ data }: AiopsPageViewProps) {
  const allCapabilities = [...data.capabilities, ...data.deepDives];

  return (
    <main>
      {/* 1. Compact Page Title & Introduction */}
      <ServiceHero
        eyebrow={data.hero.eyebrow}
        heading={data.hero.heading}
        subHeading={data.hero.subHeading}
        summary={data.hero.summary}
        image={data.hero.image}
        alt={data.hero.alt}
      />

      {/* 2. Interactive Operations Map (Desktop Connected Map + Mobile Vertical Accordion) */}
      <AiopsOperationsMap
        items={allCapabilities}
        sectionTitle={data.hero.subHeading}
      />

      {/* 3. Value Pillars & CTA in Own Section Below the Map */}
      <section className="bg-[#F7F8FC] pt-[76px] lg:pt-[96px]">
        <div className="site-container">
          <Reveal animation="fade-up" duration={700}>
            <div className="max-w-[780px] mb-10">
              <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#004AAD] mb-3">
                {data.closing.eyebrow}
              </div>
              <h2 className="font-Gordita font-bold text-[28px] sm:text-[36px] leading-[1.2] text-[#0B162C]">
                {data.closing.heading}
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {data.closing.pillars.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                animation="fade-up"
                delay={idx * 60}
                duration={700}
              >
                <div className="border-t-[3px] border-[#004AAD] pt-5">
                  <h3 className="font-Gordita font-semibold text-[20px] leading-[1.3] text-[#0B162C] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.75] text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ServiceCtaBlock heading={data.closing.heading} />
    </main>
  );
}
