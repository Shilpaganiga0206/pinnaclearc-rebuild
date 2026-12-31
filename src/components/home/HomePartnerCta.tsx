import Reveal from "@/components/Reveal";
import { HOME_PARTNER } from "@/data/homeContent";
import { CONTACT_INFO } from "@/data/siteContent";

export default function HomePartnerCta() {
  return (
    <section className="bg-white py-[76px] lg:py-[100px]">
      <div className="site-container">
        <Reveal animation="fade-up" duration={750}>
          <div className="rounded-2xl bg-[#0B162C] border border-white/10 px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-[0_24px_60px_rgba(11,22,44,0.16)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <h2 className="font-Gordita font-bold text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.16] tracking-[-0.02em] text-white">
                  {HOME_PARTNER.heading}
                </h2>
                <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.78] text-slate-300 max-w-[600px]">
                  {HOME_PARTNER.description}
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-12 flex flex-col gap-4">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-6 py-4 text-[15.5px] font-medium text-white transition-colors duration-200 hover:bg-[#2563EB]"
                >
                  <span>{CONTACT_INFO.email}</span>
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>

                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-[15.5px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>

                <p className="text-[13.5px] leading-[1.6] text-slate-400 text-center lg:text-left pt-1">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
