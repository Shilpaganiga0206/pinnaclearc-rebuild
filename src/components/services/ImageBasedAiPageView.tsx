import Image from "next/image";
import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceCtaBlock from "@/components/services/ServiceCtaBlock";
import type { ServiceSolutionPageData } from "@/types/service";

interface ImageBasedAiPageViewProps {
  data: ServiceSolutionPageData;
}

const USE_CASE_VISUALS = [
  {
    src: "/images/services/image-based-ai.svg",
    alt: "Real-time object detection and bounding-box recognition",
  },
  {
    src: "/images/services/ai-security.svg",
    alt: "Contactless facial recognition and identity verification",
  },
  {
    src: "/images/services/generative-ai.svg",
    alt: "AI image quality enhancement and clarity restoration",
  },
  {
    src: "/images/services/aiops.svg",
    alt: "Automated defect and anomaly inspection stream",
  },
  {
    src: "/images/services/ai-product-development.svg",
    alt: "OCR and intelligent document digitization",
  },
];

export default function ImageBasedAiPageView({
  data,
}: ImageBasedAiPageViewProps) {
  const [inspection, facial] = data.highlights;

  return (
    <main>
      {/* 1. Compact Inner-Page Hero */}
      <ServiceHero
        eyebrow={data.hero.eyebrow}
        heading={data.hero.heading}
        subHeading={data.hero.subHeading}
        image={data.hero.image}
        alt={data.hero.alt}
      />

      {/* 2. Large Annotated Computer Vision Example (Image-First) */}
      <section className="bg-[#0B162C] py-[76px] lg:py-[100px]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal animation="fade-right" duration={750}>
                <div className="p-3 sm:p-4 rounded-2xl bg-[#11203D] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0F1E3A]">
                    <Image
                      src="/images/services/image-based-ai.svg"
                      alt="Annotated computer vision inspection canvas"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <Reveal animation="fade-left" duration={750}>
                <div className="border-l-[3px] border-[#3B82F6] pl-5">
                  <h2 className="font-Gordita font-bold text-[22px] sm:text-[26px] leading-[1.25] text-white mb-2.5">
                    {inspection.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.78] text-slate-300">
                    {inspection.description}
                  </p>
                </div>
              </Reveal>

              <Reveal animation="fade-left" delay={80} duration={750}>
                <div className="border-l-[3px] border-[#ED1C24] pl-5">
                  <h2 className="font-Gordita font-bold text-[22px] sm:text-[26px] leading-[1.25] text-white mb-2.5">
                    {facial.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.78] text-slate-300">
                    {facial.description}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stacked Image-Paired Use Cases (Readable on Mobile & Desktop) */}
      <section className="bg-white py-[76px] lg:py-[100px]">
        <div className="site-container">
          <Reveal animation="fade-up" duration={700}>
            <div className="max-w-[760px] mb-12">
              <h2 className="font-Gordita font-bold text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.15] tracking-[-0.02em] text-[#0B162C]">
                {data.expertiseHeading}
              </h2>
              <div className="h-[3px] w-14 bg-[#004AAD] mt-5 rounded-full" />
            </div>
          </Reveal>

          <div className="space-y-8">
            {data.expertiseItems.map((item, idx) => {
              const visual = USE_CASE_VISUALS[idx % USE_CASE_VISUALS.length];
              return (
                <Reveal key={item.title} animation="fade-up" delay={idx * 50} duration={700}>
                  <article className="rounded-2xl bg-[#F7F8FC] border border-slate-200/85 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    <div className="lg:col-span-4">
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0B162C]">
                        <Image
                          src={visual.src}
                          alt={visual.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="lg:col-span-8">
                      <h3 className="font-Gordita font-bold text-[22px] sm:text-[26px] leading-[1.28] text-[#0B162C] mb-3">
                        {item.title}
                      </h3>
                      <p className="text-[16px] sm:text-[16.5px] leading-[1.8] text-[#334155]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Closing CTA */}
      <ServiceCtaBlock heading={data.closingBanner} />
    </main>
  );
}
