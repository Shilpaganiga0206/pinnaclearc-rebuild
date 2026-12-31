"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE_META } from "@/data/siteContent";

function NavItemElement({
  href,
  className,
  onClick,
  children,
}: {
  href?: string;
  className: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (href) {
    return (
      <Link href={href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <span className={`${className} cursor-default select-none`}>{children}</span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY >= 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  const isItemActive = (label: string, dropdown?: { href?: string }[]) => {
    if (label === "Home" && pathname === "/") return true;
    if (dropdown?.some((sub) => sub.href && sub.href === pathname)) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[99] transition-all duration-300 ease-out ${
        isSticky
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_8px_30px_rgba(4,21,47,0.06)] py-2 lg:py-0 px-4 lg:px-[40px] xl:px-[70px] z-[999]"
          : "bg-[#F4F7FC]/95 backdrop-blur-md border-b border-slate-200/60 py-[18px] lg:py-[20px] px-4 lg:px-[25px] xl:px-[70px]"
      }`}
    >
      <div className="flex items-center justify-between relative">
        {/* Logo */}
        <Link href="/" className="block shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE_META.logo}
            alt="Pinnacle Arc"
            className="h-auto max-h-[48px] w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center">
          <ul className="flex items-center mb-0 pl-0 list-none">
            {NAV_ITEMS.map((item) => {
              const hasDropdown = item.dropdown && item.dropdown.length > 0;
              const active = isItemActive(item.label, item.dropdown);

              return (
                <li key={item.label} className="relative group">
                  <NavItemElement
                    href={hasDropdown ? undefined : item.href}
                    className={`flex items-center gap-1.5 capitalize text-[15px] font-medium mx-[14px] xl:mx-[16px] py-[22px] leading-[1.4] transition-colors duration-300 ${
                      active
                        ? "text-[#004AAD]"
                        : hasDropdown || item.href
                        ? "text-[#061B3A] group-hover:text-[#004AAD]"
                        : "text-slate-600"
                    }`}
                  >
                    {item.label}
                    {hasDropdown && (
                      <svg
                        className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2.5 4.5L6 8L9.5 4.5" />
                      </svg>
                    )}
                  </NavItemElement>

                  {hasDropdown && (
                    <ul className="absolute left-0 top-full min-w-[270px] bg-white rounded-lg border border-slate-200/80 shadow-[0_18px_45px_rgba(4,21,47,0.12)] py-2 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-[1000] list-none">
                      {item.dropdown!.map((sub) => {
                        const subActive = Boolean(
                          sub.href && sub.href === pathname
                        );
                        return (
                          <li key={sub.label}>
                            <NavItemElement
                              href={sub.href}
                              className={`block px-[22px] text-[14.5px] leading-[40px] capitalize transition-colors duration-200 whitespace-nowrap ${
                                subActive
                                  ? "text-[#004AAD] font-medium"
                                  : sub.href
                                  ? "text-[#061B3A] hover:text-[#004AAD]"
                                  : "text-[#061B3A]/60"
                              }`}
                            >
                              {sub.label}
                            </NavItemElement>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="ml-[24px] xl:ml-[36px]">
            <button
              type="button"
              className="font-semibold text-[13px] tracking-[0.06em] uppercase text-center px-5 py-2.5 rounded-md border border-[#061B3A]/20 text-[#061B3A] hover:border-[#004AAD] hover:text-[#004AAD] transition-colors cursor-pointer"
            >
              Login
            </button>
          </div>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden relative w-11 h-[38px] rounded-[4px] bg-[#04152F] shadow-[0_15px_20px_0px_rgba(0,0,0,0.05)] cursor-pointer"
        >
          <span
            className="navbar-toggler-line"
            style={{
              transform: mobileMenuOpen
                ? "translate3d(0, 0, 0) rotate(45deg)"
                : "translate3d(0, -9px, 0)",
            }}
          />
          <span
            className="navbar-toggler-line"
            style={{
              opacity: mobileMenuOpen ? 0 : 1,
              marginTop: "-1px",
            }}
          />
          <span
            className="navbar-toggler-line"
            style={{
              transform: mobileMenuOpen
                ? "translate3d(0, 0, 0) rotate(-45deg)"
                : "translate3d(0, 8px, 0)",
            }}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden absolute left-0 right-0 top-full bg-white shadow-[0px_40px_50px_0px_rgba(4,21,47,0.16)] overflow-y-auto transition-all duration-300 ease-in-out origin-top ${
          mobileMenuOpen
            ? "max-h-[75vh] opacity-100 visible scale-y-100"
            : "max-h-0 opacity-0 invisible scale-y-0"
        }`}
      >
        <ul className="py-3 px-4 list-none divide-y divide-gray-100">
          {NAV_ITEMS.map((item) => {
            const hasDropdown = item.dropdown && item.dropdown.length > 0;
            const isOpen = openDropdown === item.label;
            const active = isItemActive(item.label, item.dropdown);

            return (
              <li key={item.label}>
                {hasDropdown ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleMobileDropdown(item.label)}
                      className={`w-full flex items-center justify-between py-3.5 text-[16px] font-medium capitalize hover:text-[#004AAD] transition-colors cursor-pointer ${
                        active ? "text-[#004AAD]" : "text-[#061B3A]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#004AAD]" : ""
                        }`}
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2.5 4.5L6 8L9.5 4.5" />
                      </svg>
                    </button>
                    {isOpen && (
                      <ul className="pl-4 pb-3 space-y-1 list-none">
                        {item.dropdown!.map((sub) => {
                          const subActive = Boolean(
                            sub.href && sub.href === pathname
                          );
                          return (
                            <li key={sub.label}>
                              <NavItemElement
                                href={sub.href}
                                onClick={
                                  sub.href
                                    ? () => setMobileMenuOpen(false)
                                    : undefined
                                }
                                className={`block py-2 text-[15px] transition-colors ${
                                  subActive
                                    ? "text-[#004AAD] font-medium"
                                    : sub.href
                                    ? "text-[#334155] hover:text-[#004AAD]"
                                    : "text-slate-400"
                                }`}
                              >
                                {sub.label}
                              </NavItemElement>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                ) : (
                  <NavItemElement
                    href={item.href}
                    onClick={
                      item.href ? () => setMobileMenuOpen(false) : undefined
                    }
                    className={`block py-3.5 text-[16px] font-medium capitalize transition-colors ${
                      active
                        ? "text-[#004AAD]"
                        : item.href
                        ? "text-[#061B3A] hover:text-[#004AAD]"
                        : "text-slate-500"
                    }`}
                  >
                    {item.label}
                  </NavItemElement>
                )}
              </li>
            );
          })}
          <li className="pt-3 pb-2 text-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="font-semibold text-[13px] leading-[42px] uppercase tracking-wider text-[#061B3A] hover:text-[#004AAD] transition-colors cursor-pointer"
            >
              Login
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
