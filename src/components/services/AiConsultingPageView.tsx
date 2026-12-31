import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceCtaBlock from "@/components/services/ServiceCtaBlock";
import type { ServicePlatformPageData } from "@/types/service";

interface AiConsultingPageViewProps {
  data: ServicePlatformPageData;
}

export default function AiConsultingPageView({
  data,
}: AiConsultingPageViewProps) {
  return (
    <main>
      {/* 1. Compact Inner-Page Hero */}
      <ServiceHero
        eyebrow={data.hero.eyebrow}
        heading={data.hero.heading}
        subHeading={data.hero.subHeading}
        summary={data.hero.summary}
        image={data.hero.image}
        alt={data.hero.alt}
      />

      {/* 2. Consulting Roadmap Layout (Opportunity Identification -> Performance Optimization) */}
      <section className="bg-[#0B162C] py-[76px] lg:py-[100px]">
        <div className="site-container">
          <Reveal animation="fade-up" duration={700}>
            <div className="max-w-[740px] mb-12">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[2.5px] bg-[#ED1C24] rounded-full" />
                <span className="font-Rubik uppercase text-[12px] font-semibold tracking-[0.16em] text-[#93C5FD]">
                  Consulting Roadmap
                </span>
              </div>
              <h2 className="font-Gordita font-bold text-[30px] sm:text-[38px] leading-[1.18] tracking-[-0.02em] text-white">
                {data.hero.subHeading}
              </h2>
            </div>
          </Reveal>

          <div className="relative">
            {/* Horizontal roadmap connector on desktop */}
            <div
              className="hidden lg:block absolute top-5 left-0 right-0 h-[2px] bg-white/15"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-5 relative">
              {data.capabilities.map((stage, idx) => (
                <Reveal key={stage.title} animation="fade-up" delay={idx * 55} duration={700}>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="relative z-[2] w-10 h-10 rounded-full bg-[#004AAD] border-2 border-[#60A5FA] text-white font-Rubik text-[12px] font-semibold flex items-center justify-center shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="h-[2px] flex-1 bg-white/15 lg:hidden" />
                    </div>
                    <h3 className="font-Gordita font-semibold text-[18px] leading-[1.3] text-white mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.7] text-slate-300">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Editorial Sections with Clear Headings */}
      <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
        <div className="site-container space-y-12">
          {data.deepDives.map((item, idx) => (
            <Reveal key={item.title} animation="fade-up" delay={idx * 45} duration={700}>
              <article className="pb-12 border-b border-slate-200 last:border-b-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                <div className="lg:col-span-4">
                  <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#004AAD]">
                    {data.deepDiveSectionLabel}
                  </span>
                  <h2 className="mt-2 font-Gordita font-bold text-[26px] sm:text-[32px] leading-[1.2] text-[#0B162C]">
                    {item.title}
                  </h2>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-[16.5px] sm:text-[17.5px] leading-[1.82] text-[#334155]">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Full-Width Closing Pillars + CTA */}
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
              <Reveal key={pillar.title} animation="fade-up" delay={idx * 60} duration={700}>
                <div className="border-l-[3px] border-[#ED1C24] pl-5">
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
