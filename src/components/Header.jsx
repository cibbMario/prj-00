import { useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Header({ currentPage, onNavigate, dark = false, overlay = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const textPrimary = overlay
    ? "text-white"
    : dark
      ? "text-white"
      : "text-[#101010]";

  const textMuted = overlay
    ? "text-white/80"
    : dark
      ? "text-neutral-400"
      : "text-neutral-500";

  const navPillBg = overlay
    ? "bg-black/25 border-white/15 text-white"
    : dark
      ? "bg-white/5 border-white/10 text-neutral-300"
      : "bg-neutral-100/90 border-neutral-200/80 text-neutral-600";

  return (
    <header
      className={`w-full z-40 transition-colors duration-300 ${
        overlay ? "absolute top-0 left-0 right-0" : "relative"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex items-start justify-between gap-6">
        {/* Left: Brand */}
        <button
          type="button"
          onClick={() => handleNav("home")}
          className={`group flex items-center gap-2 text-xs sm:text-sm font-medium tracking-tight cursor-pointer transition-opacity hover:opacity-80 ${textPrimary}`}
        >
          <span className="inline-block transition-transform duration-500 group-hover:rotate-180">
            ©
          </span>
          <span>Code by {PROFILE.name}</span>
        </button>

        {/* Center: 5-Page Navigation */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center gap-1 px-1.5 py-1 rounded-full border backdrop-blur-md ${navPillBg}`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#4055F5] text-white shadow-sm"
                    : overlay
                      ? "text-white/85 hover:text-white hover:bg-white/10"
                      : dark
                        ? "text-neutral-300 hover:text-white hover:bg-white/10"
                        : "text-neutral-600 hover:text-[#101010] hover:bg-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Editorial Bio (Desktop) + Mobile Menu Button */}
        <div className="flex items-start gap-4">
          <p
            className={`hidden lg:block max-w-[260px] text-[11px] leading-[1.45] text-right font-normal ${textMuted}`}
          >
            {PROFILE.tagline}
          </p>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={`md:hidden p-2 rounded-full border transition-colors cursor-pointer ${
              overlay
                ? "border-white/25 text-white bg-black/25 backdrop-blur-md"
                : dark
                  ? "border-neutral-800 text-white bg-neutral-900"
                  : "border-neutral-200 text-[#101010] bg-white"
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden mx-5 mb-4 p-4 rounded-2xl border backdrop-blur-xl ${
            dark || overlay
              ? "bg-[#101010]/95 border-neutral-800 text-white"
              : "bg-white/95 border-neutral-200 text-[#101010] shadow-lg"
          }`}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#4055F5] text-white"
                      : dark || overlay
                        ? "hover:bg-white/10 text-neutral-200"
                        : "hover:bg-neutral-100 text-neutral-700"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </button>
              );
            })}
          </div>
          <p
            className={`mt-3 pt-3 border-t text-[11px] leading-relaxed ${
              dark || overlay
                ? "border-neutral-800 text-neutral-400"
                : "border-neutral-200 text-neutral-500"
            }`}
          >
            {PROFILE.tagline}
          </p>
        </div>
      )}
    </header>
  );
}
