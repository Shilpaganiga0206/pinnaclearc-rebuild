import Image from "next/image";
import Reveal from "@/components/Reveal";
import { DRIVING_INNOVATION } from "@/data/automotiveContent";

export default function DrivingInnovation() {
  const firstTwoPillars = DRIVING_INNOVATION.pillars.slice(0, 2);

  return (
    <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
      <div className="site-container">
        {/* Asymmetrical 7/5 wide vehicle engineering split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <Reveal animation="fade-right" duration={750}>
              <div className="p-2.5 sm:p-3.5 rounded-2xl bg-[#0B162C] shadow-[0_24px_60px_rgba(11,22,44,0.16)]">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#11203D]">
                  <Image
                    src={DRIVING_INNOVATION.image}
                    alt={DRIVING_INNOVATION.imageAlt}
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
              <h2 className="font-Gordita font-bold text-[34px] sm:text-[40px] lg:text-[46px] leading-[1.14] tracking-[-0.02em] text-[#0B162C]">
                {DRIVING_INNOVATION.headingHighlight}{" "}
                {DRIVING_INNOVATION.headingRest}
              </h2>
              <div className="h-[3px] w-14 bg-[#1D4ED8] my-6 rounded-full" />
              <p className="text-[17px] sm:text-[18px] leading-[1.82] text-[#334155]">
                {DRIVING_INNOVATION.description}
              </p>
            </Reveal>
          </div>
        </div>

        {/* 2-column alternating capability band (3rd pillar is featured full-width EV section below) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {firstTwoPillars.map((pillar, idx) => (
            <Reveal
              key={pillar.title}
              animation="fade-up"
              delay={idx * 70}
              duration={700}
              className="flex"
            >
              <article className="w-full rounded-xl bg-[#F7F8FC] border border-slate-200/85 border-l-[4px] border-l-[#0B162C] p-7 lg:p-9 shadow-[0_4px_18px_rgba(11,22,44,0.03)] transition-all duration-200 hover:bg-white hover:border-l-[#1D4ED8] hover:shadow-[0_14px_34px_rgba(11,22,44,0.08)]">
                <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#1D4ED8]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2.5 mb-3.5 font-Gordita font-semibold text-[22px] leading-[1.3] text-[#0B162C]">
                  {pillar.title}
                </h3>
                <p className="text-[16px] leading-[1.78] text-[#475569]">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
