import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import {
  gsap,
  ScrollTrigger,
  MOTION_CONFIG,
  prefersReducedMotion,
} from "../utils/motion";
import ProjectCard from "./ProjectCard";
import MagneticButton from "./MagneticButton";

export default function HorizontalWorks({ projects, onExplore }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!section || !track || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    // Image mask reveal on scroll entrance
    const maskCtx = gsap.context(() => {
      gsap.fromTo(
        ".project-mask-frame",
        { clipPath: "inset(12% 0% 12% 0% round 16px)", opacity: 0.4 },
        {
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: MOTION_CONFIG.ease.reveal,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, section);

    // Sticky horizontal scroll on desktop (>= 1024px)
    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () =>
        Math.max(track.scrollWidth - window.innerWidth + 160, 0);

      if (getScrollAmount() <= 0) return;

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress) {
              progress.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              projects.length,
              Math.max(1, Math.round(self.progress * (projects.length - 1)) + 1)
            );
            setActiveIndex(nextIdx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      maskCtx.revert();
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, [projects.length]);

  return (
    <section
      ref={sectionRef}
      data-glow="blue"
      className="relative w-full bg-[#F5F5F0] text-[#101010] py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Selected Archive
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#101010]">
              Impressive Works
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="max-w-[290px] text-[10px] sm:text-[11px] leading-[1.55] uppercase tracking-wider text-neutral-500 md:text-right">
              {PROFILE.worksSubtext}
            </p>
            {/* Desktop horizontal scroll counter + progress bar */}
            <div className="hidden lg:flex items-center gap-3">
              <span className="text-[11px] font-mono text-neutral-500">
                {String(activeIndex).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <div className="w-40 h-0.5 bg-neutral-200 rounded-full overflow-hidden">
                <div
                  ref={progressRef}
                  className="w-full h-full bg-[#4055F5] origin-left scale-x-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop: sticky horizontal track; Mobile/Tablet: touch-friendly 1-2 col grid */}
      <div
        ref={trackRef}
        className="px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-7 lg:gap-8 lg:w-max"
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className="lg:w-[540px] xl:w-[600px] shrink-0"
          >
            <ProjectCard project={project} compactDescription />
          </div>
        ))}
      </div>

      <div className="mt-12 sm:mt-14 flex justify-center">
        <MagneticButton
          type="button"
          onClick={onExplore}
          data-cursor="EXPLORE"
          className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-neutral-300 hover:border-[#101010] hover:bg-[#101010] hover:text-white text-xs sm:text-sm font-medium text-neutral-800 transition-colors duration-200 cursor-pointer"
        >
          <span>Explore more</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </MagneticButton>
      </div>
    </section>
  );
}
