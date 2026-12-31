import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceCtaBlock from "@/components/services/ServiceCtaBlock";
import type { ServicePlatformPageData } from "@/types/service";

interface AiAgentPageViewProps {
  data: ServicePlatformPageData;
}

export default function AiAgentPageView({ data }: AiAgentPageViewProps) {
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

      {/* 2. Simple Agent Workflow Diagram Near the Introduction */}
      <section className="bg-[#0B162C] py-[72px] lg:py-[92px]">
        <div className="site-container">
          <Reveal animation="fade-up" duration={700}>
            <div className="max-w-[740px] mb-10">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[2.5px] bg-[#ED1C24] rounded-full" />
                <span className="font-Rubik uppercase text-[12px] font-semibold tracking-[0.16em] text-[#93C5FD]">
                  Agent Execution Loop
                </span>
              </div>
              <h2 className="font-Gordita font-bold text-[30px] sm:text-[38px] leading-[1.18] tracking-[-0.02em] text-white">
                {data.hero.subHeading}
              </h2>
            </div>
          </Reveal>

          {/* Horizontal workflow diagram on desktop, stacked on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.capabilities.map((step, idx) => (
              <Reveal key={step.title} animation="fade-up" delay={idx * 55} duration={700}>
                <div className="relative rounded-xl bg-[#11203D] border border-white/10 p-6 lg:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#004AAD] text-white font-Rubik text-[12px] font-semibold">
                        {idx + 1}
                      </span>
                      {idx < data.capabilities.length - 1 && (
                        <span className="hidden lg:inline-block text-[#60A5FA] text-[13px] font-Rubik tracking-wider">
                          →
                        </span>
                      )}
                    </div>
                    <h3 className="font-Gordita font-semibold text-[19px] leading-[1.3] text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.72] text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Vertical Flow Beneath the Diagram */}
      <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
        <div className="site-container">
          <div className="max-w-[920px] mx-auto">
            <Reveal animation="fade-up" duration={700}>
              <div className="mb-12">
                <span className="font-Rubik uppercase text-[12px] font-semibold tracking-[0.16em] text-[#004AAD]">
                  {data.deepDiveSectionLabel}
                </span>
                <h2 className="mt-2 font-Gordita font-bold text-[32px] sm:text-[38px] leading-[1.18] tracking-[-0.02em] text-[#0B162C]">
                  {data.hero.heading}
                </h2>
              </div>
            </Reveal>

            <div className="relative pl-8 sm:pl-12 border-l-2 border-[#004AAD]/25 space-y-10">
              {data.deepDives.map((item, idx) => (
                <Reveal key={item.title} animation="fade-up" delay={idx * 60} duration={700}>
                  <article className="relative">
                    <span className="absolute -left-[41px] sm:-left-[57px] top-1 w-4 h-4 rounded-full bg-[#004AAD] ring-4 ring-white" />
                    <h3 className="font-Gordita font-bold text-[22px] sm:text-[26px] leading-[1.28] text-[#0B162C] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[16px] sm:text-[16.5px] leading-[1.82] text-[#334155]">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Value Pillars & CTA */}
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {data.closing.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} animation="fade-up" delay={idx * 60} duration={700}>
                <div className="border-t-[3px] border-[#ED1C24] pt-5">
                  <h3 className="font-Gordita font-semibold text-[20px] leading-[1.3] text-[#0B162C] mb-2.5">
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
