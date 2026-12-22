import { useEffect, useRef } from "react";
import { PROFILE } from "../data/portfolioData";
import { gsap, MOTION_CONFIG, prefersReducedMotion } from "../utils/motion";
import MagneticButton from "./MagneticButton";
import SignatureSVG from "./SignatureSVG";

export default function ContactSection({ dark = false, onOpenContact }) {
  const headingRef = useRef(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      el,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: MOTION_CONFIG.duration.base,
        ease: MOTION_CONFIG.ease.reveal,
        scrollTrigger: {
          trigger: el,
          start: MOTION_CONFIG.scroll.start,
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="contact-section"
      className={`w-full py-20 sm:py-28 transition-colors ${
        dark ? "bg-[#101010] text-white" : "bg-white text-[#101010]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <p
            className={`text-xs sm:text-sm tracking-tight ${
              dark ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            That&apos;s all for now.
          </p>
          <SignatureSVG dark={dark} />
        </div>

        <h2
          ref={headingRef}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.08] max-w-xl"
        >
          Got a project in mind?
          <br />
          Let&apos;s talk.
        </h2>

        {/* Divider with signature Electric Blue circular CTA */}
        <div className="relative mt-14 mb-12 flex items-center">
          <div
            className={`w-full h-px ${
              dark ? "bg-neutral-800" : "bg-neutral-200"
            }`}
          />
          <div className="absolute right-4 sm:right-12">
            <MagneticButton
              type="button"
              onClick={onOpenContact}
              data-cursor="TALK"
              strength={0.4}
              className="group w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#4055F5] hover:bg-[#2F44E8] text-white text-xs sm:text-sm font-medium flex items-center justify-center shadow-[0_14px_40px_rgba(64,85,245,0.35)] transition-transform duration-200 hover:scale-105 cursor-pointer"
            >
              <span>Get in touch</span>
            </MagneticButton>
          </div>
        </div>

        {/* Email, Phone & Socials */}
        <div className="flex flex-wrap items-start justify-between gap-8 pt-2">
          <div className="flex flex-wrap items-start gap-8 sm:gap-14">
            <div>
              <span
                className={`block text-[11px] uppercase tracking-wider mb-1 ${
                  dark ? "text-neutral-500" : "text-neutral-400"
                }`}
              >
                Email
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className={`text-sm sm:text-base font-medium underline-offset-4 hover:underline transition-colors ${
                  dark
                    ? "text-neutral-200 hover:text-[#4055F5]"
                    : "text-neutral-800 hover:text-[#4055F5]"
                }`}
              >
                {PROFILE.email}
              </a>
            </div>

            <div>
              <span
                className={`block text-[11px] uppercase tracking-wider mb-1 ${
                  dark ? "text-neutral-500" : "text-neutral-400"
                }`}
              >
                Phone
              </span>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className={`text-sm sm:text-base font-medium underline-offset-4 hover:underline transition-colors ${
                  dark
                    ? "text-neutral-200 hover:text-[#4055F5]"
                    : "text-neutral-800 hover:text-[#4055F5]"
                }`}
              >
                {PROFILE.phone}
              </a>
            </div>
          </div>

          <div>
            <span
              className={`block text-[11px] uppercase tracking-wider mb-1 ${
                dark ? "text-neutral-500" : "text-neutral-400"
              }`}
            >
              Socials
            </span>
            <div className="flex items-center gap-4 text-sm font-medium">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className={`hover:text-[#4055F5] transition-colors ${
                  dark ? "text-neutral-300" : "text-neutral-700"
                }`}
              >
                GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className={`hover:text-[#4055F5] transition-colors ${
                  dark ? "text-neutral-300" : "text-neutral-700"
                }`}
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.socials.dribbble}
                target="_blank"
                rel="noreferrer"
                className={`hover:text-[#4055F5] transition-colors ${
                  dark ? "text-neutral-300" : "text-neutral-700"
                }`}
              >
                Dribbble
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
