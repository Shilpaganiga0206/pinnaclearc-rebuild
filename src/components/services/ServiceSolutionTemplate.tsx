import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import { CONTACT_INFO } from "@/data/siteContent";
import type { ServiceSolutionPageData } from "@/types/service";

interface ServiceSolutionTemplateProps {
  data: ServiceSolutionPageData;
}

export default function ServiceSolutionTemplate({
  data,
}: ServiceSolutionTemplateProps) {
  const topThree = data.expertiseItems.slice(0, 3);
  const bottomTwo = data.expertiseItems.slice(3, 5);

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

      {/* 2. 2 Highlight Feature Cards */}
      <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {data.highlights.map((item, idx) => (
              <Reveal
                key={item.title}
                animation="fade-up"
                delay={idx * 70}
                duration={700}
                className="flex"
              >
                <article
                  className={`w-full rounded-xl bg-[#F7F8FC] border border-slate-200/85 border-t-[4px] ${
                    idx === 0 ? "border-t-[#004AAD]" : "border-t-[#ED1C24]"
                  } p-7 lg:p-9 shadow-[0_6px_22px_rgba(11,22,44,0.04)]`}
                >
                  <h2 className="font-Gordita font-bold text-[24px] sm:text-[28px] leading-[1.25] tracking-[-0.015em] text-[#0B162C] mb-4">
                    {item.title}
                  </h2>
                  <p className="text-[16.5px] leading-[1.8] text-[#334155]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Deep Navy 5-Card Expertise Grid (3 + 2) */}
      <section className="bg-[#0B162C] py-[76px] lg:py-[104px]">
        <div className="site-container">
          <Reveal animation="fade-up" duration={700}>
            <div className="max-w-[760px] mb-12 lg:mb-14">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[2.5px] bg-[#ED1C24] rounded-full" />
                <span className="font-Rubik uppercase text-[12px] font-semibold tracking-[0.16em] text-[#93C5FD]">
                  {data.hero.eyebrow}
                </span>
              </div>
              <h2 className="font-Gordita font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.12] tracking-[-0.025em] text-white">
                {data.expertiseHeading}
              </h2>
              <div className="h-[3px] w-14 bg-[#3B82F6] mt-6 rounded-full" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {topThree.map((item, idx) => (
              <Reveal
                key={item.title}
                animation="fade-up"
                delay={idx * 65}
                duration={700}
                className="flex"
              >
                <article className="w-full rounded-xl bg-[#11203D] border border-white/10 border-t-[3px] border-t-[#3B82F6] p-7 lg:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:border-t-[#ED1C24]">
                  <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#60A5FA]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 mb-3 font-Gordita font-semibold text-[21px] leading-[1.3] text-white">
                    {item.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.78] text-slate-300">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {bottomTwo.map((item, idx) => (
              <Reveal
                key={item.title}
                animation="fade-up"
                delay={idx * 70}
                duration={700}
                className="flex"
              >
                <article className="w-full rounded-xl bg-[#11203D] border border-white/10 border-l-[4px] border-l-[#3B82F6] p-7 lg:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.22)]">
                  <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#60A5FA]">
                    {String(idx + 4).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 mb-3 font-Gordita font-semibold text-[21px] leading-[1.3] text-white">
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

      {/* 4. Closing CTA Banner */}
      <section className="bg-[#F7F8FC] py-[76px] lg:py-[100px]">
        <div className="site-container">
          <Reveal animation="fade-up" duration={700}>
            <div className="rounded-2xl bg-[#0B162C] border border-white/10 px-7 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_60px_rgba(11,22,44,0.14)]">
              <h2 className="font-Gordita font-bold text-[26px] sm:text-[34px] lg:text-[40px] leading-[1.24] tracking-[-0.02em] text-white max-w-[860px] mx-auto">
                {data.closingBanner}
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
    </main>
  );
}
