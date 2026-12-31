import Image from "next/image";
import Reveal from "@/components/Reveal";
import { HEALTHCARE_INNOVATION } from "@/data/healthcareContent";

export default function HealthcareEditorial() {
  const leadCard = HEALTHCARE_INNOVATION.cards[0];
  const midCards = HEALTHCARE_INNOVATION.cards.slice(1, 4);

  return (
    <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
      <div className="site-container">
        {/* Editorial lead split with clinical photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          <div className="lg:col-span-6">
            <Reveal animation="fade-right" duration={750}>
              <h2 className="font-Gordita font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.12] tracking-[-0.025em] text-[#0B162C]">
                {HEALTHCARE_INNOVATION.heading}
              </h2>
              <div className="h-[3px] w-14 bg-[#1D4ED8] my-6 rounded-full" />

              <div className="border-l-[4px] border-[#0B162C] pl-6 py-1">
                <h3 className="font-Gordita font-semibold text-[21px] leading-[1.3] text-[#0B162C] mb-3">
                  {leadCard.title}
                </h3>
                <p className="text-[16px] leading-[1.8] text-[#334155]">
                  {leadCard.description}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal animation="fade-left" delay={80} duration={750}>
              <div className="p-3 sm:p-4 rounded-2xl bg-[#F7F8FC] border border-slate-200/80 shadow-[0_20px_52px_rgba(11,22,44,0.08)]">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0B162C]">
                  <Image
                    src="/images/home/poss-healthcare.jpg"
                    alt="Doctor and clinical researcher examining digital diagnostic imaging in a modern hospital laboratory"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 3-column clinical capabilities row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {midCards.map((card, idx) => (
            <Reveal
              key={card.title}
              animation="fade-up"
              delay={idx * 65}
              duration={700}
              className="flex"
            >
              <article className="w-full rounded-xl bg-[#F7F8FC] border border-slate-200/85 border-t-[3px] border-t-[#1D4ED8] p-7 lg:p-8 shadow-[0_4px_18px_rgba(11,22,44,0.03)] transition-all duration-200 hover:bg-white hover:border-t-[#0B162C] hover:shadow-[0_14px_34px_rgba(11,22,44,0.08)]">
                <div className="w-11 h-11 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.icon}
                    alt={card.title}
                    className="w-5 h-5 object-contain"
                  />
                </div>
                <h3 className="mt-5 mb-3 font-Gordita font-semibold text-[20px] leading-[1.32] text-[#0B162C]">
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
