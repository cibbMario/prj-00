import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../utils/motion";

export default function KineticStatement({
  lineOne = "DESIGNING INTERFACES THAT MOVE",
  lineTwo = "ENGINEERING EXPERIENCES THAT STAY",
}) {
  const wrapRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        row1Ref.current,
        { xPercent: -6 },
        {
          xPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        row2Ref.current,
        { xPercent: 8 },
        {
          xPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrapRef}
      data-glow="lime"
      className="w-full py-14 sm:py-20 bg-[#C7FF3D] text-[#101010] overflow-hidden border-y border-[#101010]/15 select-none"
    >
      <div className="flex flex-col gap-3 sm:gap-5">
        <div
          ref={row1Ref}
          className="font-display font-extrabold text-[8.5vw] sm:text-[6vw] lg:text-[78px] leading-none tracking-[-0.03em] whitespace-nowrap text-[#101010]"
        >
          {lineOne} <span className="text-[#4055F5]">•</span> {lineOne}
        </div>
        <div
          ref={row2Ref}
          className="font-display font-extrabold text-[8.5vw] sm:text-[6vw] lg:text-[78px] leading-none tracking-[-0.03em] whitespace-nowrap text-transparent [-webkit-text-stroke:1.5px_#101010]"
        >
          {lineTwo}{" "}
          <span className="text-[#4055F5] [-webkit-text-stroke:0px]">•</span>{" "}
          {lineTwo}
        </div>
      </div>
    </section>
  );
}
