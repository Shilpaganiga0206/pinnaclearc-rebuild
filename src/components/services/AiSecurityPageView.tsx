import Image from "next/image";
import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceCtaBlock from "@/components/services/ServiceCtaBlock";
import type { ServiceSolutionPageData } from "@/types/service";

interface AiSecurityPageViewProps {
  data: ServiceSolutionPageData;
}

export default function AiSecurityPageView({ data }: AiSecurityPageViewProps) {
  const [endToEnd, smarterSafer] = data.highlights;

  return (
    <main>
      {/* 1. Compact Split Introduction with Layered Security Visual */}
      <ServiceHero
        eyebrow={data.hero.eyebrow}
        heading={data.hero.heading}
        subHeading={data.hero.subHeading}
        image={data.hero.image}
        alt={data.hero.alt}
      />

      {/* 2. Split Defense Overview with Layered Security Visual */}
      <section className="bg-[#0B162C] py-[76px] lg:py-[100px]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-8">
              <Reveal animation="fade-right" duration={700}>
                <div className="border-l-[3px] border-[#3B82F6] pl-6">
                  <h2 className="font-Gordita font-bold text-[24px] sm:text-[28px] leading-[1.25] text-white mb-3">
                    {endToEnd.title}
                  </h2>
                  <p className="text-[16px] leading-[1.8] text-slate-300">
                    {endToEnd.description}
                  </p>
                </div>
              </Reveal>

              <Reveal animation="fade-right" delay={75} duration={700}>
                <div className="border-l-[3px] border-[#ED1C24] pl-6">
                  <h2 className="font-Gordita font-bold text-[24px] sm:text-[28px] leading-[1.25] text-white mb-3">
                    {smarterSafer.title}
                  </h2>
                  <p className="text-[16px] leading-[1.8] text-slate-300">
                    {smarterSafer.description}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal animation="fade-left" duration={750}>
                <div className="p-3 sm:p-4 rounded-2xl bg-[#11203D] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.34)]">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0F1E3A]">
                    <Image
                      src="/images/services/ai-security.svg"
                      alt="Layered AI security architecture shield"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Open Vertical List for Threat Detection, Data Privacy, Adversarial Defense, IAM, Governance */}
      <section className="bg-white py-[76px] lg:py-[100px]">
        <div className="site-container">
          <div className="max-w-[920px] mx-auto">
            <Reveal animation="fade-up" duration={700}>
              <h2 className="font-Gordita font-bold text-[32px] sm:text-[40px] leading-[1.15] tracking-[-0.02em] text-[#0B162C] mb-12">
                {data.expertiseHeading}
              </h2>
            </Reveal>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {data.expertiseItems.map((item, idx) => (
                <Reveal key={item.title} animation="fade-up" delay={idx * 50} duration={700}>
                  <article className="py-8 sm:py-10 flex flex-col sm:flex-row gap-4 sm:gap-10 items-start">
                    <span className="font-Rubik text-[13px] font-semibold tracking-[0.14em] text-[#004AAD] shrink-0 pt-1.5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-Gordita font-bold text-[22px] sm:text-[26px] leading-[1.28] text-[#0B162C] mb-3">
                        {item.title}
                      </h3>
                      <p className="text-[16px] sm:text-[17px] leading-[1.82] text-[#334155]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Closing CTA */}
      <ServiceCtaBlock heading={data.closingBanner} />
    </main>
  );
}
