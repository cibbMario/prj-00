export default function ProjectPreview({ variant, title }) {
  switch (variant) {
    case "learnlogicify":
      return (
        <div className="relative w-full h-full bg-[#F8FAFC] overflow-hidden flex flex-col justify-between p-5 sm:p-6 select-none">
          {/* Subtle top nav mockup */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4353FF]" />
              <span className="text-[10px] font-semibold tracking-tight text-neutral-900">
                Learnlogicify
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-6 rounded-full bg-neutral-200" />
              <span className="h-1.5 w-6 rounded-full bg-neutral-200" />
              <span className="px-2 py-0.5 rounded-full bg-neutral-900 text-[8px] text-white font-medium">
                Join
              </span>
            </div>
          </div>

          {/* Center Hero Mockup */}
          <div className="my-auto text-center px-2">
            <span className="inline-block px-2 py-0.5 rounded-full bg-blue-50 text-[#4353FF] text-[8px] font-semibold tracking-wide uppercase mb-2">
              Career Accelerator
            </span>
            <h4 className="font-display text-sm sm:text-base font-bold text-neutral-900 leading-tight tracking-tight max-w-[220px] mx-auto">
              Accelerate the Tech Career and build your Future Faster
            </h4>
            <div className="mt-3 flex items-center justify-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#4353FF] text-white text-[8px] font-medium shadow-sm">
                Start Learning
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white border border-neutral-200 text-neutral-700 text-[8px] font-medium">
                Curriculum
              </span>
            </div>
          </div>

          {/* Bottom mini bento bar */}
          <div className="grid grid-cols-3 gap-2">
            <div className="h-7 rounded-lg bg-white border border-neutral-200/80 shadow-xs flex items-center px-2 gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="h-1.5 w-10 rounded bg-neutral-200" />
            </div>
            <div className="h-7 rounded-lg bg-neutral-900 flex items-center px-2 gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#4353FF]" />
              <span className="h-1.5 w-10 rounded bg-neutral-700" />
            </div>
            <div className="h-7 rounded-lg bg-white border border-neutral-200/80 shadow-xs flex items-center px-2 gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="h-1.5 w-10 rounded bg-neutral-200" />
            </div>
          </div>
        </div>
      );

    case "winzee":
      return (
        <div className="relative w-full h-full bg-[#0F1021] overflow-hidden flex items-center justify-center select-none">
          {/* Iridescent sweeping wave backdrop matching Figma */}
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background:
                "radial-gradient(120% 90% at 15% 20%, #818CF8 0%, transparent 55%), radial-gradient(100% 80% at 85% 80%, #F472B6 0%, transparent 55%), radial-gradient(90% 90% at 55% 45%, #38BDF8 0%, #1E1B4B 75%)",
            }}
          />
          <div className="absolute -bottom-16 -left-10 w-80 h-44 rounded-full bg-gradient-to-r from-amber-200/40 via-pink-300/35 to-indigo-400/40 blur-2xl rotate-[-12deg]" />
          <div className="relative z-10 flex flex-col items-center gap-2 text-white">
            {/* Stylized W monogram */}
            <svg
              viewBox="0 0 64 40"
              className="w-12 h-8 drop-shadow-md"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 8L18 32L32 12L46 32L56 8"
                stroke="white"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-display text-xl sm:text-2xl font-bold tracking-tight drop-shadow-sm">
              Winzee
            </span>
          </div>
        </div>
      );

    case "chatgpt":
      return (
        <div className="relative w-full h-full bg-[#08080A] overflow-hidden flex items-center justify-center select-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_65%)]" />
          {/* Geometric OpenAI-inspired emblem */}
          <svg
            viewBox="0 0 100 100"
            className="w-16 h-16 sm:w-20 sm:h-20 text-white relative z-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-label={title}
          >
            <path d="M50 18a16 16 0 0 1 13.86 8l13.86 24a16 16 0 0 1-8 21.86L50 82 30.28 71.86a16 16 0 0 1-8-21.86l13.86-24A16 16 0 0 1 50 18Z" opacity="0.22" />
            <circle cx="50" cy="50" r="10" />
            <path d="M50 20v20M50 60v20M24 35l17.3 10M58.7 55L76 65M76 35L58.7 45M41.3 55L24 65" />
            <circle cx="50" cy="20" r="4" fill="currentColor" />
            <circle cx="76" cy="35" r="4" fill="currentColor" />
            <circle cx="76" cy="65" r="4" fill="currentColor" />
            <circle cx="50" cy="80" r="4" fill="currentColor" />
            <circle cx="24" cy="65" r="4" fill="currentColor" />
            <circle cx="24" cy="35" r="4" fill="currentColor" />
          </svg>
        </div>
      );

    case "gemini":
      return (
        <div className="relative w-full h-full bg-[#06070B] overflow-hidden flex items-center justify-center select-none">
          {/* Flowing luminous waves */}
          <svg
            viewBox="0 0 400 220"
            className="absolute inset-0 w-full h-full opacity-80"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="gemBlue" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
                <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="gemWarm" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
                <stop offset="50%" stopColor="#FBBF24" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 140 Q 110 70, 200 115 T 400 85"
              stroke="url(#gemBlue)"
              strokeWidth="2.5"
            />
            <path
              d="M0 155 Q 130 95, 220 130 T 400 105"
              stroke="url(#gemWarm)"
              strokeWidth="1.75"
            />
            <path
              d="M0 115 Q 100 160, 210 105 T 400 135"
              stroke="url(#gemBlue)"
              strokeWidth="1.5"
              opacity="0.7"
            />
          </svg>
          <div className="relative z-10 flex items-center gap-2 text-white">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#60A5FA]" fill="currentColor">
              <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
            </svg>
            <span className="font-display text-2xl sm:text-3xl font-medium tracking-tight">
              Gemini
            </span>
          </div>
        </div>
      );

    case "monochrome":
      return (
        <div className="relative w-full h-full bg-[#111113] text-white p-6 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-neutral-400">
            <span>System v2.4</span>
            <span>Aa Bb Cc</span>
          </div>
          <div className="my-auto">
            <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tighter leading-none">
              MONO
              <span className="text-[#4353FF]">.</span>
            </div>
            <p className="mt-2 text-[10px] text-neutral-400 max-w-[190px]">
              Editorial tokens, grids, and accessible contrast primitives.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-white" />
            <span className="w-6 h-6 rounded-full bg-neutral-700" />
            <span className="w-6 h-6 rounded-full bg-[#4353FF]" />
            <span className="ml-auto text-[10px] font-mono text-neutral-500">
              12-col
            </span>
          </div>
        </div>
      );

    case "pulse":
    default:
      return (
        <div className="relative w-full h-full bg-[#F4F4F6] text-neutral-900 p-6 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
              Pulse Telemetry
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#4353FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4353FF] animate-pulse" />
              Live
            </span>
          </div>
          <div className="flex items-end gap-2 h-24 pt-4">
            {[38, 62, 48, 84, 56, 94, 72, 88, 66, 98].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-md transition-all ${
                  i === 9 ? "bg-[#4353FF]" : i % 2 === 0 ? "bg-neutral-900" : "bg-neutral-300"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] text-neutral-500 font-mono">
            <span>99.98% uptime</span>
            <span>14ms p95</span>
          </div>
        </div>
      );
  }
}
