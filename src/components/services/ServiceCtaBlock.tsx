import Reveal from "@/components/Reveal";
import { CONTACT_INFO } from "@/data/siteContent";

interface ServiceCtaBlockProps {
  heading: string;
  eyebrow?: string;
}

export default function ServiceCtaBlock({
  heading,
  eyebrow,
}: ServiceCtaBlockProps) {
  return (
    <section className="bg-[#F7F8FC] py-[76px] lg:py-[100px]">
      <div className="site-container">
        <Reveal animation="fade-up" duration={700}>
          <div className="rounded-2xl bg-[#0B162C] border border-white/10 px-7 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_60px_rgba(11,22,44,0.14)]">
            {eyebrow && (
              <div className="font-Rubik uppercase text-[12px] font-semibold tracking-[0.16em] text-[#93C5FD] mb-4">
                {eyebrow}
              </div>
            )}
            <h2 className="font-Gordita font-bold text-[26px] sm:text-[34px] lg:text-[40px] leading-[1.24] tracking-[-0.02em] text-white max-w-[860px] mx-auto">
              {heading}
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-6 py-3.5 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#2563EB]"
              >
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
