import Image from "next/image";
import Reveal from "@/components/Reveal";
import { DRIVING_INNOVATION } from "@/data/automotiveContent";

export default function ElectricMobilityFeatured() {
  const evPillar = DRIVING_INNOVATION.pillars[2];

  return (
    <section className="bg-[#0B162C] py-[76px] lg:py-[104px]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left copy */}
          <div className="lg:col-span-5">
            <Reveal animation="fade-right" duration={750}>
              <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#60A5FA]">
                03
              </span>
              <h2 className="mt-3 font-Gordita font-bold text-[34px] sm:text-[40px] lg:text-[46px] leading-[1.15] tracking-[-0.02em] text-white">
                {evPillar.title}
              </h2>
              <div className="h-[3px] w-14 bg-[#3B82F6] my-6 rounded-full" />
              <p className="text-[17px] sm:text-[18px] leading-[1.82] text-slate-300">
                {evPillar.description}
              </p>
            </Reveal>
          </div>

          {/* Right featured EV architecture visual */}
          <div className="lg:col-span-7">
            <Reveal animation="fade-left" delay={100} duration={750}>
              <div className="p-2.5 sm:p-4 rounded-2xl bg-[#11203D] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.34)]">
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#0F1E3A]">
                  <Image
                    src="/images/industries/auto-ev-featured.svg"
                    alt="Electric vehicle battery architecture and vehicle-to-everything mobility network"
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
  );
}
