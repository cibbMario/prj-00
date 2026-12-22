import { useEffect, useRef, useState } from "react";
import {
  Code2,
  Palette,
  Terminal,
  Server,
  Sparkles,
  Database,
  Cpu,
  Smartphone,
  GitBranch,
  Cloud,
  Layers,
  FlaskConical,
} from "lucide-react";
import { SKILL_GROUPS, SKILLS_EXPLORING } from "../data/portfolioData";
import {
  gsap,
  MOTION_CONFIG,
  createScrollReveal,
  isFinePointer,
  prefersReducedMotion,
} from "../utils/motion";
import Header from "../components/Header";
import FloatingDock from "../components/FloatingDock";
import SplitText from "../components/SplitText";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

const SKILL_ICONS = {
  frontend: Code2,
  styling: Palette,
  languages: Terminal,
  backend: Server,
  animations: Sparkles,
  databases: Database,
  "cs-core": Cpu,
  mobile: Smartphone,
  vcs: GitBranch,
  cloud: Cloud,
  uiux: Layers,
  testing: FlaskConical,
};

const SKILL_FILTERS = [
  { id: "all", label: "All Expertise" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "design", label: "UI/UX & Design" },
  { id: "tools", label: "Dev Tools & CS" },
];

function SkillCard({ skill, index, Icon, expanded, onToggle }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !isFinePointer() || prefersReducedMotion()) return;

    const handleMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = (x / rect.width - 0.5) * 7;
      const rotateX = -(y / rect.height - 0.5) * 7;

      gsap.to(card, {
        rotateX,
        rotateY,
        transformPerspective: 800,
        duration: 0.35,
        ease: "power2.out",
      });

      if (glow) {
        glow.style.opacity = "1";
        glow.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(199,255,61,0.16), transparent 70%)`;
      }
    };

    const handleLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.45,
        ease: MOTION_CONFIG.ease.reveal,
      });
      if (glow) glow.style.opacity = "0";
    };

    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", handleLeave);

    return () => {
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", handleLeave);
    };
  }, [skill.accent]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onToggle}
      data-glow="lime"
      className={`skill-card-item group relative text-left rounded-2xl bg-[#292929] border p-6 flex flex-col justify-between transition-colors duration-200 overflow-hidden will-change-transform cursor-pointer ${
        expanded ? "border-[#C7FF3D]" : "border-white/10 hover:border-[#C7FF3D]"
      } ${skill.span}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />

      <div className="relative z-10 w-full">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#4055F5]/40 bg-[#4055F5]/15 text-[#4055F5] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#C7FF3D] group-hover:text-[#101010] group-hover:border-[#C7FF3D]">
            <Icon className="w-5 h-5" />
          </div>

          <span className="text-[10px] font-mono uppercase tracking-widest text-[#A9B8FF]/70">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h2 className="font-display text-lg font-semibold tracking-tight text-white group-hover:text-[#C7FF3D] transition-colors">
          {skill.title}
        </h2>

        <p className="mt-2 text-xs sm:text-sm text-[#A9B8FF] leading-relaxed">
          {skill.description}
        </p>

        {expanded && (
          <p className="mt-3 text-[11px] text-[#C7FF3D] font-medium">
            Applied across personal projects, interactive prototypes, and
            full-stack coursework.
          </p>
        )}
      </div>

      <div className="relative z-10 w-full mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
        {skill.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-lg bg-[#080B20]/70 border border-white/10 text-[11px] font-medium text-[#A9B8FF] group-hover:border-[#C7FF3D]/40 group-hover:text-white transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </button>
  );
}

