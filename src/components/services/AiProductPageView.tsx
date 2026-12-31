import Image from "next/image";
import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceCtaBlock from "@/components/services/ServiceCtaBlock";
import type { ServicePlatformPageData } from "@/types/service";

interface AiProductPageViewProps {
  data: ServicePlatformPageData;
}

const EDITORIAL_VISUALS = [
  {
    src: "/images/services/ai-consulting.svg",
    alt: "AI strategy roadmap and product opportunity discovery",
  },
  {
    src: "/images/services/custom-ai-ml.svg",
    alt: "Custom neural network and machine learning model architecture",
  },
  {
    src: "/images/services/ai-product-development.svg",
    alt: "End-to-end AI product interface and lifecycle telemetry",
  },
  {
    src: "/images/services/aiops.svg",
    alt: "Real-time data engineering pipeline and analytics stream",
  },
  {
    src: "/images/services/generative-ai.svg",
    alt: "Scalable AI deployment across web, mobile, and cloud",
  },
];

export default function AiProductPageView({ data }: AiProductPageViewProps) {
  return (
    <main>
      {/* 1. Editorial Hero with Product Visual Beside Introduction */}
      <ServiceHero
        eyebrow={data.hero.eyebrow}
        heading={data.hero.heading}
        subHeading={data.hero.subHeading}
        summary={data.hero.summary}
        image={data.hero.image}
        alt={data.hero.alt}
      />

      {/* 2. Compact Product Capabilities Strip (Editorial 2-column prose list, no card grid) */}
      <section className="bg-white py-[68px] lg:py-[88px] border-b border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {data.capabilities.map((item, idx) => (
              <Reveal key={item.title} animation="fade-up" delay={idx * 45} duration={700}>
                <div className="border-l-[3px] border-[#004AAD] pl-5">
                  <h2 className="font-Gordita font-semibold text-[20px] leading-[1.3] text-[#0B162C] mb-2">
                    {item.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.75] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Wide Alternating Image-and-Text Editorial Sections */}
      <div>
        {data.deepDives.map((item, idx) => {
          const isDark = idx % 2 === 1;
          const imageOnLeft = idx % 2 === 0;
          const visual = EDITORIAL_VISUALS[idx % EDITORIAL_VISUALS.length];

          return (
            <section
              key={item.title}
              className={`py-[76px] lg:py-[100px] ${
                isDark
                  ? "bg-[#0B162C]"
                  : "bg-[#F7F8FC] border-b border-slate-200/70"
              }`}
            >
              <div className="site-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  <div
                    className={`lg:col-span-6 ${
                      imageOnLeft ? "order-2 lg:order-1" : "order-2"
                    }`}
                  >
                    <Reveal
                      animation={imageOnLeft ? "fade-right" : "fade-left"}
                      duration={750}
                    >
                      <div
                        className={`p-3 sm:p-4 rounded-2xl ${
                          isDark
                            ? "bg-[#11203D] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.32)]"
                            : "bg-white border border-slate-200/80 shadow-[0_18px_48px_rgba(11,22,44,0.08)]"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0F1E3A]">
                          <Image
                            src={visual.src}
                            alt={visual.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </Reveal>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      imageOnLeft ? "order-1 lg:order-2" : "order-1"
                    }`}
                  >
                    <Reveal
                      animation={imageOnLeft ? "fade-left" : "fade-right"}
                      duration={750}
                    >
                      {item.eyebrow && (
                        <div
                          className={`font-Rubik uppercase text-[12px] font-semibold tracking-[0.16em] mb-3 ${
                            isDark ? "text-[#93C5FD]" : "text-[#004AAD]"
                          }`}
                        >
                          {item.eyebrow}
                        </div>
                      )}
                      <h2
                        className={`font-Gordita font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] ${
                          isDark ? "text-white" : "text-[#0B162C]"
                        }`}
                      >
                        {item.title}
                      </h2>
                      <div
                        className={`h-[3px] w-14 my-6 rounded-full ${
                          isDark ? "bg-[#3B82F6]" : "bg-[#ED1C24]"
                        }`}
                      />
                      <p
                        className={`text-[16.5px] sm:text-[17.5px] leading-[1.82] ${
                          isDark ? "text-slate-300" : "text-[#334155]"
                        }`}
                      >
                        {item.description}
                      </p>
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 4. Editorial Value Pillars + CTA */}
      <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
        <div className="site-container">
          <Reveal animation="fade-up" duration={700}>
            <div className="max-w-[780px] mb-12">
              <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#004AAD] mb-3">
                {data.closing.eyebrow}
              </div>
              <h2 className="font-Gordita font-bold text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] text-[#0B162C]">
                {data.closing.heading}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {data.closing.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} animation="fade-up" delay={idx * 65} duration={700}>
                <div className="pt-6 border-t-[3px] border-[#004AAD]">
                  <h3 className="font-Gordita font-semibold text-[20px] leading-[1.3] text-[#0B162C] mb-3">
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
