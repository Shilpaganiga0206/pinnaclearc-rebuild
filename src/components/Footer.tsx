import Link from "next/link";
import { CONTACT_INFO, FOOTER_COLUMNS, SITE_META } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="bg-[#04152F] text-slate-300 pt-[72px] lg:pt-[88px] border-t border-white/10">
      <div className="site-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {FOOTER_COLUMNS.map((col, idx) => (
            <div
              key={col.title}
              className={idx === 0 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <h5 className="text-[14px] font-semibold leading-[1.4] tracking-[0.06em] uppercase text-white pb-5">
                {col.title}
              </h5>
              <ul className="list-none p-0 m-0 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <Link
                        href={link.href}
                        className="text-[15px] leading-[1.6] text-slate-300 hover:text-[#93C5FD] transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <span className="text-[15px] text-slate-400/80 cursor-default select-none">
                        {link.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div className="lg:col-span-5 lg:pl-8">
            <h5 className="text-[14px] font-semibold leading-[1.4] tracking-[0.06em] uppercase text-white pb-5">
              {CONTACT_INFO.title}
            </h5>
            <p className="text-[15px] leading-[1.7] text-slate-300/90 max-w-[340px] pb-4">
              {CONTACT_INFO.address}
            </p>
            <ul className="list-none p-0 m-0 space-y-2.5">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-[15px] leading-[1.6] text-white hover:text-[#93C5FD] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="text-[15px] leading-[1.6] text-slate-300 hover:text-[#93C5FD] transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[14px] text-slate-400">{SITE_META.copyright}</p>
          <div className="flex items-center gap-5">
            <a
              href="#"
              aria-label="Facebook"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 12 8v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
