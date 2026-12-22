import { useEffect, useRef } from "react";
import { gsap, MOTION_CONFIG, prefersReducedMotion } from "../utils/motion";
import { PROFILE } from "../data/portfolioData";

export default function PageTransition({ isTransitioning, targetLabel }) {
  const overlayRef = useRef(null);
  const hasTransitionedRef = useRef(false);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    // Keep completely hidden on initial mount
    if (!hasTransitionedRef.current && !isTransitioning) {
      gsap.set(el, { yPercent: 100, autoAlpha: 0 });
      return;
    }

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 0 });
      return;
    }

    if (isTransitioning) {
      hasTransitionedRef.current = true;
      gsap.killTweensOf(el);
      gsap.set(el, { autoAlpha: 1 });
      gsap.fromTo(
        el,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.35,
          ease: MOTION_CONFIG.ease.reveal,
        }
      );
    } else if (hasTransitionedRef.current) {
      gsap.killTweensOf(el);
      gsap.to(el, {
        yPercent: -100,
        duration: 0.45,
        ease: MOTION_CONFIG.ease.reveal,
        onComplete: () => {
          gsap.set(el, { yPercent: 100, autoAlpha: 0 });
        },
      });
    }
  }, [isTransitioning]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{ opacity: 0, visibility: "hidden" }}
      className="fixed inset-0 z-[9990] pointer-events-none bg-[#101010] text-white flex flex-col items-center justify-center"
    >
      <span className="text-[11px] uppercase tracking-[0.25em] text-[#4055F5] font-semibold">
        {PROFILE.brand}
      </span>
      <span className="mt-2 font-display text-3xl sm:text-5xl font-medium tracking-tight capitalize">
        {targetLabel}
      </span>
    </div>
  );
}
