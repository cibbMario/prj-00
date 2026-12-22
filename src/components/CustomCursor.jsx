import { useEffect, useRef, useState } from "react";
import { gsap, isFinePointer, prefersReducedMotion } from "../utils/motion";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const [label, setLabel] = useState("");
  const [glowTone, setGlowTone] = useState("blue");
  const [enabled] = useState(() => isFinePointer() && !prefersReducedMotion());

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !glow) return;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.14, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.14, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.36, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.36, ease: "power3.out" });
    const xGlow = gsap.quickTo(glow, "x", { duration: 0.55, ease: "power2.out" });
    const yGlow = gsap.quickTo(glow, "y", { duration: 0.55, ease: "power2.out" });

    const onMove = (e) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
      xGlow(e.clientX);
      yGlow(e.clientY);

      const glowZone = e.target?.closest?.("[data-glow]");
      setGlowTone(glowZone?.getAttribute("data-glow") === "lime" ? "lime" : "blue");

      const target = e.target?.closest?.("[data-cursor]");
      if (target) {
        setLabel(target.getAttribute("data-cursor") || "");
      } else {
        const interactive = e.target?.closest?.("a, button");
        setLabel(interactive ? "•" : "");
      }
    };

    const onLeave = () => {
      gsap.to([dot, ring, glow], { opacity: 0, duration: 0.2 });
    };
    const onEnter = () => {
      gsap.to([dot, ring, glow], { opacity: 1, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasText = label && label !== "•";
  const isInteractive = label === "•";

  return (
    <>
      {/* Soft radial cursor lighting */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9995] pointer-events-none -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-2xl transition-colors duration-300"
        style={{
          background:
            glowTone === "lime"
              ? "radial-gradient(circle, rgba(199,255,61,0.18) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(64,85,245,0.16) 0%, transparent 70%)",
        }}
      />

      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#4055F5] transition-transform duration-150"
        style={{
          transform: `translate(-50%, -50%) scale(${hasText ? 0 : isInteractive ? 0.5 : 1})`,
        }}
      />

      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-200 ${
          hasText
            ? "w-20 h-20 bg-[#C7FF3D] text-[#101010] text-[10px] font-bold tracking-widest uppercase shadow-lg"
            : isInteractive
              ? "w-11 h-11 border border-[#4055F5] bg-[#4055F5]/10"
              : "w-8 h-8 border border-neutral-400/50"
        }`}
      >
        {hasText ? label : null}
      </div>
    </>
  );
}
