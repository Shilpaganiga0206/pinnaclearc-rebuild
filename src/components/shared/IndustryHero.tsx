import Reveal from "@/components/Reveal";

interface IndustryHeroProps {
  heading: string;
  subHeading: string;
  backgroundImage?: string;
}

export default function IndustryHero({
  heading,
  subHeading,
}: IndustryHeroProps) {
  return (
    <section className="bg-[#F7F8FC] pt-[124px] lg:pt-[144px] pb-[68px] lg:pb-[88px] border-b border-slate-200/70">
      <div className="site-container">
        <Reveal animation="fade-up" duration={700}>
          <div className="max-w-[780px]">
            <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#1D4ED8] mb-4">
              Industries
            </div>
            <h1 className="font-Gordita font-bold text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.12] tracking-[-0.025em] text-[#0B162C]">
              {heading}
            </h1>
            <div className="h-[3px] w-14 bg-[#0B162C] my-6 rounded-full" />
            <p className="text-[17.5px] sm:text-[19px] leading-[1.75] text-[#334155]">
              {subHeading}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
