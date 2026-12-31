import Image from "next/image";
import Reveal from "@/components/Reveal";
import { HEALTHCARE_INNOVATION } from "@/data/healthcareContent";

export default function TelehealthFeatured() {
  const telehealthCard = HEALTHCARE_INNOVATION.cards[4];

  return (
    <section className="bg-[#0B162C] py-[76px] lg:py-[104px]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left visual */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <Reveal animation="fade-right" delay={100} duration={750}>
              <div className="p-2.5 sm:p-4 rounded-2xl bg-[#11203D] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.34)]">
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#0F1E3A]">
                  <Image
                    src="/images/industries/hc-telehealth-featured.svg"
                    alt="Telehealth virtual consultation display with live remote patient monitoring telemetry"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right featured copy */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <Reveal animation="fade-left" duration={750}>
              <h2 className="font-Gordita font-bold text-[34px] sm:text-[40px] lg:text-[46px] leading-[1.15] tracking-[-0.02em] text-white">
                {telehealthCard.title}
              </h2>
              <div className="h-[3px] w-14 bg-[#3B82F6] my-6 rounded-full" />
              <p className="text-[17px] sm:text-[18px] leading-[1.82] text-slate-300">
                {telehealthCard.description}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
