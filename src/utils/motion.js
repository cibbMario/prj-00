import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const MOTION_CONFIG = {
  ease: {
    reveal: "power3.out",
    cinematic: "expo.out",
    smooth: "power2.out",
  },
  duration: {
    fast: 0.45,
    base: 0.7,
    hero: 1.05,
  },
  stagger: {
    chars: 0.02,
    words: 0.035,
    cards: 0.075,
  },
  scroll: {
    start: "top 84%",
  },
};

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

export function createScrollReveal(targets, trigger, options = {}) {
  const {
    y = 26,
    yPercent,
    duration = MOTION_CONFIG.duration.base,
    stagger = MOTION_CONFIG.stagger.cards,
    ease = MOTION_CONFIG.ease.reveal,
    start = MOTION_CONFIG.scroll.start,
  } = options;

  const fromVars =
    yPercent !== undefined ? { yPercent, opacity: 0 } : { y, opacity: 0 };
  const toVars = {
    ...(yPercent !== undefined ? { yPercent: 0 } : { y: 0 }),
    opacity: 1,
    duration,
    stagger,
    ease,
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  };

  return gsap.fromTo(targets, fromVars, toVars);
}

/**
 * Smooth scroll-controlled background/text color interpolation.
 */
export function createColorTransition(trigger, target, toVars, options = {}) {
  const { start = "top 65%", end = "top 20%", scrub = true } = options;

  return gsap.to(target, {
    ...toVars,
    ease: "none",
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub,
    },
  });
}
