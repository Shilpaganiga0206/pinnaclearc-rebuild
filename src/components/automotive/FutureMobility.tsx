import Image from "next/image";
import Reveal from "@/components/Reveal";
import { FUTURE_MOBILITY } from "@/data/automotiveContent";

export default function FutureMobility() {
  return (
    <section className="bg-white py-[76px] lg:py-[100px]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left copy */}
          <div className="lg:col-span-6">
            <Reveal animation="fade-right" duration={750}>
              <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#1D4ED8] mb-4">
                {FUTURE_MOBILITY.eyebrow}
              </div>
              <h2 className="font-Gordita font-bold text-[34px] sm:text-[40px] lg:text-[46px] leading-[1.15] tracking-[-0.02em] text-[#0B162C]">
                {FUTURE_MOBILITY.heading}
              </h2>
              <div className="h-[3px] w-14 bg-[#0B162C] my-6 rounded-full" />
              <p className="text-[17px] sm:text-[18px] leading-[1.8] text-[#334155]">
                {FUTURE_MOBILITY.description}
              </p>

              <ul className="list-none p-0 m-0 mt-7 space-y-3">
                {FUTURE_MOBILITY.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[16px] text-[#0B162C]"
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#1D4ED8] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right visual */}
          <div className="lg:col-span-6">
            <Reveal animation="fade-left" delay={100} duration={750}>
              <div className="p-3 sm:p-4 rounded-2xl bg-[#F7F8FC] border border-slate-200/80 shadow-[0_18px_48px_rgba(11,22,44,0.08)]">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100">
                  <Image
                    src={FUTURE_MOBILITY.image}
                    alt={FUTURE_MOBILITY.imageAlt}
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
  );
}
