import Image from "next/image";
import Reveal from "@/components/Reveal";
import { HOME_AI_STRATEGY } from "@/data/homeContent";

export default function HomeAiStrategy() {
  return (
    <section
      id="product"
      className="bg-[#0B162C] py-[76px] lg:py-[100px]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left copy */}
          <div className="lg:col-span-5">
            <Reveal animation="fade-right" duration={750}>
              <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#60A5FA] mb-4">
                {HOME_AI_STRATEGY.upperTitle}
              </div>
              <h2 className="font-Gordita font-bold text-[34px] sm:text-[40px] lg:text-[46px] leading-[1.15] tracking-[-0.02em] text-white">
                {HOME_AI_STRATEGY.heading}
              </h2>
              <div className="h-[3px] w-14 bg-[#3B82F6] my-6 rounded-full" />
              <p className="text-[17px] sm:text-[18px] leading-[1.82] text-slate-300">
                {HOME_AI_STRATEGY.description}
              </p>
            </Reveal>
          </div>

          {/* Right framed architectural visual */}
          <div className="lg:col-span-7">
            <Reveal animation="fade-left" delay={100} duration={750}>
              <div className="p-3 sm:p-4 rounded-2xl bg-[#11203D] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.32)]">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0F1E3A]">
                  <Image
                    src={HOME_AI_STRATEGY.image}
                    alt={HOME_AI_STRATEGY.imageAlt}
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
