import Reveal from "@/components/Reveal";

interface IndustryCtaBannerProps {
  heading: string;
  shapeRight?: string;
  shapeLeft?: string;
  headingSizeClass?: string;
}

export default function IndustryCtaBanner({
  heading,
}: IndustryCtaBannerProps) {
  return (
    <section className="bg-[#F7F8FC] py-[76px] lg:py-[100px]">
      <div className="site-container">
        <Reveal animation="fade-up" duration={700}>
          <div className="rounded-2xl bg-[#0B162C] border border-white/10 px-7 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_60px_rgba(11,22,44,0.14)]">
            <h2 className="font-Gordita font-bold text-[26px] sm:text-[34px] lg:text-[42px] leading-[1.24] tracking-[-0.02em] text-white max-w-[820px] mx-auto">
              {heading}
            </h2>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
