import { useState } from "react";

export default function BeforeAfterSlider({
  beforeLabel = "Wireframe Structure",
  afterLabel = "Polished Interface",
}) {
  const [position, setPosition] = useState(52);

  return (
    <div className="w-full">
      <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-neutral-200 bg-[#F2F2F2] select-none">
        {/* AFTER LAYER (Polished Electric & Dark UI) */}
        <div className="absolute inset-0 bg-[#101010] text-white p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-[#4055F5] font-semibold">
              {afterLabel}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#4055F5]" />
          </div>
          <div>
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              High-Contrast Editorial UI
            </div>
            <p className="mt-1 text-xs text-neutral-400">
              Tokens, motion curves, and electric-blue interactive states.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-[#4055F5] text-[10px] font-medium">
              Primary CTA
            </span>
            <span className="px-3 py-1 rounded-full border border-white/20 text-[10px]">
              Secondary
            </span>
          </div>
        </div>

        {/* BEFORE LAYER (Wireframe clipped by slider position) */}
        <div
          className="absolute inset-0 bg-white text-[#101010] p-6 flex flex-col justify-between border-r-2 border-[#4055F5]"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
              {beforeLabel}
            </span>
            <span className="w-2.5 h-2.5 rounded-full border border-neutral-400" />
          </div>
          <div>
            <div className="h-6 w-56 rounded bg-neutral-200 mb-2" />
            <div className="h-3 w-44 rounded bg-neutral-100" />
          </div>
          <div className="flex gap-2">
            <span className="h-6 w-20 rounded-full border border-dashed border-neutral-400" />
            <span className="h-6 w-20 rounded-full border border-dashed border-neutral-300" />
          </div>
        </div>

        {/* Divider Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#4055F5]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#4055F5] text-white text-[10px] font-bold flex items-center justify-center shadow-lg">
            ↔
          </div>
        </div>

        {/* Accessible Range Input Overlay */}
        <input
          type="range"
          min={10}
          max={90}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare wireframe and polished interface"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-500">
        <span>← Drag to inspect wireframe</span>
        <span>Polished output →</span>
      </div>
    </div>
  );
}
