import Image from "next/image";
import Reveal from "@/components/Reveal";
import { HOME_FUTURE_POSSIBILITIES } from "@/data/homeContent";

export default function HomeFuturePossibilities() {
  return (
    <section className="bg-[#F7F8FC] py-[76px] lg:py-[100px] border-b border-slate-200/70">
      <div className="site-container">
        <Reveal animation="fade-up" duration={700}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <h2 className="font-Gordita font-bold text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] text-[#0B162C] max-w-[560px]">
              {HOME_FUTURE_POSSIBILITIES.heading}
            </h2>
            <div className="h-[3px] w-14 bg-[#0B162C] shrink-0 md:mb-3 rounded-full" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOME_FUTURE_POSSIBILITIES.items.map((item, idx) => (
            <Reveal
              key={item.title}
              animation="fade-up"
              delay={idx * 80}
              duration={700}
              className="flex"
            >
              <article className="group flex flex-col w-full rounded-xl overflow-hidden bg-white border border-slate-200/85 shadow-[0_6px_24px_rgba(11,22,44,0.04)] transition-all duration-300 hover:border-[#0B162C]/35 hover:shadow-[0_18px_40px_rgba(11,22,44,0.09)] hover:-translate-y-1">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B162C]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 border-t border-slate-100">
                  <span className="font-Rubik text-[12px] font-semibold tracking-[0.12em] text-[#1D4ED8]">
                    {item.indexLabel}
                  </span>
                  <h3 className="mt-2.5 font-Gordita text-[18px] font-semibold leading-[1.4] text-[#0B162C]">
                    {item.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
