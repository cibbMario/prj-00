import { useState, useEffect, useRef, lazy, Suspense } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./utils/motion";
import HomePage from "./pages/HomePage";
import ContactModal from "./components/ContactModal";
import PageTransition from "./components/PageTransition";
import ScrollProgress from "./components/ScrollProgress";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const SkillsPage = lazy(() => import("./pages/SkillsPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

const VALID_PAGES = new Set(["home", "about", "skills", "projects", "contact"]);

function getInitialPage() {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  return VALID_PAGES.has(hash) ? hash : "home";
}

function PageFallback({ dark = false }) {
  return (
    <div
      className={`min-h-screen flex items-center justify-center text-xs uppercase tracking-[0.2em] ${
        dark ? "bg-[#101010] text-neutral-400" : "bg-white text-neutral-500"
      }`}
    >
      Loading...
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [contactOpen, setContactOpen] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [targetLabel, setTargetLabel] = useState("home");
  const lenisRef = useRef(null);
  const navTimerRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getInitialPage());
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const handleNavigate = (page) => {
    if (!VALID_PAGES.has(page) || page === currentPage) return;

    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
    }

    if (prefersReducedMotion()) {
      setCurrentPage(page);
      window.location.hash = page === "home" ? "" : page;
      window.scrollTo(0, 0);
      return;
    }

    setTargetLabel(page);
    setTransitioning(true);

    navTimerRef.current = setTimeout(() => {
      setCurrentPage(page);
      window.location.hash = page === "home" ? "" : page;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
      setTransitioning(false);
      setTimeout(() => ScrollTrigger.refresh(), 120);
    }, 360);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#4055F5] focus:text-white focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <PageTransition
        isTransitioning={transitioning}
        targetLabel={targetLabel}
      />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {currentPage === "home" && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenContact={() => setContactOpen(true)}
          />
        )}
        {currentPage === "about" && (
          <Suspense fallback={<PageFallback />}>
            <AboutPage
              onNavigate={handleNavigate}
              onOpenContact={() => setContactOpen(true)}
            />
          </Suspense>
        )}
        {currentPage === "skills" && (
          <Suspense fallback={<PageFallback dark />}>
            <SkillsPage
              onNavigate={handleNavigate}
              onOpenContact={() => setContactOpen(true)}
            />
          </Suspense>
        )}
        {currentPage === "projects" && (
          <Suspense fallback={<PageFallback />}>
            <ProjectsPage
              onNavigate={handleNavigate}
              onOpenContact={() => setContactOpen(true)}
            />
          </Suspense>
        )}
        {currentPage === "contact" && (
          <Suspense fallback={<PageFallback />}>
            <ContactPage onNavigate={handleNavigate} />
          </Suspense>
        )}
      </main>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
}
