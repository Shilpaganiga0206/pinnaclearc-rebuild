import Image from "next/image";
import Reveal from "@/components/Reveal";
import { HEALTHCARE_FEATURE_BLOCKS } from "@/data/healthcareContent";

export default function HealthcareEditorialSplits() {
  const [engagement, innovation] = HEALTHCARE_FEATURE_BLOCKS;

  return (
    <div>
      {/* Patient Engagement: Off-white asymmetrical 5/7 split */}
      <section className="bg-[#F7F8FC] py-[76px] lg:py-[100px] border-b border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <Reveal animation="fade-right" duration={750}>
                <h2 className="font-Gordita font-bold text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.16] tracking-[-0.02em] text-[#0B162C]">
                  {engagement.heading}
                </h2>
                <div className="h-[3px] w-14 bg-[#0B162C] my-6 rounded-full" />
                <p className="text-[17px] sm:text-[18px] leading-[1.82] text-[#334155]">
                  {engagement.description}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal animation="fade-left" delay={100} duration={750}>
                <div className="p-3 sm:p-4 rounded-2xl bg-[#0B162C] shadow-[0_24px_60px_rgba(11,22,44,0.16)]">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#11203D]">
                    <Image
                      src={engagement.image}
                      alt={engagement.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation That Drives Healthcare Forward: White asymmetrical 7/5 split */}
      <section className="bg-white py-[76px] lg:py-[100px]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <Reveal animation="fade-right" delay={100} duration={750}>
                <div className="p-3 sm:p-4 rounded-2xl bg-[#F7F8FC] border border-slate-200/80 shadow-[0_18px_48px_rgba(11,22,44,0.08)]">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100">
                    <Image
                      src="/images/industries/hc-clinical-ai.svg"
                      alt="Clinical AI diagnostics interface presenting medical insights and analytical trends"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <Reveal animation="fade-left" duration={750}>
                <h2 className="font-Gordita font-bold text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.16] tracking-[-0.02em] text-[#0B162C]">
                  {innovation.heading}
                </h2>
                <div className="h-[3px] w-14 bg-[#1D4ED8] my-6 rounded-full" />
                <p className="text-[17px] sm:text-[18px] leading-[1.82] text-[#334155]">
                  {innovation.description}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
