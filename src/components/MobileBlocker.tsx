"use client";

import { useEffect, useState } from "react";

export default function MobileBlocker() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  if (!isMobile) return null;

  return (
    <div className="fixed inset-0 bg-[#0B0F19] text-white z-[99999] flex flex-col justify-center items-center p-6 text-center select-none">
      <div className="absolute w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center max-w-sm">
        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl mb-6 shadow-xl backdrop-blur-sm">
          <span className="text-4xl animate-pulse">💻</span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-3">
          Desktop Mode Required
        </h2>
        <p className="text-white/60 text-sm leading-relaxed mb-6">
          Hi! To experience the full interactive animations, custom transitions, and complete layouts of my portfolio, please open this website on a <b>Laptop or Desktop computer</b>.
        </p>
        <div className="text-xs text-white/30 border-t border-white/5 pt-4 w-full">
          Designed exclusively for larger screens.
        </div>
      </div>
    </div>
  );
}