import { Home, User, Sparkles, FolderKanban, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

function GithubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function FloatingDock({ currentPage, onNavigate, onOpenContact }) {
  const items = [
    {
      id: "home",
      label: "Home",
      icon: Home,
      action: () => onNavigate("home"),
      active: currentPage === "home",
    },
    {
      id: "about",
      label: "About",
      icon: User,
      action: () => onNavigate("about"),
      active: currentPage === "about",
    },
    {
      id: "skills",
      label: "Skills",
      icon: Sparkles,
      action: () => onNavigate("skills"),
      active: currentPage === "skills",
    },
    {
      id: "projects",
      label: "Projects",
      icon: FolderKanban,
      action: () => onNavigate("projects"),
      active: currentPage === "projects",
    },
    { divider: true },
    {
      id: "github",
      label: "GitHub",
      icon: GithubIcon,
      href: PROFILE.socials.github,
    },
    {
      id: "contact",
      label: "Contact",
      icon: Mail,
      action: () => (onOpenContact ? onOpenContact() : onNavigate("contact")),
      active: currentPage === "contact",
    },
  ];

  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-[#18181B]/90 backdrop-blur-md border border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
      {items.map((item, idx) => {
        if (item.divider) {
          return (
            <span
              key={`div-${idx}`}
              className="w-px h-5 bg-white/15 mx-0.5"
              aria-hidden="true"
            />
          );
        }

        const Icon = item.icon;
        const baseClasses =
          "group relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer";
        const stateClasses = item.active
          ? "bg-[#4055F5] text-white shadow-[0_0_16px_rgba(64,85,245,0.65)] scale-105"
          : "bg-white/10 text-neutral-300 hover:bg-white/20 hover:text-white hover:-translate-y-0.5";

        if (item.href) {
          return (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
              title={item.label}
              className={`${baseClasses} ${stateClasses}`}
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            onClick={item.action}
            aria-label={item.label}
            title={item.label}
            className={`${baseClasses} ${stateClasses}`}
          >
            <Icon className="w-4 h-4" />
          </button>
        );
      })}
    </div>
  );
}
