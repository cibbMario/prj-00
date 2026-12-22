import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  PROFILE,
  ABOUT_DATA,
  HOME_PHILOSOPHY,
  WORKING_APPROACH,
} from "../data/portfolioData";
import {
  gsap,
  MOTION_CONFIG,
  createScrollReveal,
  prefersReducedMotion,
} from "../utils/motion";
import Header from "../components/Header";
import FloatingDock from "../components/FloatingDock";
import SplitText from "../components/SplitText";
import MagneticButton from "../components/MagneticButton";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function AboutPage({ onNavigate, onOpenContact }) {
  const pageRef = useRef(null);
  const timelineRef = useRef(null);
  const [activeMilestone, setActiveMilestone] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-word",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION_CONFIG.duration.base,
          stagger: MOTION_CONFIG.stagger.words,
          ease: MOTION_CONFIG.ease.reveal,
        }
      );

      if (timelineRef.current) {
        createScrollReveal(".timeline-item", timelineRef.current, {
          y: 26,
          stagger: 0.08,
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F5F5F0] text-[#101010]">
      {/* 1. ABOUT HERO — ACID LIME ENERGY */}
      <section
        data-glow="lime"
        className="w-full bg-[#C7FF3D] text-[#101010] pb-16 border-b border-[#101010]/15"
      >
        <Header currentPage="about" onNavigate={onNavigate} />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-14">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#4055F5] font-bold">
            About {PROFILE.name}
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.06] max-w-3xl text-[#101010]">
            <SplitText
              text={ABOUT_DATA.heroTitle}
              mode="words"
              itemClassName="about-hero-word"
            />
          </h1>

          <div className="mt-10 flex justify-start">
            <FloatingDock
              currentPage="about"
              onNavigate={onNavigate}
              onOpenContact={onOpenContact}
            />
          </div>
        </div>
      </section>

      {/* 2. PERSONAL INTRODUCTION + PORTRAIT */}
      <section className="w-full bg-[#FFFFFF] py-16 sm:py-24 border-b border-[#D9D9D3]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-3xl bg-[#B5B5B5] overflow-hidden flex items-end justify-center border border-neutral-300/60">
              <img
                src="/images/hero-portrait.png"
                alt={PROFILE.name}
                className="h-[96%] w-auto object-contain object-bottom grayscale contrast-105"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Personal Introduction
            </span>
            <p className="mt-4 font-display text-2xl sm:text-3xl font-normal leading-[1.35] tracking-tight">
              {PROFILE.introLead}
            </p>
            <p className="mt-5 text-sm text-neutral-600 leading-relaxed max-w-xl">
              {PROFILE.introSecondary}
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-xs text-neutral-500">
              <div>
                <span className="block uppercase tracking-wider text-neutral-400">
                  Location
                </span>
                <span className="font-medium text-[#101010]">
                  {PROFILE.location}
                </span>
              </div>
              <div>
                <span className="block uppercase tracking-wider text-neutral-400">
                  Availability
                </span>
                <span className="font-medium text-[#101010]">
                  {PROFILE.availability}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MY STORY */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              My Story
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight">
              {ABOUT_DATA.storyTitle}
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-neutral-700 leading-relaxed">
            {ABOUT_DATA.storyParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE PERSONAL JOURNEY TIMELINE */}
      <section
        ref={timelineRef}
        className="w-full bg-[#101010] text-white py-20 sm:py-28"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
            Personal Journey
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
            Timeline of exploration
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ABOUT_DATA.timeline.map((item, idx) => {
              const active = idx === activeMilestone;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setActiveMilestone(idx)}
                  className={`timeline-item text-left rounded-2xl p-6 border transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#4055F5] border-[#4055F5] text-white"
                      : "bg-[#161619] border-white/10 text-neutral-300 hover:border-white/30"
                  }`}
                >
                  <span
                    className={`text-[11px] font-mono uppercase tracking-widest ${
                      active ? "text-white/85" : "text-[#4055F5]"
                    }`}
                  >
                    {item.year}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs ${
                      active ? "text-white/80" : "text-neutral-500"
                    }`}
                  >
                    {item.place}
                  </p>
                  <p
                    className={`mt-4 text-xs leading-relaxed ${
                      active ? "text-white/95" : "text-neutral-400"
                    }`}
                  >
                    {item.note}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MINDSET & PHILOSOPHY */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
          Mindset &amp; Philosophy
        </span>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight mb-10">
          How I think about design and code.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOME_PHILOSOPHY.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-neutral-200 p-6 bg-white"
            >
              <span className="text-xs font-mono text-[#4055F5] font-semibold">
                {p.number}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {p.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {p.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 & 7. PERSONAL INTERESTS + CREATIVE INSPIRATION */}
      <section className="w-full bg-[#F2F2F2] py-20 sm:py-24 border-y border-neutral-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Personal Interests
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight mb-6">
              Things I love exploring
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_DATA.interests.map((interest) => (
                <div
                  key={interest.label}
                  className="rounded-2xl bg-white border border-neutral-200 p-5"
                >
                  <h3 className="font-display text-sm font-semibold">
                    {interest.label}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-500">{interest.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              Creative Inspiration
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight mb-6">
              What shapes my visual taste
            </h2>
            <ul className="space-y-4">
              {ABOUT_DATA.inspirations.map((item, idx) => (
                <li
                  key={idx}
                  className="rounded-2xl bg-white border border-neutral-200 p-5 flex items-start gap-4"
                >
                  <span className="text-xs font-mono text-[#4055F5] font-semibold mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-sm text-neutral-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. WORKING PROCESS */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
          Working Process
        </span>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight mb-10">
          Structured, iterative execution.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKING_APPROACH.map((w) => (
            <div
              key={w.step}
              className="rounded-2xl border border-neutral-200 p-6 bg-white"
            >
              <span className="text-xs font-mono text-[#4055F5] font-semibold">
                {w.step}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold">
                {w.title}
              </h3>
              <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                {w.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 9 & 10. BEYOND CODING + CLOSING STATEMENT */}
      <section className="w-full bg-[#101010] text-white py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
            Beyond Coding
          </span>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            {ABOUT_DATA.beyondCoding}
          </p>
          <h2 className="mt-8 font-display text-2xl sm:text-4xl font-medium tracking-tight">
            {ABOUT_DATA.closingStatement}
          </h2>
          <div className="mt-8 flex justify-center">
            <MagneticButton
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4055F5] hover:bg-[#2F44E8] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <span>See my projects</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>

      <ContactSection dark={false} onOpenContact={onOpenContact} />
      <Footer inverted={false} />
    </div>
  );
}
