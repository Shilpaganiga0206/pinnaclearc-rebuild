import Reveal from "@/components/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import { CONTACT_INFO } from "@/data/siteContent";
import type { ServicePlatformPageData } from "@/types/service";

interface ServicePlatformTemplateProps {
  data: ServicePlatformPageData;
}

export default function ServicePlatformTemplate({
  data,
}: ServicePlatformTemplateProps) {
  return (
    <main>
      {/* 1. Compact Inner-Page Hero */}
      <ServiceHero
        eyebrow={data.hero.eyebrow}
        heading={data.hero.heading}
        subHeading={data.hero.subHeading}
        summary={data.hero.summary}
        image={data.hero.image}
        alt={data.hero.alt}
      />

      {/* 2. 6 Core Capabilities Grid */}
      <section className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.capabilities.map((item, idx) => (
              <Reveal
                key={item.title}
                animation="fade-up"
                delay={idx * 55}
                duration={700}
                className="flex"
              >
                <article className="w-full rounded-xl bg-[#F7F8FC] border border-slate-200/85 border-t-[3px] border-t-[#004AAD] p-7 lg:p-8 shadow-[0_4px_18px_rgba(11,22,44,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-t-[#ED1C24] hover:shadow-[0_14px_34px_rgba(11,22,44,0.08)]">
                  <div className="flex items-center justify-between">
                    <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#004AAD]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#ED1C24]/75" />
                  </div>
                  <h2 className="mt-4 mb-3 font-Gordita font-semibold text-[21px] leading-[1.3] text-[#0B162C]">
                    {item.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.75] text-[#475569]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Deep Navy 5-Service Architecture */}
      <section className="bg-[#0B162C] py-[76px] lg:py-[104px]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <Reveal animation="fade-right" duration={700}>
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <span className="w-6 h-[2.5px] bg-[#ED1C24] rounded-full" />
                  <span className="font-Rubik uppercase text-[12px] font-semibold tracking-[0.16em] text-[#93C5FD]">
                    {data.deepDiveSectionLabel}
                  </span>
                </div>
                <h2 className="font-Gordita font-bold text-[32px] sm:text-[38px] leading-[1.16] tracking-[-0.02em] text-white">
                  {data.hero.heading}
                </h2>
                <div className="h-[3px] w-14 bg-[#1D4ED8] my-6 rounded-full" />
                <ul className="list-none p-0 m-0 space-y-2.5">
                  {data.deepDives.map((item, idx) => (
                    <li key={item.title}>
                      <a
                        href={`#service-detail-${idx + 1}`}
                        className="flex items-center gap-3 text-[15px] text-slate-300 hover:text-white transition-colors py-1"
                      >
                        <span className="font-Rubik text-[12px] font-semibold text-[#60A5FA]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-8 space-y-6">
              {data.deepDives.map((item, idx) => (
                <Reveal
                  key={item.title}
                  animation="fade-up"
                  delay={idx * 55}
                  duration={700}
                >
                  <article
                    id={`service-detail-${idx + 1}`}
                    className="scroll-mt-28 rounded-xl bg-[#11203D] border border-white/10 border-l-[4px] border-l-[#1D4ED8] p-7 lg:p-9 shadow-[0_18px_45px_rgba(0,0,0,0.22)]"
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="font-Rubik text-[12px] font-semibold tracking-[0.14em] text-[#60A5FA]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {item.eyebrow && (
                        <span className="text-[13px] font-medium text-[#93C5FD]">
                          · {item.eyebrow}
                        </span>
                      )}
                    </div>
                    <h3 className="font-Gordita font-semibold text-[22px] sm:text-[24px] leading-[1.3] text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[16px] leading-[1.8] text-slate-300">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Value Pillars & Closing CTA */}
      <section className="bg-[#F7F8FC] py-[76px] lg:py-[100px]">
        <div className="site-container">
          <Reveal animation="fade-up" duration={700}>
            <div className="max-w-[780px] mb-12">
              <div className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#004AAD] mb-3">
                {data.closing.eyebrow}
              </div>
              <h2 className="font-Gordita font-bold text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] text-[#0B162C]">
                {data.closing.heading}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {data.closing.pillars.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                animation="fade-up"
                delay={idx * 65}
                duration={700}
                className="flex"
              >
                <article className="w-full rounded-xl bg-white border border-slate-200/85 border-l-[4px] border-l-[#004AAD] p-7 lg:p-8 shadow-[0_6px_22px_rgba(11,22,44,0.04)]">
                  <h3 className="font-Gordita font-semibold text-[20px] leading-[1.3] text-[#0B162C] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.75] text-[#475569]">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal animation="fade-up" delay={120} duration={700}>
            <div className="rounded-2xl bg-[#0B162C] border border-white/10 px-7 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-[0_24px_60px_rgba(11,22,44,0.14)]">
              <p className="font-Gordita font-semibold text-[20px] sm:text-[24px] leading-[1.35] text-white text-center lg:text-left max-w-[680px]">
                {data.closing.heading}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0">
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
