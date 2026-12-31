import Image from "next/image";
import Reveal from "@/components/Reveal";
import { HOME_WHY_AI } from "@/data/homeContent";

export default function HomeWhyAI() {
  return (
    <section id="feature" className="bg-white py-[76px] lg:py-[104px]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left copy column */}
          <div className="lg:col-span-6">
            <Reveal animation="fade-right" duration={750}>
              <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#1D4ED8] mb-4">
                {HOME_WHY_AI.upperTitle}
              </div>
              <h2 className="font-Gordita font-bold text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.18] tracking-[-0.02em] text-[#0B162C]">
                {HOME_WHY_AI.heading}
              </h2>

              <div
                className="flex items-center gap-1 mt-5 mb-6"
                aria-label="Five out of five stars"
              >
                {[0, 1, 2, 3, 4].map((star) => (
                  <svg
                    key={star}
                    className="w-[17px] h-[17px] text-[#1D4ED8] fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p className="text-[16.5px] sm:text-[17.5px] leading-[1.82] text-[#334155]">
                {HOME_WHY_AI.description}
              </p>
            </Reveal>
          </div>

          {/* Right supporting visual */}
          <div className="lg:col-span-6">
            <Reveal animation="fade-left" delay={100} duration={750}>
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-[0_20px_50px_rgba(11,22,44,0.08)] bg-[#F7F8FC]">
                <Image
                  src={HOME_WHY_AI.image}
                  alt={HOME_WHY_AI.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
