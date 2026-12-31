import Image from "next/image";
import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceCtaBlock from "@/components/services/ServiceCtaBlock";
import type { ServiceSolutionPageData } from "@/types/service";

interface GenerativeAiPageViewProps {
  data: ServiceSolutionPageData;
}

const SUPPORTING_VISUALS = [
  {
    src: "/images/services/ai-product-development.svg",
    alt: "Text generation and brand-aligned automation",
  },
  {
    src: "/images/services/image-based-ai.svg",
    alt: "Image, audio, and video generative synthesis",
  },
  {
    src: "/images/services/aiops.svg",
    alt: "AI code generation and IDE workflow acceleration",
  },
  {
    src: "/images/services/custom-ai-ml.svg",
    alt: "Privacy-preserving synthetic data generation",
  },
];

export default function GenerativeAiPageView({
  data,
}: GenerativeAiPageViewProps) {
  const [automationHighlight, conversationalHighlight] = data.highlights;
  const [featuredItem, ...supportingItems] = data.expertiseItems;

  return (
    <main>
      {/* 1. Compact Inner-Page Hero */}
      <ServiceHero
        eyebrow={data.hero.eyebrow}
        heading={data.hero.heading}
        subHeading={data.hero.subHeading}
        image={data.hero.image}
        alt={data.hero.alt}
      />

      {/* 2. Gallery-Led Showcase: 1 Featured Visual + 4 Supporting Visual Tiles */}
      <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
        <div className="site-container">
          <Reveal animation="fade-up" duration={700}>
            <div className="max-w-[760px] mb-12">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[2.5px] bg-[#ED1C24] rounded-full" />
                <span className="font-Rubik uppercase text-[12px] font-semibold tracking-[0.16em] text-[#004AAD]">
                  Visual Gallery
                </span>
              </div>
              <h2 className="font-Gordita font-bold text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.15] tracking-[-0.02em] text-[#0B162C]">
                {data.expertiseHeading}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured Visual + Content */}
            <div className="lg:col-span-6 flex">
              <Reveal animation="fade-right" duration={750} className="flex w-full">
                <article className="w-full rounded-2xl bg-[#0B162C] border border-white/10 p-5 sm:p-7 flex flex-col justify-between shadow-[0_24px_60px_rgba(11,22,44,0.14)]">
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#11203D] mb-6">
                    <Image
                      src="/images/services/generative-ai.svg"
                      alt={featuredItem.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-Gordita font-bold text-[24px] sm:text-[28px] leading-[1.25] text-white mb-3">
                      {featuredItem.title}
                    </h3>
                    <p className="text-[16px] leading-[1.8] text-slate-300">
                      {featuredItem.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            </div>

            {/* 4 Supporting Visual Tiles */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {supportingItems.map((item, idx) => {
                const visual = SUPPORTING_VISUALS[idx % SUPPORTING_VISUALS.length];
                return (
                  <Reveal
                    key={item.title}
                    animation="fade-up"
                    delay={idx * 60}
                    duration={700}
                    className="flex"
                  >
                    <article className="w-full rounded-xl bg-[#F7F8FC] border border-slate-200/85 p-4 sm:p-5 flex flex-col transition-all duration-200 hover:bg-white hover:shadow-[0_14px_34px_rgba(11,22,44,0.08)]">
                      <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#0B162C] mb-4">
                        <Image
                          src={visual.src}
                          alt={visual.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 25vw"
                          className="object-cover"
                        />
                      </div>
                      <h3 className="font-Gordita font-semibold text-[18px] leading-[1.3] text-[#0B162C]">
                        {item.title}
                      </h3>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dedicated Longer Explanations Space Below */}
      <section className="bg-[#F7F8FC] py-[76px] lg:py-[100px] border-b border-slate-200/70">
        <div className="site-container space-y-12">
          {/* Lead two highlights */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-200">
            <div className="lg:col-span-5">
              <Reveal animation="fade-right" duration={700}>
                <h2 className="font-Gordita font-bold text-[28px] sm:text-[34px] leading-[1.2] text-[#0B162C] mb-4">
                  {automationHighlight.title}
                </h2>
                <p className="text-[16.5px] leading-[1.8] text-[#334155]">
                  {automationHighlight.description}
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal animation="fade-left" delay={70} duration={700}>
                <h2 className="font-Gordita font-bold text-[28px] sm:text-[34px] leading-[1.2] text-[#0B162C] mb-4">
                  {conversationalHighlight.title}
                </h2>
                <p className="text-[16.5px] leading-[1.8] text-[#334155]">
                  {conversationalHighlight.description}
                </p>
              </Reveal>
            </div>
          </div>

          {/* Detailed explanations for each supporting capability */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {supportingItems.map((item, idx) => (
              <Reveal
                key={item.title}
                animation="fade-up"
                delay={idx * 55}
                duration={700}
              >
                <div className="border-l-[3px] border-[#004AAD] pl-6">
                  <h3 className="font-Gordita font-semibold text-[21px] leading-[1.3] text-[#0B162C] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[16px] leading-[1.8] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Closing CTA */}
      <ServiceCtaBlock heading={data.closingBanner} />
    </main>
  );
}
