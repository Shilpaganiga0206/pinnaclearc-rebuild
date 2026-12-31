import Reveal from "@/components/Reveal";
import { HOME_SERVICES_INCLUDE } from "@/data/homeContent";

export default function HomeServicesInclude() {
  return (
    <section className="bg-[#F7F8FC] py-[76px] lg:py-[96px] border-y border-slate-200/70">
      <div className="site-container">
        <Reveal animation="fade-up" duration={700}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-11">
            <h2 className="font-Gordita font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.2] tracking-[-0.02em] text-[#0B162C] max-w-[680px]">
              {HOME_SERVICES_INCLUDE.heading}
            </h2>
            <div className="h-[3px] w-14 bg-[#0B162C] shrink-0 md:mb-3 rounded-full" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOME_SERVICES_INCLUDE.services.map((service, idx) => (
            <Reveal
              key={service}
              animation="fade-up"
              delay={idx * 45}
              duration={650}
              className="flex"
            >
              <div className="w-full rounded-xl bg-white border border-slate-200/85 border-t-[3px] border-t-[#0B162C] p-6 shadow-[0_4px_18px_rgba(11,22,44,0.03)] transition-all duration-200 hover:border-t-[#1D4ED8] hover:shadow-[0_14px_30px_rgba(11,22,44,0.08)] hover:-translate-y-0.5">
                <span className="font-Rubik text-[12px] font-semibold tracking-[0.12em] text-[#1D4ED8]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-Gordita text-[17px] font-semibold leading-[1.4] text-[#0B162C]">
                  {service}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