export default function SkillsPage({ onNavigate, onOpenContact }) {
  const pageRef = useRef(null);
  const gridRef = useRef(null);
  const [filter, setFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);
  const [demoAccent, setDemoAccent] = useState("#4055F5");
  const [demoRadius, setDemoRadius] = useState(16);

  const visibleSkills =
    filter === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((s) => s.category === filter);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-split-word",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION_CONFIG.duration.base,
          stagger: MOTION_CONFIG.stagger.words,
          ease: MOTION_CONFIG.ease.reveal,
        }
      );

      if (gridRef.current) {
        createScrollReveal(".skill-card-item", gridRef.current, {
          y: 28,
          stagger: 0.055,
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      data-glow="lime"
      className="min-h-screen bg-[#080B20] text-white bg-dark-grid"
    >
      <Header currentPage="skills" onNavigate={onNavigate} dark />

      {/* 1. SKILLS HERO */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-10">
        <div className="relative rounded-3xl border border-dashed border-[#A9B8FF]/20 bg-[#080B20]/90 px-6 sm:px-12 py-16 sm:py-24 text-center overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, rgba(64,85,245,0.18) 0%, transparent 60%)",
            }}
          />

          <h1 className="relative z-10 font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.08] max-w-2xl mx-auto">
            <SplitText
              text="Skills that fuel my passion"
              mode="words"
              itemClassName="skills-split-word"
            />
          </h1>

          <div className="relative z-10 mt-10 flex justify-center">
            <FloatingDock
              currentPage="skills"
              onNavigate={onNavigate}
              onOpenContact={onOpenContact}
            />
          </div>
        </div>
      </section>

      {/* 2. MAIN EXPERTISE + CATEGORY FILTERS */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Main Expertise
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-tight">
              Frontend, Backend, UI/UX &amp; Engineering Tools
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  filter === f.id
                    ? "bg-[#4055F5] text-white"
                    : "bg-white/5 text-neutral-300 border border-white/10 hover:border-white/30"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3-6. BENTO SKILLS GRID */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          {visibleSkills.map((skill, index) => {
            const Icon = SKILL_ICONS[skill.id] || Code2;
            return (
              <SkillCard
                key={skill.id}
                skill={skill}
                index={index}
                Icon={Icon}
                expanded={expandedId === skill.id}
                onToggle={() =>
                  setExpandedId((prev) => (prev === skill.id ? null : skill.id))
                }
              />
            );
          })}
        </div>
      </section>

      {/* 7 & 8. LEARNING JOURNEY & CURRENTLY EXPLORING */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 rounded-3xl bg-[#161619] border border-white/10 p-7 sm:p-9">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Learning Journey
            </span>
            <h3 className="mt-2 font-display text-2xl font-medium">
              Always iterating, always shipping.
            </h3>
            <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
              Every project is an opportunity to push layout craft, motion
              timing, and clean architecture further — bridging design systems
              with real-world engineering.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-[#161619] border border-white/10 p-7 sm:p-9">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Currently Exploring
            </span>
            <ul className="mt-4 space-y-3">
              {SKILLS_EXPLORING.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-sm text-neutral-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4055F5]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. INTERACTIVE SKILL DEMONSTRATION (LIVE TOKEN PLAYGROUND) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="rounded-3xl bg-[#161619] border border-white/10 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Interactive Skill Demo
            </span>
            <h3 className="mt-2 font-display text-2xl font-medium">
              Live Design Token Sandbox
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-neutral-400">
              Adjust accent color and corner radius tokens to preview live
              component styling.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <span className="block text-xs text-neutral-400 mb-2">
                  Accent Token
                </span>
                <div className="flex gap-2">
                  {["#4055F5", "#10B981", "#F59E0B", "#EC4899"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setDemoAccent(c)}
                      aria-label={`Select accent ${c}`}
                      className={`w-7 h-7 rounded-full border-2 cursor-pointer ${
                        demoAccent === c ? "border-white scale-110" : "border-transparent"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-2">
                  Border Radius: {demoRadius}px
                </label>
                <input
                  type="range"
                  min={0}
                  max={28}
                  value={demoRadius}
                  onChange={(e) => setDemoRadius(Number(e.target.value))}
                  className="w-full accent-[#4055F5]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex justify-center">
            <div
              className="w-full max-w-md bg-[#101010] border border-white/15 p-6 transition-all duration-200"
              style={{ borderRadius: `${demoRadius}px` }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[10px] uppercase tracking-widest font-semibold"
                  style={{ color: demoAccent }}
                >
                  Live Component
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: demoAccent }}
                />
              </div>
              <h4 className="mt-3 font-display text-xl font-semibold">
                Token-Driven Interface
              </h4>
              <p className="mt-1.5 text-xs text-neutral-400">
                CSS variables + React state updating geometry and contrast in
                real time.
              </p>
              <div className="mt-5">
                <span
                  className="inline-block px-4 py-2 text-xs font-medium text-white transition-all"
                  style={{
                    backgroundColor: demoAccent,
                    borderRadius: `${Math.max(4, demoRadius - 4)}px`,
                  }}
                >
                  Interactive Action
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection dark onOpenContact={onOpenContact} />
      <Footer inverted />
    </div>
  );
}
