"use client";

import HighlightedText from "@/components/Common/HighlightedText";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import { useEffect, useState } from "react";

const DURATION_MS = 5000;
const FADE_MS = 700;
// Matches the SkyTech Ltd logo text used in the header.
const NAME = "SkyTech Ltd";

const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const start = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min(100, Math.round((elapsed / DURATION_MS) * 100)));

      if (elapsed >= DURATION_MS) {
        clearInterval(interval);
        setFading(true);
        document.body.style.overflow = "";
        hideTimer = setTimeout(() => setDone(true), FADE_MS);
      }
    }, 50);

    return () => {
      clearInterval(interval);
      if (hideTimer) clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      role="status"
      aria-label="Loading Sky Tech Ltd website"
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-white transition-opacity duration-700 dark:bg-black ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="preloader-logo mb-5">
        <Image
          src="/images/favicon.png"
          alt="Sky Tech Ltd logo"
          width={96}
          height={96}
          priority
          className="h-24 w-24 object-contain"
        />
      </div>

      <div
        role="img"
        aria-label="Sky Tech Ltd"
        className="text-4xl font-extrabold tracking-tight whitespace-nowrap sm:text-5xl"
      >
        {NAME.split("").map((char, index) => (
          <span
            key={index}
            aria-hidden="true"
            style={{ animationDelay: `${index * 90}ms` }}
            className={`preloader-letter inline-block ${
              index < 7
                ? "text-dark dark:text-white"
                : "text-primary dark:text-sky-300"
            }`}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>

      <p className="preloader-tagline text-body-color dark:text-body-color-dark mt-4 px-4 text-center text-sm font-semibold tracking-widest uppercase sm:text-base">
        <HighlightedText text={siteConfig.tagline} />
      </p>

      <div className="mt-10 h-1.5 w-56 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
        <div
          className="bg-primary h-full rounded-full transition-[width] duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-body-color dark:text-body-color-dark mt-3 text-sm font-semibold tabular-nums">
        {progress}%
      </p>
    </div>
  );
};

export default Preloader;
