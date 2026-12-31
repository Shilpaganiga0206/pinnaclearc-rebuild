"use client";

import { useState, type KeyboardEvent } from "react";
import type { ServiceTextItem } from "@/types/service";

interface AiopsOperationsMapProps {
  items: ServiceTextItem[];
  sectionTitle: string;
}

export default function AiopsOperationsMap({
  items,
  sectionTitle,
}: AiopsOperationsMapProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);

  const activeItem = items[selectedIndex] ?? items[0];

  const handleDesktopKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % items.length;
      setSelectedIndex(next);
      document.getElementById(`aiops-map-node-${next}`)?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + items.length) % items.length;
      setSelectedIndex(prev);
      document.getElementById(`aiops-map-node-${prev}`)?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setSelectedIndex(0);
      document.getElementById("aiops-map-node-0")?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      const last = items.length - 1;
      setSelectedIndex(last);
      document.getElementById(`aiops-map-node-${last}`)?.focus();
    }
  };

  return (
    <section
      aria-labelledby="aiops-map-heading"
      className="bg-white py-[76px] lg:py-[100px] border-b border-slate-200/70"
    >
      <div className="site-container">
        <div className="max-w-[760px] mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-6 h-[2.5px] bg-[#ED1C24] rounded-full" />
            <span className="font-Rubik uppercase text-[12px] font-semibold tracking-[0.16em] text-[#004AAD]">
              Services
            </span>
          </div>
          <h2
            id="aiops-map-heading"
            className="font-Gordita font-bold text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] text-[#0B162C]"
          >
            {sectionTitle}
          </h2>
        </div>

        {/* Desktop Interactive Operations Map: Connected Map (Left) + Sticky Detail Panel (Right) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-12 items-start">
          {/* Left Connected Map */}
          <div
            className="lg:col-span-5 relative pl-8"
            role="tablist"
            aria-label="AIOps capabilities map"
            aria-orientation="vertical"
          >
            {/* Vertical connecting rail */}
            <div
              className="absolute left-[11px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#004AAD] via-[#004AAD]/45 to-[#ED1C24]/70"
              aria-hidden="true"
            />

            <div className="space-y-3">
              {items.map((item, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <div key={item.title} className="relative flex items-center">
                    {/* Horizontal branch connector */}
                    <span
                      className={`absolute -left-[21px] w-[21px] h-[2px] transition-colors duration-200 ${
                        isActive ? "bg-[#ED1C24]" : "bg-[#004AAD]/35"
                      }`}
                      aria-hidden="true"
                    />
                    {/* Node dot on rail */}
                    <span
                      className={`absolute -left-[26px] w-3 h-3 rounded-full border-2 transition-all duration-200 ${
                        isActive
                          ? "bg-[#ED1C24] border-white ring-2 ring-[#ED1C24]/40 scale-110"
                          : "bg-white border-[#004AAD]"
                      }`}
                      aria-hidden="true"
                    />

                    <button
                      id={`aiops-map-node-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="aiops-detail-panel"
                      onClick={() => setSelectedIndex(idx)}
                      onKeyDown={(e) => handleDesktopKeyDown(e, idx)}
                      className={`w-full text-left rounded-xl px-5 py-3.5 border transition-all duration-200 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] focus-visible:ring-offset-2 ${
                        isActive
                          ? "bg-[#0B162C] text-white border-[#004AAD] shadow-[0_14px_30px_rgba(0,74,173,0.18)]"
                          : "bg-[#F7F8FC] text-[#0B162C] border-slate-200/90 hover:bg-white hover:border-[#004AAD]/60"
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-Rubik text-[12px] font-semibold shrink-0 ${
                            isActive ? "text-[#60A5FA]" : "text-[#004AAD]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-Gordita font-semibold text-[16px] leading-[1.35] truncate">
                          {item.title}
                        </span>
                      </span>
                      <span
                        className={`text-[14px] shrink-0 transition-transform duration-200 ${
                          isActive
                            ? "text-[#ED1C24] translate-x-0.5"
                            : "text-slate-400"
                        }`}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Sticky Detail Panel */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div
              id="aiops-detail-panel"
              role="tabpanel"
              aria-labelledby={`aiops-map-node-${selectedIndex}`}
              aria-live="polite"
              className="rounded-2xl bg-[#0B162C] border border-white/10 p-8 xl:p-10 shadow-[0_24px_60px_rgba(11,22,44,0.16)]"
            >
              <div
                key={activeItem.title}
                className="hero-enter"
                style={{ animationDuration: "280ms" }}
              >
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ED1C24]" />
                    <span className="font-Rubik text-[12.5px] font-semibold tracking-[0.16em] uppercase text-[#93C5FD]">
                      {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                      {String(items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="font-Rubik text-[12px] text-slate-400">
                    AIOps Solutions
                  </span>
                </div>

                <h3 className="font-Gordita font-bold text-[28px] xl:text-[34px] leading-[1.2] tracking-[-0.02em] text-white mb-5">
                  {activeItem.title}
                </h3>

                <div className="h-[3px] w-14 bg-[#004AAD] mb-6 rounded-full" />

                <p className="text-[17px] xl:text-[18px] leading-[1.82] text-slate-300">
                  {activeItem.description}
                </p>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + items.length) % items.length
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-[14px] font-medium text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % items.length)
                    }
                    className="inline-flex items-center gap-2 rounded-md bg-[#004AAD] px-4 py-2 text-[14px] font-medium text-white hover:bg-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Vertical Accordion with Connecting Line */}
        <div className="lg:hidden relative pl-7">
          <div
            className="absolute left-[9px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#004AAD] via-[#004AAD]/45 to-[#ED1C24]/70"
            aria-hidden="true"
          />

          <div className="space-y-4">
            {items.map((item, idx) => {
              const isOpen = mobileOpenIndex === idx;
              return (
                <div key={item.title} className="relative">
                  <span
                    className={`absolute -left-[24px] top-5 w-3 h-3 rounded-full border-2 transition-all duration-200 ${
                      isOpen
                        ? "bg-[#ED1C24] border-white ring-2 ring-[#ED1C24]/40"
                        : "bg-white border-[#004AAD]"
                    }`}
                    aria-hidden="true"
                  />

                  <div
                    className={`rounded-xl border transition-colors duration-200 overflow-hidden ${
                      isOpen
                        ? "bg-[#0B162C] border-[#004AAD] text-white shadow-[0_14px_30px_rgba(11,22,44,0.14)]"
                        : "bg-[#F7F8FC] border-slate-200/90 text-[#0B162C]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`aiops-mobile-panel-${idx}`}
                      onClick={() =>
                        setMobileOpenIndex((prev) => (prev === idx ? null : idx))
                      }
                      className="w-full text-left px-4 py-4 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] focus-visible:ring-inset"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-Rubik text-[12px] font-semibold shrink-0 ${
                            isOpen ? "text-[#60A5FA]" : "text-[#004AAD]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-Gordita font-semibold text-[17px] leading-[1.35]">
                          {item.title}
                        </span>
                      </span>
                      <span
                        className={`font-Rubik text-[18px] leading-none shrink-0 transition-transform duration-200 ${
                          isOpen ? "text-[#ED1C24] rotate-45" : "text-[#004AAD]"
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={`aiops-mobile-panel-${idx}`}
                        className="px-4 pb-5 pt-1 border-t border-white/10"
                      >
                        <p className="text-[15.5px] leading-[1.78] text-slate-300">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
