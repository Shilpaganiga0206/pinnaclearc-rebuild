import Image from "next/image";
import {
  HOME_FUTURE_POSSIBILITIES,
  HOME_HERO,
} from "@/data/homeContent";
import { CONTACT_INFO } from "@/data/siteContent";

export default function HomeHero() {
  const [first, second, third, fourth] = HOME_FUTURE_POSSIBILITIES.items;

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#051430] via-[#08204A] to-[#0E3378] pt-[124px] lg:pt-[142px] pb-[84px] lg:pb-[108px]">
      {/* Architectural grid & subtle radial glow */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-24 w-[540px] h-[540px] rounded-full bg-[#E11D2E]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="site-container relative z-[2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left: Oversized Editorial Headline & Contact */}
          <div className="lg:col-span-6">
            <div
              className="hero-enter inline-flex items-center gap-3 mb-7"
              style={{ animationDelay: "0ms" }}
            >
              <span className="w-10 h-[3px] bg-[#E11D2E] rounded-full" />
              <span className="font-Rubik text-[12px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                Pinnacle Arc
              </span>
            </div>

            <h1
              className="hero-enter font-Gordita font-bold text-[38px] sm:text-[50px] lg:text-[56px] xl:text-[66px] leading-[1.06] tracking-[-0.03em] text-white"
              style={{ animationDelay: "80ms" }}
            >
              {HOME_HERO.heading}
            </h1>

            <div
              className="hero-enter mt-7 pl-5 border-l-[3px] border-[#E11D2E]"
              style={{ animationDelay: "160ms" }}
            >
              <p className="text-[17.5px] sm:text-[19px] leading-[1.68] text-slate-100 max-w-[560px]">
                {HOME_HERO.subHeading}
              </p>
              <p className="mt-3.5 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-slate-300/90 max-w-[540px]">
                {HOME_HERO.info}
              </p>
            </div>

            <div
              className="hero-enter mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "250ms" }}
            >
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#E11D2E] px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_12px_28px_rgba(225,29,46,0.32)] transition-colors duration-200 hover:bg-[#C81625]"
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
                className="inline-flex items-center justify-center rounded-md border border-white/30 bg-white/5 px-5 py-3.5 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-white/15 hover:border-white/55"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right: Asymmetric Bento Mosaic of the 4 AI Use Cases */}
          <div className="lg:col-span-6">
            <div
              className="hero-enter flex items-center justify-between mb-4"
              style={{ animationDelay: "120ms" }}
            >
              <h2 className="font-Gordita text-[15px] sm:text-[16px] font-semibold tracking-[0.02em] text-white/95">
                {HOME_FUTURE_POSSIBILITIES.heading}
              </h2>
              <span className="h-[2px] w-10 bg-[#E11D2E] rounded-full shrink-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              {/* Featured Tall Left Tile (01) */}
              <article
                style={{ animationDelay: "160ms" }}
                className="hero-enter sm:col-span-7 group relative rounded-2xl overflow-hidden bg-[#06183A] border border-white/15 min-h-[260px] sm:min-h-[300px] flex flex-col justify-end shadow-[0_24px_56px_rgba(3,10,28,0.45)]"
              >
                <Image
                  src={first.image}
                  alt={first.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051430]/95 via-[#051430]/45 to-transparent" />
                <div className="relative z-[2] p-5 sm:p-6">
                  <span className="inline-block font-Rubik text-[11px] font-semibold tracking-[0.14em] text-[#FCA5A5] mb-1.5">
                    {first.indexLabel}
                  </span>
                  <h3 className="font-Gordita text-[17px] sm:text-[19px] font-semibold leading-[1.32] text-white">
                    {first.title}
                  </h3>
                </div>
              </article>

              {/* Stacked Right Column (02) */}
              <article
                style={{ animationDelay: "230ms" }}
                className="hero-enter sm:col-span-5 group relative rounded-2xl overflow-hidden bg-[#06183A] border border-white/15 min-h-[220px] sm:min-h-[300px] flex flex-col justify-end shadow-[0_20px_48px_rgba(3,10,28,0.4)]"
              >
                <Image
                  src={second.image}
                  alt={second.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051430]/95 via-[#051430]/45 to-transparent" />
                <div className="relative z-[2] p-5">
                  <span className="inline-block font-Rubik text-[11px] font-semibold tracking-[0.14em] text-[#FCA5A5] mb-1.5">
                    {second.indexLabel}
                  </span>
                  <h3 className="font-Gordita text-[16px] font-semibold leading-[1.35] text-white">
                    {second.title}
                  </h3>
                </div>
              </article>

              {/* Bottom Left Tile (03) */}
              <article
                style={{ animationDelay: "300ms" }}
                className="hero-enter sm:col-span-5 group relative rounded-2xl overflow-hidden bg-[#06183A] border border-white/15 min-h-[195px] flex flex-col justify-end shadow-[0_20px_48px_rgba(3,10,28,0.4)]"
              >
                <Image
                  src={third.image}
                  alt={third.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051430]/95 via-[#051430]/40 to-transparent" />
                <div className="relative z-[2] p-5">
                  <span className="inline-block font-Rubik text-[11px] font-semibold tracking-[0.14em] text-[#FCA5A5] mb-1.5">
                    {third.indexLabel}
                  </span>
                  <h3 className="font-Gordita text-[15.5px] font-semibold leading-[1.35] text-white">
                    {third.title}
                  </h3>
                </div>
              </article>

              {/* Bottom Wide Right Tile (04) */}
              <article
                style={{ animationDelay: "360ms" }}
                className="hero-enter sm:col-span-7 group relative rounded-2xl overflow-hidden bg-[#06183A] border border-white/15 min-h-[195px] flex flex-col justify-end shadow-[0_20px_48px_rgba(3,10,28,0.4)]"
              >
                <Image
                  src={fourth.image}
                  alt={fourth.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051430]/95 via-[#051430]/40 to-transparent" />
                <div className="relative z-[2] p-5 sm:p-6">
                  <span className="inline-block font-Rubik text-[11px] font-semibold tracking-[0.14em] text-[#FCA5A5] mb-1.5">
                    {fourth.indexLabel}
                  </span>
                  <h3 className="font-Gordita text-[16.5px] sm:text-[18px] font-semibold leading-[1.35] text-white">
                    {fourth.title}
                  </h3>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
