import Image from "next/image";
import Reveal from "@/components/Reveal";
import { EDU_LEARNING_EXCELLENCE } from "@/data/eduLearningContent";

export default function EduLearningExcellence() {
  return (
    <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
      <div className="site-container">
        {/* Editorial lead split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          <div className="lg:col-span-6">
            <Reveal animation="fade-right" duration={750}>
              <h2 className="font-Gordita font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.12] tracking-[-0.025em] text-[#0B162C]">
                {EDU_LEARNING_EXCELLENCE.heading}
              </h2>
              <div className="h-[3px] w-14 bg-[#1D4ED8] my-6 rounded-full" />
              <p className="text-[16.5px] sm:text-[17.5px] leading-[1.8] text-[#334155]">
                {EDU_LEARNING_EXCELLENCE.description}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal animation="fade-left" delay={80} duration={750}>
              <div className="p-3 sm:p-4 rounded-2xl bg-[#F7F8FC] border border-slate-200/80 shadow-[0_20px_52px_rgba(11,22,44,0.08)]">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0B162C]">
                  <Image
                    src={EDU_LEARNING_EXCELLENCE.image}
                    alt={EDU_LEARNING_EXCELLENCE.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 3-column e-learning capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EDU_LEARNING_EXCELLENCE.cards.map((card, idx) => (
            <Reveal
              key={card.title}
              animation="fade-up"
              delay={idx * 65}
              duration={700}
              className="flex"
            >
              <article className="w-full rounded-xl bg-[#F7F8FC] border border-slate-200/85 border-t-[3px] border-t-[#0B162C] p-7 lg:p-8 shadow-[0_4px_18px_rgba(11,22,44,0.03)] transition-all duration-200 hover:bg-white hover:border-t-[#1D4ED8] hover:shadow-[0_14px_34px_rgba(11,22,44,0.08)]">
                <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#1D4ED8]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 mb-3 font-Gordita font-semibold text-[21px] leading-[1.3] text-[#0B162C]">
                  {card.title}
                </h3>
                <p className="text-[15.5px] leading-[1.78] text-[#475569]">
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
