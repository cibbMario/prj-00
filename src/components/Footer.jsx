import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { gsap, MOTION_CONFIG, prefersReducedMotion } from "../utils/motion";
import MagneticButton from "./MagneticButton";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ inverted = false }) {
  const sigRef = useRef(null);

  useEffect(() => {
    const el = sigRef.current;
    if (!el || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      el,
      { y: 42, opacity: 0.2, letterSpacing: "0.02em" },
      {
        y: 0,
        opacity: 1,
        letterSpacing: "-0.04em",
        duration: MOTION_CONFIG.duration.hero,
        ease: MOTION_CONFIG.ease.cinematic,
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const bgClass = inverted
    ? "bg-white text-[#101010]"
    : "bg-[#101010] text-white";

  const buttonClass = inverted
    ? "bg-[#101010] text-white hover:bg-[#4055F5]"
    : "bg-white text-[#101010] hover:bg-[#4055F5] hover:text-white";

  return (
    <footer className={`w-full overflow-hidden transition-colors ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-4 sm:pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg sm:text-2xl md:text-3xl font-medium tracking-tight">
              {PROFILE.footerQuote}
            </p>
            <p
              className={`mt-1 text-[11px] tracking-wide ${
                inverted ? "text-neutral-500" : "text-neutral-400"
              }`}
            >
              © {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
            </p>
          </div>

          <MagneticButton
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            data-cursor="TOP"
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${buttonClass}`}
          >
            <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </MagneticButton>
        </div>

        {/* Oversized playful signature typography */}
        <div className="mt-6 sm:mt-8 select-none overflow-hidden">
          <div
            ref={sigRef}
            className="font-display font-extrabold tracking-[-0.04em] leading-[0.86] text-[15.2vw] sm:text-[14.2vw] xl:text-[190px] whitespace-nowrap"
          >
            {PROFILE.signature}
          </div>
        </div>
      </div>
    </footer>
  );
}
