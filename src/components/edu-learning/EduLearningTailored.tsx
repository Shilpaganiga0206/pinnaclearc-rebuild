import Image from "next/image";
import Reveal from "@/components/Reveal";
import { EDU_LEARNING_TAILORED } from "@/data/eduLearningContent";

export default function EduLearningTailored() {
  return (
    <section className="bg-[#F7F8FC] py-[76px] lg:py-[100px]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <Reveal animation="fade-right" duration={750}>
              <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#1D4ED8] mb-3">
                {EDU_LEARNING_TAILORED.eyebrow}
              </div>
              <h2 className="font-Gordita font-bold text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] text-[#0B162C]">
                {EDU_LEARNING_TAILORED.heading}
              </h2>
              <div className="h-[3px] w-14 bg-[#0B162C] my-6 rounded-full" />
              <p className="text-[17px] sm:text-[18px] leading-[1.82] text-[#334155]">
                {EDU_LEARNING_TAILORED.description}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal animation="fade-left" delay={100} duration={750}>
              <div className="p-3 sm:p-4 rounded-2xl bg-[#0B162C] shadow-[0_24px_60px_rgba(11,22,44,0.16)]">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#11203D]">
                  <Image
                    src={EDU_LEARNING_TAILORED.image}
                    alt={EDU_LEARNING_TAILORED.alt}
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
