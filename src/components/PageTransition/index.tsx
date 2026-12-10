"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef, useState } from "react";

// Total curtain sequence: logo flash (~0.45s) + panels sliding out (0.6s).
const CURTAIN_MS = 1100;

const PageTransition = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const [showCurtain, setShowCurtain] = useState(false);

  useEffect(() => {
    // Skip the curtain on first load (the preloader covers it anyway).
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setShowCurtain(true);
    const timer = setTimeout(() => setShowCurtain(false), CURTAIN_MS);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {children}
      {showCurtain && (
        <div
          key={pathname}
          aria-hidden="true"
          className="curtain-overlay pointer-events-none fixed inset-0 z-[9990]"
        >
          {/* Site-matched panels: dark theme color blending into primary blue at the seam */}
          <div className="curtain-panel-left absolute top-0 left-0 h-full w-1/2 overflow-hidden border-r border-white/25 bg-[linear-gradient(90deg,#1d2430_0%,#2b3f8f_55%,#4a6cf7_100%)]">
            <div className="absolute top-1/4 -left-16 h-56 w-56 rounded-full border border-white/15" />
          </div>
          <div className="curtain-panel-right absolute top-0 right-0 h-full w-1/2 overflow-hidden border-l border-white/25 bg-[linear-gradient(270deg,#1d2430_0%,#2b3f8f_55%,#4a6cf7_100%)]">
            <div className="absolute -right-16 bottom-1/4 h-56 w-56 rounded-full border border-white/15" />
          </div>

          {/* Logo flash, composed like the preloader/branding */}
          <div className="curtain-logo absolute inset-0 flex flex-col items-center justify-center gap-3">
            <Image
              src="/images/favicon.png"
              alt=""
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
            <span className="text-3xl font-extrabold tracking-tight text-white">
              SkyTech <span className="text-sky-300">Ltd</span>
            </span>
            <span className="text-xs font-semibold tracking-[0.3em] text-white/70 uppercase">
              Software, Web &amp; IT Solutions
            </span>
          </div>
        </div>
      )}
    </>
  );
};

export default PageTransition;
