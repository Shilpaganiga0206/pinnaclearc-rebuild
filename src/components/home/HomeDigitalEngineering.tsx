import Image from "next/image";
import Reveal from "@/components/Reveal";
import { HOME_DIGITAL_ENGINEERING } from "@/data/homeContent";

export default function HomeDigitalEngineering() {
  return (
    <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left visual (light surface contrasting against deep navy AI Strategy band) */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <Reveal animation="fade-right" delay={100} duration={750}>
              <div className="p-3 sm:p-4 rounded-2xl bg-[#F7F8FC] border border-slate-200/80 shadow-[0_18px_48px_rgba(11,22,44,0.08)]">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0B162C]">
                  <Image
                    src={HOME_DIGITAL_ENGINEERING.image}
                    alt={HOME_DIGITAL_ENGINEERING.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right copy */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <Reveal animation="fade-left" duration={750}>
              <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#1D4ED8] mb-4">
                {HOME_DIGITAL_ENGINEERING.upperTitle}
              </div>
              <h2 className="font-Gordita font-bold text-[34px] sm:text-[40px] lg:text-[46px] leading-[1.15] tracking-[-0.02em] text-[#0B162C]">
                {HOME_DIGITAL_ENGINEERING.heading}
              </h2>
              <div className="h-[3px] w-14 bg-[#0B162C] my-6 rounded-full" />
              <p className="text-[17px] sm:text-[18px] leading-[1.82] text-[#334155]">
                {HOME_DIGITAL_ENGINEERING.description}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
