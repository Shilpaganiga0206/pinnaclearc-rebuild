import Reveal from "@/components/Reveal";
import { EDU_LEARNING_OFFERINGS } from "@/data/eduLearningContent";

export default function EduLearningOfferings() {
  return (
    <section className="bg-[#0B162C] py-[76px] lg:py-[104px]">
      <div className="site-container">
        <Reveal animation="fade-up" duration={700}>
          <div className="max-w-[680px] mb-12 lg:mb-14">
            <h2 className="font-Gordita font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.12] tracking-[-0.025em] text-white">
              {EDU_LEARNING_OFFERINGS.heading}
            </h2>
            <div className="h-[3px] w-14 bg-[#3B82F6] my-6 rounded-full" />
            <p className="text-[17.5px] sm:text-[18.5px] leading-[1.75] text-slate-300">
              {EDU_LEARNING_OFFERINGS.subHeading}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDU_LEARNING_OFFERINGS.items.map((item, idx) => (
            <Reveal
              key={item.title}
              animation="fade-up"
              delay={idx * 65}
              duration={700}
              className="flex"
            >
              <article className="w-full rounded-xl bg-[#11203D] border border-white/10 border-l-[4px] border-l-[#3B82F6] p-7 lg:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.22)]">
                <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#60A5FA]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 mb-3 font-Gordita font-semibold text-[21px] leading-[1.3] text-white">
                  {item.title}
                </h3>
                <p className="text-[15.5px] leading-[1.78] text-slate-300">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
