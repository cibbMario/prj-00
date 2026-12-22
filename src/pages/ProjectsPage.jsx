import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, EXPERIMENTAL_PROJECTS } from "../data/portfolioData";
import { gsap, MOTION_CONFIG, prefersReducedMotion } from "../utils/motion";
import Header from "../components/Header";
import ProjectCard from "../components/ProjectCard";
import ProjectPreview from "../components/ProjectPreview";
import ProjectCaseStudyModal from "../components/ProjectCaseStudyModal";
import SplitText from "../components/SplitText";
import MagneticButton from "../components/MagneticButton";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function ProjectsPage({ onNavigate, onOpenContact }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const pageRef = useRef(null);

  const featuredSpotlight = PROJECTS[0];
  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".projects-split-word",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION_CONFIG.duration.base,
          stagger: MOTION_CONFIG.stagger.words,
          ease: MOTION_CONFIG.ease.reveal,
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-grid-item",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: MOTION_CONFIG.stagger.cards,
          ease: MOTION_CONFIG.ease.reveal,
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  const handleNextCaseStudy = () => {
    if (!activeCaseStudy) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeCaseStudy.id);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    setActiveCaseStudy(next);
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F5F5F0] text-[#101010]">
      <Header currentPage="projects" onNavigate={onNavigate} />

      {/* 1. PROJECTS HERO */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-16 pb-10">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#4055F5] font-semibold">
          Selected Works &amp; Case Studies
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl md:text-[54px] font-normal tracking-tight leading-[1.12] text-[#101010] max-w-3xl">
          <SplitText
            text="welcome to my realm of wild projects and awesome creations"
            mode="words"
            itemClassName="projects-split-word"
          />
        </h1>
      </section>

      {/* 2. FEATURED PROJECT SPOTLIGHT — ELECTRIC BLUE */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-16">
        <div className="rounded-3xl bg-[#4055F5] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_20px_50px_rgba(64,85,245,0.22)]">
          <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden border border-white/20 bg-white">
            <ProjectPreview
              variant={featuredSpotlight.variant}
              title={featuredSpotlight.title}
            />
          </div>
          <div className="lg:col-span-5">
            <span className="inline-block px-3 py-1 rounded-full bg-[#C7FF3D] text-[#101010] text-[10px] uppercase tracking-[0.2em] font-bold">
              Featured Spotlight
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-medium tracking-tight text-white">
              {featuredSpotlight.title}
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#A9B8FF] leading-relaxed">
              {featuredSpotlight.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton
                type="button"
                onClick={() => setActiveCaseStudy(featuredSpotlight)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C7FF3D] hover:bg-white text-[#101010] text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Read Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. CATEGORY FILTERS + 2-COLUMN PROJECT GALLERY */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer ${
                  active
                    ? "bg-[#101010] text-white"
                    : "bg-[#F2F2F2] text-neutral-600 hover:bg-neutral-200 hover:text-[#101010]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-grid-item flex flex-col">
              <ProjectCard project={project} showDetails />
              <div className="mt-3 pl-8.5">
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(project)}
                  className="text-xs font-medium text-[#4055F5] hover:underline underline-offset-4 cursor-pointer"
                >
                  Inspect Case Study &amp; Process →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. EXPERIMENTAL PROJECTS SECTION */}
      <section className="w-full bg-[#101010] text-white py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
            Creative Lab
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight mb-10">
            Experimental Prototypes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EXPERIMENTAL_PROJECTS.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl bg-[#161619] border border-white/10 p-6"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#4055F5]">
                  {exp.tag}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold">
                  {exp.title}
                </h3>
                <p className="mt-2 text-xs text-neutral-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectCaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onNextProject={handleNextCaseStudy}
      />

      <ContactSection dark={false} onOpenContact={onOpenContact} />
      <Footer inverted={false} />
    </div>
  );
}
