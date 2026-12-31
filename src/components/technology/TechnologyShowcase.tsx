import Image from "next/image";
import Reveal from "@/components/Reveal";
import { TECHNOLOGY_DELIVERED } from "@/data/technologyContent";

export default function TechnologyShowcase() {
  const coreThree = TECHNOLOGY_DELIVERED.cards.slice(0, 3);
  const supportingTwo = TECHNOLOGY_DELIVERED.cards.slice(3, 5);

  return (
    <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
      <div className="site-container">
        {/* Asymmetrical large technology visual + bold title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-5">
            <Reveal animation="fade-right" duration={700}>
              <h2 className="font-Gordita font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.12] tracking-[-0.025em] text-[#0B162C]">
                {TECHNOLOGY_DELIVERED.heading}
              </h2>
              <div className="h-[3px] w-14 bg-[#1D4ED8] mt-6 rounded-full" />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal animation="fade-left" delay={80} duration={750}>
              <div className="p-2.5 sm:p-3 rounded-2xl bg-[#0B162C] shadow-[0_24px_60px_rgba(11,22,44,0.16)]">
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#0F1E3A]">
                  <Image
                    src={TECHNOLOGY_DELIVERED.image}
                    alt={TECHNOLOGY_DELIVERED.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Structured 3-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {coreThree.map((card, idx) => (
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
                <p className="text-[15.5px] leading-[1.75] text-[#475569]">
                  {card.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Supporting 2-column horizontal row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {supportingTwo.map((card, idx) => (
            <Reveal
              key={card.title}
              animation="fade-up"
              delay={idx * 70}
              duration={700}
              className="flex"
            >
              <article className="w-full rounded-xl bg-white border border-slate-200/90 border-l-[4px] border-l-[#1D4ED8] p-7 lg:p-8 shadow-[0_6px_22px_rgba(11,22,44,0.04)]">
                <span className="font-Rubik text-[11.5px] font-semibold tracking-[0.14em] text-[#1D4ED8]">
                  {String(idx + 4).padStart(2, "0")}
                </span>
                <h3 className="mt-1.5 mb-2.5 font-Gordita font-semibold text-[20px] leading-[1.3] text-[#0B162C]">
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
