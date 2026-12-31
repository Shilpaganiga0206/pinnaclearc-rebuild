import Image from "next/image";

interface ServiceHeroProps {
  eyebrow: string;
  heading: string;
  subHeading: string;
  summary?: string;
  image: string;
  alt: string;
}

export default function ServiceHero({
  eyebrow,
  heading,
  subHeading,
  summary,
  image,
  alt,
}: ServiceHeroProps) {
  return (
    <section className="bg-[#F7F8FC] pt-[124px] lg:pt-[144px] pb-[68px] lg:pb-[88px] border-b border-slate-200/70">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div
              className="hero-enter inline-flex items-center gap-2.5 mb-4"
              style={{ animationDelay: "0ms" }}
            >
              <span className="w-6 h-[2.5px] bg-[#ED1C24] rounded-full" />
              <span className="font-Rubik uppercase text-[12.5px] font-semibold tracking-[0.16em] text-[#004AAD]">
                {eyebrow}
              </span>
            </div>

            <h1
              className="hero-enter font-Gordita font-bold text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.12] tracking-[-0.025em] text-[#0B162C]"
              style={{ animationDelay: "70ms" }}
            >
              {heading}
            </h1>

            <div
              className="hero-enter h-[3px] w-14 bg-[#004AAD] my-6 rounded-full"
              style={{ animationDelay: "120ms" }}
            />

            <p
              className="hero-enter text-[17.5px] sm:text-[19px] leading-[1.75] text-[#334155]"
              style={{ animationDelay: "160ms" }}
            >
              {subHeading}
            </p>

            {summary && (
              <p
                className="hero-enter mt-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#475569]"
                style={{ animationDelay: "210ms" }}
              >
                {summary}
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <div
              className="hero-enter p-3 sm:p-4 rounded-2xl bg-[#0B162C] border border-white/10 shadow-[0_24px_60px_rgba(11,22,44,0.16)]"
              style={{ animationDelay: "140ms" }}
            >
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0F1E3A]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
