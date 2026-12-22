import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../utils/motion";

export default function SignatureSVG({ dark = false }) {
  const pathRef = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!path || !svg) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;

    if (prefersReducedMotion()) {
      path.style.strokeDashoffset = "0";
      return;
    }

    path.style.strokeDashoffset = `${length}`;

    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: svg,
        start: "top 85%",
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 240 72"
      fill="none"
      aria-label="Mario signature"
      className="w-36 sm:w-44 h-auto overflow-visible"
    >
      <path
        ref={pathRef}
        d="M14 54 C20 26, 26 12, 32 12 C36 12, 34 48, 38 48 C43 48, 52 14, 58 14 C62 14, 56 50, 64 50 C70 50, 78 36, 86 34 C94 32, 98 46, 90 50 C82 54, 78 40, 88 34 C96 30, 102 48, 108 46 C114 44, 118 32, 124 32 C128 32, 128 48, 136 46 C142 44, 146 34, 150 34 C152 34, 152 48, 160 46 C168 44, 174 32, 184 34 C194 36, 194 48, 184 50 C174 52, 172 38, 184 34 C198 30, 212 32, 228 28"
        stroke={dark ? "#FFFFFF" : "#101010"}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
