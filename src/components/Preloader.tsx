"use client";

import { useEffect, useState } from "react";

const LETTERS = "PINNACLEARC".split("");

export default function Preloader() {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 650);
    const hideTimer = setTimeout(() => setHidden(true), 1150);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[999999] flex items-center justify-center bg-white transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="text-center select-none px-4">
        <div className="preloader-spinner mx-auto mb-[36px] h-[140px] w-[140px] md:h-[170px] md:w-[170px] rounded-full border-[3px] border-solid border-[rgba(0,74,173,0.08)] border-y-[#004AAD]" />
        <div className="text-center">
          {LETTERS.map((letter, idx) => (
            <span
              key={`${letter}-${idx}`}
              data-text-preloader={letter}
              className="letters-loading"
              style={
                {
                  "--letter-delay": `${(0.1 + idx * 0.02).toFixed(2)}s`,
                } as React.CSSProperties
              }
            >
              {letter}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
