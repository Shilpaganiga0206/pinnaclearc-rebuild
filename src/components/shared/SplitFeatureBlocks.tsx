import Image from "next/image";
import Reveal from "@/components/Reveal";
import type { IndustryFeatureBlock } from "@/types/industry";

interface SplitFeatureBlocksProps {
  blocks: IndustryFeatureBlock[];
}

export default function SplitFeatureBlocks({
  blocks,
}: SplitFeatureBlocksProps) {
  return (
    <div>
      {blocks.map((block, idx) => {
        const isDark = idx === 0;
        const imageOnLeft = idx % 2 === 0;

        return (
          <section
            key={block.heading}
            className={`py-[76px] lg:py-[100px] ${
              isDark
                ? "bg-[#0B162C]"
                : "bg-white border-b border-slate-200/70"
            }`}
          >
            <div className="site-container">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                {/* Visual column */}
                <div
                  className={`lg:col-span-6 ${
                    imageOnLeft ? "order-2 lg:order-1" : "order-2"
                  }`}
                >
                  <Reveal
                    animation={imageOnLeft ? "fade-right" : "fade-left"}
                    duration={750}
                  >
                    <div
                      className={`p-3 sm:p-4 rounded-2xl ${
                        isDark
                          ? "bg-[#11203D] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.32)]"
                          : "bg-[#F7F8FC] border border-slate-200/80 shadow-[0_18px_48px_rgba(11,22,44,0.08)]"
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0F1E3A]">
                        <Image
                          src={block.image}
                          alt={block.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Copy column */}
                <div
                  className={`lg:col-span-6 ${
                    imageOnLeft ? "order-1 lg:order-2" : "order-1"
                  }`}
                >
                  <Reveal
                    animation={imageOnLeft ? "fade-left" : "fade-right"}
                    duration={750}
                  >
                    <h2
                      className={`font-Gordita font-bold text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] ${
                        isDark ? "text-white" : "text-[#0B162C]"
                      }`}
                    >
                      {block.heading}
                    </h2>
                    <div
                      className={`h-[3px] w-14 my-6 rounded-full ${
                        isDark ? "bg-[#3B82F6]" : "bg-[#0B162C]"
                      }`}
                    />
                    <p
                      className={`text-[17px] sm:text-[18px] leading-[1.82] ${
                        isDark ? "text-slate-300" : "text-[#334155]"
                      }`}
                    >
                      {block.description}
                    </p>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
