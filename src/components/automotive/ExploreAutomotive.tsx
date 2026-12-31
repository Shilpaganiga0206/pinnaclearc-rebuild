import Reveal from "@/components/Reveal";
import { EXPLORE_AUTOMOTIVE } from "@/data/automotiveContent";

export default function ExploreAutomotive() {
  return (
    <section className="bg-[#F7F8FC] py-[76px] lg:py-[100px] border-b border-slate-200/70">
      <div className="site-container">
        <Reveal animation="fade-up" duration={700}>
          <div className="max-w-[700px] mb-12">
            <h2 className="font-Gordita font-bold text-[34px] sm:text-[40px] lg:text-[44px] leading-[1.18] tracking-[-0.02em] text-[#0B162C]">
              {EXPLORE_AUTOMOTIVE.heading}
            </h2>
            <div className="h-[3px] w-14 bg-[#1D4ED8] my-5 rounded-full" />
            <p className="text-[17.5px] sm:text-[18.5px] leading-[1.7] text-[#475569]">
              {EXPLORE_AUTOMOTIVE.subText}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPLORE_AUTOMOTIVE.cards.map((card, idx) => (
            <Reveal
              key={card.title}
              animation="fade-up"
              duration={700}
              delay={idx * 70}
              className="flex"
            >
              <article className="w-full rounded-xl bg-white border border-slate-200/85 border-t-[3px] border-t-[#0B162C] p-7 lg:p-8 shadow-[0_6px_22px_rgba(11,22,44,0.04)] transition-all duration-200 hover:border-t-[#1D4ED8] hover:shadow-[0_14px_34px_rgba(11,22,44,0.08)]">
                <div className="w-12 h-12 rounded-lg bg-[#F7F8FC] border border-slate-200/80 p-2 flex items-center justify-center shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.icon}
                    alt={card.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="mt-5 mb-3 font-Gordita font-semibold text-[20px] leading-[1.35] text-[#0B162C]">
                  {card.title}
                </h3>
                <p className="text-[15.5px] leading-[1.75] text-[#475569]">
                  {card.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
