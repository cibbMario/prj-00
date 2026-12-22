import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  HOME_PHILOSOPHY,
  WHAT_I_DO,
  WORKING_APPROACH,
} from "../data/portfolioData";
import {
  gsap,
  MOTION_CONFIG,
  createScrollReveal,
  createColorTransition,
  isFinePointer,
  prefersReducedMotion,
} from "../utils/motion";
import Header from "../components/Header";
import FloatingDock from "../components/FloatingDock";
import SplitText from "../components/SplitText";
import MagneticButton from "../components/MagneticButton";
import KineticStatement from "../components/KineticStatement";
import HorizontalWorks from "../components/HorizontalWorks";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

const InteractiveLab = lazy(() => import("../components/InteractiveLab"));

export default function HomePage({ onNavigate, onOpenContact }) {
  const pageRef = useRef(null);
  const heroSectionRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const portraitImgRef = useRef(null);
  const aboutRef = useRef(null);
  const underlineRef = useRef(null);
  const philosophyRef = useRef(null);
  const approachRef = useRef(null);

  const [activeDiscipline, setActiveDiscipline] = useState(WHAT_I_DO[0].id);
  const [activeStep, setActiveStep] = useState("01");

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const currentDiscipline =
    WHAT_I_DO.find((d) => d.id === activeDiscipline) || WHAT_I_DO[0];

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: MOTION_CONFIG.ease.cinematic },
      });

      tl.fromTo(
        portraitWrapRef.current,
        { clipPath: "inset(16% 10% 0% 10% round 28px)", opacity: 0.35 },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          opacity: 1,
          duration: MOTION_CONFIG.duration.hero,
        }
      )
        .fromTo(
          ".hero-split-char",
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: MOTION_CONFIG.duration.base,
            stagger: MOTION_CONFIG.stagger.chars,
            ease: MOTION_CONFIG.ease.reveal,
          },
          "-=0.7"
        )
        .fromTo(
          ".hero-fade-in",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION_CONFIG.duration.base,
            stagger: 0.1,
            ease: MOTION_CONFIG.ease.reveal,
          },
          "-=0.45"
        );

      if (portraitImgRef.current && heroSectionRef.current) {
        gsap.to(portraitImgRef.current, {
          scale: 1.08,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (aboutRef.current) {
        createScrollReveal(".about-split-word", aboutRef.current, {
          yPercent: 105,
          stagger: 0.02,
        });
      }

      if (underlineRef.current) {
        gsap.fromTo(
          underlineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: MOTION_CONFIG.ease.reveal,
            scrollTrigger: {
              trigger: underlineRef.current,
              start: MOTION_CONFIG.scroll.start,
              once: true,
            },
          }
        );
      }

      if (philosophyRef.current) {
        createScrollReveal(".philosophy-card", philosophyRef.current, {
          y: 28,
          stagger: 0.1,
        });
      }

      if (approachRef.current) {
        createScrollReveal(".approach-card", approachRef.current, {
          y: 24,
          stagger: 0.08,
        });
      }

      // Scroll-controlled background interpolation into About section
      if (aboutRef.current) {
        createColorTransition(
          aboutRef.current,
          aboutRef.current,
          { backgroundColor: "#F5F5F0" },
          { start: "top 85%", end: "top 35%" }
        );
      }
    }, pageRef);

    let cleanupParallax = () => {};
    if (isFinePointer() && heroSectionRef.current && portraitImgRef.current) {
      const xTo = gsap.quickTo(portraitImgRef.current, "x", {
        duration: 0.65,
        ease: MOTION_CONFIG.ease.reveal,
      });
      const handleMove = (e) => {
        const offsetX = (e.clientX / window.innerWidth - 0.5) * 24;
        xTo(-offsetX);
      };
      const heroEl = heroSectionRef.current;
      heroEl.addEventListener("mousemove", handleMove, { passive: true });
      cleanupParallax = () => heroEl.removeEventListener("mousemove", handleMove);
    }

    return () => {
      cleanupParallax();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F5F5F0] text-[#101010]">
      {/* 1. CINEMATIC HERO — VOID BLACK + ELECTRIC BLUE */}
      <section
        ref={heroSectionRef}
        data-glow="blue"
        className="relative w-full h-[90vh] min-h-[600px] max-h-[920px] bg-[#101010] overflow-hidden flex flex-col justify-end"
      >
        <Header currentPage="home" onNavigate={onNavigate} overlay />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(64,85,245,0.28) 0%, rgba(16,16,16,0.92) 68%)",
          }}
        />

        <div
          ref={portraitWrapRef}
          className="absolute inset-x-0 bottom-0 top-6 sm:top-4 flex items-end justify-center pointer-events-none"
        >
          <img
            ref={portraitImgRef}
            src="/images/hero-portrait.png"
            alt={`${PROFILE.name} — ${PROFILE.heroTitle}`}
            className="h-[96%] sm:h-[102%] w-auto max-w-none object-contain object-bottom grayscale contrast-105 select-none will-change-transform"
            loading="eager"
          />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/40 via-black/15 to-transparent" />
        </div>

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 pb-3 pointer-events-none select-none">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-white/90 text-[11px] uppercase tracking-[0.22em] font-medium hero-fade-in">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4055F5]" />
              <span>{PROFILE.name}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#A9B8FF]">
              <span>Scroll to explore</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </span>
          </div>
        </div>

        <div className="relative z-10 w-full pb-12 sm:pb-16 pointer-events-none select-none">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <h1 className="font-display font-medium text-white text-[11vw] sm:text-[8.2vw] lg:text-[110px] leading-[0.95] tracking-[-0.03em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.22)]">
              <SplitText
                text={PROFILE.heroTitle}
                mode="chars"
                itemClassName="hero-split-char"
              />
            </h1>
          </div>
        </div>

        <div className="relative z-20 pb-6 flex justify-center hero-fade-in">
          <FloatingDock
            currentPage="home"
            onNavigate={onNavigate}
            onOpenContact={onOpenContact}
          />
        </div>
      </section>

      {/* 2. ANIMATED PERSONAL INTRODUCTION */}
      <section
        ref={aboutRef}
        className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold mb-4">
              About {PROFILE.name}
            </span>
            <p className="font-display text-xl sm:text-2xl md:text-[27px] font-normal text-[#101010] leading-[1.38] tracking-tight">
              <SplitText
                text={PROFILE.introLead}
                mode="words"
                itemClassName="about-split-word"
              />
            </p>
            <div
              ref={underlineRef}
              className="mt-6 h-[2px] w-24 bg-[#4055F5] origin-left"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-6 lg:pt-8">
            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed max-w-sm">
              {PROFILE.introSecondary}
            </p>

            <MagneticButton
              type="button"
              onClick={() => onNavigate("about")}
              data-cursor="ABOUT"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#4055F5] hover:bg-[#2F44E8] text-white text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer shadow-[0_10px_28px_rgba(64,85,245,0.28)]"
            >
              <span>More about me</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 3. LARGE SCROLLING TYPOGRAPHY STATEMENT */}
      <KineticStatement />

      {/* 4. PERSONAL PHILOSOPHY */}
      <section
        ref={philosophyRef}
        className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Personal Philosophy
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
              Design restraint, motion depth.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-xs">
            Three principles that guide every interface, interaction, and line of code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOME_PHILOSOPHY.map((item) => (
            <div
              key={item.id}
              className="philosophy-card group rounded-2xl border border-neutral-200 bg-white p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#4055F5] hover:-translate-y-1"
            >
              <span className="text-xs font-mono text-[#4055F5] font-semibold">
                {item.number}
              </span>
              <div className="mt-8">
                <h3 className="font-display text-xl font-semibold tracking-tight group-hover:text-[#4055F5] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FEATURED PROJECTS (STICKY HORIZONTAL ON DESKTOP) */}
      <HorizontalWorks
        projects={featuredProjects}
        onExplore={() => onNavigate("projects")}
      />

      {/* 6. WHAT I DO (INTERACTIVE DISCIPLINE SWITCHER) */}
      <section className="w-full bg-[#F2F2F2] text-[#101010] py-20 sm:py-28 border-y border-neutral-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
            What I Do
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight max-w-2xl">
            Bridging visual direction and interactive engineering.
          </h2>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-2">
              {WHAT_I_DO.map((d) => {
                const active = d.id === activeDiscipline;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveDiscipline(d.id)}
                    className={`w-full text-left px-5 py-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-[#101010] text-white border-[#101010] shadow-lg"
                        : "bg-white text-[#101010] border-neutral-200 hover:border-neutral-400"
                    }`}
                  >
                    <div className="font-display text-base font-semibold">
                      {d.title}
                    </div>
                    <div
                      className={`mt-1 text-xs ${
                        active ? "text-neutral-300" : "text-neutral-500"
                      }`}
                    >
                      {d.tagline}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-neutral-200 p-7 sm:p-10">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
                {currentDiscipline.tagline}
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-tight">
                {currentDiscipline.title}
              </h3>
              <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
                {currentDiscipline.description}
              </p>

              <div className="mt-6 pt-6 border-t border-neutral-200 flex flex-wrap gap-2">
                {currentDiscipline.deliverables.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-[#F2F2F2] text-xs font-medium text-neutral-800"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MY WORKING APPROACH */}
      <section
        ref={approachRef}
        className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Working Approach
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
              From blank canvas to production.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKING_APPROACH.map((item) => {
            const isSelected = activeStep === item.step;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(item.step)}
                className={`approach-card text-left rounded-2xl p-6 border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[#101010] text-white border-[#101010]"
                    : "bg-white text-[#101010] border-neutral-200 hover:border-[#4055F5]"
                }`}
              >
                <span
                  className={`text-xs font-mono font-semibold ${
                    isSelected ? "text-[#4055F5]" : "text-neutral-400"
                  }`}
                >
                  STEP {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isSelected ? "text-neutral-300" : "text-neutral-600"
                  }`}
                >
                  {item.detail}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 8. CREATIVE EXPERIMENTS (3D LAB + BEFORE/AFTER COMPARISON) */}
      <Suspense
        fallback={
          <div className="w-full bg-[#101010] text-neutral-500 py-24 text-center text-xs uppercase tracking-widest">
            Loading 3D Lab...
          </div>
        }
      >
        <InteractiveLab />
      </Suspense>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Interactive Comparison
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight">
              Structure meets polish.
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Drag the divider to compare raw wireframe hierarchy against the
              final monochrome and electric-blue interface layer.
            </p>
          </div>
          <div className="lg:col-span-7">
            <BeforeAfterSlider />
          </div>
        </div>
      </section>

      {/* 9. PERSONAL STATEMENT */}
      <section className="w-full bg-[#F2F2F2] text-[#101010] py-20 sm:py-28 border-t border-neutral-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#4055F5] font-semibold">
            Personal Statement
          </span>
          <blockquote className="mt-5 font-display text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-[1.18]">
            &ldquo;Great web experiences sit where disciplined engineering meets
            unmistakable visual personality.&rdquo;
          </blockquote>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              type="button"
              onClick={() => onNavigate("skills")}
              className="px-6 py-2.5 rounded-full bg-[#101010] hover:bg-[#4055F5] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              Explore Skills
            </MagneticButton>
            <MagneticButton
              type="button"
              onClick={() => onNavigate("contact")}
              className="px-6 py-2.5 rounded-full border border-neutral-300 hover:border-[#101010] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              Visit Contact Page
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 10. CONTACT CALL-TO-ACTION & FOOTER */}
      <ContactSection dark={false} onOpenContact={onOpenContact} />
      <Footer inverted={false} />
    </div>
  );
}
