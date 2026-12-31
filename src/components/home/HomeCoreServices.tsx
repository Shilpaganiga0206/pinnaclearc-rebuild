import Reveal from "@/components/Reveal";
import { HOME_CORE_SERVICES } from "@/data/homeContent";

export default function HomeCoreServices() {
  return (
    <section className="bg-white py-[88px] lg:py-[116px]">
      <div className="site-container">
        {/* Top split heading + tagline */}
        <Reveal animation="fade-up" duration={700}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 mb-12 border-b border-slate-200">
            <div className="lg:col-span-6">
              <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#0F4C97] mb-3">
                {HOME_CORE_SERVICES.upperTitle}
              </div>
              <h2 className="font-Gordita font-bold text-[36px] sm:text-[44px] lg:text-[50px] leading-[1.1] tracking-[-0.03em] text-[#08204A]">
                {HOME_CORE_SERVICES.heading}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] sm:text-[18px] leading-[1.75] text-[#475569] lg:pl-8 lg:border-l-[3px] lg:border-[#E11D2E]">
                {HOME_CORE_SERVICES.tagline}
              </p>
            </div>
          </div>
        </Reveal>

        {/* 4 architectural vertical columns separated by hairline rules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-8 sm:gap-y-10 lg:gap-0 lg:divide-x divide-slate-200">
          {HOME_CORE_SERVICES.pillars.map((pillar, idx) => (
            <Reveal
              key={pillar.title}
              animation="fade-up"
              delay={idx * 70}
              duration={700}
              className="flex"
            >
              <div
                className={`w-full py-6 sm:py-2 ${
                  idx === 0
                    ? "lg:pr-7"
                    : idx === 3
                    ? "lg:pl-7"
                    : "lg:px-7"
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-Gordita text-[32px] font-bold leading-none text-[#0F4C97]/25">
                    {pillar.accentLabel}
                  </span>
                  <span className="w-6 h-[2px] bg-[#E11D2E] rounded-full" />
                </div>

                <h3 className="font-Gordita text-[19px] font-semibold leading-[1.35] text-[#08204A] min-h-[52px]">
                  {pillar.title}
                </h3>

                <ul className="mt-5 space-y-3 list-none p-0 m-0">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[15px] text-[#334155]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E11D2E] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
