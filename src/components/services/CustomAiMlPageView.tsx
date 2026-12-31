import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceCtaBlock from "@/components/services/ServiceCtaBlock";
import type { ServiceSolutionPageData } from "@/types/service";

interface CustomAiMlPageViewProps {
  data: ServiceSolutionPageData;
}

export default function CustomAiMlPageView({ data }: CustomAiMlPageViewProps) {
  const allSections = [...data.highlights, ...data.expertiseItems];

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

      {/* 2. Technical Reference Layout: Sticky Section Index (Desktop) + Compact Jump Links (Mobile) */}
      <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
        <div className="site-container">
          {/* Mobile compact jump links */}
          <div className="lg:hidden mb-10 pb-6 border-b border-slate-200">
            <div className="font-Rubik uppercase text-[11.5px] font-semibold tracking-[0.16em] text-[#004AAD] mb-3">
              {data.expertiseHeading}
            </div>
            <div className="flex flex-wrap gap-2">
              {allSections.map((sec, idx) => (
                <a
                  key={sec.title}
                  href={`#ml-spec-${idx + 1}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F8FC] border border-slate-200 px-3.5 py-1.5 text-[13px] font-medium text-[#0B162C] hover:border-[#004AAD] hover:text-[#004AAD] transition-colors"
                >
                  <span className="font-Rubik text-[11px] text-[#004AAD]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{sec.title}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Desktop Reference Index */}
            <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
              <div className="rounded-xl bg-[#F7F8FC] border border-slate-200/85 p-6">
                <div className="font-Rubik uppercase text-[11.5px] font-semibold tracking-[0.16em] text-[#004AAD] mb-4">
                  {data.expertiseHeading}
                </div>
                <nav aria-label="Technical capabilities index">
                  <ul className="list-none p-0 m-0 space-y-2.5">
                    {allSections.map((sec, idx) => (
                      <li key={sec.title}>
                        <a
                          href={`#ml-spec-${idx + 1}`}
                          className="flex items-start gap-3 text-[14.5px] leading-[1.45] text-[#334155] hover:text-[#004AAD] transition-colors py-1"
                        >
                          <span className="font-Rubik text-[12px] font-semibold text-[#004AAD] shrink-0 pt-0.5">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{sec.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Full-Width Reference Sections with Detailed Copy */}
            <div className="lg:col-span-8 space-y-10">
              {allSections.map((sec, idx) => (
                <Reveal key={sec.title} animation="fade-up" delay={idx * 45} duration={700}>
                  <article
                    id={`ml-spec-${idx + 1}`}
                    className="scroll-mt-28 pb-10 border-b border-slate-200 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#004AAD]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="h-[1px] w-8 bg-[#ED1C24]" />
                    </div>
                    <h2 className="font-Gordita font-bold text-[26px] sm:text-[32px] leading-[1.2] text-[#0B162C] mb-4">
                      {sec.title}
                    </h2>
                    <p className="text-[16.5px] sm:text-[17.5px] leading-[1.82] text-[#334155]">
                      {sec.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Closing CTA */}
      <ServiceCtaBlock heading={data.closingBanner} />
    </main>
  );
}
