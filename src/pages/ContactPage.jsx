import { useEffect, useRef, useState } from "react";
import { Send, CheckCircle2, ArrowUpRight } from "lucide-react";
import { PROFILE, COLLABORATION_CATEGORIES } from "../data/portfolioData";
import { gsap, MOTION_CONFIG, prefersReducedMotion } from "../utils/motion";
import Header from "../components/Header";
import FloatingDock from "../components/FloatingDock";
import SplitText from "../components/SplitText";
import MagneticButton from "../components/MagneticButton";
import SignatureSVG from "../components/SignatureSVG";
import Footer from "../components/Footer";

export default function ContactPage({ onNavigate }) {
  const pageRef = useRef(null);
  const [selectedTopics, setSelectedTopics] = useState([
    COLLABORATION_CATEGORIES[0],
  ]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-hero-word",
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

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", message: "" });
    }, 3200);
  };

  return (
    <div
      ref={pageRef}
      data-glow="lime"
      className="min-h-screen bg-[#101010] text-white"
    >
      <Header currentPage="contact" onNavigate={onNavigate} dark />

      {/* 1 & 2. CONTACT HERO — VOID BLACK + ACID LIME HEADLINE */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-16 pb-12">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#4055F5] font-semibold">
          Contact — Electric Finale
        </span>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.06] max-w-3xl text-[#C7FF3D]">
          <SplitText
            text="Let's build something unforgettable together."
            mode="words"
            itemClassName="contact-hero-word"
          />
        </h1>
        <p className="mt-5 text-sm sm:text-base text-[#D9D9D3] max-w-xl leading-relaxed">
          Whether you have a product idea, a creative collaboration, or an
          internship opportunity, drop a note below and I&apos;ll get back to
          you soon.
        </p>

        <div className="mt-8">
          <FloatingDock currentPage="contact" onNavigate={onNavigate} />
        </div>
      </section>

      {/* 3 & 4. COLLABORATION CATEGORIES + INTERACTIVE CONTACT FORM */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#292929]/70 p-6 sm:p-10">
            <h2 className="font-display text-xl font-semibold text-white">
              What are we collaborating on?
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {COLLABORATION_CATEGORIES.map((cat) => {
                const active = selectedTopics.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleTopic(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#C7FF3D] text-[#101010] font-semibold"
                        : "bg-[#101010] border border-white/15 text-[#D9D9D3] hover:border-[#C7FF3D]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center gap-3">
                <CheckCircle2 className="w-12 h-12 text-[#C7FF3D]" />
                <h3 className="font-display text-2xl font-semibold text-white">
                  Message received!
                </h3>
                <p className="text-sm text-[#D9D9D3] max-w-sm">
                  Thanks for reaching out, {form.name || "friend"}.{" "}
                  {PROFILE.name} will reply shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#D9D9D3] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#4055F5] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#D9D9D3] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="alex@studio.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#4055F5] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#D9D9D3] mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell me about your goals, timeline, or idea..."
                    className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#4055F5] transition-colors resize-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  data-cursor="SEND"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#4055F5] hover:bg-[#C7FF3D] hover:text-[#101010] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </MagneticButton>
              </form>
            )}
          </div>

          {/* 5 & 6. DIRECT DETAILS, SOCIALS & WHITE ANIMATED SVG SIGNATURE */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-8">
              <div>
                <span className="block text-[11px] uppercase tracking-widest text-[#A9B8FF] mb-1">
                  Direct Email
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display text-xl sm:text-2xl font-medium text-white hover:text-[#C7FF3D] transition-colors"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div>
                <span className="block text-[11px] uppercase tracking-widest text-[#A9B8FF] mb-1">
                  Phone
                </span>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="font-display text-xl font-medium text-white hover:text-[#C7FF3D] transition-colors"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <div>
                <span className="block text-[11px] uppercase tracking-widest text-[#A9B8FF] mb-3">
                  Social Channels
                </span>
                <div className="flex flex-col gap-2.5">
                  {Object.entries(PROFILE.socials).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between py-2.5 border-b border-white/15 text-sm font-medium capitalize text-white hover:text-[#C7FF3D] transition-colors"
                    >
                      <span>{platform}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4">
              <span className="block text-[11px] uppercase tracking-widest text-[#A9B8FF] mb-2">
                Signed
              </span>
              <SignatureSVG dark />
            </div>
          </div>
        </div>
      </section>

      {/* 7. INVERTED PAPER WHITE FOOTER */}
      <Footer inverted />
    </div>
  );
}
